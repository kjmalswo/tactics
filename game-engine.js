(() => {
  "use strict";

  const D = window.GAME_DB;
  const { calendar: C, rules: R, economy: E, education: Q, copy: T } = D;
  const F = R.friendship;
  const H = R.hiring;
  const N = R.naming;
  const W = R.eventTiming.windows;
  const entries = Object.entries;
  const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
  const fill = (value, parameters = {}) => value.replace(/\{(\w+)\}/g, (_, key) => parameters[key] ?? "");
  const number = new Intl.NumberFormat(D.meta.locale, { maximumFractionDigits: 1 });
  const won = value => fill(T.common.won, { money: number.format(Math.round(value)) });
  const roundMoney = value => Math.round(value / E.moneyStep) * E.moneyStep;
  const maxStat = value => clamp(value, 0, R.statMax);
  const findId = (list, id) => list.find(item => item.id === id);
  const start = { year: D.meta.basisYear, month: C.startMonth, day: C.startDay };
  const birthYear = start.year - C.entryYearAge;
  const toMonth = date => date.year * C.months + date.month - 1;
  const dateAt = elapsed => {
    const month = toMonth(start) + elapsed;
    return { year: Math.floor(month / C.months), month: month % C.months + 1, day: C.startDay };
  };
  const dateText = date => fill(T.common.date, date);
  const daysIn = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
  const ages = (born, date) => {
    const year = date.year - born.year;
    const before = date.month < born.month || (date.month === born.month && date.day < born.day);
    return { year, full: year - Number(before) };
  };
  const ageOf = (s, person = s.profile) => ages(person.birth, s.date);
  const adult = s => ageOf(s).full >= C.majority;
  const dateRange = (min, max) => Array.from({ length: max - min + 1 }, (_, offset) => min + offset);

  function schoolAt(elapsed) {
    let year = Math.floor(elapsed / C.months);
    for (const row of C.stages) {
      if (year < row.years) return { ...row, grade: year + 1 };
      year -= row.years;
    }
    return null;
  }

  function schoolLabel(s) {
    const school = schoolAt(s.elapsed);
    if (!school) return Q.paths[s.career.path];
    const stage = school.id === "high" ? Q.tracks[s.track] : school.stage;
    return fill(T.life.grade, { stage, grade: school.grade });
  }

  function chapter(s) {
    const school = schoolAt(s.elapsed);
    if (school) return school.chapter;
    const age = ageOf(s).year;
    return C.chapters.findLast(item => item.startsAt && age >= item.startsAt).id;
  }

  function randomState(seed = Math.floor(Math.random() * R.seedMax)) {
    return { seed: (seed >>> 0) || 1 };
  }

  function random(s) {
    let value = s.seed;
    value ^= value << 13;
    value ^= value >>> 17;
    value ^= value << 5;
    s.seed = value >>> 0;
    return s.seed / R.seedMax;
  }

  const between = (s, [from, to]) => from + (to - from) * random(s);
  const pick = (s, items) => items[Math.floor(random(s) * items.length)];

  function weighted(s, items, weight = item => item.weight) {
    let target = random(s) * items.reduce((sum, item) => sum + weight(item), 0);
    return items.find(item => (target -= weight(item)) < 0) || items.at(-1);
  }

  function rollGenes(source = randomState()) {
    return Object.fromEntries(Object.keys(D.genes).map(key => {
      const parental = Array.from({ length: R.geneContexts }, () => between(source, R.geneMean));
      const mean = parental.reduce((sum, value) => sum + value, 0) / parental.length;
      return [key, Math.round(clamp(mean + (random(source) - 0.5) * R.geneSpread, ...R.geneBounds))];
    }));
  }

  function rollMbti(previous, source = randomState()) {
    return pick(source, Object.keys(D.mbti).filter(id => id !== previous));
  }

  const rollFamily = (source = randomState()) => weighted(source, R.families).id;

  function amendmentApplies(region, date) {
    return region.amendment && toMonth(date) >= toMonth(region.amendment);
  }

  function districts(region, date = start) {
    const row = D.regions[region];
    if (!row) return [];
    return amendmentApplies(row, date) ? row.amendment.districts : row.districts;
  }

  const placeText = place => fill(T.common.location, place);
  const personById = (s, id) => s.people.find(person => person.id === id);
  const partnerOf = s => personById(s, s.partner);
  const isMarried = s => partnerOf(s)?.role === "spouse";
  const familyRoles = ["mother", "father", "grandparent", "child", "grandchild"];
  const living = person => person && !person.dead;
  const parents = s => s.people.filter(person => living(person) && (person.role === "mother" || person.role === "father"));
  const kids = s => s.people.filter(person => person.role === "child");
  const adultChildren = s => kids(s).filter(person => living(person) && ageOf(s, person).full >= C.majority);
  const grandchildren = s => s.people.filter(person => person.role === "grandchild" && living(person));
  const friends = s => s.people.filter(person => living(person) && ["friend", "interest", "ex"].includes(person.role));
  const youngChildren = s => kids(s).filter(person => living(person) && ageOf(s, person).full < F.childCareAge);
  const grownChild = s => kids(s).find(person => living(person) && !person.independent && ageOf(s, person).full >= F.childIndependenceAge);
  const grandchildParent = s => kids(s).find(person => living(person) && person.independent && !person.hasChild &&
    ageOf(s, person).full >= F.grandchildParentAge && person.affinity >= F.grandchildMin);
  const canPlanChild = s => isMarried(s) && adult(s) && ageOf(s).full < F.childPlanUntil && s.childDue === null &&
    (!kids(s).length || s.elapsed - kids(s).at(-1).arrived >= F.childMinMonths);

  function surnameOf(name) {
    if (!/^[가-힣]{2,}/.test(name)) return null;
    return N.compoundSurnames.find(surname => name.startsWith(surname) && name.length > surname.length) ?? name[0];
  }

  const cohortFor = year => N.cohorts.findLast(band => year >= band.from);
  const hasFinal = word => {
    const code = word.charCodeAt(word.length - 1);
    return code >= 0xac00 && code <= 0xd7a3 && (code - 0xac00) % 28 !== 0;
  };

  function personText(person) {
    if (!person) return {};
    const role = T.relations.eventRoles[person.role] ?? T.relations.roles[person.role];
    const label = fill(T.relations.namedPerson, { role, name: person.name });
    const index = Number(hasFinal(role));
    return {
      person: label,
      ...Object.fromEntries(entries(T.relations.particles).map(([key, pair]) => [key, label + pair[index]]))
    };
  }

  function npcName(source, cohort, sex, taken, preferred) {
    const surnames = entries(N.surnameWeights);
    const surname = preferred ?? weighted(source, surnames, row => row[1])[0];
    const forSurname = last => cohort[sex].map(given => last + given).filter(name => !taken.has(name));
    const available = forSurname(surname);
    return pick(source, available.length ? available : surnames.flatMap(([last]) => forSurname(last)));
  }

  function upgradeNames(s) {
    if (s.namingVersion === N.version) return;
    const source = randomState(s.seed);
    const counts = new Map();
    for (const person of s.people) counts.set(person.name, (counts.get(person.name) ?? 0) + 1);
    const taken = new Set([s.profile.name, ...counts.keys()]);
    const renamed = new Map();
    for (const person of s.people) {
      const old = person.name;
      const bare = old.split(" ")[0];
      const surname = surnameOf(bare);
      const cohort = cohortFor(person.birth.year);
      const given = bare.slice(surname?.length ?? 0);
      const sex = N.roleSex[person.role] ?? N.sexes.find(key => cohort[key].includes(given)) ?? pick(source, N.sexes);
      const familySurname = ["father", "child"].includes(person.role) ? surnameOf(s.profile.name) : null;
      person.sex = sex;
      person.name = cohort[sex].includes(given) && (!familySurname || familySurname === surname) ?
        bare : npcName(source, cohort, sex, taken, familySurname);
      taken.add(person.name);
      if (old !== person.name && old !== s.profile.name && counts.get(old) === 1) renamed.set(old, person.name);
    }
    if (renamed.size) {
      const names = [...renamed.keys()].sort((a, b) => b.length - a.length)
        .map(name => name.replace(/[.*+?^\${}()|[\]\\]/g, "\\$&"));
      const pattern = new RegExp("(" + names.join("|") + ")([가이와과를을])?", "g");
      const rewrite = text => text.replace(pattern, (_, old, suffix) => {
        const name = renamed.get(old);
        const pair = Object.values(T.relations.particles).find(item => item.includes(suffix));
        return name + (pair?.[Number(hasFinal(name))] ?? "");
      });
      for (const record of new Set([...s.history, ...s.memories, ...s.decisions])) {
        record.title = rewrite(record.title);
        record.detail = rewrite(record.detail);
      }
    }
    s.namingVersion = N.version;
  }

  function contact(s, role, options = {}) {
    const age = ageOf(s).year;
    const config = R.initialRelationships.find(row => row.role === role);
    const inferredAge = options.age ?? (options.peer ? age : age + Math.round(between(s, F.adultAgeOffset)));
    const ageYear = options.adult ? Math.max(C.majority + 1, inferredAge) : inferredAge;
    const year = s.date.year - ageYear;
    const month = Math.floor(random(s) * C.months) + 1;
    const day = Math.floor(random(s) * daysIn(year, month)) + 1;
    const birth = options.birth ?? { year, month, day };
    const sex = N.roleSex[role] ?? pick(s, N.sexes);
    const surname = role === "father" ? surnameOf(s.profile.name) : options.surname;
    const name = npcName(s, cohortFor(birth.year), sex, new Set([s.profile.name, ...s.people.map(person => person.name)]), surname);
    const person = {
      id: "p" + (++s.personSeq), role, name, sex, birth, affinity: options.affinity ?? config?.affinity ?? F.new,
      since: s.elapsed, touched: s.elapsed, arrived: s.elapsed, independent: false, hasChild: false,
      lifespan: Math.round(between(s, F.parentLife)), dead: false
    };
    s.people.push(person);
    return person;
  }

  function teacher(s) {
    const person = contact(s, "teacher", { age: Math.round(between(s, R.teacherAge)) });
    s.teacher = person.id;
  }

  function log(s, category, title, detail = "", memory = false) {
    const item = { id: ++s.logSeq, month: s.elapsed, chapter: chapter(s), category, title, detail, memory };
    s.history.push(item);
    if (s.history.length > R.historyLimit) s.history.shift();
    if (memory) s.memories.push(item);
    return item;
  }

  function create(profile, seed) {
    const name = String(profile.name ?? "").trim();
    const { month, day } = profile.birth;
    if (!name || name.length > R.nameMax || !Number.isInteger(month) || month < 1 || month > C.months ||
        !Number.isInteger(day) || day < 1 || day > daysIn(birthYear, month) ||
        !districts(profile.region).includes(profile.district) || !D.mbti[profile.mbti]) {
      throw new RangeError(T.profile.formError);
    }
    const source = randomState(seed);
    const family = findId(R.families, profile.family) ?? weighted(source, R.families);
    const genes = Object.fromEntries(Object.keys(D.genes).map(key => {
      const value = profile.genes?.[key];
      return [key, Number.isFinite(value) ? clamp(value, ...R.geneBounds) : R.geneMean[0]];
    }));
    const location = { region: profile.region, district: profile.district };
    const s = {
      v: D.meta.saveVersion, ...source, lifeId: String(Date.now()) + "-" + source.seed, elapsed: 0, date: dateAt(0),
      profile: { name, birth: { year: birthYear, month, day }, gender: profile.gender, mbti: profile.mbti, genes, family: family.id },
      location: { ...location }, homeOrigin: { ...location }, home: { type: "family" }, property: null, car: null,
      cash: 0, debt: 0, ledger: {}, priorLedger: {}, trends: [],
      market: { house: E.market.initial, regime: "steady",
        securities: Object.fromEntries(E.market.securities.map(row => [row.id, E.market.initial])) },
      holdings: {}, stats: { ...R.initialStats },
      skills: Object.fromEntries(Object.keys(D.genes).filter(key => key !== "height").map(key => [key, R.skillsStart])),
      identity: null, track: Q.defaultTrack, career: { path: Q.careerDefault, credentials: [], enrollment: null, job: null, unemployment: null },
      offers: [], applied: [], actions: R.actions, partTimeDone: false, activitiesUsed: {},
      people: [], personSeq: 0, teacher: null, partner: null, childDue: null,
      civic: 0, votes: 0, policy: null, pensionPaid: 0, pensionMonths: 0,
      monthsWorked: 0, choiceCount: 0, logSeq: 0, history: [], memories: [], decisions: [],
      flags: {}, lastOffered: {}, queue: [], monthProgress: 0, storyStep: 0, dead: false,
      namingVersion: N.version, automation: { enabled: false, items: [], last: null }
    };
    for (const [index, row] of R.initialRelationships.entries()) {
      const age = row.age === "grandparent" ? F.grandparentAge : F.parentAge[index];
      contact(s, row.role, { age });
    }
    teacher(s);
    monthlyIncome(s);
    monthlyBills(s);
    log(s, "school", T.life.started, fill(T.life.startedDetail, { place: placeText(s.location) }));
    return s;
  }

  function personality(s) {
    return D.mbti[s.profile.mbti];
  }

  function matches(s, tags = []) {
    const trait = personality(s);
    return tags.reduce((total, tag) => total + Number(trait.fit.includes(tag)) - Number(trait.strain.includes(tag)), 0);
  }

  function nextStats(s, changes, tags, current = s.stats) {
    const deltas = { ...changes };
    const fit = tags?.length ? matches(s, tags) : 0;
    if (fit) {
      deltas.stress = (deltas.stress ?? 0) - fit * R.traitStress;
      deltas.happiness = (deltas.happiness ?? 0) + fit * R.traitHappiness;
    }
    const stats = { ...current };
    for (const [key, amount] of entries(deltas)) stats[key] = maxStat(current[key] + amount);
    return stats;
  }

  function adjustStats(s, changes, tags) {
    s.stats = nextStats(s, changes, tags);
  }

  function nextSkill(s, key, amount, current = s.skills[key]) {
    const nature = (s.profile.genes[key] / R.statMax - 0.5) * R.skillGainGene;
    const style = (personality(s).skills[key] ?? 0) * R.skillGainTrait;
    return maxStat(current + amount * (1 + nature + style));
  }

  function learn(s, key, amount) {
    s.skills[key] = nextSkill(s, key, amount);
  }

  function practiceEffects(s, effects) {
    const practice = entries(effects.skills ?? {});
    const identity = effects.identity ?? s.identity;
    const enrollment = s.career.enrollment;
    const job = findId(D.jobs, s.career.job?.id);
    if (effects.identityPractice && identity) practice.push([identity, R.practice]);
    if (effects.trackPractice) {
      for (const key of Q.trackSkills[effects.track ?? s.track]) practice.push([key, R.practice]);
    }
    if (effects.majorPractice && enrollment) practice.push([majorSkill(s, enrollment.id), R.practice]);
    if (effects.jobPractice && job) practice.push([job.skill, R.practice]);
    return practice;
  }

  const copyMeters = s => ({ stats: { ...s.stats }, skills: { ...s.skills } });

  function meterChanges(before, after) {
    const changes = [];
    for (const type of ["stats", "skills"]) {
      for (const [key, value] of entries(after[type])) {
        const delta = value - before[type][key];
        if (delta) changes.push({ type, key, delta });
      }
    }
    return changes;
  }

  function effectChanges(s, effects = {}, tags) {
    const before = copyMeters(s);
    let stats = nextStats(s, effects.stats, tags);
    const skills = { ...s.skills };
    for (const [key, amount] of practiceEffects(s, effects)) skills[key] = nextSkill(s, key, amount, skills[key]);
    if (effects.grandchild) stats = nextStats(s, R.grandchildStats, undefined, stats);
    return meterChanges(before, { stats, skills });
  }

  function height(s) {
    const g = R.growth;
    const fraction = clamp((ageOf(s).full - g.baseAge) / (g.heightAge - g.baseAge), 0, 1);
    const adultHeight = g.heightAdult + (s.profile.genes.height - R.statMax / 2) * g.heightSpan +
      (g.gender[s.profile.gender] ?? 0);
    return g.heightChild + (adultHeight - g.heightChild) * fraction;
  }

  function flow(s, id, signed) {
    const amount = Math.round(signed);
    if (!amount) return;
    const next = s.cash + amount;
    if (next < 0) s.debt -= next;
    s.cash = Math.max(0, next);
    s.ledger[id] = (s.ledger[id] ?? 0) + amount;
  }

  const receive = (s, id, amount) => flow(s, id, Math.abs(amount));
  const bill = (s, id, amount) => flow(s, id, -Math.abs(amount));
  const ledgerTotals = (ledger = {}) => Object.values(ledger).reduce((total, value) => {
    total[value >= 0 ? "income" : "expense"] += Math.abs(value);
    total.net += value;
    return total;
  }, { income: 0, expense: 0, net: 0 });

  function updateMarket(s) {
    const m = E.market;
    if (random(s) < m.regimeChance) s.market.regime = pick(s, Object.keys(m.regimes));
    const trend = m.trend + m.regimes[s.market.regime].trend;
    const shock = random(s) < m.shockChance ? between(s, m.shock) : 0;
    for (const asset of m.securities) {
      const change = trend + (random(s) - 0.5) * asset.volatility + shock;
      s.market.securities[asset.id] = clamp(s.market.securities[asset.id] * (1 + change), m.indexFloor, m.indexCeiling);
    }
    const propertyChange = (random(s) - 0.5) * m.houseMovement + m.houseTrend + trend * E.market.houseRegimeWeight;
    s.market.house = clamp(s.market.house * (1 + propertyChange), m.houseFloor, m.houseCeiling);
  }

  function homeValue(s, home) {
    return home?.paidPrice ? Math.round(home.paidPrice * (s.market.house / home.index)) : 0;
  }

  function vehicleValue(s) {
    const model = findId(E.cars, s.car?.model);
    if (!model) return 0;
    const fraction = Math.max(E.carMinValue, (1 - model.depreciation) ** (s.elapsed - s.car.since));
    return Math.round(model.price * fraction * E.carSaleRate);
  }

  const stockValue = (s, id) => Math.round((s.holdings[id]?.units ?? 0) * s.market.securities[id]);

  function wealth(s) {
    const stocks = E.market.securities.reduce((total, asset) => total + stockValue(s, asset.id), 0);
    const deposits = s.home.deposit ?? 0;
    const mortgage = s.home.loan ?? 0;
    const homes = homeValue(s, s.home) + homeValue(s, s.property);
    const car = vehicleValue(s);
    const debt = s.debt + mortgage;
    const assets = s.cash + stocks + deposits + homes + car;
    return { stocks, deposits, homes, car, debt, assets, net: assets - debt };
  }

  function areaFactor(region, district) {
    const row = D.regions[region];
    const name = row.amendment?.renames[district] ?? district;
    return row.prices?.[district] ?? row.prices?.[name] ?? (district.endsWith("군") ? E.housing.countyFactor : 1);
  }

  function homeExit(s) {
    if (s.home.type === "rent") return s.home.deposit;
    if (s.home.type === "owned") return Math.round(homeValue(s, s.home) * (1 - E.housing.saleFee)) - s.home.loan;
    return 0;
  }

  function salary(s, id = s.career.job?.id, tenure = s.career.job?.months ?? 0, raise = s.career.job?.raise ?? 0) {
    const row = findId(D.jobs, id);
    if (!row) return 0;
    const rise = Math.min(H.maxRaise, Math.floor(tenure / H.monthsPerYear) * H.raisePerYear + raise);
    const monthly = row.salary * D.regions[s.location.region].wage * (1 + rise);
    return Math.max(E.wageHour * E.wageHoursFull, roundMoney(monthly));
  }

  function pensionIncome(s) {
    if (ageOf(s).full < C.pensionAge || s.pensionMonths < C.pensionMonths) return 0;
    const p = E.pensionBenefit;
    const equivalent = s.pensionPaid / s.pensionMonths / E.pension;
    return Math.min(p.ceiling, p.base + s.pensionPaid * p.contribution + equivalent * p.incomeFactor);
  }

  function homeQuote(s, location, id, type) {
    const plan = findId(E.homes, id);
    if (type === "family") {
      return { type, location: { ...s.homeOrigin }, total: E.housing.moveCost, available: s.cash + homeExit(s),
        permitted: adult(s) && s.home.type !== "family" && parents(s).length > 0 };
    }
    if (!plan || !districts(location.region, s.date).includes(location.district)) return null;
    const region = D.regions[location.region];
    const factor = areaFactor(location.region, location.district);
    const localRent = (region.cost + region.house) / 2 * factor * (s.market.house / E.market.initial) ** E.housing.rentIndexWeight;
    const rent = roundMoney(plan.lease * localRent);
    const deposit = roundMoney(plan.deposit * localRent);
    const price = roundMoney(plan.price * region.house * factor * s.market.house / E.market.initial);
    const fee = Math.round(price * E.housing.transaction);
    const care = roundMoney(plan.care * region.cost);
    const canExit = type !== "property";
    const available = s.cash + (canExit ? homeExit(s) : 0);
    const annual = E.housing.mortgageApr;
    const interest = annual / C.months;
    const months = E.housing.mortgageYears * C.months;
    const rateFactor = interest / (1 - (1 + interest) ** -months);
    const repaymentCapacity = Math.max(0, (salary(s) + pensionIncome(s)) * E.housing.maxDebtIncome - s.debt * E.consumerDebtRate / C.months);
    const cashForPurchase = Math.max(0, available - fee - E.housing.moveCost);
    const maxLoan = Math.min(price * (1 - E.housing.minDown), repaymentCapacity / rateFactor);
    const loan = type === "owned" ? Math.round(clamp(price - cashForPurchase, 0, Math.floor(maxLoan))) : 0;
    const payment = Math.round(loan * rateFactor);
    const total = type === "rent" ? deposit + E.housing.moveCost :
      price - loan + fee + (canExit ? E.housing.moveCost : 0);
    return { type, id, plan, location: { ...location }, available, rent, deposit, price, fee, care, loan, payment, total,
      permitted: adult(s) && (type !== "property" || !s.property) };
  }

  function move(s, location, id, type) {
    if (s.dead || !["family", "rent", "owned", "property"].includes(type)) return false;
    const quote = homeQuote(s, location, id, type);
    if (!quote?.permitted || quote.total > quote.available) return false;
    if (type === "property") {
      bill(s, "propertyPurchase", quote.total);
      s.property = { id, location: quote.location, paidPrice: quote.price, index: s.market.house };
      log(s, "money", T.finances.propertyBought, placeText(quote.location), true);
      return true;
    }
    const proceeds = homeExit(s);
    if (proceeds) flow(s, s.home.type === "rent" ? "depositReturn" : "homeSale", proceeds);
    bill(s, "moving", E.housing.moveCost);
    if (type === "rent") {
      bill(s, "deposit", quote.deposit);
      s.home = { type, id, deposit: quote.deposit, rent: quote.rent };
    } else if (type === "owned") {
      bill(s, "homePurchase", quote.price - quote.loan + quote.fee);
      s.home = { type, id, paidPrice: quote.price, index: s.market.house, loan: quote.loan, payment: quote.payment };
    } else {
      s.home = { type };
    }
    s.location = { ...quote.location };
    log(s, "money", T.finances.houseMove, fill(T.finances.houseMoveDetail, {
      place: placeText(s.location), home: { family: T.finances.parentHome, rent: T.finances.rent, owned: T.finances.homeOwned }[type]
    }), true);
    return true;
  }

  function sellProperty(s) {
    if (s.dead || !s.property) return false;
    receive(s, "propertySale", homeValue(s, s.property) * (1 - E.housing.saleFee));
    log(s, "money", T.finances.propertySold, placeText(s.property.location), true);
    s.property = null;
    return true;
  }

  function carCost(model) {
    return model.fuel + model.insurance + model.tax / C.months + model.care;
  }

  function buyCar(s, id) {
    const model = findId(E.cars, id);
    if (!model || s.dead || !adult(s)) return false;
    const price = Math.round(model.price * (1 + E.carTax));
    if (price > s.cash + vehicleValue(s)) return false;
    if (s.car) sellCar(s);
    bill(s, "carPurchase", price);
    s.car = { model: id, since: s.elapsed };
    log(s, "money", T.finances.carBought, model.label, !s.flags.car);
    s.flags.car = true;
    return true;
  }

  function sellCar(s) {
    if (s.dead || !s.car) return false;
    receive(s, "carSale", vehicleValue(s));
    s.car = null;
    log(s, "money", T.finances.carSold);
    return true;
  }

  function trade(s, id, amount) {
    const asset = findId(E.market.securities, id);
    if (!asset || s.dead || !adult(s)) return false;
    const current = s.holdings[id];
    if (amount === null) {
      if (!current) return false;
      const proceeds = stockValue(s, id) * (1 - E.market.fee);
      const tax = Math.max(0, proceeds - current.basis) * (asset.gainTax ?? 0);
      receive(s, "stockSale", proceeds - tax);
      delete s.holdings[id];
      log(s, "money", fill(T.finances.sellTrade, { asset: asset.label }));
      return true;
    }
    if (!Number.isSafeInteger(amount) || amount < E.market.minBuy || amount > s.cash) return false;
    const units = amount * (1 - E.market.fee) / s.market.securities[id];
    s.holdings[id] = { units: (current?.units ?? 0) + units, basis: (current?.basis ?? 0) + amount };
    bill(s, "stockPurchase", amount);
    log(s, "money", fill(T.finances.buyTrade, { asset: asset.label }));
    return true;
  }

  function tiered(amount, bands) {
    let lower = 0;
    let total = 0;
    for (const [max, rate] of bands) {
      const upper = Math.min(max ?? amount, amount);
      total += Math.max(0, upper - lower) * rate;
      if (upper >= amount) break;
      lower = upper;
    }
    return total;
  }

  function payroll(s, gross) {
    const pension = ageOf(s).full < C.retireAge ? Math.min(gross, E.pensionCeiling) * E.pension : 0;
    const health = gross * E.health;
    const longTerm = health * E.longTerm;
    const employment = gross * E.employment;
    const annual = gross * C.months;
    const base = Math.max(0, annual - tiered(annual, E.earnedDeduction) - E.personalDeduction -
      (pension + health + longTerm + employment) * C.months);
    const incomeTax = tiered(base, E.incomeBrackets) * (1 - E.earnedCredit) * (1 + E.taxLocal) / C.months;
    return { nationalPension: pension, healthInsurance: health, longTerm, employment, incomeTax };
  }

  function registerPension(s, amount) {
    if (!amount) return;
    s.pensionPaid += Math.round(amount);
    s.pensionMonths++;
  }

  function currentPolicy(s) {
    return s.policy?.until > s.elapsed && s.policy.region === s.location.region ?
      R.civic.policies[s.policy.id] : null;
  }

  function policyFactor(s, kind) {
    const active = currentPolicy(s);
    return active?.expense === kind ? active.factor : 1;
  }

  function closingMoney(s) {
    s.priorLedger = { ...s.ledger };
    s.trends.push({ month: s.elapsed, cash: s.cash, wealth: wealth(s).net, ...ledgerTotals(s.ledger), stats: { ...s.stats } });
    if (s.trends.length > R.trendLimit) s.trends.shift();
    s.ledger = {};
  }

  function monthlyIncome(s) {
    const family = findId(R.families, s.profile.family);
    const age = ageOf(s);
    const job = s.career.job;
    const school = schoolAt(s.elapsed);
    if (school) {
      const budget = E.schoolBudget[school.id];
      receive(s, "allowance", budget.allowanceByFamily?.[family.id] ?? family.allowance * budget.allowance);
    } else if (!job && age.full < C.majority + R.adultSupportEnd && s.career.path !== "freelance" && parents(s).length) {
      receive(s, "familySupport", family.support);
    }
    if (job) {
      const gross = salary(s);
      const taxes = payroll(s, gross);
      receive(s, "labor", gross);
      for (const [id, amount] of entries(taxes)) bill(s, id, amount);
      registerPension(s, taxes.nationalPension);
      s.monthsWorked++;
    }
    if (s.career.path === "freelance") {
      const f = D.freelance;
      const skill = Math.max(...Object.values(s.skills));
      const gross = (f.income + skill * f.gainPerSkill) * D.regions[s.location.region].wage * (1 + (random(s) - 0.5) * f.variation);
      receive(s, "freelance", gross);
      bill(s, "business", gross * f.businessCost);
      bill(s, "healthInsurance", gross * f.health);
      const pension = age.full < C.retireAge ? Math.min(gross, E.pensionCeiling) * f.pension : 0;
      bill(s, "nationalPension", pension);
      registerPension(s, pension / R.selfPensionShare);
      bill(s, "incomeTax", payroll(s, gross * (1 - f.businessCost)).incomeTax);
      s.monthsWorked++;
    }
    const benefit = s.career.unemployment;
    if (benefit && !job && s.career.path !== "freelance") {
      receive(s, "unemployment", benefit.amount);
      if (--benefit.months <= 0) s.career.unemployment = null;
    }
    if (isMarried(s)) receive(s, "partner", family.support + salary(s, E.partnerJob, 0, 0) * F.partnerShare);
    for (const child of kids(s)) {
      if (ageOf(s, child).full < E.dependents.assistanceUntil) receive(s, "childSupport", E.dependents.assistance);
    }
    receive(s, "pensionIncome", pensionIncome(s));
    if (adult(s) && s.cash >= E.savingsMin) receive(s, "savings", s.cash * E.savingsRate / C.months * (1 - E.withholding));
    if (s.property && s.date.month !== E.housing.vacancyMonth) {
      receive(s, "rentalIncome", homeValue(s, s.property) * E.housing.investmentApr / C.months * (1 - E.withholding));
    }
    if (E.market.quarter.includes(s.date.month)) {
      for (const asset of E.market.securities) {
        receive(s, "dividend", stockValue(s, asset.id) * asset.yield / E.market.quarter.length * (1 - E.withholding));
      }
    }
  }

  function monthlyBills(s) {
    const base = E.living;
    const region = D.regions[s.location.region];
    const familyHome = s.home.type === "family";
    const school = schoolAt(s.elapsed);
    const winter = C.winter.includes(s.date.month);
    const summer = C.summer.includes(s.date.month);
    if (school) {
      const budget = E.schoolBudget;
      const stage = budget[school.id];
      const transit = stage.transit * region.cost;
      const supplies = stage.supplies * region.cost * (C.terms.includes(s.date.month) ? budget.termSupplyFactor : 1);
      const share = stage.pocketShare ?? budget.pocketShare;
      const portion = Math.min(1, (s.ledger.allowance ?? 0) * share / (transit + supplies));
      bill(s, "transit", transit * portion);
      bill(s, "schoolSupplies", supplies * portion);
    } else {
      const car = findId(E.cars, s.car?.model);
      bill(s, "transit", base.transit * region.cost * (car ? E.carTransit : 1) * policyFactor(s, "transit"));
      bill(s, "telecom", base.telecom);
      bill(s, "leisure", base.leisure * region.cost * (familyHome ? E.housing.familyLeisure : 1) * policyFactor(s, "leisure"));
      if (familyHome) {
        const income = (s.ledger.labor ?? 0) + (s.ledger.freelance ?? 0) + (s.ledger.pensionIncome ?? 0);
        if (income > E.householdContributionIncome) bill(s, "homeShare", base.homeShare * region.cost);
      } else {
        const plan = findId(E.homes, s.home.id);
        const climate = winter ? E.dependents.inflationWinter : summer ? E.dependents.inflationSummer : 1;
        bill(s, "food", base.food * region.cost * (isMarried(s) ? E.housing.coupleFood : 1));
        bill(s, "utilities", base.utilities * region.cost * climate * plan.utilities);
        bill(s, "maintenance", plan.care * region.cost);
        if (s.home.type === "rent") bill(s, "rent", s.home.rent);
        if (s.home.type === "owned") {
          bill(s, "homeTax", homeValue(s, s.home) * E.housing.homeTax / C.months);
          if (s.home.loan > 0) {
            const interest = s.home.loan * E.housing.mortgageApr / C.months;
            const payment = Math.min(s.home.loan + interest, s.home.payment);
            bill(s, "mortgage", payment);
            s.home.loan = Math.max(0, s.home.loan + interest - payment);
          }
        }
      }
      if (adult(s) && !s.career.job && s.career.path !== "freelance" && (!familyHome || ageOf(s).full >= E.dependentHealthUntil)) {
        bill(s, "healthInsurance", base.independentHealth * region.cost);
      }
      if (adult(s)) {
        const healthFactor = s.stats.health < R.mortality.lowHealth ? E.healthcareLowFactor : 1;
        bill(s, "healthcare", base.healthcare * region.cost * healthFactor);
      }
      if (car) {
        bill(s, "carFuel", car.fuel);
        bill(s, "carInsurance", car.insurance);
        bill(s, "carTax", car.tax / C.months);
        bill(s, "carCare", car.care);
      }
      const dependents = kids(s).filter(person => !person.independent).length;
      bill(s, "children", dependents * E.dependents.child * region.cost *
        (isMarried(s) ? E.dependents.familyShareChild : E.dependents.singleParent) * policyFactor(s, "children"));
    }
    if (s.property) {
      bill(s, "homeTax", homeValue(s, s.property) * E.housing.homeTax / C.months);
      bill(s, "maintenance", findId(E.homes, s.property.id).care * E.housing.landlordCare);
    }
  }

  function settleDebt(s, openingDebt) {
    if (openingDebt > 0) bill(s, "debtInterest", openingDebt * E.consumerDebtRate / C.months);
    if (s.debt > 0 && s.cash > 0) {
      const payment = Math.min(s.debt, Math.round(s.cash * E.repayShare));
      bill(s, "debtPayment", payment);
      s.debt -= payment;
    }
  }

  function welfare(s) {
    if (!adult(s) || s.home.type === "family") return;
    const w = E.welfare;
    const value = wealth(s);
    if (s.cash + value.stocks > w.liquidLimit || value.homes - (s.home.loan ?? 0) > w.equityLimit) return;
    const dependents = kids(s).filter(person => living(person) && !person.independent).length;
    const household = 1 + Number(isMarried(s)) + dependents;
    const threshold = w.thresholds[Math.min(household, w.thresholds.length) - 1];
    const gross = (s.ledger.labor ?? 0) + (s.ledger.freelance ?? 0);
    const other = (s.ledger.pensionIncome ?? 0) + (s.ledger.unemployment ?? 0) + (s.ledger.partner ?? 0) +
      (s.ledger.familySupport ?? 0) + (s.ledger.rentalIncome ?? 0) + (s.ledger.dividend ?? 0);
    if (gross * w.earningsFactor + other < threshold) {
      receive(s, "welfare", threshold - gross * w.earningsFactor - other);
    }
  }

  function majorSkill(s, id) {
    const major = Q.majors[id];
    return [major.skill, ...(major.alternatives ?? [])].sort((a, b) => s.skills[b] - s.skills[a])[0];
  }

  function majorReady(s, id) {
    const major = Q.majors[id];
    const score = s.skills[majorSkill(s, id)] + s.skills.study * Q.admissionStudyWeight;
    return score >= major.threshold;
  }

  function bestMajor(s) {
    const majors = Object.keys(Q.majors).filter(id => id !== "vocational" && majorReady(s, id));
    return majors.sort((a, b) => {
      const advantage = id => s.skills[majorSkill(s, id)] + (majorSkill(s, id) === s.identity ? Q.identityAdvantage : 0);
      return advantage(b) - advantage(a);
    })[0] ?? null;
  }

  function tuition(s, id) {
    const family = findId(R.families, s.profile.family);
    const scholarship = Q.scholarship;
    const rate = s.skills[majorSkill(s, id)] >= scholarship.strong || s.skills.study >= scholarship.strong ?
      scholarship.strongRate : family.id === "modest" ? scholarship.assisted : scholarship.standard;
    return Math.round(Q.majors[id].tuition * (1 - rate));
  }

  function transitionPending(s) {
    const event = findId(D.events, Q.transitionEvent);
    return s.elapsed === event.at && (s.lastOffered[event.id] !== s.elapsed || s.queue.some(offer => offer.id === event.id));
  }

  function enrollmentLock(s, id) {
    if (transitionPending(s)) return T.life.pendingHint;
    if (s.dead || schoolAt(s.elapsed) || !Q.majors[id] || s.career.enrollment || ageOf(s).full > Q.collegeMaximumAge ||
        !Q.entryMonths.includes(s.date.month)) return T.career.educationWait;
    return !majorReady(s, id) ? T.career.betterQualifications : "";
  }

  function enroll(s, id) {
    const choice = id === "best" ? bestMajor(s) : id;
    if (enrollmentLock(s, choice)) return false;
    if (s.career.job) endWork(s, "study");
    const months = Q.majors[choice].years * C.months;
    s.career.enrollment = { id: choice, start: s.elapsed, ends: s.elapsed + months };
    s.career.path = choice === "vocational" ? "vocational" : "college";
    s.career.unemployment = null;
    bill(s, "tuition", tuition(s, choice));
    log(s, "career", T.career.enrolled, fill(T.career.enrolledDetail, { major: Q.majors[choice].label }), true);
    return true;
  }

  function advanceEducation(s) {
    const current = s.career.enrollment;
    if (!current) return;
    if (s.elapsed >= current.ends) {
      if (!s.career.credentials.includes(current.id)) s.career.credentials.push(current.id);
      s.career.enrollment = null;
      s.career.path = "search";
      log(s, "career", T.career.graduation, fill(T.career.graduationDetail, { major: Q.majors[current.id].label }), true);
      return;
    }
    if (C.terms.includes(s.date.month)) bill(s, "tuition", tuition(s, current.id));
    learn(s, majorSkill(s, current.id), Q.studyMonthly);
  }

  function jobQualified(s, job) {
    return s.skills[job.skill] >= job.threshold ||
      (job.education?.some(id => s.career.credentials.includes(id)) && s.skills[job.skill] >= job.threshold * H.educationReduction);
  }

  const referralJobs = s => D.jobs.filter(job => job.id !== s.career.job?.id && jobQualified(s, job));
  const referralFor = s => s.career.referral?.until > s.elapsed ? s.career.referral.id : null;

  function referJob(s) {
    const listing = pick(s, referralJobs(s));
    if (!listing) return;
    s.career.referral = { id: listing.id, until: s.elapsed + H.referralMonths };
    s.offers = [listing.id, ...s.offers.filter(id => id !== listing.id)].slice(0, R.maxOffers);
    s.applied = s.applied.filter(id => id !== listing.id);
  }

  function jobLock(s, id) {
    if (transitionPending(s)) return T.life.pendingHint;
    const row = findId(D.jobs, id);
    if (!row || s.dead || schoolAt(s.elapsed) || !s.offers.includes(id) || s.career.enrollment) return T.common.notAvailable;
    if (s.applied.includes(id)) return T.career.applied;
    if (s.career.job?.id === id) return T.career.currentJob;
    if (!jobQualified(s, row)) return T.career.betterQualifications;
    return "";
  }

  function jobOffers(s) {
    s.applied = [];
    if (schoolAt(s.elapsed)) return;
    const candidates = D.jobs.filter(job => job.id !== s.career.job?.id);
    const available = candidates.filter(job => jobQualified(s, job));
    const referred = available.find(job => job.id === referralFor(s));
    s.offers = referred ? [referred.id] : available.length ? [pick(s, available).id] : [];
    if (s.elapsed <= C.stages.reduce((sum, row) => sum + row.years * C.months, 0) + R.firstOfferMonths &&
        !s.offers.includes(E.partnerJob)) s.offers.push(E.partnerJob);
    while (s.offers.length < Math.min(candidates.length, R.maxOffers)) {
      const row = pick(s, candidates.filter(job => !s.offers.includes(job.id)));
      s.offers.push(row.id);
    }
  }

  function hire(s, id) {
    if (jobLock(s, id)) return false;
    const row = findId(D.jobs, id);
    s.applied.push(id);
    const chance = H.chanceBase + (s.skills[row.skill] - row.threshold) * H.skillWeight +
      Math.min(s.monthsWorked / C.months, H.experienceCap) * H.experienceWeight +
      (D.regions[s.location.region].jobs - 1) * H.regionWeight + matches(s, row.tags) * H.traitWeight +
      (referralFor(s) === id ? H.referralBonus : 0);
    if (random(s) > clamp(chance, H.chanceFloor, H.chanceCeiling)) {
      log(s, "career", T.career.failed, fill(T.career.failedDetail, { job: row.label }));
      return "rejected";
    }
    if (s.career.job) endWork(s, "switch");
    const first = !s.flags.job;
    s.career.job = { id, months: 0, raise: 0 };
    s.career.path = "work";
    s.career.unemployment = null;
    s.flags.job = true;
    log(s, "career", T.career.hired, fill(T.career.hiredDetail, { job: row.label }), first || s.monthsWorked >= H.promotionMonths);
    return "hired";
  }

  function endWork(s, reason) {
    const job = s.career.job;
    if (job) {
      const row = findId(D.jobs, job.id);
      const gross = salary(s);
      if (job.months >= H.severanceMinMonths) receive(s, "severance", gross * job.months / C.months * H.severancePerYear);
      if (reason === "layoff" && job.months >= E.unemployment.minMonths) {
        s.career.unemployment = { months: E.unemployment.months, amount: Math.min(gross * E.unemployment.rate, E.unemployment.cap) };
      }
      s.career.job = null;
      log(s, "career", T.career.quitLog, fill(T.career.quitDetail, { job: row.label }), reason === "layoff");
    }
    s.career.path = "search";
  }

  function careerAction(s, kind) {
    if (s.dead || schoolAt(s.elapsed) || s.career.enrollment || transitionPending(s)) return false;
    if (kind === "quit" && s.career.job) {
      endWork(s, kind);
    } else if (kind === "freelance" && s.career.path !== "freelance") {
      endWork(s, kind);
      s.career.path = "freelance";
      s.career.unemployment = null;
      log(s, "career", T.career.freelanceLog, T.career.freelanceDetail, true);
    } else if (kind === "retire" && s.career.path !== "retired" && ageOf(s).full >= C.retireAge) {
      endWork(s, kind);
      s.career.path = "retired";
      s.career.unemployment = null;
      log(s, "retire", T.career.retireLog, T.career.retireDetail, true);
    } else {
      return false;
    }
    return true;
  }

  function affinity(s, person, amount) {
    if (!living(person)) return;
    person.affinity = clamp(person.affinity + amount, F.min, F.max);
    if (amount > 0) person.touched = s.elapsed;
  }

  function meet(s, role = "friend") {
    const school = schoolAt(s.elapsed);
    const existing = friends(s);
    const recent = existing.findLast(person => s.elapsed - person.since < F.meetInterval);
    if (existing.length && (recent || s.people.length >= F.maxPeople || random(s) >= F.meetChance)) {
      const person = recent ?? pick(s, existing);
      affinity(s, person, F.meetAffinity);
      return person;
    }
    const person = contact(s, role, { peer: Boolean(school), adult: !school && adult(s) });
    log(s, "friend", fill(T.life.meet, personText(person)));
    return person;
  }

  function canDate(s, person, threshold = F.datingMin) {
    return !s.partner && living(person) && ["friend", "interest", "ex"].includes(person.role) &&
      ageOf(s).full >= C.datingAge && ageOf(s, person).full >= C.datingAge && person.affinity >= threshold &&
      ((adult(s) && ageOf(s, person).full >= C.majority) || (!adult(s) && Math.abs(ageOf(s, person).year - ageOf(s).year) <= F.teenGap));
  }

  function datePerson(s, person, threshold) {
    if (!canDate(s, person, threshold)) return false;
    const context = personText(person);
    s.partner = person.id;
    person.role = "partner";
    person.touched = s.elapsed;
    log(s, "romance", T.relations.dating, fill(T.relations.datingDetail, context), true);
    return true;
  }

  function canMarry(s, person = partnerOf(s)) {
    return living(person) && s.partner === person.id && !isMarried(s) && adult(s) &&
      ageOf(s, person).full >= C.majority && person.affinity >= F.marriageMin;
  }

  function marry(s, person) {
    if (!canMarry(s, person)) return false;
    const context = personText(person);
    person.role = "spouse";
    log(s, "romance", T.relations.married, fill(T.relations.marriedDetail, context), true);
    return true;
  }

  function separate(s, person) {
    if (!living(person) || s.partner !== person.id) return false;
    const context = personText(person);
    s.partner = null;
    person.role = "ex";
    person.affinity = Math.max(F.min, Math.min(person.affinity, F.active));
    log(s, "romance", T.relations.separated, fill(T.relations.separatedDetail, context), true);
    return true;
  }

  function planChild(s) {
    if (!canPlanChild(s)) return false;
    s.childDue = s.elapsed + C.birthMonths;
    log(s, "family", T.relations.childPlanLog);
    return true;
  }

  function birth(s, parent) {
    const isGrandchild = Boolean(parent);
    const surname = surnameOf(parent?.name ?? s.profile.name);
    const person = contact(s, isGrandchild ? "grandchild" : "child", {
      age: 0, birth: { ...s.date }, surname, affinity: F.family
    });
    if (parent) parent.hasChild = true;
    const detail = isGrandchild ? T.relations.grandchildDetail : T.relations.bornDetail;
    log(s, "family", isGrandchild ? T.relations.grandchild : T.relations.born, fill(detail, personText(person)), true);
    adjustStats(s, isGrandchild ? R.grandchildStats : R.birthStats);
  }

  function inheritIfNeeded(s) {
    if (s.home.type !== "family" || parents(s).length) return;
    const plan = E.homes[0];
    const quote = homeQuote(s, s.location, plan.id, "owned");
    bill(s, "homePurchase", quote.fee * E.housing.inheritanceFee);
    s.home = { type: "owned", id: plan.id, paidPrice: quote.price, index: s.market.house, loan: 0, payment: 0 };
    log(s, "family", T.finances.inherited, T.finances.inheritedDetail, true);
  }

  function advancePeople(s) {
    const active = partnerOf(s);
    for (const person of s.people) {
      if (!living(person)) continue;
      const age = ageOf(s, person).full;
      if (age >= person.lifespan) {
        person.dead = true;
        person.died = s.elapsed;
        if (active === person) s.partner = null;
        if (active === person || familyRoles.includes(person.role)) {
          adjustStats(s, R.griefStats);
          log(s, "family", fill(T.relations.loss, personText(person)), T.relations.lossDetail, true);
        }
        continue;
      }
      if (s.elapsed - person.touched >= F.absenceMonths && !familyRoles.includes(person.role)) {
        affinity(s, person, person === active ? -F.partnerFade : -F.fade);
      }
    }
    if (living(active) && active.affinity < F.fallout && active.role !== "spouse") separate(s, active);
    if (s.childDue !== null && s.elapsed >= s.childDue) {
      birth(s);
      s.childDue = null;
    }
    inheritIfNeeded(s);
  }

  function electionNow(s) {
    return C.elections.find(row => s.date.year >= row.year && (s.date.year - row.year) % row.cycle === 0 && s.date.month === row.month);
  }

  function nextElection(s) {
    const options = C.elections.map(row => {
      const cycles = Math.max(0, Math.ceil((s.date.year - row.year) / row.cycle));
      let year = row.year + cycles * row.cycle;
      if (year === s.date.year && row.month < s.date.month) year += row.cycle;
      return { ...row, year };
    });
    return options.sort((a, b) => toMonth(a) - toMonth(b))[0];
  }

  function conditions(s, rule = {}) {
    return [
      ...entries(rule.statMin ?? {}).map(([key, limit]) => ({ type: "stats", key, limit, atLeast: true, value: s.stats[key] })),
      ...entries(rule.statMax ?? {}).map(([key, limit]) => ({ type: "stats", key, limit, atLeast: false, value: s.stats[key] })),
      ...entries(rule.skillMin ?? {}).map(([key, limit]) => ({ type: "skills", key, limit, atLeast: true, value: s.skills[key] }))
    ].map(test => ({ ...test, met: test.atLeast ? test.value >= test.limit : test.value <= test.limit }));
  }

  function eligible(s, rule = {}, checkMeters = true) {
    const age = ageOf(s);
    const school = schoolAt(s.elapsed);
    const partner = partnerOf(s);
    if (rule.school && !rule.school.includes(school?.id)) return false;
    if (rule.gradeMin && (school?.grade ?? 0) < rule.gradeMin) return false;
    if (rule.gradeMax && (!school || school.grade > rule.gradeMax)) return false;
    if (rule.schoolFinished && school) return false;
    if (rule.notEnrolled && s.career.enrollment) return false;
    if (rule.adult && !adult(s)) return false;
    if (rule.ageMin && age.year < rule.ageMin || rule.maxAge && age.year > rule.maxAge) return false;
    if (rule.fullMin && age.full < rule.fullMin || rule.fullMax && age.full > rule.fullMax) return false;
    if (rule.months && !rule.months.includes(s.date.month)) return false;
    if (rule.noFlags?.some(flag => s.flags[flag])) return false;
    if (rule.flags?.some(flag => !s.flags[flag])) return false;
    if (rule.career && !rule.career.includes(s.career.path)) return false;
    if (rule.jobMonthsMin && (s.career.job?.months ?? 0) < rule.jobMonthsMin) return false;
    if (rule.hasPartner !== undefined && Boolean(partner) !== rule.hasPartner) return false;
    if (rule.partnerMin && (partner?.affinity ?? 0) < rule.partnerMin) return false;
    if (rule.partnerMax && (!partner || partner.affinity > rule.partnerMax)) return false;
    if (rule.married !== undefined && isMarried(s) !== rule.married) return false;
    if (rule.hasFriends && !friends(s).length) return false;
    if (rule.grandparent && !s.people.some(person => person.role === "grandparent" && living(person))) return false;
    if (rule.parentAlive && !parents(s).length) return false;
    if (rule.marriageReady && !canMarry(s)) return false;
    if (rule.canPlanChild && !canPlanChild(s)) return false;
    if (rule.grownChild && !grownChild(s)) return false;
    if (rule.grandchildReady && !grandchildParent(s)) return false;
    if (rule.hasAdultChild && !adultChildren(s).length) return false;
    if (rule.hasYoungChild && !youngChildren(s).length) return false;
    if (rule.hasGrandchild && !grandchildren(s).length) return false;
    if (rule.hasPension && !pensionIncome(s)) return false;
    if (rule.retired !== undefined && (s.career.path === "retired") !== rule.retired) return false;
    if (rule.renting && s.home.type !== "rent") return false;
    if (rule.regime && s.market.regime !== rule.regime) return false;
    if (rule.jobReferralReady && !referralJobs(s).length) return false;
    if (checkMeters && conditions(s, rule).some(test => !test.met)) return false;
    return !rule.collegeReady || Boolean(bestMajor(s));
  }

  function eventPerson(s, context) {
    if (context === "peer") return contact(s, "friend", { peer: true });
    if (context === "interest") {
      const peers = friends(s).filter(person => ageOf(s, person).full >= C.datingAge && !adult(s) &&
        Math.abs(ageOf(s, person).year - ageOf(s).year) <= F.teenGap);
      return peers.sort((a, b) => b.affinity - a.affinity)[0] ?? contact(s, "interest", {
        peer: true, birth: { ...s.profile.birth }
      });
    }
    if (context === "adultInterest") return contact(s, "interest", { adult: true });
    if (context === "partner") return partnerOf(s);
    if (context === "friend") return pick(s, friends(s));
    if (context === "parent") return pick(s, parents(s));
    if (context === "grandparent") return s.people.find(person => living(person) && person.role === "grandparent");
    if (context === "child") return pick(s, youngChildren(s));
    if (context === "adultChild") return pick(s, adultChildren(s));
    if (context === "grandchild") return pick(s, grandchildren(s));
    if (context === "grownChild") return grownChild(s);
    if (context === "grandchildParent") return grandchildParent(s);
    return null;
  }

  function eventAvailable(s, event, checkMeters = true) {
    const previous = s.lastOffered[event.id];
    if (previous !== undefined && (event.auto === "election" ? s.elapsed === previous : !event.repeat || s.elapsed - previous < event.repeat)) {
      return false;
    }
    return eligible(s, event.when, checkMeters);
  }

  function addEvent(s, event, at, election) {
    const person = eventPerson(s, event.context);
    if (event.context && !person) return false;
    s.lastOffered[event.id] = s.elapsed;
    s.queue.push({ id: event.id, person: person?.id ?? null, election: election?.label ?? "", at, causes: conditions(s, event.when) });
    return true;
  }

  function eventsOfferedThisMonth(s) {
    return Object.values(s.lastOffered).filter(month => month === s.elapsed).length;
  }

  function offerAt(s, window) {
    if (eventsOfferedThisMonth(s) >= R.eventTiming.monthlyLimit) return;
    const currentElection = electionNow(s);
    const scheduled = D.events.filter(row => row.at === s.elapsed || row.auto === true || (row.auto === "election" && currentElection));
    const priority = row => row.at === s.elapsed ? 0 : row.auto === "election" ? 1 : 2;
    for (const row of scheduled.sort((a, b) => priority(a) - priority(b))) {
      if (eventAvailable(s, row) && addEvent(s, row, window.at, currentElection)) return;
    }
    const chance = s.elapsed < R.eventTiming.warmupMonths ? window.warmupChance : window.chance;
    if (random(s) >= chance) return;
    const pool = D.events.filter(row => row.weight && eventAvailable(s, row));
    if (!pool.length) return;
    const recentCategory = s.decisions.at(-1)?.category;
    const row = weighted(s, pool, event => {
      const tags = [...new Set(event.choices.flatMap(choice => choice.tags ?? []))];
      return event.weight * (1 + Math.max(0, matches(s, tags)) * R.eventWeightTrait) *
        (s.lastOffered[event.id] === undefined ? R.eventTiming.newWeight : 1) *
        (event.category === recentCategory ? R.eventTiming.sameCategoryWeight : 1) *
        (event.lead ? R.eventTiming.reactiveWeight : 1);
    });
    addEvent(s, row, window.at);
  }

  function progressEvents(s, progress) {
    if (s.dead) return null;
    const pending = nextEvent(s);
    if (pending) return pending;
    const target = clamp(progress, s.monthProgress, 1);
    if (target > s.monthProgress) runAutomation(s);
    while (W[s.storyStep]?.at <= target) {
      const window = W[s.storyStep++];
      offerAt(s, window);
      if (s.queue.length) {
        s.monthProgress = window.at;
        return nextEvent(s);
      }
    }
    s.monthProgress = target;
    return null;
  }

  function eventLeads(s) {
    return D.events.filter(row => row.lead && eventAvailable(s, row, false)).map(row => {
      const tests = conditions(s, row.when);
      const distance = tests.reduce((sum, test) => sum + (test.met ? 0 : Math.abs(test.limit - test.value)), 0);
      return { title: row.title, category: row.category, tests, distance };
    }).filter(lead => lead.distance <= R.eventTiming.leadRange)
      .sort((a, b) => a.distance - b.distance).slice(0, R.ui.eventLeads);
  }

  function nextEvent(s) {
    while (s.queue.length) {
      const offer = s.queue[0];
      const row = findId(D.events, offer.id);
      const person = personById(s, offer.person);
      if (row && eligible(s, row.when, false) && (!offer.person || living(person))) {
        const context = { ...personText(person), track: Q.tracks[s.track], election: offer.election };
        return { row, person, context, at: offer.at, causes: offer.causes ?? [] };
      }
      s.queue.shift();
    }
    return null;
  }

  function mergeMeters(base = {}, modifier = {}) {
    const values = { ...base };
    for (const [key, change] of entries(modifier)) values[key] = (values[key] ?? 0) + change;
    return values;
  }

  function eventChoices(s, row) {
    const type = s.profile.mbti;
    const styles = D.mbtiEventStyles[type];
    const scene = row.personality;
    const personal = ["strength", "weakness"].map(side => {
      const style = styles[side];
      const reaction = scene[side];
      const effects = reaction.effects;
      const result = reaction.result;
      return {
        personality: { type, side },
        label: style.label,
        detail: fill(T.personalityEvents.detail, { action: style.action, result }),
        result, tags: style.tags,
        effects: { ...effects, stats: mergeMeters(effects.stats, style.stats), skills: mergeMeters(effects.skills, style.skills) }
      };
    });
    return [...row.choices, ...personal];
  }

  function choiceLock(s, choice, person) {
    const effects = choice.effects ?? {};
    if (conditions(s, choice.requires).some(test => !test.met)) return T.impact.needs;
    if (!eligible(s, choice.requires)) return choice.requires?.collegeReady ? T.career.betterQualifications : T.common.notAvailable;
    if (choice.cost > s.cash) return T.common.moneyLock;
    if (effects.date && !canDate(s, person, F.min)) return T.relations.datingLock;
    if (effects.marry && !canMarry(s, person)) return T.relations.marriageLock;
    if (effects.planChild && !canPlanChild(s)) return T.common.notAvailable;
    return "";
  }

  function applyEffects(s, effects = {}, tags, person) {
    const job = findId(D.jobs, s.career.job?.id);
    adjustStats(s, effects.stats, tags);
    for (const [key, amount] of practiceEffects(s, effects)) learn(s, key, amount);
    for (const flag of effects.flags ?? []) s.flags[flag] = true;
    if (effects.identity) s.identity = effects.identity;
    if (effects.track) s.track = effects.track;
    if (effects.teacher) affinity(s, personById(s, s.teacher), effects.teacher);
    if (effects.family) {
      for (const relative of s.people.filter(row => familyRoles.includes(row.role))) affinity(s, relative, effects.family);
    }
    if (effects.contact) affinity(s, person, effects.contact);
    if (effects.meet) meet(s, effects.meet);
    if (effects.career) s.career.path = effects.career;
    if (effects.enroll) enroll(s, effects.enroll);
    if (effects.quit === "freelance") careerAction(s, "freelance");
    if (effects.quit === "layoff") endWork(s, "layoff");
    if (effects.retire) careerAction(s, "retire");
    if (effects.referral) referJob(s);
    if (effects.promotion && job) {
      s.career.job.raise = Math.min(H.maxRaise, s.career.job.raise + H.meritRaise);
      log(s, "career", T.career.promotion, T.career.promotionDetail, !s.flags.promotion);
      s.flags.promotion = true;
    }
    if (effects.date) datePerson(s, person, F.min);
    if (effects.marry) marry(s, person);
    if (effects.separate) separate(s, person);
    if (effects.planChild) planChild(s);
    if (effects.launchChild && person) person.independent = true;
    if (effects.grandchild && person) birth(s, person);
    if (effects.rentDiscount && s.home.type === "rent") s.home.rent = Math.round(s.home.rent * E.housing.rentReturn);
    if (effects.vote) s.votes++;
    if (effects.civic) s.civic = maxStat(s.civic + effects.civic);
    if (effects.policy) {
      const duration = effects.vote ? R.civic.policyMonths : R.civic.duration;
      s.policy = { id: effects.policy, region: s.location.region, until: s.elapsed + duration };
    }
    if (effects.partTime) {
      s.partTimeDone = true;
      receive(s, "partTime", E.wageHour * E.hoursPartTime);
    }
  }

  function choose(s, eventId, index) {
    if (s.dead) return false;
    const event = nextEvent(s);
    if (event?.row.id !== eventId) return false;
    const choice = eventChoices(s, event.row)[index];
    if (!choice || choiceLock(s, choice, event.person)) return false;
    const before = { ...copyMeters(s), identity: s.identity, track: s.track, career: s.career.path,
      salary: salary(s), affinity: event.person?.affinity, partnerRole: partnerOf(s)?.role };
    s.queue.shift();
    if (choice.cost) bill(s, "event", choice.cost);
    applyEffects(s, choice.effects, choice.tags, event.person);
    const detail = fill(choice.result ?? choice.detail, event.context);
    const earlier = s.decisions.some(entry => entry.eventId === eventId && entry.memory);
    const entry = log(s, event.row.category, event.row.title, choice.label + " · " + detail, event.row.memory && !earlier);
    entry.eventId = eventId;
    if (choice.personality) entry.personality = choice.personality;
    entry.changes = meterChanges(before, s);
    if (event.person && event.person.affinity !== before.affinity) {
      entry.changes.push({ type: "relation", delta: event.person.affinity - before.affinity });
    }
    entry.causes = event.causes;
    entry.outcomes = {};
    if (s.identity !== before.identity) entry.outcomes.interest = D.genes[s.identity].label;
    if (s.track !== before.track) entry.outcomes.track = Q.tracks[s.track];
    if (s.career.path !== before.career) entry.outcomes.career = Q.paths[s.career.path];
    if (choice.effects?.referral && referralFor(s)) entry.outcomes.referral = findId(D.jobs, referralFor(s)).label;
    if (s.career.job && salary(s) !== before.salary) entry.outcomes.salary = salary(s) - before.salary;
    const partner = partnerOf(s);
    if (partner?.role !== before.partnerRole) entry.outcomes.partner = partner ? personText(partner).person : T.relations.break;
    s.decisions.push(entry);
    s.choiceCount++;
    return true;
  }

  function activityCost(s, activity) {
    return (adult(s) ? activity.adultCost : null) ?? activity.cost ?? 0;
  }

  function activityLock(s, activity) {
    if (!activity || s.dead || !eligible(s, activity.unlocked)) return T.common.notAvailable;
    if (s.actions < R.activityUse) return T.common.actionLock;
    if (activity.effects.partTime && s.partTimeDone) return T.life.activityIncome;
    if (activityCost(s, activity) > s.cash) return T.common.moneyLock;
    return "";
  }

  function doActivity(s, id) {
    const activity = findId(D.activities, id);
    if (!activity || activityLock(s, activity)) return false;
    const before = copyMeters(s);
    s.actions -= R.activityUse;
    s.activitiesUsed[id] = (s.activitiesUsed[id] ?? 0) + 1;
    const cost = activityCost(s, activity);
    if (cost) bill(s, "activity", cost);
    applyEffects(s, activity.effects, activity.tags);
    const record = log(s, activity.effects.partTime ? "career" : "growth", fill(T.life.activityDone, { name: activity.name }),
      activity.description, activity.effects.memory && s.activitiesUsed[id] === 1);
    record.changes = meterChanges(before, s);
    return true;
  }

  function relationLock(s, person, id) {
    if (s.dead || !living(person)) return T.common.notAvailable;
    if (id === "begin") return canDate(s, person) ? "" : T.relations.datingLock;
    if (id === "marry") return canMarry(s, person) ? "" : T.relations.marriageLock;
    if (id === "child") return canPlanChild(s) && s.partner === person.id ? "" : T.common.notAvailable;
    if (id === "separate") return s.partner === person.id ? "" : T.common.notAvailable;
    const action = D.relationshipActions[id];
    if (!action || id === "date" && s.partner !== person.id) return T.common.notAvailable;
    if (s.actions < R.activityUse) return T.common.actionLock;
    if (activityCost(s, action) > s.cash) return T.common.moneyLock;
    return "";
  }

  const relationGain = (s, action) => action.affinity + matches(s, [action.tag]) * F.traitAffinity;

  function relationChanges(s, person, action) {
    const changes = effectChanges(s, { stats: action.stats }, [action.tag]);
    const delta = clamp(person.affinity + relationGain(s, action), F.min, F.max) - person.affinity;
    if (delta) changes.push({ type: "relation", delta });
    return changes;
  }

  function interact(s, personId, id) {
    const person = personById(s, personId);
    if (relationLock(s, person, id)) return false;
    if (id === "begin") return datePerson(s, person);
    if (id === "marry") return marry(s, person);
    if (id === "child") return planChild(s);
    if (id === "separate") return separate(s, person);
    const action = D.relationshipActions[id];
    const changes = relationChanges(s, person, action);
    const cost = activityCost(s, action);
    if (cost) bill(s, "relation", cost);
    s.actions -= R.activityUse;
    affinity(s, person, relationGain(s, action));
    adjustStats(s, action.stats, [action.tag]);
    const record = log(s, s.partner === person.id ? "romance" : familyRoles.includes(person.role) ? "family" : "friend",
      fill(T.relations.actionDone, { ...personText(person), action: action.label }));
    record.changes = changes;
    return true;
  }

  function scheduleMatch(item, kind, id, person) {
    return item.kind === kind && item.id === id && item.person === person;
  }

  function scheduled(s, kind, id, person = "") {
    return s.automation.items.some(item => scheduleMatch(item, kind, id, person));
  }

  function setScheduled(s, kind, id, person = "", selected) {
    if (s.dead) return false;
    const list = s.automation.items;
    const index = list.findIndex(item => scheduleMatch(item, kind, id, person));
    if (!selected && index >= 0) {
      list.splice(index, 1);
      return true;
    }
    const valid = kind === "activity" ? findId(D.activities, id) :
      kind === "relation" && D.relationshipActions[id] && living(personById(s, person));
    if (!selected || index >= 0 || !valid) return false;
    list.push({ kind, id, person });
    return true;
  }

  function toggleAutomation(s) {
    if (s.dead) return false;
    s.automation.enabled = !s.automation.enabled;
    return true;
  }

  function runAutomation(s) {
    const routine = s.automation;
    if (!routine.enabled || !routine.items.length || routine.last?.month === s.elapsed) return;
    const steps = routine.items.map(item => {
      const reason = item.kind === "activity" ? activityLock(s, findId(D.activities, item.id)) :
        relationLock(s, personById(s, item.person), item.id);
      if (reason) return { ...item, reason };
      if (item.kind === "activity") doActivity(s, item.id);
      else interact(s, item.person, item.id);
      return { ...item, reason: "", changes: s.history.at(-1).changes };
    });
    routine.last = { month: s.elapsed, steps };
  }

  function updateAddress(s) {
    for (const place of [s.location, s.homeOrigin, s.property?.location].filter(Boolean)) {
      const region = D.regions[place.region];
      if (!amendmentApplies(region, s.date) || !region.amendment.renames[place.district]) continue;
      place.district = region.amendment.renames[place.district];
      if (place === s.location) log(s, "society", T.life.newDistrict,
        fill(T.life.newDistrictDetail, { place: placeText(place) }), true);
    }
  }

  function wellbeing(s) {
    const school = schoolAt(s.elapsed);
    const age = ageOf(s).full;
    const temperament = personality(s);
    adjustStats(s, school ? R.schoolMonthly : R.adultMonthly);
    s.stats.stress = maxStat(s.stats.stress + temperament.stress -
      Math.max(0, s.stats.stress - R.stressBaseline) * R.stressEase);
    s.stats.social = maxStat(s.stats.social + temperament.social + (isMarried(s) ? R.spouseSocial : 0));
    if (school) {
      s.stats.energy = maxStat(s.stats.energy + R.youngEnergy);
      for (const [key, gain] of entries(Q.schoolSkill)) learn(s, key, gain);
      if (school.id === "high") for (const key of Q.trackSkills[s.track]) learn(s, key, Q.trackMonthly);
    }
    const job = findId(D.jobs, s.career.job?.id);
    if (job || s.career.path === "freelance") {
      adjustStats(s, {
        stress: R.workStress * (job?.stress ?? D.freelance.stress),
        energy: -R.workEnergy
      }, job?.tags);
      if (job) learn(s, job.skill, H.workMonthly);
    }
    if (s.stats.stress >= R.stressHealth) s.stats.health -= R.healthLoss;
    const aging = Math.max(0, age - R.ageHealthStart) * R.agingPerYear;
    const naturalRecovery = s.stats.health < R.healthyFloor ? age < C.retireAge ? R.recovery : R.olderRecovery : 0;
    s.stats.health = maxStat(s.stats.health - aging + naturalRecovery);
    if (s.debt > E.stressDebt) adjustStats(s, R.debtStats);
    s.civic = maxStat(s.civic - R.civic.participationEffect);
  }

  function mortality(s) {
    const age = ageOf(s).full;
    if (age < C.earliestMortality) return false;
    const m = R.mortality;
    const risk = m.base * Math.exp((age - C.earliestMortality) / m.growth) +
      Math.max(0, m.lowHealth - s.stats.health) * m.weight;
    return age >= C.maxAge || s.stats.health <= m.terminalHealth || random(s) < Math.max(m.minimum, risk);
  }

  function endLife(s) {
    s.dead = true;
    s.queue = [];
    log(s, "retire", T.ending.death, T.ending.deathDetail, true);
  }

  function advance(s) {
    if (s.dead || progressEvents(s, 1)) return false;
    const wasAtSchool = schoolAt(s.elapsed);
    const openingDebt = s.debt;
    closingMoney(s);
    s.elapsed++;
    s.date = dateAt(s.elapsed);
    s.monthProgress = 0;
    s.storyStep = 0;
    s.actions = Math.min(R.actionMax, R.actions + (s.career.path === "retired" ? R.retiredActions : 0));
    s.partTimeDone = false;
    updateAddress(s);
    updateMarket(s);
    advancePeople(s);
    const school = schoolAt(s.elapsed);
    if (school && s.date.month === C.schoolStart) {
      teacher(s);
      log(s, "school", T.life.newTerm, fill(T.life.newTermDetail, { school: schoolLabel(s) }));
    }
    if (wasAtSchool && !school) receive(s, "graduationGift", R.graduationGift);
    if (s.career.job) s.career.job.months++;
    monthlyIncome(s);
    welfare(s);
    advanceEducation(s);
    monthlyBills(s);
    settleDebt(s, openingDebt);
    wellbeing(s);
    if (mortality(s)) {
      endLife(s);
    } else {
      jobOffers(s);
    }
    return true;
  }

  function restore(text) {
    if (!text) return null;
    try {
      const state = JSON.parse(text);
      const date = dateAt(state.elapsed);
      if (state.v !== D.meta.saveVersion || !state.profile?.name || !D.mbti[state.profile.mbti] ||
          !Number.isInteger(state.elapsed) || state.elapsed < 0 || !state.seed ||
          !districts(state.location?.region, date).includes(state.location?.district) || !Array.isArray(state.history) ||
          !Array.isArray(state.memories) || !Array.isArray(state.people) || !Array.isArray(state.queue) ||
          !Number.isFinite(state.cash) || !state.stats || !state.skills || !state.career) return null;
      state.date = date;
      state.decisions ??= [];
      const deferred = state.queue.splice(R.eventTiming.monthlyLimit);
      for (const offer of deferred) {
        if (state.lastOffered[offer.id] === state.elapsed) delete state.lastOffered[offer.id];
      }
      state.monthProgress = Number.isFinite(state.monthProgress) ? clamp(state.monthProgress, 0, 1) : 0;
      const passed = W.filter(window => window.at <= state.monthProgress).length;
      state.storyStep = Number.isInteger(state.storyStep) ? clamp(state.storyStep, passed, W.length) : passed;
      state.automation ??= { enabled: false, items: [], last: null };
      upgradeNames(state);
      return state;
    } catch {
      return null;
    }
  }

  window.YourLife = {
    create, restore, start, birthYear, dateAt, dateText, daysIn, dateRange, ages, ageOf, adult, chapter, schoolAt, schoolLabel,
    rollGenes, rollMbti, rollFamily, districts, placeText, personality, height, eligible, nextElection, currentPolicy,
    canDate, canMarry, canPlanChild, personById, personText, partnerOf, isMarried, familyRoles, relationLock, relationChanges, interact,
    nextEvent, progressEvents, eventsOfferedThisMonth, eventLeads, conditions, eventChoices, choiceLock, choose, effectChanges, activityCost, activityLock, doActivity, advance,
    scheduled, setScheduled, toggleAutomation,
    salary, pensionIncome, tuition, enrollmentLock, enroll, jobLock, hire, careerAction, referralFor,
    ledgerTotals, wealth, homeQuote, homeValue, move, sellProperty, carCost, vehicleValue, buyCar, sellCar, trade, stockValue,
    fill, number, won, clamp, findId
  };
})();
