window.GAME_DB = {
  "meta": {
    "title": "YourLife", "description": "2026년 대한민국에서 시작하는 월 단위 인생 시뮬레이션",
    "locale": "ko-KR", "country": "대한민국", "basisYear": 2026, "saveKey": "yourlife.save", "saveVersion": 1,
    "font":"assets/noto-sans-kr.woff2","fontLicense":"assets/OFL-NotoSansKR.txt",
    "art": {
      "spring": "assets/spring.webp", "school": "assets/school.webp", "teen": "assets/teen.webp",
      "young": "assets/young.webp", "adult": "assets/adult.webp", "retire": "assets/retire.webp", "ending": "assets/ending.webp"
    }
  },
  "calendar": {
    "startMonth": 3, "startDay": 1, "entryYearAge": 7, "months": 12, "schoolStart": 3,
    "majority": 19, "datingAge": 13, "votingAge": 18, "retireAge": 60, "pensionAge": 65,
    "pensionMonths": 120, "birthMonths": 9, "earliestMortality": 60, "maxAge": 103,
    "winter": [12, 1, 2], "summer": [7, 8], "terms": [3, 9],
    "seasons": ["한겨울", "겨울", "초봄", "봄", "늦봄", "초여름", "여름", "한여름", "초가을", "가을", "늦가을", "초겨울"],
    "stages": [
      {"id":"elementary","stage":"초등학교","years":6,"chapter":"school"},
      {"id":"middle","stage":"중학교","years":3,"chapter":"teen"},
      {"id":"high","stage":"고등학교","years":3,"chapter":"teen"}
    ],
    "chapters": [
      {"id":"school","label":"어린 시절","icon":"book"},
      {"id":"teen","label":"청소년기","icon":"sparkles"},
      {"id":"young","label":"청년기","startsAt":19,"icon":"compass"},
      {"id":"adult","label":"중년기","startsAt":40,"icon":"briefcase"},
      {"id":"retire","label":"노년기","startsAt":60,"icon":"sun"}
    ],
    "elections": [
      {"label":"지방선거","year":2026,"cycle":4,"month":6},
      {"label":"국회의원 선거","year":2024,"cycle":4,"month":4},
      {"label":"대통령 선거","year":2025,"cycle":5,"month":6}
    ]
  },
  "clock": {"monthMs":6400,"speeds":[0.5,1,2,4,8],"defaultSpeed":1,"maxFrameMs":100,"montageMs":5400,"toastMs":3000,"downloadCleanupMs":1500},
  "rules": {
    "statMax":100, "actions":3, "activityUse":1, "actionMax":5, "historyLimit":216, "trendLimit":24,
    "firstOfferMonths":3, "maxOffers":4,
    "eventTiming":{"warmupMonths":4,"leadRange":18,"reactiveWeight":1.75,"newWeight":1.55,"sameCategoryWeight":0.72,"windows":[{"at":0.22,"chance":0.88,"warmupChance":1},{"at":0.55,"chance":0.62,"warmupChance":1},{"at":0.83,"chance":0.37,"warmupChance":0.62},{"at":0.94,"chance":0.21,"warmupChance":0.32}]},
    "nameMax":18, "seedMax":4294967296, "geneContexts":2, "geneMean":[32,85], "geneSpread":21, "geneBounds":[18,98],
    "initialStats":{"health":84,"happiness":76,"stress":18,"social":48,"energy":81},
    "skillsStart":10, "skillGainGene":0.55, "skillGainTrait":0.25, "eventWeightTrait":0.55,
    "traitStress":0.72,"traitHappiness":0.45,"teacherAge":[28,53],"practice":5,
    "retiredActions":1,"selfPensionShare":2,"spouseSocial":0.12,"stressEase":0.10,"stressBaseline":22,
    "griefStats":{"happiness":-9,"stress":8},"birthStats":{"happiness":13,"stress":5,"energy":-10},
    "grandchildStats":{"happiness":9,"stress":-3},"debtStats":{"stress":0.65,"happiness":-0.12},
    "schoolMonthly":{"stress":0.7,"energy":-1,"happiness":0.2},
    "adultMonthly":{"stress":-0.5,"energy":2,"happiness":0.05},
    "youngEnergy":4, "workStress":2.2, "workEnergy":3.5, "stressHealth":72, "healthLoss":0.7,
    "ageHealthStart":54, "agingPerYear":0.021, "healthyFloor":72, "recovery":0.28, "olderRecovery":0.10,
    "mortality":{"base":0.00165,"growth":10.8,"lowHealth":45,"weight":0.00046,"minimum":0.0003,"terminalHealth":8},
    "families":[
      {"id":"modest","label":"빠듯한 살림","cash":26000,"allowance":26000,"support":100000,"weight":28},
      {"id":"steady","label":"안정적인 살림","cash":52000,"allowance":42000,"support":280000,"weight":55},
      {"id":"comfortable","label":"여유 있는 살림","cash":95000,"allowance":67000,"support":480000,"weight":17}
    ],
    "graduationGift":650000, "adultSupportEnd":4,
    "friendship":{"min":0,"max":100,"active":24,"family":72,"new":38,"datingMin":52,"marriageMin":78,"fallout":17,"fade":0.25,"partnerFade":0.55,"absenceMonths":3,"partnerShare":0.30,"parentAge":[31,36],"grandparentAge":61,"adultAgeOffset":[-3,4],"childPlanUntil":46,"childMinMonths":31,"childCareAge":13,"childIndependenceAge":26,"grandchildParentAge":31,"grandchildMin":45,"parentLife":[76,95],"teenGap":2,"meetInterval":9,"meetChance":0.42,"meetAffinity":5,"maxPeople":100,"traitAffinity":1.5},
    "growth":{"heightChild":119,"heightAdult":166,"heightSpan":0.32,"heightAge":19,"baseAge":7,"gender":{"female":-5.5,"male":6}},
    "hiring":{"monthsPerYear":12,"chanceBase":0.5,"chanceFloor":0.18,"chanceCeiling":0.96,"skillWeight":0.006,"experienceWeight":0.012,"experienceCap":12,"regionWeight":0.12,"traitWeight":0.045,"promotionMonths":24,"raisePerYear":0.024,"maxRaise":0.68,"severanceMinMonths":12,"severancePerYear":1,"meritRaise":0.065,"workMonthly":0.46,"educationReduction":0.76,"referralBonus":0.23,"referralMonths":3},
    "civic":{"participationEffect":0.024,"duration":24,"policyMonths":36,"policies":{"transit":{"label":"대중교통 확충","expense":"transit","factor":0.90},"care":{"label":"돌봄 지원","expense":"children","factor":0.86},"culture":{"label":"생활문화 지원","expense":"leisure","factor":0.85}}},
    "initialRelationships":[
      {"role":"mother","label":"엄마","icon":"heart","affinity":78,"age":"mother"},
      {"role":"father","label":"아빠","icon":"heart","affinity":74,"age":"father"},
      {"role":"grandparent","label":"할머니","icon":"home","affinity":65,"age":"grandparent"}
    ],
    "naming":{
      "version":1,"sexes":["female","male"],"roleSex":{"mother":"female","father":"male","grandparent":"female"},
      "surnameWeights":{"김":21.5,"이":14.7,"박":8.4,"최":4.7,"정":4.2,"강":2.4,"조":2.1,"윤":2.1,"장":2.0,"임":1.6,"한":1.5,"오":1.5,"서":1.5,"신":1.5,"권":1.4,"황":1.4,"안":1.3,"송":1.3,"전":1.1,"홍":1.1,"유":1,"고":0.9,"문":0.9,"양":0.9,"손":0.9,"배":0.8,"백":0.8,"허":0.7,"남":0.5,"심":0.5,"노":0.5,"류":0.3},
      "compoundSurnames":["남궁","황보","제갈","선우","독고","서문","동방","사공"],
      "cohorts":[
        {"from":0,"female":["영자","정자","순자","경자","춘자","옥자","명자","순이","복순","숙자","정순","말순","영순","점순","길자","춘희"],"male":["영수","영식","영호","정수","태식","병수","만수","종수","상호","창수","성수","병철","기수","덕수","기태","종복"]},
        {"from":1950,"female":["영숙","정숙","영희","순자","미자","경자","옥순","정희","선자","순희","영순","명숙","미숙","인자","경숙","정순","숙희","춘자"],"male":["영수","영호","영철","성호","철수","영식","병철","종수","상호","태수","정호","재수","만수","성수","창호","기철","종호","동수"]},
        {"from":1960,"female":["미숙","영숙","정숙","경숙","은숙","영희","정희","현숙","미경","명숙","은희","순희","정순","선희","미정","희숙","영미","선자"],"male":["영수","영호","영철","성호","종호","상호","정호","상철","병철","명수","용수","광수","태수","상훈","성수","종철","기철","재호"]},
        {"from":1970,"female":["미경","은주","미정","은정","현숙","선영","정희","영미","경희","경미","미영","혜숙","윤희","혜진","현주","정미","수정","미선"],"male":["성호","정훈","상훈","상현","영진","종현","성진","정호","상호","현수","영훈","재훈","재현","동훈","명훈","진우","민호","종민"]},
        {"from":1980,"female":["지혜","은정","지현","혜진","선영","은지","수진","지영","유진","수정","지은","소영","은영","현정","미진","세영","나영","혜영","은경"],"male":["지훈","정훈","성민","성훈","준호","현우","민수","동현","현석","진호","상현","경준","재훈","종현","준영","성진","정민","상훈","영민"]},
        {"from":1990,"female":["유진","지은","지혜","수진","지현","혜진","은지","수빈","민지","예진","서연","다혜","현지","지영","다은","나연","소연","민정","지원"],"male":["지훈","동현","현우","성민","민수","준호","재현","준영","민석","승현","경준","진우","태훈","동훈","민재","성훈","민호","진호","상훈","재훈"]},
        {"from":2000,"female":["유진","서연","민지","수빈","지원","지윤","지우","예진","예은","채원","지민","다은","하은","민서","은서","나연","유나","가은","서현"],"male":["민준","지훈","현우","준서","건우","우진","현준","도현","승민","동현","준영","민재","서준","민성","승현","태민","시우","유찬","현진"]},
        {"from":2010,"female":["서연","서윤","지우","하은","서현","민서","수아","지유","시아","하윤","채원","지아","지안","지민","예은","윤서","예린","하린","서우"],"male":["민준","서준","도윤","하준","준우","시우","주원","지호","예준","지후","유준","은우","우진","지율","서진","지훈","윤우","수현","선우"]},
        {"from":2020,"female":["서아","이서","하윤","지아","지안","아린","시아","지우","서윤","하린","유나","예나","유주","윤아","채아","은서","로아","설아","서율"],"male":["이준","서준","하준","도윤","은우","시우","이안","유준","선우","주원","도현","지호","라온","시윤","하율","지한","로운","도하","태오"]}
      ]
    },
    "ui":{"activityCards":6,"schoolActivityOrder":["study","exercise","rest","snack","pcBang","karaoke"],"quickContacts":3,"eventLeads":2,"recentRecords":4,"recordsPerPage":12,"trendsShown":12}
  },
  "regions": {
    "서울특별시":{"short":"서울","cost":1.36,"house":2.01,"wage":1.11,"jobs":1.19,"districts":["종로구","중구","용산구","성동구","광진구","동대문구","중랑구","성북구","강북구","도봉구","노원구","은평구","서대문구","마포구","양천구","강서구","구로구","금천구","영등포구","동작구","관악구","서초구","강남구","송파구","강동구"],"prices":{"강남구":1.37,"서초구":1.34,"용산구":1.25,"송파구":1.18,"성동구":1.14,"마포구":1.08,"도봉구":0.82,"금천구":0.83,"강북구":0.85,"관악구":0.89}},
    "부산광역시":{"short":"부산","cost":1.03,"house":1.01,"wage":1.00,"jobs":1.06,"districts":["중구","서구","동구","영도구","부산진구","동래구","남구","북구","해운대구","사하구","금정구","강서구","연제구","수영구","사상구","기장군"],"prices":{"해운대구":1.24,"수영구":1.16,"기장군":0.86}},
    "대구광역시":{"short":"대구","cost":0.92,"house":0.89,"wage":0.96,"jobs":1.02,"districts":["중구","동구","서구","남구","북구","수성구","달서구","달성군","군위군"],"prices":{"수성구":1.27,"군위군":0.75}},
    "인천광역시":{"short":"인천","cost":1.08,"house":1.15,"wage":1.01,"jobs":1.07,"districts":["중구(내륙)","중구(영종)","동구","미추홀구","연수구","남동구","부평구","계양구","서구(남부)","서구(검단)","강화군","옹진군"],"prices":{"연수구":1.18,"서해구":1.06,"검단구":1.04,"강화군":0.77},"amendment":{"year":2026,"month":7,"districts":["제물포구","영종구","미추홀구","연수구","남동구","부평구","계양구","서해구","검단구","강화군","옹진군"],"renames":{"중구(내륙)":"제물포구","중구(영종)":"영종구","동구":"제물포구","서구(남부)":"서해구","서구(검단)":"검단구"}}},
    "광주광역시":{"short":"광주","cost":0.9,"house":0.84,"wage":0.95,"jobs":0.98,"districts":["동구","서구","남구","북구","광산구"]},
    "대전광역시":{"short":"대전","cost":0.97,"house":0.97,"wage":1.00,"jobs":1.05,"districts":["동구","중구","서구","유성구","대덕구"],"prices":{"유성구":1.16}},
    "울산광역시":{"short":"울산","cost":0.99,"house":0.96,"wage":1.08,"jobs":1.01,"districts":["중구","남구","동구","북구","울주군"]},
    "세종특별자치시":{"short":"세종","cost":1.00,"house":1.02,"wage":1.00,"jobs":0.98,"districts":["세종시"]},
    "경기도":{"short":"경기","cost":1.12,"house":1.25,"wage":1.05,"jobs":1.15,"districts":["수원시 장안구","수원시 권선구","수원시 팔달구","수원시 영통구","성남시 수정구","성남시 중원구","성남시 분당구","의정부시","안양시 만안구","안양시 동안구","부천시 원미구","부천시 소사구","부천시 오정구","광명시","평택시","동두천시","안산시 상록구","안산시 단원구","고양시 덕양구","고양시 일산동구","고양시 일산서구","과천시","구리시","남양주시","오산시","시흥시","군포시","의왕시","하남시","용인시 처인구","용인시 기흥구","용인시 수지구","파주시","이천시","안성시","김포시","화성시 만세구","화성시 효행구","화성시 병점구","화성시 동탄구","광주시","양주시","포천시","여주시","연천군","가평군","양평군"],"prices":{"성남시 분당구":1.31,"과천시":1.41,"하남시":1.21,"화성시 동탄구":1.15,"연천군":0.66,"가평군":0.73}},
    "강원특별자치도":{"short":"강원","cost":0.85,"house":0.73,"wage":0.91,"jobs":0.91,"districts":["춘천시","원주시","강릉시","동해시","태백시","속초시","삼척시","홍천군","횡성군","영월군","평창군","정선군","철원군","화천군","양구군","인제군","고성군","양양군"]},
    "충청북도":{"short":"충북","cost":0.85,"house":0.73,"wage":0.93,"jobs":0.94,"districts":["청주시 상당구","청주시 서원구","청주시 흥덕구","청주시 청원구","충주시","제천시","보은군","옥천군","영동군","증평군","진천군","괴산군","음성군","단양군"]},
    "충청남도":{"short":"충남","cost":0.88,"house":0.79,"wage":0.98,"jobs":0.98,"districts":["천안시 동남구","천안시 서북구","공주시","보령시","아산시","서산시","논산시","계룡시","당진시","금산군","부여군","서천군","청양군","홍성군","예산군","태안군"],"prices":{"천안시 서북구":1.14,"아산시":1.12}},
    "전북특별자치도":{"short":"전북","cost":0.82,"house":0.67,"wage":0.91,"jobs":0.89,"districts":["전주시 완산구","전주시 덕진구","군산시","익산시","정읍시","남원시","김제시","완주군","진안군","무주군","장수군","임실군","순창군","고창군","부안군"]},
    "전라남도":{"short":"전남","cost":0.82,"house":0.65,"wage":0.91,"jobs":0.90,"districts":["목포시","여수시","순천시","나주시","광양시","담양군","곡성군","구례군","고흥군","보성군","화순군","장흥군","강진군","해남군","영암군","무안군","함평군","영광군","장성군","완도군","진도군","신안군"]},
    "경상북도":{"short":"경북","cost":0.83,"house":0.70,"wage":0.94,"jobs":0.93,"districts":["포항시 남구","포항시 북구","경주시","김천시","안동시","구미시","영주시","영천시","상주시","문경시","경산시","의성군","청송군","영양군","영덕군","청도군","고령군","성주군","칠곡군","예천군","봉화군","울진군","울릉군"]},
    "경상남도":{"short":"경남","cost":0.87,"house":0.79,"wage":0.97,"jobs":0.97,"districts":["창원시 의창구","창원시 성산구","창원시 마산합포구","창원시 마산회원구","창원시 진해구","진주시","통영시","사천시","김해시","밀양시","거제시","양산시","의령군","함안군","창녕군","고성군","남해군","하동군","산청군","함양군","거창군","합천군"]},
    "제주특별자치도":{"short":"제주","cost":1.03,"house":1.06,"wage":0.93,"jobs":0.92,"districts":["제주시","서귀포시"]}
  },
  "genes": {
    "music":{"label":"음악","icon":"music","color":"purple"},
    "art":{"label":"미술","icon":"palette","color":"pink"},
    "sports":{"label":"체육","icon":"activity","color":"green"},
    "study":{"label":"학습","icon":"book","color":"blue"},
    "language":{"label":"언어","icon":"message","color":"cyan"},
    "height":{"label":"신장","icon":"ruler","color":"gold"},
    "logic":{"label":"논리","icon":"brain","color":"purple"}
  },
  "mbti": {
    "ISTJ":{"label":"성실한 계획가","strengths":["약속과 절차를 잘 지켜요","꾸준히 세부 내용을 확인해요"],"weaknesses":["갑작스러운 변화가 부담돼요","감정 표현을 미룰 때가 있어요"],"skills":{"study":0.8,"logic":0.65},"fit":["routine","study"],"strain":["change","flirt"],"social":-0.20,"stress":0.04},
    "ISFJ":{"label":"다정한 조력자","strengths":["작은 부탁과 상대의 취향을 기억해요","맡은 일을 조용히 끝까지 돌봐요"],"weaknesses":["부탁을 거절하기 어려워요","낯선 환경에서 긴장해요"],"skills":{"language":0.45,"study":0.5},"fit":["care","routine"],"strain":["conflict","change"],"social":0.08,"stress":0.18},
    "INFJ":{"label":"깊이 있는 이상주의자","strengths":["사람의 마음과 맥락을 살펴요","긴 호흡으로 의미 있는 일에 몰입해요"],"weaknesses":["갈등을 오래 곱씹어요","혼자 쉴 시간이 부족하면 지쳐요"],"skills":{"language":0.85,"art":0.45},"fit":["care","creative"],"strain":["conflict","network"],"social":-0.05,"stress":0.22},
    "INTJ":{"label":"독립적인 전략가","strengths":["먼 미래를 계획하고 구조를 발견해요","복잡한 문제를 독립적으로 풀어요"],"weaknesses":["뜻대로 되지 않으면 조급해져요","의견을 전할 때 딱딱해 보일 수 있어요"],"skills":{"logic":0.95,"study":0.55},"fit":["study","strategy"],"strain":["conflict","network"],"social":-0.17,"stress":0.08},
    "ISTP":{"label":"실용적인 탐구자","strengths":["직접 해 보면서 빠르게 익혀요","예상 밖의 일에 침착하게 대응해요"],"weaknesses":["반복되는 일에 금세 지루해져요","감정에 대해 말하는 데 시간이 걸려요"],"skills":{"logic":0.7,"sports":0.62},"fit":["handsOn","change"],"strain":["routine","flirt"],"social":-0.19,"stress":-0.05},
    "ISFP":{"label":"감각적인 표현가","strengths":["분위기와 디테일을 잘 알아차려요","자신만의 방식으로 감정을 표현해요"],"weaknesses":["비판을 잘 잊지 못해요","먼 미래의 결정을 미루기 쉬워요"],"skills":{"art":0.85,"music":0.73},"fit":["creative","handsOn"],"strain":["conflict","strategy"],"social":-0.08,"stress":0.12},
    "INFP":{"label":"상상력이 풍부한 중재자","strengths":["다른 관점을 쉽게 상상해요","가치에 맞는 일을 오래 기억해요"],"weaknesses":["반복되는 규칙에 쉽게 지쳐요","긴장된 대화를 피하는 편이에요"],"skills":{"language":0.8,"art":0.73},"fit":["creative","care"],"strain":["routine","conflict"],"social":-0.14,"stress":0.17},
    "INTP":{"label":"논리적인 호기심가","strengths":["새 원리를 발견하는 데 집중해요","복잡한 정보를 간결하게 정리해요"],"weaknesses":["정해진 관례를 번거로워해요","관심 밖의 일정 관리가 어려워요"],"skills":{"logic":0.96,"study":0.67},"fit":["study","strategy"],"strain":["routine","network"],"social":-0.24,"stress":0.02},
    "ESTP":{"label":"즉흥적인 실행가","strengths":["움직이면서 상황을 빠르게 파악해요","낯선 사람에게 먼저 말을 걸어요"],"weaknesses":["장기 계획에는 쉽게 싫증이 나요","위험을 가볍게 볼 때가 있어요"],"skills":{"sports":0.94,"logic":0.4},"fit":["handsOn","network"],"strain":["study","strategy"],"social":0.24,"stress":-0.10},
    "ESFP":{"label":"사교적인 경험가","strengths":["사람을 편하게 하고 분위기를 띄워요","현재의 즐거움을 기꺼이 나눠요"],"weaknesses":["혼자 하는 반복 작업이 지루해요","계획에 없던 지출이 늘 수 있어요"],"skills":{"music":0.75,"sports":0.68},"fit":["network","creative"],"strain":["routine","study"],"social":0.33,"stress":-0.06},
    "ENFP":{"label":"활기찬 아이디어 탐색가","strengths":["새로운 사람과 가능성에 다가가요","생각을 연결해 재미있는 일을 시작해요"],"weaknesses":["관심사가 자주 바뀌어요","마무리할 때 힘이 빠지기 쉬워요"],"skills":{"language":0.74,"music":0.68},"fit":["creative","network"],"strain":["routine","strategy"],"social":0.25,"stress":0.03},
    "ENTP":{"label":"유연한 토론가","strengths":["여러 해법을 빠르게 떠올려요","새 환경과 반론에 유연해요"],"weaknesses":["흥미가 떨어지면 일을 미뤄요","토론이 관계에 부담을 줄 때가 있어요"],"skills":{"logic":0.82,"language":0.76},"fit":["strategy","change"],"strain":["routine","care"],"social":0.17,"stress":-0.05},
    "ESTJ":{"label":"추진력 있는 조직가","strengths":["역할을 정하고 계획을 실행해요","마감과 약속을 정확히 지켜요"],"weaknesses":["예측하기 어려운 상황이 불편해요","일을 앞세워 감정을 놓칠 때가 있어요"],"skills":{"logic":0.67,"study":0.7},"fit":["routine","strategy"],"strain":["change","flirt"],"social":0.10,"stress":0.08},
    "ESFJ":{"label":"관계를 돌보는 협력가","strengths":["모임을 챙기고 도움을 주고받아요","분위기를 읽고 잘 맞춰요"],"weaknesses":["평가와 불화에 민감해요","남을 챙기다 자신의 휴식을 놓쳐요"],"skills":{"language":0.77,"music":0.43},"fit":["care","network"],"strain":["conflict","change"],"social":0.30,"stress":0.12},
    "ENFJ":{"label":"사람을 이끄는 격려자","strengths":["함께할 방향을 제안하고 북돋아요","협업에서 서로의 마음을 살펴요"],"weaknesses":["여러 사람의 고민을 떠안을 수 있어요","의견 충돌이 길어지면 지쳐요"],"skills":{"language":0.95,"art":0.40},"fit":["network","care"],"strain":["conflict","routine"],"social":0.27,"stress":0.16},
    "ENTJ":{"label":"목표 지향적인 지휘자","strengths":["목표를 잡고 우선순위를 정해요","결정을 내려 일을 앞으로 밀어요"],"weaknesses":["진척이 느리면 압박을 느껴요","업무를 챙기다 일상을 놓치기 쉬워요"],"skills":{"logic":0.84,"study":0.68},"fit":["strategy","change"],"strain":["care","flirt"],"social":0.12,"stress":0.13}
  },
  "mbtiEventStyles": {
    "ISTJ":{
      "strength":{"label":"순서부터 정리하기","action":"필요한 준비와 순서를 하나씩 확인해요.","tags":["routine"],"stats":{"energy":-1},"skills":{"study":1.3,"logic":0.6}},
      "weakness":{"label":"정해 둔 방식 고수하기","action":"새로 들어온 의견을 미루고 처음 정한 순서대로 가요.","tags":["change"],"stats":{"stress":2,"social":-1,"energy":1}}
    },
    "ISFJ":{
      "strength":{"label":"필요한 도움 먼저 챙기기","action":"상대가 미처 말하지 못한 어려움부터 살펴요.","tags":["care"],"stats":{"social":2,"energy":-2},"skills":{"language":0.8}},
      "weakness":{"label":"거절 못 하고 떠맡기","action":"부담된다는 말을 삼키고 부탁부터 받아들여요.","tags":["conflict"],"stats":{"social":1,"energy":-3,"stress":2}}
    },
    "INFJ":{
      "strength":{"label":"말 뒤의 마음부터 살피기","action":"지금 보이는 일과 오래 걸리는 문제를 함께 생각해요.","tags":["care"],"stats":{"social":1,"energy":-1},"skills":{"language":1.6}},
      "weakness":{"label":"지나간 말까지 곱씹기","action":"이미 지나간 장면을 되돌아보느라 대응이 늦어져요.","tags":["conflict"],"stats":{"stress":3,"energy":-2},"skills":{"language":0.5}}
    },
    "INTJ":{
      "strength":{"label":"다음 단계까지 경로 짜기","action":"지금의 결정이 나중에 어떤 선택을 열어 줄지 따져요.","tags":["strategy"],"stats":{"energy":-1},"skills":{"logic":1.8,"study":0.4}},
      "weakness":{"label":"세운 계획만 밀어붙이기","action":"상황이 바뀌어도 지금까지 준비한 안을 그대로 밀어요.","tags":["conflict"],"stats":{"social":-2,"stress":2},"skills":{"logic":0.7}}
    },
    "ISTP":{
      "strength":{"label":"작게 직접 해 보고 고치기","action":"당장 시도할 수 있는 부분부터 해 보고 필요한 곳을 손봐요.","tags":["handsOn"],"stats":{"energy":-1},"skills":{"logic":1.1,"sports":0.8}},
      "weakness":{"label":"말로 확인할 일 미루기","action":"혼자 해결하려다 필요한 말을 제때 꺼내지 못해요.","tags":["routine"],"stats":{"social":-2,"stress":1,"energy":2}}
    },
    "ISFP":{
      "strength":{"label":"작은 차이를 알아보고 표현하기","action":"다른 사람이 지나친 것을 알아차리고 내 방식으로 보여 줘요.","tags":["creative"],"stats":{"happiness":1,"energy":-1},"skills":{"art":1.5}},
      "weakness":{"label":"마음이 상해 의견 접기","action":"불편했던 말이 걸려 설명하고 싶던 내용을 접어요.","tags":["conflict"],"stats":{"happiness":-1,"social":-2,"energy":1}}
    },
    "INFP":{
      "strength":{"label":"내게 중요한 기준 찾아보기","action":"지금 마음이 쓰이는 점을 돌아보고 지키고 싶은 기준을 골라요.","tags":["creative"],"stats":{"happiness":1,"energy":-1},"skills":{"language":1.1,"art":0.7}},
      "weakness":{"label":"불편한 대화 뒤로 미루기","action":"당장 마찰을 피하려고 필요한 이야기를 다음으로 넘겨요.","tags":["conflict"],"stats":{"energy":2,"social":-2,"stress":1}}
    },
    "INTP":{
      "strength":{"label":"원인을 찾아 작은 실험 하기","action":"겉으로 보이는 문제를 나눠 보고 한 가지부터 확인해요.","tags":["study"],"stats":{"energy":-2},"skills":{"logic":1.9}},
      "weakness":{"label":"검토하다 실행 시점 넘기기","action":"다른 설명이 없는지 살피다 행동할 타이밍을 놓쳐요.","tags":["network"],"stats":{"energy":-2,"stress":2},"skills":{"logic":0.9}}
    },
    "ESTP":{
      "strength":{"label":"현장에서 바로 대응하기","action":"눈앞에 있는 정보로 먼저 움직이고 반응을 보며 조정해요.","tags":["handsOn"],"stats":{"social":1,"energy":-2},"skills":{"sports":1.2,"logic":0.5}},
      "weakness":{"label":"뒤를 확인하기 전에 뛰어들기","action":"준비가 끝났는지 확인하기 전에 결정을 내려 수습할 일이 생겨요.","tags":["strategy"],"stats":{"happiness":1,"stress":2,"energy":-2}}
    },
    "ESFP":{
      "strength":{"label":"가까운 사람과 분위기 풀기","action":"함께 웃거나 움직일 계기를 찾아 자연스럽게 시작해요.","tags":["network"],"stats":{"social":2,"happiness":1,"energy":-2},"skills":{"music":0.8}},
      "weakness":{"label":"지금 분위기에 휩쓸리기","action":"당장 즐거운 쪽으로 마음이 기울어 이후 계획을 놓쳐요.","tags":["routine"],"stats":{"happiness":2,"stress":2,"energy":-3}}
    },
    "ENFP":{
      "strength":{"label":"사람과 새 가능성 연결하기","action":"뜻밖에 함께할 사람이나 다른 방법을 떠올려 먼저 제안해요.","tags":["creative"],"stats":{"social":2,"energy":-2},"skills":{"language":1.1}},
      "weakness":{"label":"여러 일을 한꺼번에 시작하기","action":"재미있어 보이는 방향이 늘면서 마무리에 쓸 힘이 줄어요.","tags":["routine"],"stats":{"happiness":1,"energy":-4,"stress":2}}
    },
    "ENTP":{
      "strength":{"label":"다른 해법을 꺼내 시험하기","action":"당연하게 여겼던 조건을 질문하고 다른 해결책을 비교해요.","tags":["strategy"],"stats":{"energy":-1},"skills":{"logic":1.3,"language":0.9}},
      "weakness":{"label":"다 듣기 전에 반박하기","action":"새 관점을 꺼내는 데 집중하다 상대의 말을 먼저 끊어요.","tags":["routine"],"stats":{"social":-3,"stress":1},"skills":{"language":0.7}}
    },
    "ESTJ":{
      "strength":{"label":"역할과 마감을 분명히 하기","action":"해야 할 일과 시간을 나누고 진행 순서를 함께 확인해요.","tags":["routine"],"stats":{"energy":-2,"stress":-1},"skills":{"study":1.4}},
      "weakness":{"label":"일정에 맞추느라 사정 놓치기","action":"정한 일정에 완전히 맞추려다가 사람마다 다른 상황을 놓쳐요.","tags":["change"],"stats":{"social":-2,"stress":2},"skills":{"study":0.6}}
    },
    "ESFJ":{
      "strength":{"label":"한 사람씩 안부와 일정 확인하기","action":"필요한 사람이 빠지지 않게 연락하고 함께할 시간을 맞춰요.","tags":["network"],"stats":{"social":2,"energy":-2},"skills":{"language":1}},
      "weakness":{"label":"평가를 신경 쓰다 나까지 무리하기","action":"모두가 편했으면 하는 마음에 내 시간과 피로를 놓쳐요.","tags":["conflict"],"stats":{"social":1,"energy":-4,"stress":2}}
    },
    "ENFJ":{
      "strength":{"label":"잘할 수 있는 역할을 찾아주기","action":"어떤 사람이 무엇을 맡으면 편할지 살피고 방향을 맞춰요.","tags":["care"],"stats":{"social":2,"energy":-2},"skills":{"language":1.4}},
      "weakness":{"label":"다른 사람 고민까지 감당하기","action":"모두를 돕고 싶어 내가 쉬어야 할 시간까지 써요.","tags":["conflict"],"stats":{"social":1,"energy":-4,"stress":2}}
    },
    "ENTJ":{
      "strength":{"label":"큰 목표를 정하고 바로 시작하기","action":"우선순위를 정해 가장 효과가 큰 일부터 실행해요.","tags":["strategy"],"stats":{"energy":-2},"skills":{"logic":1.2,"study":0.9}},
      "weakness":{"label":"상대 사정을 듣기 전에 결정하기","action":"빨리 결론을 내느라 함께 따져야 할 사정을 놓쳐요.","tags":["care"],"stats":{"social":-2,"stress":2},"skills":{"logic":0.5}}
    }
  },
  "economy": {
    "wageHour":10320,"wageHoursFull":209,"moneyStep":1000,"hoursPartTime":76,
    "pension":0.0475,"pensionCeiling":6590000,"health":0.03595,"longTerm":0.1314,"employment":0.009,
    "taxLocal":0.10,"earnedCredit":0.35,"personalDeduction":1500000,
    "earnedDeduction":[[5000000,0.70],[15000000,0.40],[45000000,0.15],[100000000,0.05],[null,0.02]],
    "incomeBrackets":[[14000000,0.06],[50000000,0.15],[88000000,0.24],[150000000,0.35],[300000000,0.38],[500000000,0.40],[1000000000,0.42],[null,0.45]],
    "withholding":0.154,"savingsRate":0.025,"savingsMin":1000000,"consumerDebtRate":0.08,"repayShare":0.32,
    "partnerJob":"service","householdContributionIncome":980000,"dependentHealthUntil":29,"healthcareLowFactor":2.2,"stressDebt":5000000,
    "welfare":{"thresholds":[820556,1343773,1714892,2078316,2418150,2737905],"liquidLimit":9600000,"equityLimit":66000000,"earningsFactor":0.70},
    "unemployment":{"minMonths":7,"months":5,"rate":0.60,"cap":2040000},
    "pensionBenefit":{"base":320000,"contribution":0.0025,"incomeFactor":0.16,"ceiling":2120000},
    "dependents":{"child":368000,"assistance":100000,"assistanceUntil":9,"familyShareChild":0.78,"singleParent":1,"inflationWinter":1.28,"inflationSummer":1.16},
    "living":{"food":343000,"transit":74500,"telecom":51500,"utilities":84000,"leisure":98000,"healthcare":44000,"homeShare":245000,"independentHealth":78000},
    "schoolBudget":{
      "pocketShare":0.85,"termSupplyFactor":1.4,
      "elementary":{"allowance":0.84,"transit":12000,"supplies":3500},
      "middle":{"allowance":0.96,"transit":18000,"supplies":6000},
      "high":{"allowance":1.24,"transit":21000,"supplies":8000}
    },
    "housing":{"transaction":0.013,"saleFee":0.006,"homeTax":0.0018,"mortgageApr":0.043,"mortgageYears":30,"minDown":0.3,"maxDebtIncome":0.40,"rentReturn":0.97,"moveCost":210000,"investmentApr":0.035,"vacancyMonth":2,"countyFactor":0.81,"rentIndexWeight":0.43,"familyLeisure":0.38,"coupleFood":1.45,"landlordCare":0.46,"inheritanceFee":0.55},
    "homes":[
      {"id":"studio","label":"원룸","size":"18㎡","lease":520000,"deposit":6000000,"price":109000000,"care":66000,"utilities":0.78},
      {"id":"villa","label":"빌라 투룸","size":"39㎡","lease":660000,"deposit":16000000,"price":177000000,"care":91000,"utilities":1.05},
      {"id":"apt","label":"중소형 아파트","size":"59㎡","lease":910000,"deposit":35000000,"price":294000000,"care":167000,"utilities":1.25}
    ],
    "cars":[
      {"id":"used","label":"중고 경차","price":7800000,"fuel":95000,"insurance":67000,"tax":106000,"care":47000,"depreciation":0.009},
      {"id":"compact","label":"준중형 신차","price":22800000,"fuel":143000,"insurance":93000,"tax":291000,"care":56000,"depreciation":0.012},
      {"id":"hybrid","label":"중형 하이브리드","price":33500000,"fuel":105000,"insurance":111000,"tax":328000,"care":66000,"depreciation":0.011}
    ],
    "carTax":0.061,"carSaleRate":0.90,"carMinValue":0.13,"carTransit":0.29,
    "market":{"initial":100,"fee":0.0015,"minBuy":100000,"inputLength":15,"indexFloor":18,"indexCeiling":850,"trend":0.001,"shockChance":0.026,"shock":[-0.14,0.078],"houseMovement":0.013,"houseTrend":0.001,"houseRegimeWeight":0.35,"houseFloor":55,"houseCeiling":235,"quarter":[3,6,9,12],"regimes":{"steady":{"label":"보합","trend":0},"growth":{"label":"확장","trend":0.006},"cool":{"label":"둔화","trend":-0.008}},"regimeChance":0.07,"securities":[{"id":"domestic","label":"국내 주식 지수 ETF","volatility":0.077,"yield":0.017},{"id":"global","label":"글로벌 분산 ETF","volatility":0.062,"yield":0.013,"gainTax":0.154}]}
  },
  "education": {
    "tracks":{"general":"일반고","arts":"예술·체육계 고교","tech":"직업계고"},
    "defaultTrack":"general", "transitionEvent":"graduation","schoolSkill":{"study":0.15,"language":0.09},
    "trackSkills":{"general":["study","logic"],"arts":["art","music","sports"],"tech":["logic","study"]},
    "trackMonthly":0.28,"admissionStudyWeight":0.33,"identityAdvantage":9,
    "majors":{
      "liberal":{"label":"인문·사회","years":4,"tuition":3230000,"skill":"language","threshold":22,"tags":["care","study"]},
      "science":{"label":"이공·정보","years":4,"tuition":3960000,"skill":"logic","threshold":24,"tags":["strategy","study"]},
      "art":{"label":"예술·체육","years":4,"tuition":4310000,"skill":"art","alternatives":["music","sports"],"threshold":22,"tags":["creative"]},
      "vocational":{"label":"전문대·직업 과정","years":2,"tuition":2720000,"skill":"logic","threshold":9,"tags":["handsOn"]}
    },
    "scholarship":{"assisted":0.57,"standard":0.25,"strong":38,"strongRate":0.72},
    "studyMonthly":0.63,"collegeMaximumAge":62,"entryMonths":[3,9],
    "careerDefault":"search",
    "paths":{"college":"대학","vocational":"직업 과정","search":"구직","work":"직장 생활","freelance":"프리랜서","break":"재정비","retired":"은퇴"}
  },
  "jobs": [
    {"id":"service","label":"매장·고객 서비스","salary":2320000,"skill":"language","threshold":12,"stress":1.0,"tags":["network","care"]},
    {"id":"production","label":"생산·현장 기술","salary":2680000,"skill":"logic","threshold":15,"stress":1.13,"tags":["handsOn","routine"]},
    {"id":"admin","label":"사무·운영","salary":2770000,"skill":"study","threshold":22,"stress":1.04,"tags":["routine","study"]},
    {"id":"software","label":"개발·데이터","salary":3520000,"skill":"logic","threshold":31,"education":["science","vocational"],"stress":1.27,"tags":["strategy","study"]},
    {"id":"design","label":"디자인·콘텐츠","salary":2950000,"skill":"art","threshold":30,"education":["art"],"stress":1.19,"tags":["creative","change"]},
    {"id":"care","label":"교육·사회복지","salary":2820000,"skill":"language","threshold":29,"education":["liberal","vocational"],"stress":1.12,"tags":["care","study"]},
    {"id":"sales","label":"영업·사업 운영","salary":3260000,"skill":"language","threshold":28,"stress":1.31,"tags":["network","strategy"]},
    {"id":"coach","label":"체육 지도","salary":2750000,"skill":"sports","threshold":28,"education":["art","vocational"],"stress":0.97,"tags":["handsOn","care"]},
    {"id":"music","label":"공연·음향 제작","salary":2890000,"skill":"music","threshold":30,"education":["art"],"stress":1.12,"tags":["creative","network"]}
  ],
  "freelance":{"income":1080000,"gainPerSkill":19500,"variation":0.61,"pension":0.095,"health":0.057,"businessCost":0.18,"stress":0.84},
  "categories": {
    "school":{"label":"학교생활","icon":"book","color":"blue"},
    "career":{"label":"진로 · 일","icon":"briefcase","color":"blue"},
    "friend":{"label":"교우관계","icon":"users","color":"cyan"},
    "romance":{"label":"연애 · 관계","icon":"heart","color":"pink"},
    "family":{"label":"가족","icon":"home","color":"pink"},
    "growth":{"label":"자기 발견","icon":"sparkles","color":"purple"},
    "society":{"label":"지역사회","icon":"landmark","color":"cyan"},
    "money":{"label":"경제 · 자산","icon":"wallet","color":"green"},
    "health":{"label":"건강","icon":"activity","color":"green"},
    "retire":{"label":"은퇴 · 노년","icon":"sun","color":"gold"}
  },
  "stats": {
    "health":{"label":"건강","icon":"activity","color":"green"},
    "happiness":{"label":"행복","icon":"sun","color":"gold"},
    "stress":{"label":"스트레스","icon":"bolt","color":"pink"},
    "social":{"label":"사회성","icon":"users","color":"purple"},
    "energy":{"label":"활력","icon":"battery","color":"cyan"}
  },
  "activities": [
    {"id":"study","name":"집중 공부","description":"학습력을 높이고 다음 진로를 준비해요.","icon":"book","color":"blue","tags":["study","routine"],"effects":{"stats":{"stress":3,"energy":-5},"skills":{"study":3.2,"logic":1.3}}},
    {"id":"exercise","name":"운동하기","description":"몸을 움직여 건강과 기분을 챙겨요.","icon":"activity","color":"green","tags":["handsOn"],"effects":{"stats":{"health":3,"happiness":2,"stress":-4,"energy":-2},"skills":{"sports":3}}},
    {"id":"music","name":"악기와 음악","description":"연주하거나 좋아하는 음악을 들어요.","icon":"music","color":"purple","tags":["creative"],"effects":{"stats":{"happiness":5,"stress":-3},"skills":{"music":3.1}}},
    {"id":"art","name":"그림과 사진","description":"기록하고 싶은 순간을 내 방식으로 남겨요.","icon":"palette","color":"pink","tags":["creative"],"cost":6000,"adultCost":22000,"effects":{"stats":{"happiness":5,"stress":-3},"skills":{"art":3.1}}},
    {"id":"pcBang","name":"PC방 가기","description":"동네 PC방에서 게임을 두 시간 해요.","icon":"bolt","color":"blue","unlocked":{"fullMin":10},"cost":4900,"adultCost":6700,"effects":{"stats":{"happiness":6,"stress":-5,"energy":-4}}},
    {"id":"karaoke","name":"코인노래방 가기","description":"좋아하는 곡을 몇 곡 부르고 와요.","icon":"music","color":"purple","unlocked":{"fullMin":12},"cost":5000,"adultCost":7000,"tags":["creative"],"effects":{"stats":{"happiness":7,"stress":-6,"energy":-3},"skills":{"music":1.2}}},
    {"id":"snack","name":"편의점 간식 먹기","description":"음료나 먹고 싶었던 간식을 사 먹어요.","icon":"coffee","color":"gold","cost":3000,"adultCost":4900,"effects":{"stats":{"happiness":3,"stress":-2,"energy":2}}},
    {"id":"read","name":"도서관에서 읽기","description":"책을 읽으며 생각과 어휘를 넓혀요.","icon":"book","color":"cyan","tags":["study","creative"],"effects":{"stats":{"happiness":2,"stress":-2},"skills":{"language":3,"study":0.9}}},
    {"id":"rest","name":"충분히 쉬기","description":"일정을 비우고 수면과 활력을 회복해요.","icon":"moon","color":"purple","tags":["routine"],"effects":{"stats":{"stress":-12,"energy":17,"health":1,"happiness":2}}},
    {"id":"social","name":"사람들과 어울리기","description":"친분을 쌓고 새로운 사람도 만나요.","icon":"users","color":"pink","tags":["network"],"cost":3500,"adultCost":25000,"effects":{"stats":{"social":6,"happiness":3,"energy":-4},"meet":"friend"}},
    {"id":"family","name":"가족과 시간 보내기","description":"함께 식사하고 안부를 나눠요.","icon":"home","color":"green","tags":["care"],"effects":{"stats":{"happiness":4,"stress":-4},"family":5}},
    {"id":"checkup","name":"진료와 건강 관리","description":"가까운 의원에서 필요한 진료를 받아요.","icon":"heart","color":"green","unlocked":{"adult":true},"cost":29000,"effects":{"stats":{"health":8,"energy":3,"stress":-2}}},
    {"id":"volunteer","name":"지역 봉사","description":"우리 동네에서 필요한 일을 도와요.","icon":"landmark","color":"cyan","unlocked":{"fullMin":14},"tags":["care","network"],"effects":{"stats":{"social":4,"happiness":4,"energy":-5},"civic":3}},
    {"id":"trip","name":"국내 여행","description":"기차나 버스를 타고 다른 지역에 다녀와요.","icon":"compass","color":"gold","unlocked":{"adult":true},"cost":188000,"effects":{"stats":{"happiness":15,"stress":-13,"energy":-2},"memory":true}},
    {"id":"parttime","name":"시간제 아르바이트","description":"이달 남는 시간으로 생활비를 벌어요.","icon":"briefcase","color":"blue","unlocked":{"ageMin":17,"maxAge":74},"tags":["handsOn"],"effects":{"partTime":true,"stats":{"stress":4,"energy":-8},"skills":{"language":1.1}}},
    {"id":"retrain","name":"직무 훈련","description":"실무 과제를 풀며 다음 일을 준비해요.","icon":"brain","color":"blue","unlocked":{"schoolFinished":true},"cost":47000,"tags":["study","handsOn"],"effects":{"stats":{"stress":2,"energy":-5},"skills":{"logic":3,"study":2.1,"art":1.3}}}
  ],
  "relationshipActions": {
    "talk":{"label":"안부 나누기","short":"안부","icon":"message","affinity":6,"stats":{"happiness":2,"social":1},"tag":"care"},
    "hangout":{"label":"함께 시간 보내기","short":"만남","icon":"coffee","cost":9000,"adultCost":26000,"affinity":9,"stats":{"happiness":4,"stress":-3},"tag":"network"},
    "gift":{"label":"선물하기","short":"선물","icon":"gift","cost":8000,"adultCost":38000,"affinity":10,"stats":{"happiness":2},"tag":"care"},
    "date":{"label":"데이트","short":"데이트","icon":"heart","cost":11000,"adultCost":43000,"affinity":11,"stats":{"happiness":6,"stress":-3,"energy":-2},"tag":"flirt"}
  },
  "events": [
    {"id":"firstDay","category":"school","at":0,"title":"처음 열린 교실 문","description":"새 가방을 메고 도착한 교실에서 선생님이 자리를 안내해요. 옆자리에는 아직 이름을 모르는 친구가 앉아 있어요.","context":"peer","memory":true,"personality":{"focus":"첫 교실 적응","strength":{"result":"옆자리의 이름과 급식실 가는 길을 함께 기억해요.","effects":{"contact":7,"stats":{"social":4,"happiness":2}}},"weakness":{"result":"교실이 낯설어 인사 몇 번을 지나치고 다음 시간에 먼저 말을 걸기로 해요.","effects":{"contact":-3,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"옆자리 친구에게 인사하기","detail":"{person}에게 이름을 먼저 알려줘요.","result":"새 교실에서 처음으로 친구의 이름을 불렀어요.","tags":["network"],"effects":{"contact":9,"stats":{"social":5,"happiness":3},"skills":{"language":2}}},
      {"label":"선생님에게 교실을 물어보기","detail":"교실과 학교에 조금씩 익숙해져요.","result":"선생님이 학교를 한 바퀴 보여 주었어요.","tags":["routine"],"effects":{"teacher":10,"stats":{"stress":-5},"skills":{"study":3}}},
      {"label":"조용히 자리에 앉기","detail":"새로운 교실을 천천히 살펴봐요.","result":"그날 교실 창으로 들어오던 봄빛이 선명했어요.","tags":["creative"],"effects":{"stats":{"stress":-3,"energy":4},"skills":{"art":2}}}
    ]},
    {"id":"afterSchool","category":"growth","at":3,"title":"방과 후의 첫 선택","description":"수업이 끝나면 학교에 남아 새로운 활동을 배울 수 있어요. 어떤 시간이 기대되나요?","memory":true,"personality":{"focus":"방과 후 첫 시간표","strength":{"result":"시범 수업을 듣고 꾸준히 다닐 수 있는 한 가지를 정해요.","effects":{"skills":{"study":3},"stats":{"happiness":4,"stress":-2}}},"weakness":{"result":"신청서를 몇 장 챙기고도 마감까지 어느 수업인지 정하지 못해요.","effects":{"stats":{"stress":4,"energy":2}}}},"choices":[
      {"label":"합창부에 들어가기","detail":"친구들과 소리를 맞춰요.","tags":["creative","network"],"effects":{"identity":"music","skills":{"music":7},"stats":{"social":4,"happiness":5}}},
      {"label":"미술실에서 그리기","detail":"좋아하는 풍경을 그림으로 남겨요.","tags":["creative"],"effects":{"identity":"art","skills":{"art":7},"stats":{"happiness":5,"stress":-4}}},
      {"label":"운동장에서 뛰기","detail":"학교 운동부 체험에 참가해요.","tags":["handsOn","network"],"effects":{"identity":"sports","skills":{"sports":7},"stats":{"health":5,"social":3}}},
      {"label":"과학 도서 읽기","detail":"쉽게 답이 나오지 않는 문제를 골라요.","tags":["study","strategy"],"effects":{"identity":"logic","skills":{"logic":7,"study":3},"stats":{"stress":2}}}
    ]},
    {"id":"schoolFestival","category":"school","at":19,"title":"가을 학예회","description":"반마다 준비한 공연을 가족에게 보여 주는 날이에요. 아직 몇 자리가 남아 있어요.","personality":{"focus":"학예회 준비","strength":{"result":"연습할 수 있는 시간을 맞춰 무대 옆에서 큐를 정리해요.","effects":{"teacher":5,"skills":{"art":3},"stats":{"social":3}}},"weakness":{"result":"리허설 막판에 손이 더 가서 정작 공연을 볼 시간이 줄어요.","effects":{"skills":{"art":2},"stats":{"stress":5,"energy":-3}}}},"choices":[
      {"label":"무대에 오르기","detail":"떨려도 친구들과 함께 나서요.","tags":["creative","network"],"effects":{"skills":{"music":5},"stats":{"happiness":6,"social":4,"stress":2}}},
      {"label":"무대 뒤를 돕기","detail":"소품과 진행 순서를 챙겨요.","tags":["routine","care"],"effects":{"skills":{"art":4,"logic":2},"teacher":6,"stats":{"happiness":3}}},
      {"label":"가족과 관람하기","detail":"객석에서 친구들에게 박수를 보내요.","tags":["care"],"effects":{"family":5,"stats":{"stress":-5,"happiness":4}}}
    ]},
    {"id":"peerConflict","category":"friend","weight":1.25,"when":{"school":["elementary","middle"],"gradeMin":2,"hasFriends":true},"context":"friend","memory":true,"title":"단체 채팅방의 오해","description":"{person}의 말을 농담으로 받아들였는데, 그 뒤로 인사할 때마다 어색해요.","personality":{"focus":"친구와 생긴 오해","strength":{"result":"{withPerson} 채팅에 빠진 이야기를 직접 확인해 다시 인사해요.","effects":{"contact":13,"stats":{"stress":-5,"social":2}}},"weakness":{"result":"단체 채팅만 확인하다 직접 말할 기회를 놓쳐 어색함이 남아요.","effects":{"contact":-6,"stats":{"stress":3}}}},"choices":[
      {"label":"따로 만나서 이야기하기","detail":"무슨 일이 있었는지 직접 물어요.","tags":["care","conflict"],"effects":{"contact":12,"stats":{"social":3,"stress":-5}}},
      {"label":"선생님께 도움을 청하기","detail":"둘이 말할 수 있는 자리를 마련해요.","tags":["routine"],"effects":{"teacher":7,"contact":6,"stats":{"stress":-4}}},
      {"label":"당분간 거리를 두기","detail":"친구가 먼저 이야기할 때까지 기다려요.","effects":{"contact":-9,"stats":{"stress":2}}}
    ]},
    {"id":"familyBudget","category":"family","weight":1.0,"when":{"school":["elementary","middle","high"],"parentAlive":true,"noFlags":["budgetTalk"]},"context":"parent","title":"다음 달 방과 후 시간표","description":"저녁을 먹고 {subject} 방과 후 수업 안내문을 함께 봐요. 수업을 더 들을지, 집에 일찍 오는 날을 둘지 물어봐요.","personality":{"focus":"방과 후 시간표 의논","strength":{"result":"{withPerson} 쉬는 날부터 정하고 원하는 수업 하나를 골라요.","effects":{"family":6,"stats":{"stress":-4},"skills":{"study":3}}},"weakness":{"result":"일정을 빼지 못해 쉬는 날이 줄고 귀가 시간도 다시 맞춰요.","effects":{"family":1,"stats":{"stress":4,"energy":-4}}}},"choices":[
      {"label":"학교 방과 후 교실에 신청하기","detail":"관심 있던 수업 하나를 골라 봐요.","tags":["strategy","study"],"effects":{"flags":["budgetTalk"],"family":5,"skills":{"logic":3}}},
      {"label":"집에서 하고 싶은 걸 정하기","detail":"집에 일찍 와서 그림을 그릴 시간을 남겨요.","tags":["creative"],"effects":{"flags":["budgetTalk"],"family":4,"skills":{"art":3},"stats":{"happiness":4}}},
      {"label":"아무 일정 없는 날을 남기기","detail":"숙제를 마치면 쉬거나 동네에서 놀기로 해요.","tags":["care"],"effects":{"flags":["budgetTalk"],"family":7,"stats":{"stress":-5,"energy":4}}}
    ]},
    {"id":"lunchInvite","category":"friend","weight":1.7,"repeat":5,"when":{"school":["elementary","middle"],"hasFriends":true},"context":"friend","title":"급식 먹으러 같이 갈래?","description":"점심 종이 울리자 {subject} 급식실까지 같이 가자고 해요.","personality":{"focus":"급식실 앞에서","strength":{"result":"{withPerson} 오늘 먹어 본 메뉴 얘기를 나누고 내일도 같이 앉기로 해요.","effects":{"contact":8,"stats":{"social":4,"happiness":2}}},"weakness":{"result":"점심이 끝나기 전에 서로 하고 싶었던 말이 어긋나 다음에 다시 얘기해요.","effects":{"contact":-2,"stats":{"stress":2,"energy":2}}}},"choices":[
      {"label":"옆에 앉아 이야기하기","detail":"좋아하는 급식 메뉴 이야기를 하며 조금 더 친해져요.","tags":["network"],"effects":{"contact":7,"stats":{"social":4,"happiness":2}}},
      {"label":"조용히 밥 먹고 쉬기","detail":"점심시간에 여유를 두고 오후 수업을 준비해요.","effects":{"stats":{"stress":-3,"energy":5}}}
    ]},
    {"id":"playground","category":"school","weight":1.3,"repeat":3,"when":{"school":["elementary","middle"]},"title":"쉬는 시간, 운동장에 갈까","description":"쉬는 시간이 되자 운동장으로 나가는 아이들이 보여요. 교실이나 도서관에 남아도 돼요.","personality":{"focus":"짧은 쉬는 시간","strength":{"result":"종이 울리기 전까지 할 수 있는 놀이를 골라 교실에 늦지 않아요.","effects":{"skills":{"sports":3},"stats":{"health":2,"social":2}}},"weakness":{"result":"쉬는 시간이 끝날 무렵 급히 돌아와 다음 수업 준비가 늦어요.","effects":{"stats":{"happiness":2,"stress":4,"energy":-3},"skills":{"sports":1}}}},"choices":[
      {"label":"운동장에 합류하기","detail":"친구들과 한 번 뛰고 들어와요.","tags":["handsOn","network"],"effects":{"skills":{"sports":2},"stats":{"health":2,"social":2,"energy":-3}}},
      {"label":"도서관에서 만화책 보기","detail":"조용한 곳에서 짧게 집중해요.","tags":["creative"],"effects":{"skills":{"language":2},"stats":{"stress":-2}}},
      {"label":"자리에서 쉬기","detail":"오후에 쓸 힘을 남겨 둬요.","effects":{"stats":{"energy":5}}}
    ]},
    {"id":"classLeader","category":"growth","weight":2.2,"lead":true,"when":{"school":["elementary","middle","high"],"statMin":{"social":58}},"title":"모둠 발표 제안","description":"수업 시간에 모둠 친구들 의견을 정리해 줬더니, 다들 다음 발표를 맡아 보라고 해요.","memory":true,"personality":{"focus":"모둠 대표 제안","strength":{"result":"말할 순서와 발표 시간을 맞추고 모둠 대표를 맡아요.","effects":{"flags":["schoolPresenter"],"skills":{"language":4},"stats":{"social":4,"energy":-4}}},"weakness":{"result":"발표 역할을 정할 때 조율이 늦어져 무대 순서를 친구에게 맡겨요.","effects":{"stats":{"stress":5,"energy":-2},"skills":{"language":1}}}},"choices":[
      {"label":"대표로 발표하기","detail":"다음 모둠 프로젝트에서 대표 제안을 받을 수 있어요.","result":"발표를 마친 뒤, 선생님이 다음 모둠 프로젝트도 맡아볼지 살펴보기로 했어요.","requires":{"statMin":{"social":68,"energy":35}},"tags":["network"],"effects":{"flags":["schoolPresenter"],"skills":{"language":5},"stats":{"social":6,"stress":5,"energy":-7}}},
      {"label":"친구와 발표를 나누기","detail":"파트를 나눠 연습하고 발표 자료를 함께 만들어요.","tags":["care"],"effects":{"skills":{"language":3,"study":2},"stats":{"social":3,"stress":2}}},
      {"label":"자료 정리를 맡기","detail":"발표할 친구가 설명하기 쉽게 자료를 정리해요.","tags":["routine"],"effects":{"skills":{"logic":4},"stats":{"stress":-2}}}
    ]},
    {"id":"projectFollowup","category":"school","auto":true,"when":{"school":["elementary","middle","high"],"flags":["schoolPresenter"]},"reason":"앞선 모둠 발표에서 대표를 맡았어요.","title":"다음 모둠의 대표 자리","description":"선생님이 다음 과제에서도 모둠 의견을 조율해 달라고 부탁해요. 이번에는 모둠의 주제도 함께 정할 수 있어요.","memory":true,"personality":{"focus":"두 번째 모둠 과제","strength":{"result":"서로 낸 아이디어를 엮어 공공 문제를 설명하는 발표를 완성해요.","effects":{"identity":"language","skills":{"language":6,"art":2},"stats":{"social":3}}},"weakness":{"result":"주제를 조정할 시기를 놓쳐 한 가지 자료를 짧게 설명하는 데 그쳐요.","effects":{"skills":{"study":2,"logic":2},"stats":{"stress":5}}}},"choices":[
      {"label":"과학 탐구 모둠을 맡기","detail":"친구들의 질문을 모아 함께 실험을 준비해요.","tags":["strategy"],"effects":{"identity":"logic","skills":{"logic":8,"study":3},"stats":{"stress":3,"social":3}}},
      {"label":"이야기를 만드는 모둠을 맡기","detail":"각자 쓴 이야기를 하나의 발표로 만들어요.","tags":["creative","network"],"effects":{"identity":"language","skills":{"language":8,"art":3},"stats":{"happiness":5,"social":3}}}
    ]},
    {"id":"libraryInvitation","category":"school","weight":2.1,"lead":true,"when":{"school":["elementary","middle","high"],"skillMin":{"study":18}},"title":"도서관 탐구 모임 초대","description":"꾸준히 읽고 공부한 모습을 본 선생님이 도서관 탐구 모임을 소개해요.","personality":{"focus":"도서관 탐구 모임","strength":{"result":"궁금한 질문을 하나 기록하고 모임에서 확인할 자료를 찾아요.","effects":{"skills":{"study":5,"logic":3},"stats":{"happiness":2}}},"weakness":{"result":"찾고 싶은 자료가 많아 모임에서 질문을 다 꺼내지 못해요.","effects":{"skills":{"study":2},"stats":{"stress":4,"energy":-2}}}},"choices":[
      {"label":"과학 탐구를 맡기","detail":"궁금한 점을 직접 실험으로 확인해요.","requires":{"skillMin":{"logic":20}},"tags":["study","strategy"],"effects":{"identity":"logic","skills":{"logic":7,"study":4},"stats":{"energy":-5}}},
      {"label":"읽은 책을 소개하기","detail":"마음에 남은 책을 골라 친구들에게 들려줘요.","tags":["creative"],"effects":{"skills":{"language":5,"study":2},"stats":{"happiness":4}}},
      {"label":"책만 빌려 가기","detail":"부담 없이 지금 관심 있는 분야부터 읽어요.","effects":{"stats":{"stress":-3},"skills":{"language":2}}}
    ]},
    {"id":"schoolFatigue","category":"health","weight":2.15,"repeat":8,"lead":true,"when":{"school":["elementary","middle","high"],"statMax":{"energy":43}},"title":"수업에 자꾸 집중이 끊겨요","description":"최근 일정을 많이 잡은 탓에 아침부터 피곤해요. 선생님이 오늘만큼은 일찍 들어가 쉬어 보라고 해요.","personality":{"focus":"피곤한 날의 일정","strength":{"result":"집에 일찍 들어가는 날을 먼저 정해 잠과 식사 시간을 되찾아요.","effects":{"stats":{"energy":12,"health":2,"stress":-6}}},"weakness":{"result":"해야 할 일을 재촉하다 쉬는 시간을 놓쳐 다음 날에도 집중이 어려워요.","effects":{"skills":{"study":1},"stats":{"energy":-6,"stress":6}}}},"choices":[
      {"label":"방과 후 일정 하나 비우기","detail":"집에 곧장 가서 푹 쉬어요.","effects":{"stats":{"energy":12,"stress":-7,"health":2}}},
      {"label":"하던 연습을 끝까지 하기","detail":"실력은 조금 더 늘고, 오늘 쓸 힘은 줄어요.","tags":["routine"],"effects":{"skills":{"study":3},"stats":{"energy":-6,"stress":5}}}
    ]},
    {"id":"sportsClub","category":"growth","weight":1.95,"lead":true,"when":{"school":["elementary","middle","high"],"statMin":{"health":68},"skillMin":{"sports":18}},"title":"학교 체육부 체험","description":"운동 시간에 꾸준히 연습한 모습을 본 체육 선생님이 체육부 체험을 권해요.","memory":true,"personality":{"focus":"체육부 체험","strength":{"result":"컨디션을 보고 참여할 종목을 골라 체육을 진로 관심사로 삼아요.","effects":{"identity":"sports","skills":{"sports":6},"stats":{"health":3,"energy":-4}}},"weakness":{"result":"연습 강도를 제때 조절하지 못해 체험을 마치고 쉬는 시간이 더 필요해요.","effects":{"skills":{"sports":3},"stats":{"energy":-8,"stress":4}}}},"choices":[
      {"label":"체육을 진로로 생각해 보기","detail":"팀 연습에 참가하고 체육을 진로 관심 분야로 삼아요.","requires":{"statMin":{"energy":40}},"tags":["handsOn","network"],"effects":{"identity":"sports","skills":{"sports":8},"stats":{"health":3,"happiness":4,"energy":-8}}},
      {"label":"취미로 계속 즐기기","detail":"무리 없이 운동할 수 있는 시간을 고정해요.","tags":["handsOn"],"effects":{"skills":{"sports":3},"stats":{"health":3,"stress":-4}}}
    ]},
    {"id":"grandparentStory","category":"family","weight":1.3,"when":{"school":["elementary","middle"],"grandparent":true,"months":[9,10,1,2]},"context":"grandparent","memory":true,"title":"가족 앨범을 펼친 밤","description":"{subject} 낡은 앨범을 꺼내 부모님이 어렸을 때의 사진을 보여줘요.","personality":{"focus":"할머니의 가족 앨범","strength":{"result":"{withPerson} 사진 뒷면의 연도와 사연을 적어 두어요.","effects":{"contact":10,"family":3,"skills":{"language":4}}},"weakness":{"result":"한꺼번에 너무 많은 사진을 보느라 궁금했던 이름을 놓쳐요.","effects":{"contact":1,"stats":{"happiness":2,"energy":-4}}}},"choices":[
      {"label":"이야기를 받아 적기","detail":"나중에도 떠올릴 수 있게 기록해요.","tags":["care","creative"],"effects":{"contact":12,"skills":{"language":5},"stats":{"happiness":5}}},
      {"label":"새 가족 사진을 찍기","detail":"모두를 한자리에 모아 사진을 남겨요.","tags":["network","creative"],"effects":{"contact":9,"family":5,"skills":{"art":3}}},
      {"label":"곁에 앉아 듣기","detail":"그날의 목소리를 기억해요.","tags":["care"],"effects":{"contact":7,"stats":{"stress":-5}}}
    ]},
    {"id":"schoolCompetition","category":"school","weight":1.1,"when":{"school":["elementary","middle"],"gradeMin":3},"title":"교내 대회 참가 신청","description":"글쓰기, 과학 탐구, 체육 대회 안내문이 붙었어요. 담임 선생님이 한 종목에 도전해 보라고 해요.","personality":{"focus":"교내 대회 준비","strength":{"result":"손에 맞는 한 종목을 골라 중간 점검을 부탁해요.","effects":{"skills":{"study":4,"language":3},"teacher":6,"stats":{"stress":1}}},"weakness":{"result":"준비할 일이 넓어져 한 종목의 제출물을 급히 정리해요.","effects":{"skills":{"logic":2},"stats":{"stress":6,"energy":-4}}}},"choices":[
      {"label":"글쓰기 대회","detail":"매일 조금씩 이야기를 써요.","tags":["creative"],"effects":{"skills":{"language":6,"art":2},"teacher":5}},
      {"label":"과학 탐구 대회","detail":"친구들과 가설을 세우고 실험해요.","tags":["study","strategy"],"effects":{"skills":{"study":4,"logic":6},"stats":{"stress":3}}},
      {"label":"교내 체육 대회","detail":"팀원과 함께 매일 연습해요.","tags":["handsOn","network"],"effects":{"skills":{"sports":7},"stats":{"health":4,"social":3}}}
    ]},
    {"id":"middleEntry","category":"school","at":72,"title":"첫 교복, 새 교실","description":"중학교에 입학했어요. 과목마다 선생님이 다르고, 점심시간에 부를 수 있는 친구도 다시 만나야 해요.","context":"peer","memory":true,"personality":{"focus":"첫 중학교 등교","strength":{"result":"{withPerson} 반별 수업 위치를 확인하고 먼저 나눌 이야기를 찾았어요.","effects":{"contact":9,"stats":{"social":4},"skills":{"study":3}}},"weakness":{"result":"시간표와 교실이 낯설어 새 친구와 말을 나눌 틈을 놓쳐요.","effects":{"contact":-3,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"새 친구와 매점에 가기","detail":"{withPerson} 함께 학교를 둘러봐요.","tags":["network"],"effects":{"contact":12,"stats":{"social":4,"happiness":3}}},
      {"label":"첫 수업부터 꼼꼼히 기록하기","detail":"공부하는 방법을 바꿔 봐요.","tags":["routine","study"],"effects":{"skills":{"study":6},"stats":{"stress":2}}},
      {"label":"동아리 안내 부스 둘러보기","detail":"다른 반 학생들과 관심사를 나눠요.","tags":["change","creative"],"effects":{"skills":{"art":4,"music":3},"stats":{"happiness":4}}}
    ]},
    {"id":"identity","category":"growth","at":84,"title":"남들이 정한 답 바깥에서","description":"진로 수업에서 내가 잘하는 것과 좋아하는 것을 따로 적어 보라고 해요. 어느 쪽을 더 키우고 싶나요?","memory":true,"personality":{"focus":"내가 잘하는 일 찾아보기","strength":{"result":"지금 계속 하고 싶은 활동을 정해 다음달에도 연습할 시간을 잡아요.","effects":{"identity":"language","skills":{"language":5},"stats":{"happiness":5}}},"weakness":{"result":"다른 사람의 기대와 내 계획 사이에서 결정을 미뤄요.","effects":{"skills":{"study":2},"stats":{"stress":5,"energy":2}}}},"choices":[
      {"label":"호기심을 따라 탐구하기","detail":"궁금한 질문부터 공부해요.","tags":["study","strategy"],"effects":{"identity":"study","skills":{"study":8,"logic":4},"stats":{"stress":2}}},
      {"label":"표현하는 사람 되기","detail":"자신만의 방식으로 작업을 이어가요.","tags":["creative"],"effects":{"identity":"art","skills":{"art":7,"music":4},"stats":{"happiness":6}}},
      {"label":"움직이며 배우기","detail":"몸으로 익히는 일에 시간을 써요.","tags":["handsOn","change"],"effects":{"identity":"sports","skills":{"sports":8,"logic":3},"stats":{"health":3}}},
      {"label":"사람과 이야기에 집중하기","detail":"사람을 만나고 세상을 이야기로 알아가요.","tags":["network","care"],"effects":{"identity":"language","skills":{"language":8},"stats":{"social":6}}}
    ]},
    {"id":"teenInterest","category":"romance","weight":1.8,"when":{"school":["middle","high"],"fullMin":13,"hasPartner":false},"context":"interest","memory":true,"title":"하굣길에 함께 갈래?","description":"{subject} 하굣길에 같이 가자고 해요. 버스를 기다리면서 요즘 자주 듣는 노래 얘기를 나눠요.","personality":{"focus":"하굣길에 다가온 마음","strength":{"result":"{withPerson} 음악을 나눠 듣고 앞으로도 함께 걸을 시간을 맞춰요.","effects":{"contact":12,"stats":{"happiness":6,"social":2}}},"weakness":{"result":"어떤 사이로 지낼지 말이 늦어져 둘이 걷는 시간이 잠시 줄어요.","effects":{"contact":-4,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"마음을 전하기","detail":"서로의 마음을 확인하고 천천히 만나기로 해요.","tags":["flirt","change"],"effects":{"date":true,"contact":18,"stats":{"happiness":11,"social":2}}},
      {"label":"친구로 더 알아가기","detail":"서두르지 않고 지금의 사이를 이어가요.","tags":["care"],"effects":{"contact":12,"stats":{"happiness":4}}},
      {"label":"예의를 갖춰 마음을 전하기","detail":"친구 이상의 관계는 원하지 않는다고 말해요.","tags":["conflict"],"effects":{"contact":-3,"stats":{"stress":-4}}}
    ]},
    {"id":"highTrack","category":"career","at":104,"title":"어떤 고등학교에 갈까","description":"진로 상담 선생님이 세 가지 길을 소개해요. 어디에 지원할지 오늘 정해요.","memory":true,"personality":{"focus":"고등학교 지원","strength":{"result":"실습 비중과 계속 배우고 싶은 기술을 살피고 직업계고 지원을 결정해요.","effects":{"track":"tech","skills":{"logic":5,"study":3}}},"weakness":{"result":"충분히 비교할 시간을 놓쳐 익숙한 일반고로 지원서를 내요.","effects":{"track":"general","skills":{"study":3},"stats":{"stress":5}}}},"choices":[
      {"label":"일반고에 진학하기","detail":"여러 과목을 공부하며 대학과 다른 길을 함께 살펴요.","tags":["study","routine"],"effects":{"track":"general","skills":{"study":6,"language":3}}},
      {"label":"예술·체육계 고교에 지원하기","detail":"실기와 작품에 더 많은 시간을 써요.","tags":["creative","handsOn"],"effects":{"track":"arts","skills":{"art":5,"music":5,"sports":4}}},
      {"label":"직업계고에 진학하기","detail":"현장 실습과 자격 준비를 시작해요.","tags":["handsOn","strategy"],"effects":{"track":"tech","skills":{"logic":7,"study":3}}}
    ]},
    {"id":"highEntry","category":"school","at":108,"title":"세 번째 입학식","description":"{track}의 교문을 열었어요. 시간표와 동아리가 전과 달라요.","context":"peer","personality":{"focus":"낯선 고등학교 교실","strength":{"result":"{withPerson} 통학과 수업 관련 정보를 나누고 배울 과목을 확인해요.","effects":{"contact":6,"trackPractice":true,"stats":{"social":3}}},"weakness":{"result":"첫 주 일정이 겹치면서 과목 안내를 뒤늦게 읽어요.","effects":{"skills":{"study":2},"stats":{"stress":5,"energy":-3}}}},"choices":[
      {"label":"전공 연습과 학습 계획 세우기","detail":"올해 키우고 싶은 실력을 적어 봐요.","tags":["routine","study"],"effects":{"trackPractice":true,"stats":{"stress":2}}},
      {"label":"반 친구들과 자리 잡기","detail":"새 학급에서 믿고 말할 수 있는 사람을 만나요.","tags":["network"],"effects":{"contact":11,"stats":{"social":6}}},
      {"label":"생활 리듬부터 챙기기","detail":"통학과 수업에 적응할 시간을 둬요.","effects":{"stats":{"stress":-7,"energy":7}}}
    ]},
    {"id":"mockExam","category":"school","weight":1.4,"when":{"school":["high"],"gradeMin":2,"months":[3,6,9,11]},"title":"모의평가 성적표","description":"성적이 오른 과목과 생각보다 잘 풀리지 않은 과목을 확인했어요. 남은 시간을 어떻게 쓸까요?","personality":{"focus":"모의평가 성적표","strength":{"result":"풀리지 않은 영역을 하나씩 골라 다음 평가의 연습 범위를 줄여요.","effects":{"skills":{"study":6,"logic":3},"stats":{"stress":-3}}},"weakness":{"result":"성적표의 숫자를 오래 붙들다 계획을 다시 짤 시간이 모자라요.","effects":{"skills":{"study":3},"stats":{"stress":6,"energy":-5}}}},"choices":[
      {"label":"기출문제로 약점 채우기","detail":"공부량을 늘려 성적을 끌어올려요.","tags":["study","routine"],"effects":{"skills":{"study":9,"logic":3},"stats":{"stress":7,"energy":-7}}},
      {"label":"포트폴리오와 실기 준비하기","detail":"시험 밖에서 보여 줄 결과물을 만들어요.","tags":["handsOn","creative"],"effects":{"trackPractice":true,"skills":{"art":3},"stats":{"stress":3}}},
      {"label":"선생님과 현실적인 목표 정하기","detail":"목표를 조정하고 수면 시간을 되찾아요.","tags":["care","strategy"],"effects":{"teacher":8,"stats":{"stress":-5,"energy":5}}}
    ]},
    {"id":"finalYear","category":"career","at":140,"memory":true,"title":"수능과 현장 실습 사이","description":"교실 밖으로 나갈 날이 다가왔어요. 지원서와 시험을 앞두고 남은 시간을 어떻게 쓰고 싶은가요?","personality":{"focus":"졸업 전 마지막 준비","strength":{"result":"지원 일정과 남은 수업을 맞추고 제출물 한 가지를 실제로 완성해요.","effects":{"skills":{"study":5,"logic":3,"art":2},"stats":{"stress":-2}}},"weakness":{"result":"준비를 넓게 벌여 시험 직전에 정리할 일이 더 늘어요.","effects":{"skills":{"study":3,"language":1},"stats":{"stress":6,"energy":-6}}}},"choices":[
      {"label":"수능에 집중하기","detail":"기출을 풀고 시험과 대학 지원을 준비해요.","tags":["study","routine"],"effects":{"skills":{"study":8,"logic":4},"stats":{"stress":6,"energy":-6}}},
      {"label":"수시 실기와 면접 준비하기","detail":"준비해 온 작업과 연습을 지원 과정에서 보여줘요.","tags":["creative","handsOn"],"effects":{"trackPractice":true,"skills":{"art":4,"language":3},"stats":{"stress":4}}},
      {"label":"현장 실습과 취업 상담 받기","detail":"일하는 환경을 경험하고 바로 지원할 곳을 찾아요.","tags":["handsOn","strategy"],"effects":{"skills":{"logic":6,"language":4},"teacher":5}}
    ]},
    {"id":"graduation","category":"career","at":144,"title":"졸업 다음에 놓인 길","description":"교복을 벗고 새로운 일상을 시작해요. 지금까지 익힌 능력과 등록금, 생활비를 함께 생각해요.","memory":true,"personality":{"focus":"졸업 뒤 첫 걸음","strength":{"result":"내가 바로 할 수 있는 일을 골라 입사 지원부터 시작해요.","effects":{"career":"search","skills":{"study":4,"language":3},"stats":{"social":2}}},"weakness":{"result":"결정을 급하게 해내기 어려워 준비 기간을 갖고 진로를 다시 살펴요.","effects":{"career":"break","stats":{"stress":3,"energy":3}}}},"choices":[
      {"label":"4년제 대학에 진학하기","detail":"쌓은 능력과 관심 분야에 맞는 전공으로 진학해요.","requires":{"collegeReady":true},"effects":{"enroll":"best"}},
      {"label":"전문대·직업 과정 시작하기","detail":"현장 중심으로 2년 동안 기술을 배워요.","effects":{"enroll":"vocational"}},
      {"label":"바로 취업 준비하기","detail":"지역의 채용 공고에 지원할 수 있어요.","tags":["handsOn","strategy"],"effects":{"career":"search","skills":{"logic":3,"language":3}}},
      {"label":"잠시 쉬고 방향 찾기","detail":"아르바이트와 직무 훈련을 하며 준비해요.","effects":{"career":"break","stats":{"happiness":4,"stress":-10}}}
    ]},
    {"id":"collegeLife","category":"career","weight":1.3,"when":{"career":["college","vocational"],"months":[4,5,9,10]},"title":"지도교수의 제안","description":"전공 프로젝트 팀의 자리가 비었어요. 과제를 더 맡으면 조언과 실무 경험을 얻을 수 있어요.","personality":{"focus":"학과 프로젝트 제안","strength":{"result":"전공에서 꾸준히 맡을 수 있는 범위를 정하고 결과물을 전시해요.","effects":{"majorPractice":true,"skills":{"study":4},"stats":{"social":3,"energy":-3}}},"weakness":{"result":"할 일이 늘면서 같은 과제의 마감이 겹쳐 주말 시간을 써요.","effects":{"majorPractice":true,"stats":{"stress":6,"energy":-6}}}},"choices":[
      {"label":"프로젝트에 참여하기","detail":"시간을 내서 결과물을 만들어요.","tags":["study","strategy"],"effects":{"majorPractice":true,"skills":{"study":4},"stats":{"stress":5}}},
      {"label":"학과 사람들과 스터디하기","detail":"도움을 주고받으며 수업을 따라가요.","tags":["care","network"],"effects":{"meet":"friend","skills":{"study":4,"language":3},"stats":{"social":4}}},
      {"label":"지금 일정에 집중하기","detail":"과제를 늘리지 않고 무리하지 않아요.","effects":{"stats":{"stress":-5,"energy":7}}}
    ]},
    {"id":"firstJobPressure","category":"career","auto":true,"when":{"career":["work"],"jobMonthsMin":4},"title":"일을 배운다는 것","description":"실수를 수습하고 늦게 퇴근한 날, 동료가 어려운 점을 먼저 이야기해 보라고 해요.","memory":true,"personality":{"focus":"첫 직장에서 익숙해지기","strength":{"result":"다음에는 같은 오류가 덜 나도록 확인할 순서와 동료에게 물을 일을 정해요.","effects":{"jobPractice":true,"skills":{"logic":3},"stats":{"stress":-4}}},"weakness":{"result":"도움을 청할 말을 충분히 못 꺼내 같은 부분을 늦게까지 확인해요.","effects":{"jobPractice":true,"stats":{"stress":6,"energy":-6}}}},"choices":[
      {"label":"모르는 점을 기록해 질문하기","detail":"내가 해낼 수 있는 기준을 다시 잡아요.","tags":["study","routine"],"effects":{"jobPractice":true,"stats":{"stress":-4,"energy":2}}},
      {"label":"도움을 주고받는 동료 되기","detail":"동료와 일을 나누고 신뢰를 쌓아요.","tags":["care","network"],"effects":{"meet":"friend","stats":{"social":6,"happiness":5}}},
      {"label":"혼자서 끝까지 책임지기","detail":"숙련은 빨라지지만 여유 시간이 줄어요.","tags":["strategy"],"effects":{"jobPractice":true,"skills":{"logic":4},"stats":{"stress":9,"energy":-10}}}
    ]},
    {"id":"evaluation","category":"career","when":{"career":["work"],"jobMonthsMin":18,"months":[1,12]},"repeat":30,"weight":1.9,"title":"연말 평가 면담","description":"성과와 맡은 역할을 놓고 면담할 시간이에요. 여기서 요구한 내용이 다음 일상에 영향을 줘요.","personality":{"focus":"연말 평가 면담","strength":{"result":"실제 맡아 온 역할을 짚어 보고 추가 책임과 월급 인상을 합의해요.","effects":{"promotion":true,"jobPractice":true,"stats":{"stress":2}}},"weakness":{"result":"원했던 조건을 충분히 정리하지 못해 다음 면담으로 넘겨요.","effects":{"jobPractice":true,"stats":{"stress":5,"energy":-3}}}},"choices":[
      {"label":"성과를 정리하고 보상 요청하기","detail":"인상 가능성을 높이는 대신 책임이 커져요.","tags":["strategy","conflict"],"effects":{"promotion":true,"stats":{"stress":5}}},
      {"label":"근무 일정을 조정하기","detail":"일과 생활을 병행할 시간을 확보해요.","tags":["care"],"effects":{"stats":{"stress":-10,"happiness":5,"energy":5}}},
      {"label":"새 기술을 먼저 배우기","detail":"급여보다 앞으로의 선택지를 넓혀요.","tags":["study","change"],"effects":{"jobPractice":true,"skills":{"study":4}}}
    ]},
    {"id":"restructure","category":"career","when":{"career":["work"],"jobMonthsMin":10,"regime":"cool","ageMin":24,"maxAge":65},"repeat":72,"weight":0.6,"memory":true,"title":"팀이 개편된다는 통보","description":"회사가 사업을 줄이고 있어요. 남은 자리는 다른 업무예요. 퇴직 후에 새 일을 찾을 수도 있어요.","personality":{"focus":"팀 개편 통보","strength":{"result":"업무가 바뀌어도 쓸 수 있는 기술과 함께 일할 사람을 먼저 확인해요.","effects":{"jobPractice":true,"skills":{"logic":3},"stats":{"social":2,"stress":2}}},"weakness":{"result":"새 팀의 업무 순서를 잘 확인하지 못해 적응하는 주말이 길어져요.","effects":{"jobPractice":true,"stats":{"stress":7,"energy":-6}}}},"choices":[
      {"label":"새 팀의 일을 배운다","detail":"고용을 유지하고 다른 직무에 적응해요.","tags":["change","handsOn"],"effects":{"jobPractice":true,"stats":{"stress":9,"energy":-7}}},
      {"label":"권고사직과 이직을 받아들인다","detail":"현 직무를 마치고 구직을 다시 시작해요.","effects":{"quit":"layoff","stats":{"stress":6}}},
      {"label":"독립해서 일해 보기","detail":"퇴직 후 프로젝트 단위로 일해요.","tags":["change","strategy"],"effects":{"quit":"freelance","stats":{"happiness":5,"stress":4}}}
    ]},
    {"id":"networkReferral","category":"career","weight":2.4,"repeat":18,"lead":true,"when":{"adult":true,"career":["search","break","work","freelance"],"jobReferralReady":true,"statMin":{"social":58}},"title":"지인을 통한 채용 소식","description":"예전에 알던 사람이 이력서를 보낼 만한 자리를 알려줘요. 준비가 되어 있다면 담당자에게 소개해 줄 수 있다고 해요.","personality":{"focus":"지인이 알려 준 채용","strength":{"result":"지금 준비한 경력으로 지원할 직무를 골라 추천 공고를 받아요.","effects":{"referral":true,"skills":{"language":3},"stats":{"social":4,"stress":1}}},"weakness":{"result":"기회를 제대로 맞춰 보지 못해 이번에는 연락만 남겨요.","effects":{"skills":{"study":2},"stats":{"stress":4,"energy":2}}}},"choices":[
      {"label":"채용 담당자에게 소개받기","detail":"추천 공고가 열리고, 같은 자리의 채용 가능성이 높아져요.","result":"추천받은 직무에 진로 관리에서 지원할 수 있어요.","requires":{"skillMin":{"language":25}},"tags":["network"],"effects":{"referral":true,"stats":{"social":3,"stress":2}}},
      {"label":"공고를 찾아 보고 준비하기","detail":"지원 조건을 읽고 부족한 능력을 키워요.","tags":["study"],"effects":{"skills":{"study":4,"language":3},"stats":{"stress":-2}}}
    ]},
    {"id":"workProject","category":"career","weight":2.15,"repeat":22,"lead":true,"when":{"career":["work"],"jobMonthsMin":8,"statMin":{"energy":55},"skillMin":{"logic":26}},"title":"직장에서 맡게 된 새 과제","description":"팀에서 자주 생기는 업무 문제를 먼저 찾아냈어요. 팀장이 개선안을 실제 업무에 써 보자고 해요.","memory":true,"personality":{"focus":"직장에서 맡을 새 과제","strength":{"result":"업무 범위에 맞게 역할을 나눠 결과를 인정받아요.","effects":{"promotion":true,"skills":{"logic":5},"stats":{"social":2,"energy":-5}}},"weakness":{"result":"개선안을 한꺼번에 추진하다 다시 처리할 일이 생겨요.","effects":{"skills":{"logic":3},"stats":{"stress":8,"energy":-7}}}},"choices":[
      {"label":"팀 과제를 이끌기","detail":"업무 성과를 인정받아 월급이 오를 수 있어요.","requires":{"statMin":{"energy":64}},"tags":["strategy"],"effects":{"promotion":true,"skills":{"logic":5},"stats":{"stress":8,"energy":-10}}},
      {"label":"개선안을 정리해 공유하기","detail":"팀에 방법을 전달하고 기존 일정은 지켜요.","tags":["care"],"effects":{"skills":{"logic":4,"language":2},"stats":{"happiness":3,"stress":-2}}}
    ]},
    {"id":"adultMeeting","category":"romance","auto":true,"when":{"fullMin":20,"fullMax":35,"hasPartner":false},"context":"adultInterest","memory":true,"title":"친구를 따라 나간 작은 모임","description":"친구가 모임에서 {object} 소개해 줬어요. 대화가 잘 통해 헤어지기 전에 연락처를 나눌까 생각 중이에요.","personality":{"focus":"모임에서 만난 지인","strength":{"result":"{withPerson} 다시 나눌 만한 이야기를 찾고 연락처를 교환해요.","effects":{"contact":12,"stats":{"social":4,"happiness":4}}},"weakness":{"result":"대화에 마음이 쏠려 다음에 만날 계획까지는 정하지 못해요.","effects":{"contact":1,"stats":{"happiness":2,"stress":3}}}},"choices":[
      {"label":"다시 만나 잘 알아가기","detail":"서로 시간을 내어 연애를 시작해요.","tags":["flirt","change"],"effects":{"date":true,"contact":14,"stats":{"happiness":9,"social":3}}},
      {"label":"친구로 연락하기","detail":"마음을 서두르지 않고 편하게 만나요.","tags":["care"],"effects":{"contact":11,"stats":{"social":4}}},
      {"label":"오늘의 대화로 남기기","detail":"즐거웠던 모임을 좋은 기억으로만 남겨요.","effects":{"stats":{"happiness":3}}}
    ]},
    {"id":"newAcquaintance","category":"friend","when":{"adult":true,"hasPartner":false},"context":"adultInterest","repeat":23,"weight":1.45,"title":"새로운 사람이 있는 자리","description":"취미 얘기를 나누다 보니 {withPerson} 대화가 잘 통했어요. 모임이 끝나기 전에 다음에 같이 할 일을 정할 수 있어요.","personality":{"focus":"취미 모임에서","strength":{"result":"{withPerson} 둘 다 갈 수 있는 다음 모임을 골라 인사를 마쳐요.","effects":{"contact":10,"stats":{"social":4,"happiness":3}}},"weakness":{"result":"하고 싶은 이야기가 정리되지 않아 다음 만남 제안을 놓쳐요.","effects":{"contact":-4,"stats":{"stress":3,"energy":1}}}},"choices":[
      {"label":"둘이 다시 만나기","detail":"서로의 호감을 확인해요.","tags":["flirt","network"],"effects":{"date":true,"contact":15,"stats":{"happiness":7}}},
      {"label":"모임에서 다시 보기","detail":"같은 취미를 가진 사람으로 남아요.","tags":["care"],"effects":{"contact":8,"stats":{"social":4}}},
      {"label":"기분 좋게 인사하고 헤어지기","detail":"오늘은 여기까지예요.","effects":{"stats":{"happiness":2}}}
    ]},
    {"id":"dateMemory","category":"romance","when":{"hasPartner":true,"partnerMin":58},"context":"partner","repeat":30,"weight":1.7,"memory":true,"title":"함께 하루를 비워 둔 날","description":"{withPerson} 오랜만에 쉬는 날이 겹쳤어요. 미뤄 둔 약속을 잡거나 천천히 동네를 걸을 수 있어요.","personality":{"focus":"쉬는 날 함께 만나기","strength":{"result":"{withPerson} 각자 하고 싶은 일을 하나씩 넣어 부담 없는 하루를 보내요.","effects":{"contact":13,"stats":{"happiness":8,"stress":-4,"energy":-3}}},"weakness":{"result":"일정을 너무 많이 잡아 쉬는 날 끝에 둘 다 지쳐요.","effects":{"contact":-4,"stats":{"happiness":3,"stress":4,"energy":-6}}}},"choices":[
      {"label":"동네를 오래 걷기","detail":"사진을 찍고 평소 못한 이야기를 나눠요.","tags":["care"],"effects":{"contact":8,"stats":{"happiness":7,"stress":-5}}},
      {"label":"좋아하는 곳에 함께 가기","detail":"식사와 나들이를 위한 비용이 들어요.","cost":68000,"tags":["flirt","change"],"effects":{"contact":14,"stats":{"happiness":10,"stress":-6}}}
    ]},
    {"id":"partnerDistance","category":"romance","auto":true,"repeat":18,"when":{"hasPartner":true,"partnerMax":41},"context":"partner","memory":true,"title":"얼굴 보고 나눈 이야기","description":"{subject} 요즘 얼굴 보고 얘기할 일이 줄었다고 말해요. 서로 시간을 낼 수 있는 날부터 확인해 볼 수 있어요.","personality":{"focus":"줄어든 대화 다시 시작하기","strength":{"result":"{withPerson} 요즘 놓쳤던 얘기를 나누고 다음에 연락할 시간을 맞춰요.","effects":{"contact":16,"stats":{"happiness":4,"stress":-6}}},"weakness":{"result":"서로 불편해진 지점을 충분히 풀지 못해서 대화를 다시 약속해요.","effects":{"contact":-6,"stats":{"stress":5,"energy":1}}}},"choices":[
      {"label":"듣고, 달라질 계획 세우기","detail":"각자의 시간을 확인하고 연락할 시간을 정해요.","tags":["care","conflict"],"effects":{"contact":17,"stats":{"stress":-4}}},
      {"label":"당분간 서로의 공간을 존중하기","detail":"관계가 더 멀어질 수도 있어요.","effects":{"contact":-9,"stats":{"stress":1}}},
      {"label":"관계를 정리하기","detail":"연인으로 함께한 시간에 인사해요.","tags":["conflict"],"effects":{"separate":true,"stats":{"happiness":-12,"stress":4}}}
    ]},
    {"id":"marriage","category":"romance","auto":true,"when":{"adult":true,"fullMin":23,"hasPartner":true,"married":false,"marriageReady":true},"repeat":36,"context":"partner","memory":true,"title":"앞으로도 함께 살까","description":"{withPerson} 어디서 출퇴근할지, 양가에는 어떻게 인사할지 얘기하다 보니 결혼 이야기가 나왔어요.","personality":{"focus":"둘이 나눈 결혼 이야기","strength":{"result":"{withPerson} 가까운 사람에게 소식을 전하고 혼인신고 일정부터 잡아요.","effects":{"marry":true,"contact":11,"stats":{"happiness":9,"stress":1}}},"weakness":{"result":"{withPerson} 현실적인 생활 이야기를 다 못해서 결혼 논의를 잠시 미뤄요.","effects":{"contact":-4,"stats":{"stress":4,"energy":2}}}},"choices":[
      {"label":"혼인신고하고 함께 살기","detail":"생활비를 나누고 가족으로서의 일상을 시작해요.","effects":{"marry":true,"contact":12,"stats":{"happiness":12}}},
      {"label":"작은 결혼식으로 축하하기","detail":"가까운 사람들을 초대해 약속을 나눠요.","cost":3200000,"tags":["care","network"],"effects":{"marry":true,"contact":16,"stats":{"happiness":16}}},
      {"label":"지금의 관계를 유지하기","detail":"둘 다 준비되었을 때 다시 이야기해요.","effects":{"contact":2,"stats":{"stress":-4}}}
    ]},
    {"id":"familyPlan","category":"family","auto":true,"repeat":36,"when":{"adult":true,"fullMin":24,"fullMax":45,"hasPartner":true,"married":true,"canPlanChild":true},"context":"partner","memory":true,"title":"둘이서 생각해 보는 육아","description":"{withPerson} 아이를 키우게 되면 근무나 집안일을 어떻게 나눌지, 가까운 어린이집은 어떤지 얘기해요.","personality":{"focus":"가족의 다음 생활","strength":{"result":"{withPerson} 돌봄과 일을 나눌 수 있는지 확인하고 아이를 맞이할 준비를 시작해요.","effects":{"planChild":true,"contact":8,"stats":{"happiness":5,"stress":2}}},"weakness":{"result":"생활을 나눌 방법을 더 정리한 뒤에 아이 이야기를 하기로 해요.","effects":{"contact":1,"stats":{"stress":3,"energy":1}}}},"choices":[
      {"label":"아이를 맞이할 준비하기","detail":"생활비와 돌봄 일정을 함께 계획해요.","tags":["care","strategy"],"effects":{"planChild":true,"contact":6,"stats":{"happiness":5,"stress":3}}},
      {"label":"둘의 일상을 이어가기","detail":"지금의 가족 형태와 일상을 유지해요.","effects":{"contact":3,"stats":{"stress":-5}}},
      {"label":"다음 기회에 이야기하기","detail":"지금은 준비할 시간이 더 필요해요.","effects":{"stats":{"stress":-3}}}
    ]},
    {"id":"childCare","category":"family","weight":1.6,"repeat":36,"when":{"hasYoungChild":true},"context":"child","title":"일정을 바꿔야 하는 아침","description":"{subject} 아파서 오늘은 집에서 쉬어야 해요. 이미 잡힌 일정이 있어 누가 곁에 있을지 정해야 해요.","personality":{"focus":"아이 곁에 있어야 하는 아침","strength":{"result":"{person}의 곁을 지킬 사람과 오늘 꼭 할 일을 다시 맞춰요.","effects":{"contact":10,"family":5,"stats":{"stress":-4,"energy":-4}}},"weakness":{"result":"하루 일정을 너무 많이 지키려다 돌봄을 나누는 연락이 늦어요.","effects":{"contact":1,"stats":{"stress":6,"energy":-6}}}},"choices":[
      {"label":"직접 곁에서 돌보기","detail":"다른 일정을 미루고 아이와 함께 있어요.","tags":["care"],"effects":{"contact":12,"stats":{"energy":-10,"happiness":3}}},
      {"label":"가족에게 도움을 요청하기","detail":"돌봄을 나누고 다음 일정을 정해요.","tags":["network","care"],"effects":{"family":4,"contact":5,"stats":{"stress":-5}}},
      {"label":"유료 돌봄 알아보기","detail":"필요한 서비스를 찾아 예약해요.","cost":96000,"tags":["strategy"],"effects":{"contact":4,"stats":{"stress":-4,"energy":4}}}
    ]},
    {"id":"rentNotice","category":"money","weight":1.25,"repeat":34,"when":{"renting":true},"title":"다음 임대차 계약","description":"집 계약을 갱신할 때가 다가와요. 주변 시세를 살피고 계약 조건을 확인할 수 있어요.","personality":{"focus":"다음 월세 계약","strength":{"result":"계약서를 비교하고 월세를 낮출 수 있는 조항을 확인해요.","effects":{"rentDiscount":true,"skills":{"logic":4},"stats":{"stress":-2}}},"weakness":{"result":"답을 늦게 정하는 바람에 원래 제안받은 조건으로 갱신해요.","effects":{"skills":{"logic":1},"stats":{"stress":5,"energy":-2}}}},"choices":[
      {"label":"주변 매물과 계약 조건 비교하기","detail":"비슷한 조건을 찾아 월세를 조정해요.","tags":["strategy","study"],"effects":{"rentDiscount":true,"stats":{"stress":2}}},
      {"label":"안정적인 조건으로 유지하기","detail":"이사 비용과 시간을 아껴요.","effects":{"stats":{"stress":-3,"energy":3}}}
    ]},
    {"id":"neighborhood","category":"society","weight":1.16,"repeat":42,"when":{"adult":true},"title":"우리 동네의 작은 공청회","description":"주민센터에서 도서관과 버스 노선 의견을 받아요. 자주 쓰는 시설에 대해 말할 수 있어요.","personality":{"focus":"주민 공청회","strength":{"result":"우리 동네 사람들이 자주 쓰는 길을 설명해 교통 의제에 의견을 남겨요.","effects":{"policy":"transit","civic":5,"stats":{"social":4}}},"weakness":{"result":"의견을 모으는 시간이 흘러 그 자리에서 내 제안까지는 내지 못해요.","effects":{"civic":1,"stats":{"stress":3}}}},"choices":[
      {"label":"대중교통이 필요한 곳 제안하기","detail":"동네 교통과 지역 활동에 관심을 가져요.","tags":["network","strategy"],"effects":{"policy":"transit","civic":5,"stats":{"social":3}}},
      {"label":"돌봄과 문화 시설 이야기하기","detail":"이웃의 생활을 듣고 의견을 나눠요.","tags":["care"],"effects":{"policy":"culture","civic":5,"stats":{"social":4,"happiness":3}}},
      {"label":"자료만 받아 보기","detail":"동네 소식을 기록해 둬요.","effects":{"civic":1}}
    ]},
    {"id":"holiday","category":"family","weight":1.4,"repeat":36,"when":{"adult":true,"months":[1,2,9,10]},"title":"명절 연휴가 다가와요","description":"오랜만에 가족과 일정을 맞출 수 있어요. 귀성길을 알아보거나, 각자 쉬면서 안부를 나눌 수 있어요.","personality":{"focus":"명절 연휴 계획","strength":{"result":"가족에게 할 수 있는 일과 쉴 수 있는 시간을 미리 나눠요.","effects":{"family":8,"stats":{"happiness":6,"stress":-4,"energy":-2}}},"weakness":{"result":"연휴 약속을 지나치게 잡아 가족을 만난 뒤에도 쉴 시간이 없어요.","effects":{"family":3,"stats":{"happiness":3,"stress":5,"energy":-7}}}},"choices":[
      {"label":"가족이 있는 곳에 다녀오기","detail":"함께 식탁을 차리고 오랜 이야기를 나눠요.","cost":81000,"tags":["care","network"],"effects":{"family":10,"stats":{"happiness":7,"energy":-5}}},
      {"label":"동네에서 연휴 보내기","detail":"밀린 휴식을 충분히 챙겨요.","effects":{"stats":{"stress":-10,"energy":11,"happiness":3}}},
      {"label":"전화로 안부를 물으며 근황 나누기","detail":"자주 보지 못한 사람에게 연락해요.","tags":["care"],"effects":{"family":4,"stats":{"happiness":3,"social":2}}}
    ]},
    {"id":"election","category":"society","auto":"election","when":{"fullMin":18},"title":"투표 안내를 받았어요","description":"이번 달은 {election}가 열려요. 관심 있는 생활 의제를 살핀 뒤 투표할 수 있어요.","personality":{"focus":"투표 준비","strength":{"result":"생활과 가까운 공약을 읽고 그중 중요한 의제를 기준으로 투표해요.","effects":{"vote":true,"policy":"care","civic":5,"skills":{"logic":2}}},"weakness":{"result":"공약 비교를 미루다 투표 시간을 놓쳐 다음에는 미리 준비하기로 해요.","effects":{"civic":1,"stats":{"stress":2}}}},"choices":[
      {"label":"교통·지역 인프라를 살펴 투표하기","detail":"주거지의 교통 의제에 관심을 표현해요.","tags":["strategy"],"effects":{"vote":true,"policy":"transit","civic":5}},
      {"label":"생활비·돌봄 공약을 살펴 투표하기","detail":"지역사회와 가족의 돌봄 의제를 살펴요.","tags":["care"],"effects":{"vote":true,"policy":"care","civic":5}},
      {"label":"이번에는 참여하지 않기","detail":"투표 참여 기록을 남기지 않아요.","effects":{}}
    ]},
    {"id":"burnout","category":"health","auto":true,"repeat":26,"lead":true,"when":{"statMin":{"stress":74},"ageMin":15},"title":"몸이 보내는 신호","description":"아침에 일어날 때마다 몸이 무겁고 쉬는 날에도 생각이 많아요. 이번 달 일정을 조정할 수 있어요.","memory":true,"personality":{"focus":"몸이 보내는 신호","strength":{"result":"당장 미룰 일을 정하고 주변에 알려 한 주의 수면과 여유를 되찾아요.","effects":{"stats":{"stress":-16,"health":5,"energy":11}}},"weakness":{"result":"끝내고 쉬려던 일들에 시간이 더 걸려 피로가 깊어져요.","effects":{"skills":{"study":2},"stats":{"stress":5,"health":-4,"energy":-8}}}},"choices":[
      {"label":"쉬는 일정을 먼저 잡기","detail":"잠과 식사를 챙기며 일을 줄여요.","effects":{"stats":{"stress":-20,"health":5,"energy":14}}},
      {"label":"믿는 사람에게 털어놓기","detail":"상황을 알리고 함께 방법을 찾아요.","tags":["care","conflict"],"effects":{"family":6,"stats":{"stress":-15,"happiness":5}}},
      {"label":"이번 일정을 마친 뒤 쉬기","detail":"해야 할 일은 끝나지만 몸에 부담이 남아요.","effects":{"skills":{"study":3},"stats":{"stress":-3,"health":-5}}}
    ]},
    {"id":"weekendPause","category":"health","weight":2.25,"repeat":12,"lead":true,"when":{"adult":true,"statMax":{"happiness":43}},"title":"주말까지 무기력한 날","description":"쉬는 날인데도 뭘 하고 싶은지 떠오르지 않아요. 이번 주말은 시간을 조금 다르게 써 볼 수 있어요.","personality":{"focus":"기운 없는 주말","strength":{"result":"지금 할 수 있는 산책이나 짧은 전화 하나를 골라 하루를 다르게 보내요.","effects":{"stats":{"happiness":7,"health":3,"stress":-5,"energy":3}}},"weakness":{"result":"시간을 두고 고민하다 하던 대로 보낸 탓에 기분 전환 기회를 놓쳐요.","effects":{"stats":{"energy":3,"happiness":-2,"stress":3}}}},"choices":[
      {"label":"가까운 하천길 걷기","detail":"집 근처를 한 바퀴 걸으면서 생각을 정리해요.","tags":["handsOn"],"effects":{"stats":{"health":3,"happiness":7,"stress":-5}}},
      {"label":"가족에게 전화해 얘기하기","detail":"요즘 어떻게 지내는지 솔직하게 말해요.","tags":["care"],"effects":{"family":5,"stats":{"happiness":5,"social":3,"stress":-4}}},
      {"label":"조용히 집에서 쉬기","detail":"바빴던 일상을 잠깐 멈추고 잠을 챙겨요.","effects":{"stats":{"happiness":4,"energy":8}}}
    ]},
    {"id":"oldFriend","category":"friend","when":{"adult":true,"hasFriends":true,"ageMin":28},"context":"friend","weight":1.3,"repeat":68,"memory":true,"title":"오랜만에 온 연락","description":"한동안 못 만났던 {person}에게서 안부 메시지가 왔어요. 평일 저녁에 시간이 나는지 묻네요.","personality":{"focus":"오랜 친구와의 연락","strength":{"result":"{withPerson} 가볍게 만날 시간을 정해 오래 쌓인 이야기를 나눠요.","effects":{"contact":16,"stats":{"happiness":6,"social":3}}},"weakness":{"result":"답장을 깊게 생각하느라 약속 날짜를 잡지 못해 연락만 이어져요.","effects":{"contact":2,"stats":{"stress":3,"energy":1}}}},"choices":[
      {"label":"시간을 내어 만나기","detail":"가까운 식당에 앉아 못다 한 이야기를 나눠요.","cost":32000,"tags":["care","network"],"effects":{"contact":19,"stats":{"happiness":7,"stress":-4}}},
      {"label":"길게 답장을 보내기","detail":"그동안 있었던 일을 차분히 알려줘요.","tags":["care"],"effects":{"contact":10,"stats":{"happiness":3}}},
      {"label":"안부만 짧게 보내기","detail":"바쁜 일상이 조금 더 이어져요.","effects":{"contact":2}}
    ]},
    {"id":"midlife","category":"growth","auto":true,"when":{"ageMin":40},"memory":true,"title":"지금부터의 절반","description":"오래 해 온 일도, 잊고 있던 취미도 있어요. 앞으로 몇 년을 어디에 쓰고 싶은지 생각해요.","personality":{"focus":"인생의 후반 계획","strength":{"result":"앞으로 쓰고 싶은 시간을 정하고 예전부터 좋아한 일을 다시 연습해요.","effects":{"identityPractice":true,"stats":{"happiness":9,"stress":-6}}},"weakness":{"result":"할 일을 많이 바꾸려다 한 가지도 바로 시작하지 못해요.","effects":{"skills":{"study":3},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"잊었던 취미 다시 시작하기","detail":"일상을 채울 즐거움을 찾아요.","tags":["creative","change"],"effects":{"stats":{"happiness":12,"stress":-8},"identityPractice":true}},
      {"label":"다음 직업의 가능성 열기","detail":"학습과 직무 기술에 시간을 더 써요.","tags":["study","strategy"],"effects":{"skills":{"study":7,"logic":7},"stats":{"stress":3}}},
      {"label":"곁에 있는 사람들과 지내기","detail":"일정보다 관계를 먼저 돌아봐요.","tags":["care"],"effects":{"family":9,"stats":{"happiness":8,"social":4}}}
    ]},
    {"id":"elderParent","category":"family","when":{"ageMin":37,"parentAlive":true},"context":"parent","repeat":60,"weight":1.25,"memory":true,"title":"부모님의 병원 가는 날","description":"{subject} 요즘 병원에 혼자 오가는 길이 힘들어졌다고 해요. 다음 진료에 맞춰 누구와 갈지 이야기해요.","personality":{"focus":"부모님의 진료 일정","strength":{"result":"{withPerson} 같이 갈 날짜와 다른 가족이 도울 수 있는 일을 나눠요.","effects":{"contact":13,"family":5,"stats":{"stress":-3,"energy":-5}}},"weakness":{"result":"모든 준비를 혼자 정리하려다 약속 전달이 늦어져 다시 일정을 맞춰요.","effects":{"contact":3,"stats":{"stress":7,"energy":-6}}}},"choices":[
      {"label":"정기적으로 찾아뵙기","detail":"이동 시간과 에너지를 써서 곁을 지켜요.","tags":["care"],"effects":{"contact":15,"stats":{"happiness":4,"energy":-8}}},
      {"label":"동네 돌봄 서비스를 알아보기","detail":"가족이 오래 지속할 수 있는 방법을 찾아요.","tags":["strategy","network"],"effects":{"contact":8,"civic":3,"stats":{"stress":-4}}},
      {"label":"가족과 일정을 나누기","detail":"혼자 감당하지 않고 함께 챙겨요.","tags":["care"],"effects":{"family":5,"stats":{"stress":-3}}}
    ]},
    {"id":"healthReview","category":"health","when":{"fullMin":40,"months":[4,10,11]},"repeat":50,"weight":1.35,"title":"건강검진 안내문","description":"검진 안내가 도착했어요. 꾸준히 관리할 방법을 정하는 기회예요.","personality":{"focus":"건강검진 안내","strength":{"result":"갈 시간을 먼저 잡고 꾸준히 지킬 생활 습관 한 가지를 정해요.","effects":{"stats":{"health":8,"stress":-4,"energy":3}}},"weakness":{"result":"지금 바로 고쳐야 할 생활 습관을 정하지 못해 다음 안내를 기다려요.","effects":{"stats":{"stress":5,"energy":2}}}},"choices":[
      {"label":"일정과 검진을 예약하기","detail":"생활습관을 돌아보고 필요한 상담을 받아요.","cost":18000,"tags":["routine"],"effects":{"stats":{"health":9,"stress":-4}}},
      {"label":"운동과 수면 시간을 새로 잡기","detail":"오늘부터 지킬 수 있는 일정을 적어 봐요.","tags":["handsOn"],"effects":{"stats":{"health":5,"stress":-5,"energy":8}}}
    ]},
    {"id":"retiring","category":"retire","auto":true,"when":{"fullMin":60,"retired":false,"notEnrolled":true},"memory":true,"title":"오래 일한 자리의 끝","description":"앞으로의 생활비와 하루의 시간을 함께 생각하게 됐어요. 은퇴할지 일을 조금 더 이어갈지 정해요.","personality":{"focus":"일터를 떠날 시점","strength":{"result":"지금까지의 생활비를 정리하고 은퇴 후 시간을 쓰는 방법을 계획해요.","effects":{"retire":true,"stats":{"happiness":8,"stress":-10,"energy":7}}},"weakness":{"result":"일을 그만둔 뒤에 할 일을 다 정하려다 결정을 다음 기회로 미뤄요.","effects":{"stats":{"stress":5,"energy":-3}}}},"choices":[
      {"label":"일터를 떠나 은퇴하기","detail":"지금 일의 수입은 끝나고 은퇴 생활이 시작돼요.","effects":{"retire":true,"stats":{"happiness":8,"stress":-15,"energy":9}}},
      {"label":"지금 하는 일을 이어가기","detail":"직업과 소득을 유지해요. 진로 메뉴에서 나중에 은퇴할 수 있어요.","effects":{"stats":{"stress":3,"energy":-3}}},
      {"label":"일의 양을 줄여 독립하기","detail":"가능한 일만 맡으며 속도를 조절해요.","tags":["change"],"effects":{"quit":"freelance","stats":{"stress":-7,"happiness":4}}}
    ]},
    {"id":"grownChild","category":"family","auto":true,"repeat":20,"when":{"grownChild":true},"context":"grownChild","memory":true,"title":"집을 나서는 자녀","description":"{subject} 직장이나 학교에 다니기 편한 곳에 방을 구했어요. 주말에 박스를 옮긴 뒤 같이 저녁을 먹기로 해요.","personality":{"focus":"자녀가 구한 첫 살림","strength":{"result":"{withPerson} 이삿짐과 필요한 연락을 나누고 집을 나서는 날을 함께 맞아요.","effects":{"launchChild":true,"contact":14,"stats":{"happiness":6,"energy":-5}}},"weakness":{"result":"설레고 서운한 마음을 제때 전하지 못했지만 {subject} 약속한 대로 이사해요.","effects":{"launchChild":true,"contact":2,"stats":{"stress":4,"happiness":-1}}}},"choices":[
      {"label":"이사하는 날 함께 가기","detail":"박스를 들고 첫 저녁을 함께 먹어요.","tags":["care"],"effects":{"launchChild":true,"contact":13,"stats":{"happiness":5,"energy":-5}}},
      {"label":"살림에 보태 주기","detail":"새 출발을 위한 돈을 건네요.","cost":850000,"tags":["care"],"effects":{"launchChild":true,"contact":17,"stats":{"happiness":7}}},
      {"label":"집에 돌아올 때까지 기다리기","detail":"스스로 선택해 나가는 시간을 존중해요.","effects":{"launchChild":true,"contact":4}}
    ]},
    {"id":"grandchild","category":"family","auto":true,"repeat":36,"when":{"grandchildReady":true},"context":"grandchildParent","memory":true,"title":"손주 소식을 들은 날","description":"{subject} 아이가 태어났다고 먼저 연락해요. 가족이 편할 때 처음 만나러 갈 수 있어요.","personality":{"focus":"손주 소식에 답하기","strength":{"result":"{withPerson} 편한 만남 시간을 맞추고 새 가족을 맞이해요.","effects":{"grandchild":true,"contact":12,"stats":{"happiness":5}}},"weakness":{"result":"기쁜 마음에 일정을 급히 잡았다가 조정해요. 손주가 가족에 합류한 기쁨은 남아요.","effects":{"grandchild":true,"contact":2,"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"손주를 만나 이야기 들려주기","detail":"세대를 잇는 첫 기억을 만들어요.","tags":["care"],"effects":{"grandchild":true,"contact":11,"stats":{"happiness":12}}},
      {"label":"필요한 돌봄을 함께 계획하기","detail":"가족의 생활 방식에 맞춰 도움을 나눠요.","tags":["care","strategy"],"effects":{"grandchild":true,"contact":9,"stats":{"happiness":8,"energy":-4}}}
    ]},
    {"id":"retireHobby","category":"retire","weight":1.55,"repeat":49,"when":{"retired":true},"title":"시간표가 바뀐 아침","description":"일하던 시간에 이제 내가 하고 싶은 일을 고를 수 있어요. 동네에 새로 열린 수업과 모임이 있어요.","memory":true,"personality":{"focus":"은퇴 뒤 달라진 아침","strength":{"result":"하고 싶었던 일 하나를 꾸준히 배우며 동네 사람과 함께할 시간을 만들어요.","effects":{"identityPractice":true,"meet":"friend","stats":{"happiness":7,"social":4}}},"weakness":{"result":"하고 싶은 일이 많아 계획을 정하다 시간을 놓쳐 집에서 쉬어요.","effects":{"stats":{"energy":4,"happiness":1,"stress":3}}}},"choices":[
      {"label":"동네 문화 수업 다니기","detail":"오래 좋아했던 것을 사람들과 배워요.","cost":39000,"tags":["creative","network"],"effects":{"identityPractice":true,"meet":"friend","stats":{"happiness":10,"social":5}}},
      {"label":"천천히 걷는 모임 시작하기","detail":"가까운 길을 정해 정기적으로 걸어요.","tags":["handsOn"],"effects":{"stats":{"health":7,"happiness":5,"social":6}}},
      {"label":"집에서 오래된 사진 정리하기","detail":"가족에게 건넬 사진들을 골라요.","tags":["creative","care"],"effects":{"family":7,"stats":{"happiness":7,"stress":-4}}}
    ]},
    {"id":"legacy","category":"retire","auto":true,"when":{"fullMin":75},"title":"남겨 두고 싶은 장면","description":"한동안 펼치지 않았던 사진을 골랐어요. 그날의 나를 떠올리면 무엇이 먼저 생각나나요?","memory":true,"personality":{"focus":"오래 남길 사진","strength":{"result":"사진 몇 장을 골라 날짜와 사람의 이름을 적고 가족에게 건네요.","effects":{"skills":{"art":4,"language":4},"family":6,"stats":{"happiness":6}}},"weakness":{"result":"사진마다 마음이 오래 머물러 오늘은 정리를 다 마치지 못해요.","effects":{"skills":{"art":2},"stats":{"stress":3,"energy":-3}}}},"choices":[
      {"label":"소중한 사람에게 편지 쓰기","detail":"고마웠던 시간을 글로 남겨요.","tags":["care","creative"],"effects":{"family":8,"stats":{"happiness":10}}},
      {"label":"살아온 동네에 다시 가 보기","detail":"변한 풍경 속에서 아는 자리를 찾아요.","cost":75000,"tags":["change"],"effects":{"stats":{"happiness":10,"stress":-7}}},
      {"label":"나만의 앨범을 완성하기","detail":"그때의 마음을 사진 곁에 적어요.","tags":["creative"],"effects":{"stats":{"happiness":9,"stress":-5}}}
    ]},
    {"id":"deskSwitch","category":"friend","when":{"school":["elementary"],"gradeMax":3},"title":"짝꿍이 바뀌는 날","description":"자리표가 바뀌었어요. 새로 옆에 앉은 {subject} 함께 쓰는 연필꽂이를 정리하고 있어요.","weight":1.3,"repeat":9,"context":"peer","personality":{"focus":"새 짝과 자리 정하기","strength":{"result":"{withPerson} 필요한 자리와 물건을 하나씩 맞추며 편하게 앉아요.","effects":{"contact":9,"stats":{"social":3,"stress":-3}}},"weakness":{"result":"자리를 정하는 말이 어긋나 처음엔 서로 물건을 조심스럽게 써요.","effects":{"contact":-3,"stats":{"stress":3,"energy":1}}}},"choices":[
      {"label":"같이 쓸 물건 정하기","detail":"연필과 지우개를 어디에 둘지 먼저 물어요.","tags":["care"],"effects":{"contact":7,"stats":{"social":3,"happiness":2}}},
      {"label":"각자 자리를 쓰기로 하기","detail":"책상을 나누고 조용히 다음 수업을 준비해요.","tags":["routine"],"effects":{"skills":{"study":2},"stats":{"stress":-2}}}
    ]},
    {"id":"rainyDismissal","category":"school","when":{"school":["elementary"],"months":[6,7,8,9]},"title":"비가 쏟아지는 하굣길","description":"수업이 끝나자 운동장에 물이 고여요. 교실에 남아 빗줄기가 약해지길 기다릴 수 있어요.","weight":1.3,"repeat":15,"personality":{"focus":"비 오는 날의 귀가","strength":{"result":"집에 도착할 시간을 알려 두고 덜 젖는 길을 골라요.","effects":{"family":3,"stats":{"health":2,"stress":-4}}},"weakness":{"result":"서둘러 나오다 가방이 조금 젖어서 집에 와서 책을 말려요.","effects":{"stats":{"stress":4,"health":-2,"happiness":1}}}},"choices":[
      {"label":"친구와 처마 밑에서 기다리기","detail":"비를 피해 앉아 수업과 내일 준비물을 얘기해요.","tags":["network"],"effects":{"stats":{"social":4,"stress":-2},"skills":{"language":2}}},
      {"label":"안전한 지붕길로 돌아가기","detail":"큰 길 쪽 건널목과 지붕이 있는 길을 써요.","tags":["handsOn"],"effects":{"stats":{"health":2,"energy":-3},"skills":{"logic":3}}}
    ]},
    {"id":"crosswalkMap","category":"society","when":{"school":["elementary"],"gradeMin":3},"title":"지도에 적은 등굣길","description":"학교에서 불편한 통학로를 표시해 보라고 해요. 자주 지나는 골목에서 살펴볼 곳이 몇 군데 보여요.","weight":1.3,"memory":true,"personality":{"focus":"등굣길 지도","strength":{"result":"관찰한 곳을 지도에 표시하고 학교에 의견을 전해요.","effects":{"flags":["crosswalkMap"],"skills":{"logic":5},"civic":3,"teacher":4}},"weakness":{"result":"한꺼번에 너무 많은 곳을 표시해서 설명할 거리 하나만 남겨요.","effects":{"skills":{"art":2},"stats":{"stress":4,"energy":-4}}}},"choices":[
      {"label":"건널목과 가려지는 모퉁이 그리기","detail":"자주 다니는 길을 그려 담임에게 보여 줘요.","tags":["study","care"],"effects":{"flags":["crosswalkMap"],"skills":{"logic":4,"art":4},"civic":3}},
      {"label":"지도가 익숙한 친구에게 물어보기","detail":"왜 다른 골목을 쓰는지 듣고 먼저 내 길을 비교해요.","tags":["network"],"effects":{"stats":{"social":4},"skills":{"language":3}}}
    ]},
    {"id":"crosswalkMeeting","category":"society","when":{"school":["elementary"],"flags":["crosswalkMap"]},"title":"등굣길 지도를 다시 펼치다","description":"담임이 지난번에 그린 지도를 교실에 가져왔어요. 학교 앞 한 곳을 골라 반 의견으로 전할 수 있어요.","auto":true,"reason":"등굣길에서 관찰한 내용을 지도에 남겼어요.","personality":{"focus":"통학로 의견 전달","strength":{"result":"그림과 설명을 한 장으로 정리해 학교가 확인할 수 있게 전해요.","effects":{"civic":5,"skills":{"art":4,"language":3}}},"weakness":{"result":"말할 내용을 늦게 고르는 바람에 자료만 제출하고 돌아와요.","effects":{"civic":2,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"모퉁이의 시야를 설명하기","detail":"언제 무엇이 잘 안 보이는지 말하고 의견을 정리해요.","tags":["strategy"],"effects":{"civic":6,"skills":{"logic":4},"teacher":5}},
      {"label":"횡단보도 옆 그림을 붙이기","detail":"말로 길을 설명하기 어려운 친구에게 그림으로 알려 줘요.","tags":["creative"],"effects":{"skills":{"art":6},"stats":{"social":3}}}
    ]},
    {"id":"pencilShop","category":"money","when":{"school":["elementary"]},"title":"문구점 진열대 앞에서","description":"친구들이 동네 문구점에 들러요. 다음 주에도 필요할 물건과 그냥 예뻐서 갖고 싶은 것이 나란히 있어요.","weight":1.3,"repeat":13,"personality":{"focus":"문구점에서 고르기","strength":{"result":"지금 가진 준비물과 새로 필요한 걸 구분해 목록을 짧게 만들어요.","effects":{"skills":{"logic":4,"study":2},"stats":{"stress":-2}}},"weakness":{"result":"진열대 앞에서 오래 망설여 필요한 물건 확인은 집에 가서 하게 돼요.","effects":{"stats":{"happiness":2,"stress":3,"energy":-3}}}},"choices":[
      {"label":"필요한 공책만 사기","detail":"다음 주에 쓸 공책을 골라 용돈으로 값을 내요.","tags":["routine"],"effects":{"skills":{"study":3},"stats":{"happiness":2}},"cost":2500},
      {"label":"가격만 적어 두고 나오기","detail":"집에 비슷한 물건이 있는지 먼저 살펴봐요.","tags":["strategy"],"effects":{"skills":{"logic":3},"stats":{"stress":-2}}}
    ]},
    {"id":"classGarden","category":"growth","when":{"school":["elementary"],"months":[4,5,6,7,8,9]},"title":"화분에 물 주는 순번","description":"교실 창가에 모둠별 화분이 놓였어요. 주말을 앞두고 누가 물을 줄지 정해야 해요.","weight":1.3,"repeat":21,"personality":{"focus":"교실 화분 돌보기","strength":{"result":"누가 물을 줬는지 한눈에 보여서 모둠이 순번을 쉽게 기억해요.","effects":{"teacher":4,"skills":{"study":3},"stats":{"happiness":3}}},"weakness":{"result":"며칠치 순번을 한꺼번에 맡아 수업 뒤에 시간이 더 들어요.","effects":{"skills":{"study":2},"stats":{"stress":4,"energy":-5}}}},"choices":[
      {"label":"자라는 모습을 기록하기","detail":"잎의 모양이 바뀐 날을 적고 물 줄 날을 구분해요.","tags":["study"],"effects":{"skills":{"study":4,"logic":3}}},
      {"label":"화분 이름표 만들기","detail":"색종이로 이름표를 만들어 모둠별 화분에 붙여요.","tags":["creative"],"effects":{"skills":{"art":5},"stats":{"happiness":3,"social":2}}}
    ]},
    {"id":"relayPractice","category":"school","when":{"school":["elementary"],"months":[5,6,9,10]},"title":"운동회 계주 연습","description":"운동회 전에 반에서 계주를 맞춰 봐요. 뛰는 사람과 출발을 알려 줄 사람이 필요해요.","weight":1.3,"repeat":20,"personality":{"focus":"계주에서 맡을 자리","strength":{"result":"호흡과 바통 타이밍을 확인해 팀이 무리 없이 연습해요.","effects":{"skills":{"sports":4},"stats":{"social":3,"health":2}}},"weakness":{"result":"이기고 싶은 마음이 커져 호흡 맞추기보다 기록을 먼저 챙겨요.","effects":{"skills":{"sports":3},"stats":{"stress":5,"energy":-5}}}},"choices":[
      {"label":"이어달리기 한 구간 뛰기","detail":"달리는 친구와 바통을 주고받는 위치를 맞춰요.","tags":["handsOn"],"effects":{"skills":{"sports":5},"stats":{"health":2,"energy":-4}}},
      {"label":"출발과 순서 맡기","detail":"달리는 친구를 불러 발맞출 때를 알려 줘요.","tags":["care"],"effects":{"stats":{"social":4},"skills":{"logic":3}}}
    ]},
    {"id":"marketWithGrandma","category":"family","when":{"school":["elementary"],"grandparent":true},"title":"할머니와 장 보러 가는 날","description":"{subject} 장바구니를 들고 동네 시장에 가요. 오늘 저녁에 먹을 반찬을 같이 고를 수 있어요.","weight":1.3,"repeat":16,"context":"grandparent","personality":{"focus":"시장에 함께 가기","strength":{"result":"{withPerson} 둘이 좋아하는 반찬을 고르고 저녁 식탁에 이야깃거리를 가져와요.","effects":{"contact":11,"family":4,"stats":{"happiness":5}}},"weakness":{"result":"구경하다 장 보는 데 시간이 더 걸려 집에서 쉬는 시간이 줄어요.","effects":{"contact":2,"stats":{"happiness":2,"energy":-5}}}},"choices":[
      {"label":"반찬 이름과 만드는 법 묻기","detail":"집에 가면 오늘 본 반찬 하나를 어떻게 만드는지 들어요.","tags":["care"],"effects":{"contact":9,"skills":{"language":4},"stats":{"happiness":3}}},
      {"label":"물건을 나눠 들고 걷기","detail":"가벼운 봉투를 들어 천천히 함께 와요.","tags":["handsOn"],"effects":{"contact":7,"stats":{"health":3}}}
    ]},
    {"id":"libraryOverdue","category":"school","when":{"school":["elementary"]},"title":"반납함에 넣을 책","description":"가방에서 아직 도서관에 돌려주지 않은 책이 나왔어요. 선생님에게 어떻게 이야기할지 생각해요.","weight":1.3,"repeat":13,"personality":{"focus":"도서관 반납 날짜","strength":{"result":"반납과 다시 읽을 날짜를 같이 확인해서 마음이 가벼워져요.","effects":{"skills":{"study":4},"teacher":4,"stats":{"stress":-4}}},"weakness":{"result":"어떻게 설명할지 망설이다 책을 하루 더 갖고 있게 돼요.","effects":{"skills":{"language":2},"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"반납함에 넣고 사정을 알리기","detail":"책을 돌려주고 다음에는 날짜를 적어 둬요.","tags":["routine"],"effects":{"teacher":5,"skills":{"study":3},"stats":{"stress":-4}}},
      {"label":"읽고 싶은 쪽을 표시해 다시 빌리기","detail":"다 읽고 싶은 부분을 메모하고 반납 뒤 재대출을 물어요.","tags":["study"],"effects":{"skills":{"language":4},"stats":{"happiness":3}}}
    ]},
    {"id":"summerZine","category":"growth","when":{"school":["elementary"],"months":[8,9,1,2]},"title":"방학 한 장 신문","description":"방학 과제로 기억에 남은 하루를 한 장짜리 신문으로 만들어요. 그림과 짧은 글을 어디에 넣을지 정해요.","weight":1.3,"repeat":22,"personality":{"focus":"방학 기록 한 장","strength":{"result":"읽는 사람이 그날을 떠올릴 수 있게 한 장면을 골라 마무리해요.","effects":{"skills":{"art":4,"study":3},"stats":{"happiness":4}}},"weakness":{"result":"넣고 싶은 장면이 많아 제출 전날 다시 자리를 옮겨요.","effects":{"skills":{"art":3},"stats":{"stress":5,"energy":-5}}}},"choices":[
      {"label":"가족에게 물어본 말 싣기","detail":"같이 보낸 하루를 질문하고 그 말을 기사에 넣어요.","tags":["care"],"effects":{"family":5,"skills":{"language":5}}},
      {"label":"동네 풍경을 그림으로 남기기","detail":"직접 본 장면을 그려 설명 글을 붙여요.","tags":["creative"],"effects":{"skills":{"art":6},"stats":{"happiness":4}}}
    ]},
    {"id":"classmateMoving","category":"friend","when":{"school":["elementary"],"hasFriends":true,"gradeMin":3},"title":"학기 끝에 친구와 나누는 인사","description":"한 학기 동안 가까웠던 {withPerson} 방학에는 자주 못 만나요. 마지막 수업이 끝나기 전에 짧게 인사할 수 있어요.","weight":1.3,"repeat":24,"context":"friend","personality":{"focus":"방학 전에 친구에게 인사하기","strength":{"result":"{withPerson} 학교에서 즐거웠던 날을 떠올리고 서로 전할 말을 남겨요.","effects":{"contact":11,"skills":{"language":3},"stats":{"happiness":4}}},"weakness":{"result":"인사할 때 마음이 복잡해 준비했던 말을 다 하지 못해요.","effects":{"contact":2,"stats":{"happiness":-2,"stress":4}}}},"choices":[
      {"label":"작은 편지를 건네기","detail":"함께 기억하고 싶은 일을 적고 안부를 묻기로 해요.","tags":["care","creative"],"effects":{"contact":12,"skills":{"language":4},"stats":{"happiness":2}}},
      {"label":"오늘도 평소처럼 함께 놀기","detail":"좋아했던 놀이를 하고 마지막 종이 울릴 때 인사해요.","tags":["network"],"effects":{"contact":8,"stats":{"social":3,"stress":-3}}}
    ]},
    {"id":"clubRecruitment","category":"school","when":{"school":["middle"],"months":[3,4,8,9]},"title":"복도에 붙은 동아리 모집표","description":"점심시간에 방송부와 여러 동아리의 안내가 붙었어요. 정규 수업 뒤 어디에 갈지 처음 정해요.","weight":1.3,"repeat":13,"personality":{"focus":"첫 동아리 면담","strength":{"result":"학교 방송 체험에서 역할 하나를 골라 다음 시간에도 참여해요.","effects":{"flags":["broadcastMember"],"skills":{"language":4},"stats":{"social":4}}},"weakness":{"result":"모집표를 여러 장 모으다 첫 모임에 늦고 다음 체험을 기다려요.","effects":{"skills":{"study":2},"stats":{"stress":4,"energy":-3}}}},"choices":[
      {"label":"방송부 체험하기","detail":"점심 방송에서 읽을 짧은 안내를 연습해요.","tags":["network"],"effects":{"flags":["broadcastMember"],"skills":{"language":5},"stats":{"social":3,"energy":-3}}},
      {"label":"과학이나 독서 동아리 둘러보기","detail":"관심 있는 과목을 친구에게 설명하고 한 곳만 골라요.","tags":["study"],"effects":{"skills":{"study":5,"logic":3}}}
    ]},
    {"id":"broadcastDuty","category":"school","when":{"school":["middle"],"flags":["broadcastMember"]},"title":"처음 잡는 방송실 마이크","description":"방송실에서 지난 체험 때 준비한 원고를 읽어 달라고 해요. 마이크를 켜기 전에 문장을 한 번 고칠 수 있어요.","auto":true,"reason":"동아리 모집에서 방송부 체험을 시작했어요.","memory":true,"personality":{"focus":"교내 방송 원고","strength":{"result":"부원들과 순서와 목소리 크기를 확인하고 방송을 끝까지 맡아요.","effects":{"skills":{"language":6},"stats":{"social":4,"stress":1}}},"weakness":{"result":"원고 위에 메모가 너무 많이 남아 급하게 필요한 안내만 읽어요.","effects":{"skills":{"language":3},"stats":{"stress":6,"energy":-4}}}},"choices":[
      {"label":"급식 안내 멘트를 읽기","detail":"천천히 읽고 말이 겹치는 부분을 친구와 맞춰요.","tags":["routine"],"effects":{"skills":{"language":6,"study":2},"stats":{"social":3}}},
      {"label":"음악 순서를 조율하기","detail":"알림 사이에 흘러나올 곡과 켜고 끌 때를 정리해요.","tags":["creative"],"effects":{"skills":{"music":5,"logic":3}}}
    ]},
    {"id":"firstWrittenExam","category":"school","when":{"school":["middle"],"months":[4,5,9,10]},"title":"중간고사 전날의 필통","description":"시험을 보러 갈 가방을 챙기고 있어요. 모르는 문제를 더 볼지 일찍 잘지 고민이에요.","weight":1.3,"repeat":20,"personality":{"focus":"시험 전날의 준비","strength":{"result":"공부할 분량과 잠에 들 시간을 나눠 정해 시험 당일을 준비해요.","effects":{"skills":{"study":4},"stats":{"energy":4,"stress":-4}}},"weakness":{"result":"조급한 마음에 새 문제를 계속 펴서 잠드는 시간이 늦어요.","effects":{"skills":{"study":3},"stats":{"stress":6,"energy":-8}}}},"choices":[
      {"label":"틀린 문제만 다시 보기","detail":"이해가 안 된 유형만 확인하고 잠들 시간을 정해요.","tags":["study"],"effects":{"skills":{"study":6,"logic":3},"stats":{"stress":2,"energy":-3}}},
      {"label":"준비물을 챙기고 일찍 자기","detail":"필통과 시계를 챙긴 뒤 화면을 내려놓아요.","tags":["routine"],"effects":{"stats":{"energy":8,"stress":-5,"health":2}}}
    ]},
    {"id":"festivalBudget","category":"money","when":{"school":["middle"],"months":[5,6,9,10,11]},"title":"축제 간식 부스의 가격표","description":"반에서 간식 부스를 맡았어요. 재료는 선생님과 반비로 마련하고, 얼마에 나눌지 학생들이 직접 정해요.","weight":1.3,"repeat":19,"personality":{"focus":"축제 부스 가격표","strength":{"result":"친구 의견을 듣고 계산까지 마쳐 간결한 가격표를 만들어요.","effects":{"flags":["festivalAccount"],"skills":{"logic":5},"stats":{"social":4}}},"weakness":{"result":"가격을 바꾸는 데 오래 걸려 가격표를 행사 직전에 다시 써요.","effects":{"skills":{"logic":2},"stats":{"stress":5,"energy":-5}}}},"choices":[
      {"label":"재료 양과 가격을 표로 만들기","detail":"낭비하지 않도록 준비할 분량과 수입을 계산해요.","tags":["strategy"],"effects":{"flags":["festivalAccount"],"skills":{"logic":6,"study":3}}},
      {"label":"먹을 메뉴부터 친구들에게 물어보기","detail":"친구가 고른 메뉴를 적어 역할을 나눠요.","tags":["network"],"effects":{"stats":{"social":5,"happiness":3},"skills":{"language":3}}}
    ]},
    {"id":"festivalDebrief","category":"money","when":{"school":["middle"],"flags":["festivalAccount"]},"title":"축제 끝난 뒤 남은 통","description":"정리가 끝나고 남은 물건과 반비를 확인해 달라는 부탁을 받았어요. 다음 행사에 넘길 기록을 만들 수 있어요.","auto":true,"reason":"축제 부스에서 준비할 양과 가격을 계산했어요.","personality":{"focus":"축제 뒤 정리","strength":{"result":"쓴 돈과 남은 물건을 함께 적어 다음 해에도 찾아볼 수 있게 해요.","effects":{"skills":{"logic":5},"teacher":4,"civic":2}},"weakness":{"result":"기억만으로 정리하려다가 실제 재료 수를 다시 확인해요.","effects":{"skills":{"logic":2},"stats":{"stress":4,"energy":-4}}}},"choices":[
      {"label":"쓴 돈을 항목별로 적기","detail":"어떤 재료가 남았는지와 함께 정리해 다음 모둠에 전해요.","tags":["strategy"],"effects":{"skills":{"logic":6},"teacher":5}},
      {"label":"남은 일을 친구와 나누기","detail":"보관할 물건과 버릴 포장을 정하고 교실을 돌아봐요.","tags":["care"],"effects":{"stats":{"social":5,"stress":-4}}}
    ]},
    {"id":"arcadeInvite","category":"friend","when":{"school":["middle"],"hasFriends":true},"title":"학원 가기 전 빈 한 시간","description":"{subject} 하굣길에 잠깐 쉬었다 가자고 해요. 편의점 앞으로 가거나 바로 다음 일정에 갈 수 있어요.","weight":1.3,"repeat":15,"context":"friend","personality":{"focus":"하굣길에 쓸 한 시간","strength":{"result":"{withPerson} 다음 일정까지 갈 수 있는 범위에서 이야기를 나눠요.","effects":{"contact":10,"stats":{"social":3,"stress":-3}}},"weakness":{"result":"출발 시간을 서둘러 계산하다가 다음 일정으로 급하게 뛰어요.","effects":{"contact":3,"stats":{"happiness":2,"stress":5,"energy":-5}}}},"choices":[
      {"label":"편의점에서 음료 고르기","detail":"간식을 먹고 늦지 않게 다음 장소로 가요.","tags":["network"],"effects":{"contact":8,"stats":{"happiness":5,"stress":-4}},"cost":3000},
      {"label":"다음에 시간 내기로 하기","detail":"오늘 일정을 먼저 지키고 다음에 같이 갈 날을 잡아요.","tags":["routine"],"effects":{"contact":4,"stats":{"energy":4,"stress":-2}}}
    ]},
    {"id":"classChatTone","category":"friend","when":{"school":["middle"],"gradeMin":2},"title":"반 단톡방의 빠른 말","description":"반 단톡방에서 누군가가 한 말을 서로 다르게 받아들였어요. 채팅이 꼬이기 전에 짚어 볼 수 있어요.","weight":1.3,"repeat":15,"personality":{"focus":"단톡방에서 할 말","strength":{"result":"확인할 내용만 남기고 억측을 덜어 다른 친구도 차분히 대화해요.","effects":{"stats":{"social":5,"stress":-4},"skills":{"language":4}}},"weakness":{"result":"답장에 신경을 쓰느라 오래 깨어 있다가 아침까지 찜찜해요.","effects":{"skills":{"language":2},"stats":{"stress":6,"energy":-6}}}},"choices":[
      {"label":"맥락을 먼저 묻기","detail":"의도가 무엇이었는지 짧게 물어 오해를 풀어요.","tags":["care","conflict"],"effects":{"skills":{"language":5},"stats":{"social":3,"stress":-3}}},
      {"label":"내일 얼굴 보고 얘기하기","detail":"메시지를 더 얹지 않고 다음 날 쉬는 시간을 잡아요.","tags":["routine"],"effects":{"stats":{"stress":-3,"energy":5}}}
    ]},
    {"id":"scienceBusTrip","category":"growth","when":{"school":["middle"],"months":[4,5,6,9,10]},"title":"버스로 가는 과학관","description":"현장 체험학습으로 과학관에 도착했어요. 모둠에서 누구를 따라가느냐에 따라 볼 수 있는 게 달라요.","weight":1.3,"repeat":23,"personality":{"focus":"과학관에서 볼 것","strength":{"result":"모두 보고 싶은 전시를 하나씩 넣고 내 관심 분야도 확인해요.","effects":{"skills":{"logic":4},"stats":{"social":4,"happiness":4}}},"weakness":{"result":"볼 것을 너무 넓게 잡아 체험을 몇 개 지나치고 버스로 서둘러 가요.","effects":{"skills":{"study":2},"stats":{"stress":4,"energy":-5}}}},"choices":[
      {"label":"직접 만져 보는 전시로 가기","detail":"시연에 참여하고 결과가 어떻게 달라지는지 기록해요.","tags":["handsOn","study"],"effects":{"skills":{"logic":6,"study":3},"stats":{"happiness":3}}},
      {"label":"친구와 체험 순서 만들기","detail":"서로 보고 싶은 전시를 고르고 만날 시간을 적어요.","tags":["network"],"effects":{"stats":{"social":5},"skills":{"study":2}}}
    ]},
    {"id":"middleArtCorner","category":"growth","when":{"school":["middle"],"skillMin":{"art":17}},"title":"미술실 뒤쪽에 남은 자리","description":"학교 축제 때 전시할 작업을 미술실에서 정리해요. 따라 그려 보거나, 힘들 때 떠오른 색을 직접 쓸 수 있어요.","weight":1.3,"repeat":19,"lead":true,"personality":{"focus":"전시할 작은 그림","strength":{"result":"지금 내 눈에 들어온 색으로 한 장을 끝내 작은 전시에 걸어요.","effects":{"skills":{"art":6},"stats":{"happiness":6,"energy":-2}}},"weakness":{"result":"작업을 오래 들여다보다 정한 마감에 맞춰 미완성인 부분을 남겨요.","effects":{"skills":{"art":3},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"내가 찍은 동네 사진 그리기","detail":"익숙한 골목을 한 장으로 옮겨 마지막 색을 골라요.","tags":["creative"],"effects":{"skills":{"art":7},"stats":{"happiness":4,"stress":-2}}},
      {"label":"친구들 작업에 설명 붙이기","detail":"작품마다 제목을 묻고 안내 글을 써 줘요.","tags":["care"],"effects":{"skills":{"language":5},"stats":{"social":4}}}
    ]},
    {"id":"careerShadowDay","category":"career","when":{"school":["middle"],"gradeMin":2},"title":"진로 체험 신청서","description":"다음 단체 체험 날짜에 가 보고 싶은 일을 두 가지 골라야 해요. 아는 직업과 한 번도 못 본 직업이 있어요.","weight":1.3,"repeat":24,"memory":true,"personality":{"focus":"직업 체험 고르기","strength":{"result":"체험을 끝내고 적성에 맞았던 일 하나를 다음 진로 후보로 남겨요.","effects":{"skills":{"study":4,"logic":4,"language":3}}},"weakness":{"result":"익숙한 이름에만 마음이 쏠려 질문할 거리를 몇 개 놓쳐요.","effects":{"skills":{"study":2},"stats":{"stress":4}}}},"choices":[
      {"label":"낯선 작업장에 가 보기","detail":"실제로 어떤 순서로 일하는지 물어보고 기록해요.","tags":["handsOn","change"],"effects":{"identity":"logic","skills":{"logic":6,"study":3}}},
      {"label":"이미 좋아하는 분야를 더 알아보기","detail":"어떤 연습을 해야 하는지 구체적으로 물어요.","tags":["creative"],"effects":{"identityPractice":true,"skills":{"language":4},"stats":{"happiness":4}}}
    ]},
    {"id":"middleFriendDistance","category":"friend","when":{"school":["middle"],"hasFriends":true,"gradeMin":2},"title":"학원이 끝난 뒤의 다른 길","description":"수업이 끝나는 시간이 바뀌어 {withPerson} 같이 가던 날이 줄었어요. 주말에 한 번 볼지 얘기할 수 있어요.","weight":1.3,"repeat":20,"context":"friend","personality":{"focus":"어긋나는 하굣길","strength":{"result":"{withPerson} 오래 보기 어려운 날에도 짧게 안부를 나눠요.","effects":{"contact":11,"stats":{"social":4,"happiness":3}}},"weakness":{"result":"연락할 날을 여러 번 미루며 한동안 학교에서만 인사해요.","effects":{"contact":-6,"stats":{"stress":4,"energy":2}}}},"choices":[
      {"label":"먼저 가까운 장소에서 보기","detail":"둘이 오기 편한 곳을 골라 학교 얘기를 나눠요.","tags":["care"],"effects":{"contact":12,"stats":{"happiness":4,"stress":-4}}},
      {"label":"학교에서 안부를 꾸준히 묻기","detail":"짧게라도 매점이나 교실에서 말을 걸어요.","tags":["routine"],"effects":{"contact":7,"stats":{"social":3,"energy":2}}}
    ]},
    {"id":"creditElectives","category":"school","when":{"school":["high"],"months":[5,6,9,10,11]},"title":"다음 학기 선택 과목표","description":"다른 반과 함께 들을 과목을 골라야 해요. 해 보고 싶은 과목과 시험 준비에 익숙한 과목이 있어요.","weight":1.3,"repeat":18,"personality":{"focus":"다음 학기에 들을 과목","strength":{"result":"현재 성적과 관심을 같이 확인하고 들을 과목 두 개를 정해요.","effects":{"skills":{"study":5,"logic":3},"stats":{"stress":-3}}},"weakness":{"result":"지원 날짜가 다가올 때까지 망설이다 익숙한 과목 위주로 써요.","effects":{"skills":{"study":2},"stats":{"stress":5,"energy":1}}}},"choices":[
      {"label":"흥미 있는 과목 수업 듣기","detail":"교과 안내를 읽고 무엇을 직접 해 볼지 살펴봐요.","tags":["study","change"],"effects":{"skills":{"study":5,"logic":3},"stats":{"happiness":3}}},
      {"label":"지금 듣던 분야를 더 깊게 고르기","detail":"수업에서 만났던 어려운 단원을 더 공부해요.","tags":["routine"],"effects":{"skills":{"study":7},"stats":{"stress":2,"energy":-3}}}
    ]},
    {"id":"writingFeedback","category":"school","when":{"school":["high"]},"title":"수행평가 제출 하루 전","description":"글의 주제는 정했지만 자료 순서가 아직 분명하지 않아요. 제출 전에 선생님에게 질문할 시간이 있어요.","weight":1.3,"repeat":15,"personality":{"focus":"수행평가 고치기","strength":{"result":"글을 소리 내어 점검하고 꼭 설명해야 할 부분을 남겨 제출해요.","effects":{"skills":{"language":6,"study":3},"stats":{"happiness":3}}},"weakness":{"result":"문장 다듬기에 집중하다 제출 직전에 출처를 다시 확인해요.","effects":{"skills":{"language":2},"stats":{"stress":6,"energy":-5}}}},"choices":[
      {"label":"어색한 문단 하나를 보여 주기","detail":"왜 읽히기 어려운지 물어보고 근거를 각 문단에 놓아요.","tags":["study"],"effects":{"teacher":7,"skills":{"language":6},"stats":{"stress":-3}}},
      {"label":"요약부터 다시 써 보기","detail":"핵심 주장을 한 문장으로 적은 다음 문단을 맞춰요.","tags":["strategy"],"effects":{"skills":{"logic":5,"language":4},"stats":{"energy":-3}}}
    ]},
    {"id":"portfolioProof","category":"career","when":{"school":["high"],"gradeMin":2,"skillMin":{"art":18}},"title":"실기와 포트폴리오의 첫 목차","description":"만든 작업을 진로 상담에 가져가기로 했어요. 완성된 작업과 과정이 잘 드러나는 작업을 고를 수 있어요.","weight":1.3,"repeat":20,"lead":true,"memory":true,"personality":{"focus":"포트폴리오 할 일","strength":{"result":"결과뿐 아니라 고친 이유까지 적어 포트폴리오 상담을 신청해요.","effects":{"flags":["portfolioReview"],"skills":{"art":6,"study":3}}},"weakness":{"result":"작업 수만 늘리다 골라 낸 작품을 다 설명하지 못해요.","effects":{"skills":{"art":3},"stats":{"stress":6,"energy":-6}}}},"choices":[
      {"label":"고치기 전과 후를 같이 싣기","detail":"한 작품을 자세히 골라 어떻게 판단했는지 기록해요.","tags":["creative","study"],"effects":{"flags":["portfolioReview"],"skills":{"art":7,"language":3},"stats":{"energy":-3}}},
      {"label":"잘 보여 줄 작업 두 개를 골라 정리하기","detail":"크기와 제목을 맞추고 전체 흐름을 만들어요.","tags":["routine","creative"],"effects":{"skills":{"art":5,"logic":3},"stats":{"stress":-2}}}
    ]},
    {"id":"portfolioMentor","category":"career","when":{"school":["high"],"flags":["portfolioReview"]},"title":"상담실에서 펼친 포트폴리오","description":"선생님이 결과물에서 특히 궁금한 부분을 짚어요. 실제 지원할 때 어떤 말을 먼저 꺼낼지 연습할 수 있어요.","auto":true,"reason":"작업 과정과 결과를 정리해 포트폴리오 상담을 신청했어요.","personality":{"focus":"포트폴리오 설명 연습","strength":{"result":"실제 질문에 답하고 지원할 때 쓸 사례 하나를 정해요.","effects":{"skills":{"art":5,"language":5},"stats":{"happiness":3}}},"weakness":{"result":"준비한 설명을 그대로 읽다가 실제 질문에 맞춰 말할 시간이 줄어요.","effects":{"skills":{"study":3},"stats":{"stress":5}}}},"choices":[
      {"label":"작업 중 바뀐 기준 설명하기","detail":"처음 계획과 달라진 이유를 짧게 이야기해요.","tags":["creative"],"effects":{"identity":"art","skills":{"art":5,"language":6},"teacher":6}},
      {"label":"지원하는 분야별로 질문을 적기","detail":"좋아하는 일과 더 배울 일을 따로 정리해요.","tags":["strategy"],"effects":{"skills":{"study":5,"logic":4},"stats":{"stress":-3}}}
    ]},
    {"id":"earlyCommute","category":"health","when":{"school":["high"],"months":[11,12,1,2,3]},"title":"학교 가는 첫차가 늦는 날","description":"버스가 제시간에 오지 않고 바람이 차요. 모두 다음 차를 기다리거나 큰길 쪽으로 이동해요.","weight":1.3,"repeat":15,"personality":{"focus":"아침 통학 시간","strength":{"result":"걷는 거리와 기다리는 시간을 비교해 늦은 날 쓸 길을 찾아 둬요.","effects":{"skills":{"logic":4},"stats":{"health":2,"stress":-3}}},"weakness":{"result":"경로를 몇 번 바꾸다 남은 시간에 급히 뛰어요.","effects":{"skills":{"sports":2},"stats":{"energy":-6,"stress":4}}}},"choices":[
      {"label":"정류장에서 천천히 대안 찾기","detail":"도착 안내를 확인해 바쁘게 돌아가지 않아도 될지 살펴요.","tags":["strategy"],"effects":{"skills":{"logic":4},"stats":{"stress":-3,"energy":3}}},
      {"label":"친구와 함께 큰길로 걷기","detail":"안전하고 밝은 길로 걸어 다음 버스를 타요.","tags":["handsOn"],"effects":{"stats":{"health":3,"social":4,"energy":-4}}}
    ]},
    {"id":"studyRoomBoundary","category":"friend","when":{"school":["high"],"hasFriends":true,"gradeMin":2},"title":"같이 잡은 독서실 자리","description":"{subject} 나란히 공부하자고 해요. 함께 쉬는 시간과 각자 집중할 시간을 먼저 맞출 수 있어요.","weight":1.3,"repeat":18,"context":"friend","personality":{"focus":"친구와 공부할 때","strength":{"result":"{withPerson} 쉬는 시간까지 같이 확인해 집중도 관계도 챙겨요.","effects":{"skills":{"study":5},"contact":10,"stats":{"stress":-2}}},"weakness":{"result":"집중할 시간에 하고 싶은 얘기가 쌓여 하려던 공부를 뒤로 미뤄요.","effects":{"contact":2,"skills":{"study":2},"stats":{"stress":5}}}},"choices":[
      {"label":"공부와 쉬는 시간을 정하기","detail":"각자 막힌 문제를 쉬는 시간 끝에 한 번씩 물어요.","tags":["routine","study"],"effects":{"skills":{"study":6},"contact":7,"stats":{"stress":2}}},
      {"label":"오늘 할 분량만 같이 정하기","detail":"자리보다 목표를 맞추고 다음 날 답을 비교해요.","tags":["care"],"effects":{"contact":8,"skills":{"logic":4},"stats":{"energy":3}}}
    ]},
    {"id":"firstShiftBrief","category":"career","when":{"school":["high"],"ageMin":17},"title":"평일 저녁에 들어온 아르바이트 제안","description":"수업을 마치고 갈 수 있는 가게에서 저녁 일을 해 볼 수 있다고 해요. 갈 수 있는 날과 평소 쉴 시간을 맞춰야 해요.","weight":1.3,"repeat":20,"personality":{"focus":"방과 후 일할 시간","strength":{"result":"일할 수 있는 한도를 분명히 적고 진로 준비 속도를 유지해요.","effects":{"skills":{"logic":5,"language":3},"stats":{"energy":3}}},"weakness":{"result":"일정이 많은 날까지 가능하다고 답해 나중에 시간을 다시 조정해요.","effects":{"skills":{"language":2},"stats":{"stress":6,"energy":-5}}}},"choices":[
      {"label":"시험 전후 시간부터 확인하기","detail":"할 수 있는 날만 적어 두고 시간을 늘리기 전에 의논해요.","tags":["routine"],"effects":{"skills":{"study":4,"logic":3},"stats":{"stress":-2}}},
      {"label":"가족과 먼저 이야기하기","detail":"늦게 돌아오는 길과 학교 일정까지 살펴요.","tags":["care"],"effects":{"family":5,"skills":{"language":4},"stats":{"stress":-4}}}
    ]},
    {"id":"highLabRecord","category":"growth","when":{"school":["high"],"skillMin":{"logic":21}},"title":"실험 기록이 모둠마다 다른 날","description":"같은 장비를 썼는데 실험 기록이 다르게 나왔어요. 결과를 다시 맞춰 볼 시간이 조금 남았어요.","weight":1.3,"repeat":18,"lead":true,"personality":{"focus":"실험 기록 다시 보기","strength":{"result":"결과가 달랐던 이유를 검토해 다음 모둠에게 확인 순서를 전해요.","effects":{"skills":{"logic":7,"study":2},"teacher":4}},"weakness":{"result":"결과를 맞추느라 이미 나온 수치만 오래 살펴 실험을 다시 할 시간이 줄어요.","effects":{"skills":{"logic":3},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"다른 조건 하나씩 찾아보기","detail":"장비와 시작할 때의 조건을 비교하고 다시 측정해요.","tags":["study","strategy"],"effects":{"skills":{"logic":8,"study":4},"stats":{"energy":-5}}},
      {"label":"각자 쓴 기록을 모아 정리하기","detail":"서로 관찰한 내용을 줄이지 않고 표 하나로 남겨요.","tags":["care"],"effects":{"skills":{"logic":5,"language":2},"stats":{"social":4}}}
    ]},
    {"id":"finalExamMorning","category":"school","when":{"school":["high"],"gradeMin":3,"months":[11]},"title":"수능 전날 저녁","description":"내일 고사장에 갈 계획을 다시 보고 있어요. 신분증과 시간을 확인하고 밤에 어떤 일을 할지 정해요.","weight":2,"memory":true,"personality":{"focus":"고사장에 가기 전","strength":{"result":"시험 날 시간표를 따로 적어 이동과 잠에 쓸 시간을 확보해요.","effects":{"skills":{"study":4},"stats":{"energy":6,"stress":-5}}},"weakness":{"result":"신경 쓸 일이 떠올라 늦게까지 책을 뒤적여요.","effects":{"skills":{"study":2},"stats":{"stress":6,"energy":-7}}}},"choices":[
      {"label":"신분증과 이동 계획을 챙기기","detail":"아침에 당황할 일을 줄이고 잘 시간부터 정해요.","tags":["routine"],"effects":{"skills":{"study":4},"stats":{"energy":7,"stress":-6}}},
      {"label":"풀어 본 오답 하나만 보고 쉬기","detail":"자주 틀린 부분만 확인하고 나머지는 내일로 넘겨요.","tags":["study"],"effects":{"skills":{"study":6,"logic":3},"stats":{"stress":-3}}}
    ]},
    {"id":"schoolPhotoFarewell","category":"friend","when":{"school":["high"],"gradeMin":3,"months":[1,2]},"title":"졸업사진을 주고받는 날","description":"같은 반 친구들이 사진을 보내고 있어요. 매일 만나던 사람과 앞으로 어떻게 지낼지 떠올려요.","weight":1.3,"memory":true,"personality":{"focus":"졸업 전에 남길 연락","strength":{"result":"다시 만날 일정을 하나 잡고 각자 고른 사진을 나눠 가져요.","effects":{"stats":{"social":6,"happiness":6},"skills":{"language":2}}},"weakness":{"result":"사진을 다 정리하려다 연락할 말을 미루고 혼자 사진을 봐요.","effects":{"skills":{"art":3},"stats":{"happiness":2,"stress":4}}}},"choices":[
      {"label":"친구들에게 고마웠던 날 전하기","detail":"짧은 메시지에 한 학기 기억 한 가지를 적어요.","tags":["care"],"effects":{"stats":{"social":6,"happiness":5},"skills":{"language":3}}},
      {"label":"사진 정리하고 교실 둘러보기","detail":"몇 장을 골라 오래 기억하고 싶은 곳을 봐요.","tags":["creative"],"effects":{"skills":{"art":5},"stats":{"happiness":4,"stress":-4}}}
    ]},
    {"id":"firstPaySlip","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"career":["work"],"jobMonthsMin":1},"title":"통장에 들어온 첫 주급과 월급","description":"일한 대가가 지급됐고 화면에는 공제 내역이 줄지어 보여요. 다음 달에 무엇을 먼저 쓰고 모을지 정해요.","weight":2,"memory":true,"personality":{"focus":"첫 급여 확인","strength":{"result":"다음 급여가 올 때까지 고정 지출 날짜를 한 곳에 표시해 둬요.","effects":{"skills":{"logic":7,"study":3},"stats":{"stress":-3}}},"weakness":{"result":"입금액만 몇 번 확인하고 공제 내역은 다음 달에 다시 보기로 해요.","effects":{"stats":{"happiness":3,"stress":4,"energy":1}}}},"choices":[
      {"label":"공제와 고정 지출의 이름 읽기","detail":"통장 내역과 급여명세서가 어떻게 다른지 확인해요.","tags":["strategy"],"effects":{"skills":{"logic":6,"study":4},"stats":{"stress":-3}}},
      {"label":"생활비와 모을 돈 나누기","detail":"꼭 쓸 비용을 먼저 적어 보고 얼마가 남는지 계산해요.","tags":["routine"],"effects":{"skills":{"logic":4},"stats":{"happiness":4,"stress":-4}}}
    ]},
    {"id":"firstRoomCheck","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"renting":true,"months":[6,7,8,9]},"title":"월셋집에서 처음 맞는 장마","description":"창문 주변이 축축하고 관리비 고지서를 아직 읽지 않았어요. 집주인에게 어디까지 연락할지 고민해요.","weight":1.3,"repeat":18,"personality":{"focus":"월셋집의 여름 점검","strength":{"result":"고지서와 사진을 정리해 나중에 확인할 집 상태를 기록해 둬요.","effects":{"flags":["roomChecklist"],"skills":{"logic":5,"study":3},"stats":{"stress":-3}}},"weakness":{"result":"연락할 내용을 늦게 정해 집에서 번거롭게 다시 닦는 시간이 늘어요.","effects":{"stats":{"stress":6,"energy":-5}}}},"choices":[
      {"label":"사진을 찍고 계약서를 확인하기","detail":"문제가 보이는 곳과 언제 발견했는지 적어 연락해요.","tags":["routine","strategy"],"effects":{"flags":["roomChecklist"],"skills":{"logic":6},"stats":{"stress":-3}}},
      {"label":"우선 환기하고 관리 담당자에게 물어보기","detail":"당장 할 수 있는 일을 하면서 필요한 도움을 요청해요.","tags":["handsOn"],"effects":{"stats":{"health":3,"energy":-3},"skills":{"language":4}}}
    ]},
    {"id":"roomExitRecord","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"renting":true,"flags":["roomChecklist"]},"title":"같은 문제를 다시 묻는 연락","description":"집을 살피고 적어 둔 내용을 바탕으로 관리 담당자가 위치를 다시 묻네요. 이번에 그동안의 사진을 전달할 수 있어요.","auto":true,"reason":"월셋집 상태와 고지서를 함께 기록했어요.","personality":{"focus":"월셋집 점검 뒤 연락","strength":{"result":"처음 발견한 때부터 이야기를 짧게 정리해 필요한 확인을 받아요.","effects":{"skills":{"logic":5,"language":4},"stats":{"stress":-4}}},"weakness":{"result":"어떤 설명이 좋은지 고민하다 자료를 며칠 더 정리해 보내요.","effects":{"skills":{"study":3},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"지난 사진과 연락 내용을 붙이기","detail":"날짜와 위치를 한 번에 읽을 수 있게 묶어요.","tags":["routine"],"effects":{"skills":{"logic":6,"language":3},"stats":{"stress":-4}}},
      {"label":"다음에 와서 확인할 날짜 잡기","detail":"서로 가능한 시간과 문의한 부분을 맞춰요.","tags":["care"],"effects":{"skills":{"language":5},"stats":{"stress":-4,"energy":3}}}
    ]},
    {"id":"campusTeamDuties","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"career":["college","vocational"]},"title":"조별 과제 단톡방을 만들다","description":"학기 과제가 시작됐는데 수업이 끝나는 시간이 서로 달라요. 처음 만나기 전에 맡을 일을 나눠야 해요.","weight":1.3,"repeat":13,"personality":{"focus":"학기 조별 과제","strength":{"result":"과제를 작게 나눠 늦게 끝나는 팀원도 참여할 수 있게 맞춰요.","effects":{"majorPractice":true,"stats":{"social":5,"stress":-3}}},"weakness":{"result":"할 수 있는 일을 많이 받다 마감 직전 일정이 겹쳐요.","effects":{"skills":{"study":3},"stats":{"stress":6,"energy":-7}}}},"choices":[
      {"label":"과제 분량과 모임 시간 맞추기","detail":"일할 수 있는 시간을 받아 자료와 발표 역할을 정해요.","tags":["routine","care"],"effects":{"stats":{"social":6,"energy":-4},"skills":{"study":5}}},
      {"label":"자료 그림과 발표 초안 맡기","detail":"먼저 작업 예시를 하나 만들어 팀에게 보여 줘요.","tags":["creative"],"effects":{"skills":{"art":5,"language":4,"study":2}}}
    ]},
    {"id":"degreeCareerFair","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"career":["college","vocational","search","break"]},"title":"대학과 구직 상담 부스 사이","description":"경력 준비를 도와주는 상담 부스를 발견했어요. 생각했던 직무가 요구하는 일을 직접 물을 수 있어요.","weight":1.3,"repeat":19,"personality":{"focus":"직무 상담 부스","strength":{"result":"지금부터 할 수 있는 준비 한 가지를 잡아 실제 계획에 옮겨요.","effects":{"skills":{"study":5,"language":4},"stats":{"happiness":4}}},"weakness":{"result":"상담할 항목이 많아 한 곳에서 받은 안내지만 들고 돌아와요.","effects":{"skills":{"study":3},"stats":{"stress":4,"energy":-2}}}},"choices":[
      {"label":"직무 공고 두 장을 비교하기","detail":"각 공고의 업무와 필요한 경험을 적고 하나부터 준비해요.","tags":["study","strategy"],"effects":{"skills":{"study":5,"logic":5}}},
      {"label":"최근 일한 사람에게 먼저 질문하기","detail":"출근해서 가장 자주 맡는 일을 묻고 내 생각을 정리해요.","tags":["network"],"effects":{"skills":{"language":6},"stats":{"social":4}}}
    ]},
    {"id":"earlyShiftBoundary","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"career":["work"]},"title":"감당하기 어려운 교대 제안","description":"이번 주 일정표가 바뀌면서 저녁 근무를 한 번 더 할 수 있느냐는 연락이 왔어요. 쉬는 약속도 이미 있어요.","weight":1.3,"repeat":18,"personality":{"focus":"바뀌는 근무표","strength":{"result":"내 일정과 팀에 필요한 시간을 대조해 가능한 교대만 결정해요.","effects":{"jobPractice":true,"skills":{"logic":3},"stats":{"stress":-3,"energy":2}}},"weakness":{"result":"정신없는 상태로 모든 시간을 열어 둬 쉬는 날을 나중에 다시 맞춰요.","effects":{"jobPractice":true,"stats":{"stress":6,"energy":-7}}}},"choices":[
      {"label":"갈 수 있는 날짜만 알려 주기","detail":"무리할 시간을 빼고 가능한 시간대를 분명히 답해요.","tags":["care","conflict"],"effects":{"skills":{"language":4},"stats":{"stress":-5,"energy":5}}},
      {"label":"다음주 교대 시간으로 조정하기","detail":"갑자기 비게 된 날을 다른 날과 바꿀 수 있는지 물어요.","tags":["strategy"],"effects":{"jobPractice":true,"stats":{"social":3,"stress":-2}}}
    ]},
    {"id":"adultFriendsDistance","category":"friend","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"hasFriends":true},"title":"친구들이 각자 주소를 갖는 해","description":"{subject} 오가는 시간이 멀어졌다고 해요. 예전처럼 자주 못 만나도 서로 이어 갈 방법은 있어요.","weight":1.3,"repeat":17,"context":"friend","personality":{"focus":"멀어진 동네의 친구","strength":{"result":"정기적으로 안부를 물을 때와 만날 때를 나눠 {withPerson} 연락을 이어 가요.","effects":{"contact":12,"stats":{"social":5,"happiness":4}}},"weakness":{"result":"맞는 날짜를 찾는 데 지쳐 제안만 남아 있고 만남은 다음으로 넘어가요.","effects":{"contact":-5,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"격월에 저녁 한 번 잡기","detail":"무리 없이 갈 수 있는 역을 정하고 다음 날짜를 적어요.","tags":["care"],"effects":{"contact":13,"stats":{"happiness":6,"stress":-3}}},
      {"label":"같이 보고 싶은 것을 공유하기","detail":"짧은 연락으로 서로 궁금한 일을 물을 수 있게 해요.","tags":["creative"],"effects":{"contact":8,"stats":{"social":4,"energy":2}}}
    ]},
    {"id":"youngCareersCertificate","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"notEnrolled":true},"title":"퇴근 뒤에 다닐 수업을 발견하다","description":"지역에서 저녁과 주말에 직무 교육을 연다고 해요. 준비하는 시험과 쓸 수 있는 시간을 살펴요.","weight":1.3,"repeat":23,"personality":{"focus":"일과 자격 공부","strength":{"result":"기존 일정과 겹치는 날을 빼고 해볼 수 있는 과제부터 시작해요.","effects":{"skills":{"study":6,"logic":4},"stats":{"stress":-3}}},"weakness":{"result":"준비할 종목을 여러 개 펼쳐 놓다 꾸준히 집중할 시간을 잃어요.","effects":{"skills":{"study":3},"stats":{"stress":5,"energy":-5}}}},"choices":[
      {"label":"기초 수업 내용 알아보기","detail":"실습에 나오는 기술과 과정을 마칠 조건을 먼저 읽어요.","tags":["study"],"effects":{"skills":{"study":7,"logic":4},"stats":{"energy":-3}}},
      {"label":"이번 달 업무에 쓸 기술 하나 고르기","detail":"당장 적용할 수 있는 작은 과제를 찾아 연습해요.","tags":["handsOn"],"effects":{"skills":{"logic":6,"study":3},"stats":{"happiness":3}}}
    ]},
    {"id":"residentMovingPaper","category":"society","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"renting":true},"title":"이사 후 동네 주민센터에 가다","description":"주소와 우편물이 아직 헷갈려요. 인터넷으로 바뀐 내용을 확인하고 동네 시설도 알아볼 수 있어요.","weight":1.3,"repeat":23,"personality":{"focus":"새 동네에서 처리할 일","strength":{"result":"꼭 필요한 주소 확인을 마치고 자주 오갈 곳의 정보를 모아 둬요.","effects":{"skills":{"logic":4},"civic":4,"stats":{"stress":-3}}},"weakness":{"result":"방문 시간과 필요한 항목을 제때 확인하지 못해 다시 들르게 돼요.","effects":{"skills":{"study":2},"stats":{"stress":5,"energy":-5}}}},"choices":[
      {"label":"우편물과 주소 변경을 확인하기","detail":"새 주소가 빠진 곳을 적고 한꺼번에 고쳐요.","tags":["routine"],"effects":{"skills":{"logic":4,"study":3},"stats":{"stress":-4},"civic":2}},
      {"label":"동네에서 자주 쓰게 될 곳 찾기","detail":"도서관과 무료로 이용할 수 있는 공간의 위치를 확인해요.","tags":["change"],"effects":{"stats":{"social":4,"happiness":4},"civic":3}}
    ]},
    {"id":"afterFriendReturns","category":"friend","when":{"adult":true,"schoolFinished":true,"fullMin":19,"fullMax":29,"hasFriends":true,"career":["college","vocational"]},"title":"쉬었다 돌아온 학교 친구","description":"{subject} 한동안 방학과 휴학으로 못 만났어요. 이제 시간이 맞으니 서로 달라진 일을 들을 수 있어요.","weight":1.3,"repeat":23,"context":"friend","personality":{"focus":"오랜 공백 뒤의 만남","strength":{"result":"{withPerson} 쉬는 동안 서로에게 필요했던 일과 앞으로 할 이야기를 나눠요.","effects":{"contact":14,"skills":{"language":3},"stats":{"happiness":4}}},"weakness":{"result":"괜히 비교하는 말이 나와 새 학기 얘기를 다음 만남으로 미뤄요.","effects":{"contact":-4,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"함께 들을 수업을 하나 찾아보기","detail":"공통으로 궁금했던 과목을 장바구니에 담아요.","tags":["study","care"],"effects":{"contact":11,"skills":{"study":5},"stats":{"happiness":2}}},
      {"label":"주말에 예전 자주 갔던 곳 걸어 보기","detail":"큰 계획 없이 산책하고 그 사이 달라진 일을 들어요.","tags":["care"],"effects":{"contact":12,"stats":{"happiness":6,"stress":-4}}}
    ]},
    {"id":"youngWeddingInvite","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":23,"fullMax":29,"hasFriends":true},"title":"친구의 청첩장을 받다","description":"{subject} 가까운 사람들과 조용히 예식을 한다고 연락해요. 축하 마음을 어떻게 전할지 생각해요.","weight":1.3,"repeat":22,"context":"friend","personality":{"focus":"친구에게 전할 축하","strength":{"result":"서로 편한 방법으로 축하를 전하고 예식 뒤 만날 날짜를 정해요.","effects":{"contact":13,"stats":{"social":4,"happiness":4}}},"weakness":{"result":"뭐라고 답할지 미루며 약속을 정할 때를 한 번 놓쳐요.","effects":{"contact":-4,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"일정이 되는 날 직접 가기","detail":"무리 없는 축의금을 준비해 얼굴을 보고 인사해요.","tags":["care","network"],"effects":{"contact":16,"stats":{"happiness":6,"social":3}},"cost":50000},
      {"label":"축하 연락 먼저 보내기","detail":"떨어져 있어도 축하하는 마음과 다시 볼 때를 전해요.","tags":["care"],"effects":{"contact":10,"skills":{"language":4},"stats":{"happiness":4}}}
    ]},
    {"id":"householdReview","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39,"married":true},"title":"월말에 펼친 두 사람의 가계부","description":"{withPerson} 공과금이랑 이번 달에 쓸 돈을 확인하기로 했어요. 어떤 항목부터 맞춰 볼지 생각해요.","weight":1.3,"repeat":20,"context":"partner","personality":{"focus":"함께 쓰는 돈과 따로 쓰는 돈","strength":{"result":"누가 언제 무엇을 내는지 적고 다음 달에도 확인하기로 해요.","effects":{"contact":11,"skills":{"logic":5},"stats":{"stress":-4}}},"weakness":{"result":"기준을 하나로 맞추는 데 오래 걸려 다음 날 다시 펼쳐요.","effects":{"contact":-3,"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"고정비를 나누고 개인 몫 남기기","detail":"같이 부담할 비용과 각자 쓸 돈을 구분해요.","tags":["strategy","care"],"effects":{"contact":9,"skills":{"logic":5},"stats":{"stress":-4}}},
      {"label":"이번 달 지출만 같이 확인하기","detail":"예상 밖으로 나간 돈이 무엇이었는지 말해 봐요.","tags":["routine"],"effects":{"contact":7,"skills":{"study":4},"stats":{"stress":-3}}}
    ]},
    {"id":"pickUpChange","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39,"hasYoungChild":true},"title":"아이를 데리러 가는 시간이 바뀌다","description":"{person}의 일정이 일찍 끝난다는 연락이 왔어요. 누가 가서 기다릴지 지금 맞춰야 해요.","weight":1.3,"repeat":16,"context":"child","personality":{"focus":"아이 귀가 시간 조정","strength":{"result":"아이와 데리러 갈 사람이 헷갈리지 않게 시간과 장소를 함께 확인해요.","effects":{"contact":11,"family":4,"stats":{"stress":-3}}},"weakness":{"result":"일정을 너무 늦게 조정해 돌아오는 시간에도 계속 연락을 받아요.","effects":{"contact":2,"stats":{"stress":6,"energy":-6}}}},"choices":[
      {"label":"직접 가고 하던 일을 넘기기","detail":"시간이 걸릴 일은 동료나 가족에게 미리 알려요.","tags":["care"],"effects":{"contact":10,"stats":{"happiness":3,"energy":-5}}},
      {"label":"가능한 가족에게 도움을 물어보기","detail":"서로 부담할 시간을 확인하고 내가 맡을 일을 정해요.","tags":["network","care"],"effects":{"contact":6,"family":5,"stats":{"stress":-5}}}
    ]},
    {"id":"partnershipInSilence","category":"romance","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39,"hasPartner":true},"title":"둘 다 쉬고 싶은 저녁","description":"{withPerson} 하루 종일 일하고 곧장 집으로 왔어요. 같이 있고 싶은 마음과 각자 쉬고 싶은 마음이 동시에 있어요.","weight":1.3,"repeat":18,"context":"partner","personality":{"focus":"피곤한 날의 함께 쉬기","strength":{"result":"각자 쉴 시간과 얼굴 보고 이야기할 시간을 둘 다 남겨 둬요.","effects":{"contact":11,"stats":{"energy":4,"stress":-5}}},"weakness":{"result":"마음이 있어도 대화를 시작하는 때를 놓쳐 서로 조용히 자요.","effects":{"contact":-4,"stats":{"energy":4,"stress":4}}}},"choices":[
      {"label":"각자 쉴 시간을 잠깐 갖기","detail":"먹을 것만 챙기고 서두르지 않고 이야기해요.","tags":["care"],"effects":{"contact":6,"stats":{"stress":-6,"energy":8}}},
      {"label":"짧게 오늘 일 이야기하기","detail":"한 사람이 끝까지 말할 때까지 듣고 서로 편해지는 말을 골라요.","tags":["care"],"effects":{"contact":11,"stats":{"happiness":6,"stress":-4}}}
    ]},
    {"id":"nightCourse","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39,"notEnrolled":true},"title":"퇴근 시간 뒤 여는 저녁 강의","description":"일을 계속하면서 배울 수 있는 과정이 생겼어요. 실습할 과목과 한 주에 비워 둘 저녁을 생각해요.","weight":1.3,"repeat":24,"memory":true,"personality":{"focus":"직장과 저녁 수업","strength":{"result":"일정에 맞는 작은 수업을 골라 결과물을 하나 만드는 계획을 정해요.","effects":{"flags":["adultStudy"],"skills":{"study":5,"logic":5},"stats":{"energy":-3}}},"weakness":{"result":"알아본 과정이 너무 많이 쌓여 이번에는 듣고 싶은 분야만 기록해요.","effects":{"skills":{"study":3},"stats":{"stress":5,"energy":1}}}},"choices":[
      {"label":"주 한 번 저녁 과제 시작하기","detail":"배운 걸 다음 일에 적용할 작은 과제를 정해요.","tags":["study"],"effects":{"flags":["adultStudy"],"skills":{"logic":6,"study":5},"stats":{"stress":2,"energy":-4}}},
      {"label":"공개 강의부터 들어 보기","detail":"다니기 전에 일상에서 쓸 내용을 한 편 골라요.","tags":["handsOn"],"effects":{"skills":{"study":5},"stats":{"happiness":3,"stress":-2}}}
    ]},
    {"id":"eveningCourseShowcase","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39,"flags":["adultStudy"]},"title":"저녁 수업을 마치고 받은 교정","description":"지난번 세운 과제를 완성할 때가 왔어요. 같은 반 수강생 앞에서 작업을 설명하거나 받은 조언으로 조금 더 고칠 수 있어요.","auto":true,"reason":"저녁 수업에서 결과물을 하나 만들기로 했어요.","personality":{"focus":"퇴근 뒤 배운 일 정리","strength":{"result":"다른 수강생에게 도움이 된 과정과 앞으로 쓸 기술을 함께 적어 공유해요.","effects":{"skills":{"study":6,"language":4},"stats":{"social":4}}},"weakness":{"result":"작업 고치는 데 시간이 더 걸려 설명할 분량을 충분히 준비하지 못해요.","effects":{"skills":{"logic":3},"stats":{"stress":6,"energy":-4}}}},"choices":[
      {"label":"작업에서 막혔던 부분 설명하기","detail":"앞으로 비슷한 일을 맡으면 어떤 방식이 나을지 정리해요.","tags":["strategy"],"effects":{"skills":{"logic":7,"language":5},"stats":{"social":3}}},
      {"label":"받은 의견을 일에 적용하기","detail":"평소 하던 일에서 조금 쉽게 바꿀 부분을 찾아요.","tags":["handsOn"],"effects":{"skills":{"study":5,"logic":6},"stats":{"stress":-3}}}
    ]},
    {"id":"choosingChildfreeTime","category":"growth","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39},"title":"혼자 쓸 시간을 되찾을 때","description":"휴일을 전부 집안일이나 일로 쓰고 나니 하고 싶었던 일이 생각났어요. 쉴 날을 먼저 일정에 넣을 수 있어요.","weight":1.3,"repeat":22,"personality":{"focus":"나 혼자 쓰는 휴일","strength":{"result":"아무 약속 없는 시간을 정하고 다시 하고 싶은 취미 하나를 확인해요.","effects":{"identityPractice":true,"stats":{"happiness":7,"energy":4,"stress":-5}}},"weakness":{"result":"하고 싶은 일을 여러 개 잡아 결국 쉬려는 약속을 다시 옮겨요.","effects":{"stats":{"happiness":3,"stress":6,"energy":-6}}}},"choices":[
      {"label":"이미 좋아하던 취미 다시 꺼내기","detail":"필요한 준비를 크게 늘리지 않고 한 시간만 써 봐요.","tags":["creative"],"effects":{"identityPractice":true,"stats":{"happiness":8,"stress":-5}}},
      {"label":"일정표에 비는 칸 남기기","detail":"비는 시간을 채우지 않고 식사와 잠을 천천히 챙겨요.","tags":["routine"],"effects":{"stats":{"energy":10,"health":2,"stress":-6}}}
    ]},
    {"id":"neighborNoise","category":"society","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39},"title":"아랫집에서 온 조심스러운 연락","description":"늦은 시간에 발소리가 들린다는 얘기가 전해졌어요. 서로 마주치기 전에 상황을 먼저 짚을 수 있어요.","weight":1.3,"repeat":25,"personality":{"focus":"공동주택에서 오해 풀기","strength":{"result":"생활 시간을 정리해 서로 불편한 구간을 줄일 방법을 의논해요.","effects":{"civic":4,"skills":{"language":4},"stats":{"stress":-3}}},"weakness":{"result":"어떻게 말을 꺼낼지 늦어져 이웃을 만날 때 두 사람 다 신경이 쓰여요.","effects":{"stats":{"stress":6,"social":-2,"energy":1}}}},"choices":[
      {"label":"소리가 난 시간 먼저 확인하기","detail":"어떤 움직임에서 그랬는지 살피고 가능한 방법을 전해요.","tags":["care","conflict"],"effects":{"skills":{"language":5},"civic":3,"stats":{"stress":-4}}},
      {"label":"관리실 통해 서로 일정 알리기","detail":"얼굴 보기 어려울 때 연락이 닿게 내용을 전달해요.","tags":["routine"],"effects":{"civic":4,"skills":{"logic":3},"stats":{"stress":-2}}}
    ]},
    {"id":"preTaxReceipts","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39,"career":["work","freelance"]},"title":"증빙 내역이 빈 한 달","description":"지출 내역을 모아 보는데 필요한 영수증 몇 장이 어디 있는지 모르겠어요. 지금 지출 기록부터 정리할 수 있어요.","weight":1.3,"repeat":20,"personality":{"focus":"지출과 영수증 확인","strength":{"result":"지출 종류와 증빙을 묶어 다음에 같은 일을 덜 하게 해요.","effects":{"skills":{"logic":6,"study":3},"stats":{"stress":-4}}},"weakness":{"result":"종류를 너무 자세히 나누다가 이번 달 기록을 마치는 데 시간이 더 걸려요.","effects":{"skills":{"logic":2},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"결제와 영수증을 맞춰 보기","detail":"한 달씩 관리해 비어 있는 내역을 찾고 기록해요.","tags":["routine","strategy"],"effects":{"skills":{"logic":6,"study":3},"stats":{"stress":-3}}},
      {"label":"다음 달부터 쓰는 방식 정하기","detail":"나중에 찾을 위치를 하나로 정하고 많이 나가는 비용을 골라 봐요.","tags":["strategy"],"effects":{"skills":{"logic":4},"stats":{"energy":4,"stress":-4}}}
    ]},
    {"id":"parentsWeekend","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39,"parentAlive":true},"title":"부모님 집에 들르는 토요일","description":"{subject} 요즘 자주 못 봤다며 밥 먹고 가라고 해요. 가족 일정과 내가 쉴 시간을 맞춰요.","weight":1.3,"repeat":21,"context":"parent","personality":{"focus":"부모님 집에 들를 약속","strength":{"result":"부모님과 길지 않더라도 편하게 쓸 시간을 잡아 다녀와요.","effects":{"contact":11,"stats":{"happiness":5},"family":3}},"weakness":{"result":"맞는 날을 오래 찾다가 밥 먹자는 연락에 답이 늦어져요.","effects":{"contact":-4,"stats":{"stress":4,"energy":2}}}},"choices":[
      {"label":"점심 시간에만 들르기","detail":"밥을 먹고 서로 요즘 지내는 얘기를 나눠요.","tags":["care"],"effects":{"contact":11,"family":4,"stats":{"happiness":4}}},
      {"label":"오늘은 전화하고 다음 방문 잡기","detail":"급한 일은 없는지 물어보고 편한 날을 정해요.","tags":["routine"],"effects":{"contact":7,"stats":{"stress":-4,"energy":5}}}
    ]},
    {"id":"olderRoomMove","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":30,"fullMax":39,"renting":true},"title":"이사 비용과 통근 시간 사이","description":"갱신을 앞두고 근처 방을 알아봐요. 집값이 낮은 곳이 좋은지 출퇴근이 짧은 곳이 나은지 적어 봐요.","weight":1.3,"repeat":28,"personality":{"focus":"월세와 통근 거리","strength":{"result":"비용과 시간을 하나로 비교해 계속 살 곳에 필요한 조건을 정리해요.","effects":{"skills":{"logic":7,"study":3},"stats":{"stress":-4}}},"weakness":{"result":"공고만 오래 비교하다 직접 가 봐야 할 곳의 방문 시간을 놓쳐요.","effects":{"skills":{"logic":2},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"하루에 오가는 시간을 먼저 재기","detail":"평소 움직이는 시간대에 실제 길을 지나 봐요.","tags":["handsOn"],"effects":{"skills":{"logic":6},"stats":{"energy":-2,"stress":-3}}},
      {"label":"지금 사는 집에서 협상할 조건 적기","detail":"이사 비용과 갱신 조건을 함께 놓고 봐요.","tags":["strategy"],"effects":{"rentDiscount":true,"skills":{"logic":5},"stats":{"stress":2}}}
    ]},
    {"id":"trainingJunior","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":40,"fullMax":59,"career":["work"],"jobMonthsMin":10},"title":"새로 온 동료에게 일 알려 주기","description":"오래 해 온 업무를 처음 맡는 사람이 와요. 따라 해 보게 할지 처음부터 자료를 같이 읽을지 정해요.","weight":1.3,"repeat":24,"personality":{"focus":"업무를 넘겨줄 때","strength":{"result":"처음에는 같이 하고 필요한 단계만 다시 볼 수 있게 적어 줘요.","effects":{"jobPractice":true,"stats":{"social":5},"skills":{"logic":3}}},"weakness":{"result":"익숙한 속도로 먼저 설명해서 같은 부분을 다시 알려 줘요.","effects":{"skills":{"language":2},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"처음 할 일의 순서 적기","detail":"자주 헷갈리는 부분의 예를 적어 같이 따라 해 봐요.","tags":["routine"],"effects":{"jobPractice":true,"skills":{"study":5,"logic":4}}},
      {"label":"옆에서 같이 첫 업무 마치기","detail":"동료가 질문할 때 나중에 혼자 처리할 수 있게 방법을 설명해요.","tags":["care"],"effects":{"skills":{"language":6},"stats":{"social":5,"energy":-4}}}
    ]},
    {"id":"departmentTransfer","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":40,"fullMax":59,"career":["work"],"jobMonthsMin":24},"title":"팀 이동을 제안받은 날","description":"평소 일해 온 분야와 다른 팀에서 같이 일해 보자는 제안이 왔어요. 준비할 일과 잃게 될 여유 시간을 생각해요.","weight":1.3,"repeat":32,"memory":true,"personality":{"focus":"중년기의 팀 이동","strength":{"result":"새 팀과 현재 일을 비교하고 감당할 수 있는 일을 함께 논의해요.","effects":{"jobPractice":true,"skills":{"logic":5},"stats":{"social":4,"stress":-2}}},"weakness":{"result":"현 팀과 새 팀 모두에 말을 늦게 전해 두 역할의 일정이 잠깐 겹쳐요.","effects":{"jobPractice":true,"stats":{"stress":7,"energy":-6}}}},"choices":[
      {"label":"먼저 한 가지 협업 과제 맡아 보기","detail":"옮기기 전에 어떤 업무가 나와 맞는지 경험해요.","tags":["change","handsOn"],"effects":{"skills":{"logic":6,"study":4},"stats":{"social":3,"stress":3}}},
      {"label":"현재 일정을 지키겠다고 알리기","detail":"지금 맡은 일에서 오래 하고 싶은 부분을 정리해요.","tags":["routine"],"effects":{"jobPractice":true,"stats":{"happiness":4,"stress":-4}}}
    ]},
    {"id":"parentCareRota","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":44,"fullMax":59,"parentAlive":true},"title":"병원 일정을 한 곳에 적다","description":"{person}의 진료 날짜와 평소 들를 시간을 가족이 함께 맞추기로 했어요. 연락이나 동행 중 어떤 일을 맡을지 생각해요.","weight":1.3,"repeat":28,"context":"parent","memory":true,"personality":{"focus":"부모님 병원 일정 나누기","strength":{"result":"본인과 가족이 모두 알 수 있는 일정을 만들어 각자 할 일을 정해요.","effects":{"flags":["parentCareCalendar"],"contact":10,"family":5,"stats":{"stress":-3,"energy":-3}}},"weakness":{"result":"부탁을 다 받아 두고 나중에 가족을 다시 만나 일을 나눠야 해요.","effects":{"contact":4,"stats":{"stress":7,"energy":-6}}}},"choices":[
      {"label":"진료일과 연락할 때 표 만들기","detail":"동행할 사람이 바뀔 수 있도록 가능한 시간을 먼저 적어요.","tags":["strategy","care"],"effects":{"flags":["parentCareCalendar"],"contact":8,"family":6,"skills":{"logic":3}}},
      {"label":"이번 진료에 같이 가기","detail":"함께 가서 필요한 안내를 듣고 다음에는 일정을 다시 정해요.","tags":["care"],"effects":{"contact":13,"family":3,"stats":{"energy":-5}}}
    ]},
    {"id":"parentCareBreak","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":40,"fullMax":59,"parentAlive":true,"flags":["parentCareCalendar"]},"title":"가족 일정표에 빈 오후가 생기다","description":"진료 동행을 나누면서 내게도 한나절이 생겼어요. {subject} 쉬고 싶었던 일이 있으면 다녀오라고 해요.","context":"parent","auto":true,"reason":"가족이 부모님 진료와 동행 일정을 나눴어요.","personality":{"focus":"돌봄 사이의 쉴 시간","strength":{"result":"쉬는 동안 하던 연락을 줄이고 다음에 맡을 일만 확인해 둬요.","effects":{"contact":6,"stats":{"energy":10,"stress":-7}}},"weakness":{"result":"쉬는 시간이 생겨 밀린 일까지 하다 보니 몸이 여전히 피곤해요.","effects":{"skills":{"study":2},"stats":{"stress":4,"energy":-5}}}},"choices":[
      {"label":"집에서 밀린 휴식 챙기기","detail":"일정을 다시 채우지 않고 느긋하게 쉬어요.","tags":["routine"],"effects":{"stats":{"energy":13,"health":3,"stress":-7}}},
      {"label":"가까운 곳에 누군가와 다녀오기","detail":"오래 가고 싶었던 곳에 산책하듯 다녀와요.","tags":["care"],"effects":{"contact":7,"stats":{"happiness":8,"social":4,"stress":-4}}}
    ]},
    {"id":"olderChildMeal","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":40,"fullMax":59,"hasAdultChild":true},"title":"자녀와 퇴근 뒤 집에서 만나다","description":"{subject} 오랜만에 집에서 저녁을 먹어요. 무엇을 하고 지내는지 물어보고 서로의 생활 방식을 들을 수 있어요.","weight":1.3,"repeat":26,"context":"adultChild","personality":{"focus":"성인이 된 자녀와의 저녁","strength":{"result":"{withPerson} 서로의 요즘 생활을 듣고 다음에는 편할 때 다시 만나기로 해요.","effects":{"contact":14,"stats":{"happiness":6},"skills":{"language":4}}},"weakness":{"result":"궁금한 일이 많아 조언이 앞서고 서로 할 말을 다음에 남겨요.","effects":{"contact":-4,"stats":{"stress":5}}}},"choices":[
      {"label":"요즘 잘돼 가는 일부터 묻기","detail":"어떤 얘기를 하고 싶은지 듣고 필요한 도움은 먼저 물어요.","tags":["care"],"effects":{"contact":13,"stats":{"happiness":6,"stress":-4}}},
      {"label":"좋아하던 메뉴를 함께 만들기","detail":"집에서 익숙했던 맛을 기억하고 만들면서 시간을 보내요.","tags":["handsOn"],"effects":{"contact":11,"family":4,"stats":{"happiness":5}}}
    ]},
    {"id":"secondCareerMid","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":48,"fullMax":59,"notEnrolled":true},"title":"오래 하던 일 밖의 채용 소식","description":"다른 분야로 옮겨도 쓸 만한 경험이 있다고 들었어요. 기록에 이름을 붙여 보거나 지금 하는 일을 살펴볼 수 있어요.","weight":1.3,"repeat":34,"personality":{"focus":"두 번째 직업 생각하기","strength":{"result":"오래 해 온 업무를 포트폴리오로 묶어 다음 공고를 읽을 준비를 해요.","effects":{"skills":{"logic":5,"language":5,"study":4}}},"weakness":{"result":"지금 하는 일에서 잃을 것만 생각하느라 다음에 해 볼 일을 정하지 못해요.","effects":{"skills":{"study":3},"stats":{"stress":6,"energy":-3}}}},"choices":[
      {"label":"다른 곳에서도 쓸 경험 정리하기","detail":"작게 해낸 일을 짧게 정리해 어떤 직무에 도움이 되는지 봐요.","tags":["strategy"],"effects":{"skills":{"study":6,"logic":5,"language":3}}},
      {"label":"배워 보고 싶던 기술부터 연습하기","detail":"바로 일자리를 바꾸기 전에 실습 과제를 하나 해 봐요.","tags":["handsOn"],"effects":{"skills":{"logic":6,"art":3},"stats":{"happiness":4}}}
    ]},
    {"id":"clubAfterWork","category":"health","when":{"adult":true,"schoolFinished":true,"fullMin":40,"fullMax":59,"statMin":{"health":54}},"title":"퇴근길에 본 생활 체육 모집","description":"동네 체육관에 직장인도 갈 수 있는 시간이 있어요. 무리 없이 꾸준히 갈 수 있을지 생각해요.","weight":1.3,"repeat":26,"lead":true,"personality":{"focus":"퇴근 뒤의 생활 체육","strength":{"result":"숨이 많이 차지 않는 운동을 먼저 고르고 다시 올 날을 정해요.","effects":{"stats":{"health":6,"stress":-4},"skills":{"sports":4}}},"weakness":{"result":"한 번에 많이 하다 보니 다음 날 운동은 쉬게 돼요.","effects":{"skills":{"sports":3},"stats":{"health":-2,"energy":-6,"stress":4}}}},"choices":[
      {"label":"가벼운 수업에서 다시 시작하기","detail":"동작을 천천히 익히고 힘이 드는 날은 시간을 줄여요.","tags":["handsOn"],"effects":{"stats":{"health":7,"happiness":3,"energy":-4},"skills":{"sports":5}}},
      {"label":"친구와 체육관 둘러보기","detail":"실제로 갈 시간대와 편하게 할 종목을 물어봐요.","tags":["network"],"effects":{"stats":{"health":4,"social":5,"stress":-3}}}
    ]},
    {"id":"visionCheck","category":"health","when":{"adult":true,"schoolFinished":true,"fullMin":45,"fullMax":59},"title":"가까운 글씨가 흐려 보이는 날","description":"서류와 휴대폰을 번갈아 보는데 예전보다 자주 눈에 힘이 들어가요. 글씨가 흐린 상황을 확인하고 상담을 예약할 수 있어요.","weight":1.3,"repeat":25,"personality":{"focus":"글씨가 흐릴 때","strength":{"result":"눈이 피곤할 때를 기록해 상담이나 점검에서 물어볼 내용을 정리해요.","effects":{"stats":{"health":5,"stress":-4},"skills":{"study":3}}},"weakness":{"result":"일을 마치고 보자고 한 날짜를 미루다 작은 글씨를 또 오래 봐요.","effects":{"stats":{"health":-2,"stress":5,"energy":-3}}}},"choices":[
      {"label":"눈 상태를 알아볼 시간 잡기","detail":"필요한 상담을 받아 불편했던 상황을 설명해요.","tags":["routine"],"effects":{"stats":{"health":6,"stress":-4}},"cost":18000},
      {"label":"어두운 곳에서 오래 읽는 습관 돌아보기","detail":"화면과 조명 사용을 정리하고 불편할 때를 메모해요.","tags":["study"],"effects":{"stats":{"health":3,"energy":4,"stress":-3}}}
    ]},
    {"id":"apartmentRepairMeeting","category":"society","when":{"adult":true,"schoolFinished":true,"fullMin":40,"fullMax":59},"title":"관리사무소 게시판의 공사 안내","description":"공용 계단과 엘리베이터를 손보는 수리 공지가 붙었어요. 주민이 주의할 점과 공사 때 쓸 길을 확인해요.","weight":1.3,"repeat":29,"personality":{"focus":"아파트 수리 안내","strength":{"result":"공사 때 자주 묻는 점을 한 번에 볼 수 있게 정리해 주민들과 나눠요.","effects":{"civic":6,"skills":{"logic":4},"stats":{"social":3}}},"weakness":{"result":"여러 문의가 불어나 한 번에 답하지 못하고 필요한 날짜만 적어요.","effects":{"civic":2,"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"이웃의 이동 시간을 살피기","detail":"불편할 사람을 생각하고 필요한 안내 문구를 제안해요.","tags":["care"],"effects":{"civic":5,"stats":{"social":5},"skills":{"language":3}}},
      {"label":"공사 날짜와 다른 통로 확인하기","detail":"나와 가족이 자주 쓰는 시간대에 다른 길을 미리 찾아요.","tags":["routine"],"effects":{"skills":{"logic":4},"family":4,"stats":{"stress":-3}}}
    ]},
    {"id":"longTermPensionLook","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":50,"fullMax":59},"title":"예상 연금액을 열어 보게 되다","description":"앞으로 일할 기간과 나중에 쓸 생활비가 궁금해요. 월별 지출과 정기적으로 들어올 돈의 항목을 읽어 봐요.","weight":1.3,"repeat":31,"memory":true,"personality":{"focus":"은퇴 뒤 생활비 비교","strength":{"result":"확실히 알 수 있는 비용부터 적고 다음 확인 날짜를 잡아요.","effects":{"skills":{"logic":6,"study":3},"stats":{"stress":-4}}},"weakness":{"result":"앞으로 바뀔 일이 많다는 생각에 필요한 기록부터 해 두지 못해요.","effects":{"skills":{"study":3},"stats":{"stress":6,"energy":1}}}},"choices":[
      {"label":"가계부에서 꼭 나가는 돈 구분하기","detail":"의료비와 교통비 같은 고정·변동 비용을 예상해요.","tags":["strategy"],"effects":{"skills":{"logic":7,"study":4},"stats":{"stress":-3}}},
      {"label":"일을 줄인 달의 생활을 떠올려 보기","detail":"지금처럼 살 때와 시간을 더 비울 때를 각각 그려 봐요.","tags":["creative"],"effects":{"stats":{"happiness":5,"stress":-4},"skills":{"study":4}}}
    ]},
    {"id":"alumniTable","category":"friend","when":{"adult":true,"schoolFinished":true,"fullMin":40,"fullMax":59},"title":"오랜 동창 몇 명이 모이는 식탁","description":"학교 다닐 때 한 반이던 사람들이 몇 명 모인다고 해요. 지난 얘기를 듣고 무엇을 나누고 싶은지 떠올려요.","weight":1.3,"repeat":32,"personality":{"focus":"동창들과 다시 마주할 때","strength":{"result":"비교하기 쉬운 화제를 조절하고 서로 다음에 만날 때를 정해요.","effects":{"meet":"friend","stats":{"social":6,"happiness":5,"stress":-4}}},"weakness":{"result":"오래 못 봤던 만큼 무슨 말을 할지 고민하다 이야기 몇 가지를 놓쳐요.","effects":{"stats":{"social":2,"stress":5,"energy":-3}}}},"choices":[
      {"label":"학교 다닐 때 좋았던 장면 묻기","detail":"지금 각자 잘하는 일과 그때 기억에 남은 일을 들어요.","tags":["network"],"effects":{"meet":"friend","stats":{"social":6,"happiness":5}}},
      {"label":"멀어서 못 가는 사람에게도 안부 전하기","detail":"그날은 쉬고 다음에 시간을 내서 보자고 연락해요.","tags":["care"],"effects":{"skills":{"language":4},"stats":{"happiness":4,"energy":4}}}
    ]},
    {"id":"weekOfCooling","category":"health","when":{"adult":true,"schoolFinished":true,"fullMin":40,"fullMax":59,"months":[7,8,9]},"title":"집에 와도 식지 않는 여름밤","description":"낮부터 더웠고 밤에도 잠을 편하게 자기 어려워요. 쉬는 곳과 장 볼 시간을 바꿀 수 있어요.","weight":1.3,"repeat":19,"personality":{"focus":"더운 밤에 쉴 방법","strength":{"result":"다음 날 일정에도 여유를 남겨 잠을 충분히 챙겨요.","effects":{"stats":{"health":5,"energy":8,"stress":-4}}},"weakness":{"result":"낮까지 평소처럼 움직인 뒤 저녁 일정을 다시 정해 피로가 남아요.","effects":{"stats":{"health":-2,"energy":-7,"stress":5}}}},"choices":[
      {"label":"더위 피할 시간 먼저 정하기","detail":"낮에 움직이는 시간을 줄이고 먹을 것과 물을 준비해요.","tags":["routine"],"effects":{"stats":{"health":5,"energy":6,"stress":-4}}},
      {"label":"저녁에 동네를 짧게 걷기","detail":"낮의 볼일을 줄이고 바람이 드는 시간에 외출해요.","tags":["handsOn"],"effects":{"stats":{"health":4,"stress":-5,"happiness":4}}}
    ]},
    {"id":"weekdayAfterRetirement","category":"retire","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69,"retired":true},"title":"알람이 조용한 평일 아침","description":"예전 출근 시간인데 문밖에 나갈 일이 없어요. 비어 있는 시간을 어떻게 보내고 싶은지 생각해요.","weight":2,"memory":true,"personality":{"focus":"은퇴 뒤 맞는 평일 아침","strength":{"result":"일주일에 하고 싶은 일 하나와 쉬는 날을 내 일정에 먼저 넣어요.","effects":{"identityPractice":true,"stats":{"happiness":7,"energy":5,"stress":-5}}},"weakness":{"result":"빈 시간을 채우려다 예전보다 약속을 더 많이 잡아 늦게 쉬어요.","effects":{"stats":{"social":2,"energy":-6,"stress":5}}}},"choices":[
      {"label":"아침에 나갈 곳 하나 정하기","detail":"걷고 싶은 길부터 고르고 다시 갈 날을 정해요.","tags":["handsOn"],"effects":{"stats":{"health":6,"happiness":5,"stress":-6}}},
      {"label":"집에서 하고 싶었던 일을 꺼내기","detail":"오래 놓아둔 취미를 시작하고 낮 동안 쉬어요.","tags":["creative"],"effects":{"identityPractice":true,"stats":{"happiness":7,"energy":6}}}
    ]},
    {"id":"pensionFirstDeposit","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":65,"fullMax":69,"hasPension":true,"skillMin":{"logic":18}},"title":"처음 확인한 연금 입금","description":"통장에 월급 대신 연금이 찍혀 있어요. 생활비가 나가는 날과 남겨 둘 비용을 확인할 수 있어요.","weight":2,"lead":true,"memory":true,"personality":{"focus":"연금으로 시작하는 생활비","strength":{"result":"들어오는 돈과 잔액을 정리해 바뀐 생활비의 흐름을 익혀요.","effects":{"skills":{"logic":6,"study":4},"stats":{"stress":-5}}},"weakness":{"result":"예상액과 실제 입금액을 여러 번 확인하다 필요한 비용 계획을 다음으로 미뤄요.","effects":{"skills":{"logic":2},"stats":{"stress":6}}}},"choices":[
      {"label":"입금일과 고정비 날짜 맞추기","detail":"생활비부터 남겨 두고 의료·여가 비용을 따로 생각해요.","tags":["routine"],"effects":{"skills":{"logic":7,"study":3},"stats":{"stress":-4}}},
      {"label":"여유가 있는 때에 할 일 정하기","detail":"식사나 계절마다 하고 싶은 일을 예산 안에서 마련해요.","tags":["creative"],"effects":{"stats":{"happiness":6,"stress":-4},"skills":{"logic":4}}}
    ]},
    {"id":"healthWalkFriend","category":"health","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69,"statMin":{"health":53}},"title":"공원에서 시작하는 걷기 모임","description":"이른 시간에 몇 사람이 가볍게 한 바퀴 돌고 있어요. 내 속도에 맞는 산책길을 골라 함께 걸을 수 있어요.","weight":1.3,"repeat":17,"lead":true,"personality":{"focus":"동네 공원 걷기 모임","strength":{"result":"내가 편하게 걸을 거리를 살피고 다음에 함께 올 사람도 알아둬요.","effects":{"stats":{"health":6,"social":5,"happiness":4}}},"weakness":{"result":"다른 사람을 따라 걷는 데 집중해 다음 날은 오래 쉬어요.","effects":{"skills":{"sports":2},"stats":{"health":-1,"stress":4,"energy":-6}}}},"choices":[
      {"label":"짧은 구간을 나란히 걷기","detail":"천천히 걷고 쉬고 싶을 때 각자 머물 자리를 정해요.","tags":["handsOn","care"],"effects":{"stats":{"health":6,"social":4,"energy":-3},"skills":{"sports":4}}},
      {"label":"먼저 혼자 익숙한 길 찾기","detail":"집에서 오기 부담 없는 시간을 골라 꾸준히 걸어요.","tags":["routine"],"effects":{"stats":{"health":6,"energy":3,"stress":-5}}}
    ]},
    {"id":"urbanClassSixties","category":"retire","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69},"title":"복지관에 올라온 수업 신청표","description":"복지관에서 공예와 글쓰기 같은 수업을 열어요. 하고 싶은 과목을 읽고 끝나는 시간까지 살펴요.","weight":1.3,"repeat":23,"personality":{"focus":"복지관 수업 고르기","strength":{"result":"부담 없이 다닐 수 있는 수업을 골라 내 작업을 하나 남겨요.","effects":{"flags":["seniorExhibit"],"skills":{"art":5},"stats":{"happiness":6,"stress":-4}}},"weakness":{"result":"듣고 싶은 수업이 늘어 등록 기간에 원하는 시간대를 놓쳐요.","effects":{"skills":{"study":2},"stats":{"stress":5,"energy":-3}}}},"choices":[
      {"label":"무엇을 만들지 정하고 공예 수업 듣기","detail":"손에 맞는 재료를 골라 한 작품부터 마쳐 봐요.","tags":["creative","handsOn"],"effects":{"flags":["seniorExhibit"],"skills":{"art":6},"stats":{"happiness":6,"energy":-3}}},
      {"label":"글쓰기 시간을 들어 보기","detail":"다른 사람들 이야기도 듣고 기억해 둘 문장을 써요.","tags":["care","creative"],"effects":{"skills":{"language":6},"stats":{"social":4,"happiness":4}}}
    ]},
    {"id":"urbanClassGallery","category":"retire","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69,"flags":["seniorExhibit"]},"title":"복지관 벽에 작품을 걸다","description":"같이 수업을 들은 사람들이 만든 것을 작은 방에 전시해요. 내 작품 옆에 짧은 설명을 붙일 수 있어요.","auto":true,"reason":"복지관 수업에서 전시에 낼 작업을 끝냈어요.","memory":true,"personality":{"focus":"복지관 작은 전시","strength":{"result":"마음에 남은 작업 이야기와 작품을 함께 남겨요.","effects":{"skills":{"art":5},"stats":{"social":4,"happiness":7}}},"weakness":{"result":"설명문을 오래 붙들고 있어 시작할 때 작품만 먼저 걸어요.","effects":{"skills":{"art":3},"stats":{"stress":4,"energy":-4}}}},"choices":[
      {"label":"작품 옆에 만들던 때의 기록 붙이기","detail":"어떤 손길과 이야기가 들어갔는지 한 문단으로 써요.","tags":["creative"],"effects":{"skills":{"art":6,"language":4},"stats":{"happiness":6}}},
      {"label":"다른 사람과 전시장 순서 정하기","detail":"일찍 올 사람과 늦게 오는 사람이 다 볼 수 있게 준비해요.","tags":["care"],"effects":{"stats":{"social":6,"stress":-4},"civic":3}}
    ]},
    {"id":"partTimeAfterSixty","category":"career","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69,"career":["retired","search","break","freelance"],"jobReferralReady":true},"title":"계속 일할 수 있는 짧은 근무","description":"몇 시간씩 할 일에 경력을 쓸 수 있다는 이야기를 들었어요. 얼마나 꾸준히 갈 수 있는지 먼저 생각해요.","weight":1.3,"repeat":31,"personality":{"focus":"노년의 일과 쉬는 시간","strength":{"result":"오래 해 온 일 중 주어진 자리에서 꾸준히 할 수 있는 일을 꼽아 소개받아요.","effects":{"referral":true,"skills":{"study":4},"stats":{"social":3,"energy":-3}}},"weakness":{"result":"하고 싶은 이유와 체력에 맞는 시간을 함께 말하지 못해 이번엔 공고만 받아요.","effects":{"skills":{"study":3},"stats":{"stress":5,"energy":1}}}},"choices":[
      {"label":"경력에 맞는 공고 소개받기","detail":"할 수 있는 일을 이야기하고 담당자를 소개받아요.","tags":["network"],"effects":{"referral":true,"skills":{"language":4},"stats":{"stress":1}}},
      {"label":"장점과 부담만 비교하기","detail":"나에게 맞는 일이 무엇인지 따지고 시간을 남겨 둬요.","tags":["strategy"],"effects":{"skills":{"logic":5},"stats":{"energy":5,"stress":-3}}}
    ]},
    {"id":"gatherFamilySixties","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69,"hasAdultChild":true},"title":"자녀와 만날 시간을 바꾸다","description":"{subject} 새로 맡은 일을 시작해 예전처럼 자주 오기 어렵대요. 서로에게 가능한 시간을 다시 잡아요.","weight":1.3,"repeat":22,"context":"adultChild","personality":{"focus":"자녀와 이어 가는 생활","strength":{"result":"{withPerson} 각자의 생활을 살피고 부담 없이 연락할 시간을 맞춰요.","effects":{"contact":12,"stats":{"happiness":6,"social":3}}},"weakness":{"result":"바쁜 이유를 잘 묻지 못해 다시 만날 날짜가 흐려져요.","effects":{"contact":-5,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"눈치 보지 않고 보고 싶은 날 말하기","detail":"될 만한 날을 몇 개 주고 편한 방법을 함께 골라요.","tags":["care"],"effects":{"contact":13,"stats":{"happiness":5,"stress":-4}}},
      {"label":"멀리 나오는 대신 짧게 연락하기","detail":"만나는 날을 줄여도 일상의 이야기를 한 번씩 보내요.","tags":["routine"],"effects":{"contact":9,"skills":{"language":4},"stats":{"energy":3}}}
    ]},
    {"id":"phoneUpdateSixties","category":"growth","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69},"title":"휴대폰 메뉴가 바뀐 날","description":"쓰던 화면이 업데이트돼 약속 알림이나 사진이 어디 있는지 헷갈려요. 한 가지씩 확인할 수 있어요.","weight":1.3,"repeat":24,"personality":{"focus":"휴대폰에서 찾을 기능","strength":{"result":"용도를 나눠 놓고 다시 필요할 때 찾을 위치를 기억해 둬요.","effects":{"skills":{"logic":6,"study":4},"stats":{"energy":3}}},"weakness":{"result":"여러 설정을 한꺼번에 바꾸려다 자주 쓰던 메뉴를 찾는 데 시간이 더 들어요.","effects":{"skills":{"logic":2},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"자주 쓰는 기능을 하나씩 실행해 보기","detail":"약속 확인과 사진 보내는 순서를 따로 적어 둬요.","tags":["handsOn"],"effects":{"skills":{"logic":7,"study":4},"stats":{"stress":-3}}},
      {"label":"동네 센터에서 도움받기","detail":"같은 기기를 쓰는 사람과 찾아보고 자주 묻는 것을 남겨요.","tags":["network"],"effects":{"stats":{"social":5},"skills":{"logic":5},"civic":2}}
    ]},
    {"id":"heatingDueSixties","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69,"months":[12,1,2,3]},"title":"겨울에 달라진 난방비","description":"따뜻하게 지낸 날이 많아 지난달보다 고지서 금액이 늘었어요. 몸이 편한 온도와 비용을 함께 생각해요.","weight":1.3,"repeat":26,"personality":{"focus":"겨울 집안과 난방비","strength":{"result":"집 안에서 덜 추운 자리와 필요한 비용을 같이 적어 편하게 지낼 방법을 골라요.","effects":{"skills":{"logic":4},"stats":{"health":4,"stress":-4}}},"weakness":{"result":"고지서 숫자만 오래 확인하다가 바꾸려던 생활 방식은 다음 달에 살펴요.","effects":{"skills":{"logic":2},"stats":{"stress":5}}}},"choices":[
      {"label":"고지서의 사용량 차이 확인하기","detail":"다른 고정비를 포함해 앞으로 예상할 지출액을 확인해요.","tags":["strategy"],"effects":{"skills":{"logic":5,"study":4},"stats":{"stress":-4}}},
      {"label":"바람이 들어오는 곳부터 살펴보기","detail":"집에서 자주 앉는 곳의 온도를 보고 할 수 있는 일을 챙겨요.","tags":["handsOn"],"effects":{"stats":{"health":4,"energy":4,"stress":-3}}}
    ]},
    {"id":"neighborBorrowChair","category":"society","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69,"months":[4,5,6,9,10,11]},"title":"주말 장터가 여는 골목","description":"집 근처에서 나눔 장터가 열린다고 해요. 손이 닿는 물건을 챙겨 가거나 그날 필요한 도움을 물어볼 수 있어요.","weight":1.3,"repeat":25,"personality":{"focus":"동네 주말 장터 참여","strength":{"result":"필요한 물건과 도움이 필요한 사람을 살펴보고 가볍게 도와요.","effects":{"civic":6,"stats":{"happiness":4,"social":4}}},"weakness":{"result":"어디서 도울지 결정하는 데 오래 걸려 장터가 끝날 때 정리만 도와요.","effects":{"civic":2,"stats":{"stress":4,"energy":-3}}}},"choices":[
      {"label":"집에서 안 쓰는 물건 가져가기","detail":"물건마다 쓸 때 알려 줄 내용을 정리해 이웃에게 나눠요.","tags":["care"],"effects":{"civic":5,"stats":{"social":5,"happiness":3}}},
      {"label":"장터 길과 앉을 곳 안내하기","detail":"걸어오기 편하게 길을 정리하고 잠깐씩 자리를 살펴요.","tags":["network"],"effects":{"civic":6,"stats":{"health":3,"social":4,"energy":-3}}}
    ]},
    {"id":"weekdayDayTrip","category":"retire","when":{"adult":true,"schoolFinished":true,"fullMin":60,"fullMax":69},"title":"평일에 기차를 타 보고 싶은 날","description":"시간이 비교적 한가해 멀지 않은 곳에 다녀올 수 있어요. 무리하지 않고 쓸 시간과 비용을 생각해요.","weight":1.3,"repeat":23,"personality":{"focus":"짧은 평일 나들이","strength":{"result":"여유 있게 다녀올 장소와 돌아오는 시간을 먼저 골라요.","effects":{"stats":{"happiness":7,"health":3,"energy":2}}},"weakness":{"result":"목적지를 여러 번 바꾸다 여유가 줄어 짧은 바깥 일정만 남아요.","effects":{"stats":{"happiness":2,"stress":4,"energy":-4}}}},"choices":[
      {"label":"가까운 역 주변에 다녀오기","detail":"갈아타는 횟수를 줄이고 역 주변을 여유 있게 걸어요.","tags":["change"],"effects":{"stats":{"happiness":8,"health":3,"stress":-5,"energy":-3}},"cost":32000},
      {"label":"동네에서 새로운 길 걸어 보기","detail":"평소 잘 가지 않던 길에서 쉬고 싶은 곳을 한 군데 찾아요.","tags":["handsOn"],"effects":{"stats":{"happiness":5,"health":4,"stress":-4}}}
    ]},
    {"id":"seventyLifeStory","category":"growth","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84},"title":"동네 이야기 기록단의 안내지","description":"센터에서 동네가 달라진 모습을 사람들에게 듣고 있어요. 내가 오래 기억해 온 장소를 이야기할 수 있어요.","weight":1.3,"repeat":31,"memory":true,"personality":{"focus":"동네의 옛 모습 기록하기","strength":{"result":"오래된 사진과 이야기를 모아 다른 세대가 들을 수 있게 남겨요.","effects":{"flags":["oldTownArchive"],"skills":{"language":6},"civic":4,"stats":{"happiness":4}}},"weakness":{"result":"기억을 하나씩 떠올리다 순서를 못 정해 일부 이야기만 짧게 남겨요.","effects":{"skills":{"language":3},"stats":{"happiness":2,"stress":4}}}},"choices":[
      {"label":"동네 사진 한 장으로 시작하기","detail":"변하기 전 길에 있던 것과 기억나는 사람을 말해요.","tags":["creative"],"effects":{"flags":["oldTownArchive"],"skills":{"language":6,"art":4},"stats":{"happiness":5}}},
      {"label":"익숙한 장소를 직접 둘러보기","detail":"내가 본 변화와 예전 사연을 걸으면서 메모해요.","tags":["handsOn"],"effects":{"stats":{"health":4},"skills":{"language":5},"civic":3}}
    ]},
    {"id":"seventyArchiveListening","category":"society","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84,"flags":["oldTownArchive"]},"title":"기록을 듣고 찾아온 사람","description":"예전 이야기 녹음을 들은 이웃이 같은 골목을 기억한다고 해요. 서로 떠올린 장면을 더할지 생각해요.","auto":true,"reason":"동네 이야기 기록단에 사진과 이야기를 남겼어요.","memory":true,"personality":{"focus":"동네 기록을 함께 읽기","strength":{"result":"이웃의 기억을 더해 기록을 다음 사람도 읽을 수 있게 정리해요.","effects":{"skills":{"language":6},"civic":5,"stats":{"happiness":5}}},"weakness":{"result":"내 기억만 확인하느라 몇 가지 이야기는 다음 모임에서 다시 듣기로 해요.","effects":{"skills":{"language":3},"stats":{"stress":5,"energy":-3}}}},"choices":[
      {"label":"기억이 다른 곳부터 묻기","detail":"서로 본 때가 달랐다는 점을 살피고 둘의 말을 붙여요.","tags":["care"],"effects":{"skills":{"language":6},"civic":6,"stats":{"social":4}}},
      {"label":"두 사람이 기억하는 장소를 다시 찾아보기","detail":"지금 남아 있는 모습과 달라진 곳을 확인해요.","tags":["handsOn"],"effects":{"stats":{"health":4,"happiness":5},"skills":{"art":5}}}
    ]},
    {"id":"seventyMarketDelivery","category":"money","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84},"title":"장 본 물건이 무거운 날","description":"평소 걸어오는 길인데 장바구니가 유난히 무거워 보여요. 매번 어떻게 장을 보면 몸이 더 편한지 생각해요.","weight":1.3,"repeat":24,"personality":{"focus":"장을 보고 돌아오는 동선","strength":{"result":"걷기 편한 날과 배달을 쓸 때를 나눠 두고 다음 장을 계획해요.","effects":{"stats":{"health":5,"energy":4},"skills":{"logic":4}}},"weakness":{"result":"한 번에 끝내고 싶어 무게를 제대로 나누지 못하고 귀가 뒤에 오래 쉬어요.","effects":{"stats":{"health":-2,"stress":4,"energy":-6}}}},"choices":[
      {"label":"필요한 장을 두 번으로 나누기","detail":"오늘 먹을 것부터 챙기고 무겁게 드는 양을 줄여요.","tags":["routine"],"effects":{"stats":{"health":4,"stress":-4},"skills":{"logic":4}}},
      {"label":"무거운 물건만 배달을 쓰기","detail":"자주 쓰는 품목을 골라 집까지 오는 방법을 알아봐요.","tags":["strategy"],"effects":{"stats":{"health":5,"energy":6,"stress":-3}},"cost":4000}
    ]},
    {"id":"grandchildOldGame","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84,"hasGrandchild":true},"title":"손주가 물어본 옛날 놀이","description":"{subject} 내가 학교에서 무엇을 하고 놀았는지 궁금해해요. 직접 보여주거나 짧은 이야기로 들려줄 수 있어요.","weight":1.3,"repeat":23,"context":"grandchild","personality":{"focus":"손주에게 들려줄 놀이","strength":{"result":"{withPerson} 각자 좋아하는 놀이를 알려주고 다음에 다시 해 보기로 해요.","effects":{"contact":14,"stats":{"happiness":6,"social":3}}},"weakness":{"result":"설명을 오래 하다 아이가 흥미를 잃어 다른 놀이를 다음 기회로 남겨요.","effects":{"contact":2,"stats":{"stress":4,"energy":-4}}}},"choices":[
      {"label":"앉아서 함께 할 놀이 살펴보기","detail":"종이나 작은 물건으로 번갈아 놀이 순서를 알려 줘요.","tags":["creative","care"],"effects":{"contact":13,"skills":{"art":4},"stats":{"happiness":6}}},
      {"label":"어릴 때 놀던 장소 이야기하기","detail":"누구와 어디에서 놀았는지 기억에 남은 장면을 말해요.","tags":["care"],"effects":{"contact":11,"skills":{"language":5},"stats":{"happiness":5}}}
    ]},
    {"id":"seventyRegularCheck","category":"health","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84},"title":"동네 의원을 가는 평소의 날","description":"요즘 몸이 편한 시간과 불편한 상황을 확인하려고 나갈 준비를 해요. 진료에서 궁금한 일을 하나 적을 수 있어요.","weight":1.3,"repeat":22,"personality":{"focus":"진료에서 물어볼 일","strength":{"result":"지금 필요한 질문을 추려 들은 안내를 집에서도 돌아볼 수 있게 적어요.","effects":{"stats":{"health":6,"stress":-5},"skills":{"study":4}}},"weakness":{"result":"궁금한 것이 많아 가장 불편했던 상황은 다음 기회에 물어봐요.","effects":{"skills":{"study":3},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"일상에서 달라진 점 메모하기","detail":"언제 불편한지 기억해 둔 뒤 필요한 질문을 순서대로 말해요.","tags":["study"],"effects":{"stats":{"health":7,"stress":-5},"skills":{"logic":3}}},
      {"label":"편한 시간대에 다시 일정 잡기","detail":"나가는 길과 돌아와 쉴 시간을 먼저 확인해요.","tags":["routine"],"effects":{"stats":{"health":4,"energy":5,"stress":-4}}}
    ]},
    {"id":"seventyNewTicket","category":"society","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84},"title":"기차역 발권 화면 앞에서","description":"먼 곳에 갈 일이 생겨 표를 구하려고 해요. 화면으로 확인하거나 도움을 청할 수 있어요.","weight":1.3,"repeat":26,"personality":{"focus":"기차표를 확인하는 방법","strength":{"result":"두 방법 중 편한 쪽을 골라 다음에 다시 쓸 순서를 적어 둬요.","effects":{"skills":{"logic":6},"stats":{"energy":3,"stress":-4}}},"weakness":{"result":"표를 고르는 순서를 여러 번 확인하느라 기다리는 시간이 늘어요.","effects":{"skills":{"logic":2},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"가까운 창구에 여쭤보기","detail":"좌석과 돌아오는 때를 묻고 이동 시간을 확인해요.","tags":["care"],"effects":{"skills":{"language":5},"stats":{"stress":-4,"energy":3}}},
      {"label":"익숙해질 때까지 화면 따라 해 보기","detail":"시간과 출발역을 한 번씩 다시 확인해요.","tags":["handsOn"],"effects":{"skills":{"logic":7,"study":3},"stats":{"stress":-2}}}
    ]},
    {"id":"seventyOldPair","category":"friend","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84,"hasFriends":true},"title":"오래 연락하던 친구와 맞춘 오후","description":"{subject} 먼 곳보다 오가기 쉬운 곳에서 만나자고 해요. 둘 다 편하게 있다 갈 자리를 생각해요.","weight":1.3,"repeat":26,"context":"friend","personality":{"focus":"친구와 보내는 짧은 오후","strength":{"result":"{withPerson} 각자 편한 곳과 시간을 먼저 맞춰 오래 이야기해요.","effects":{"contact":13,"stats":{"happiness":7},"skills":{"language":3}}},"weakness":{"result":"만나고 싶은 곳이 몇 번 바뀌어 이번에는 통화만 하고 쉬어요.","effects":{"contact":3,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"역 가까운 곳에서 일찍 만나기","detail":"부담 없는 시간에 지나온 일과 요즘의 일상을 얘기해요.","tags":["care"],"effects":{"contact":14,"stats":{"happiness":7,"stress":-4}}},
      {"label":"이번에는 집에서 전화로 이야기하기","detail":"몸이 편한 날을 남겨 두고 목소리부터 들어요.","tags":["routine"],"effects":{"contact":9,"stats":{"happiness":5,"energy":5}}}
    ]},
    {"id":"seventyHandWritten","category":"growth","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84},"title":"종이에 다시 적는 주소","description":"예전에 쓰던 수첩에서 오래된 주소와 글을 발견했어요. 남길 부분을 고르고 지금 연락할 곳을 정리해요.","weight":1.3,"repeat":25,"personality":{"focus":"수첩에 남길 이름과 주소","strength":{"result":"오래 간직할 것과 당장 찾을 것을 나눠 수첩 두 쪽에 기록해요.","effects":{"skills":{"language":5,"study":3},"stats":{"happiness":5}}},"weakness":{"result":"오래 들여다보다 어느 쪽을 옮길지 정하지 못해 나중에 또 펴요.","effects":{"skills":{"language":2},"stats":{"stress":4,"energy":-4}}}},"choices":[
      {"label":"기억이 있는 장소에 표시하기","detail":"그곳을 다녔던 때와 자주 만난 사람을 한 줄씩 적어요.","tags":["creative"],"effects":{"skills":{"language":5,"art":4},"stats":{"happiness":5}}},
      {"label":"자주 필요한 정보만 새 수첩에 옮기기","detail":"읽기 쉽게 남겨 두고 쓸 일 없는 쪽을 정리해요.","tags":["routine"],"effects":{"skills":{"logic":5},"stats":{"stress":-5,"energy":4}}}
    ]},
    {"id":"streetBenchSummer","category":"health","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84,"months":[6,7,8,9]},"title":"여름 오후에 그늘이 없는 골목","description":"낮에 밖을 걷는데 평소 쉬던 벤치가 햇볕 아래에 있어요. 오늘은 언제 나갈지 바꿀 수 있어요.","weight":1.3,"repeat":17,"personality":{"focus":"더운 날 바깥에 나가는 때","strength":{"result":"쉬어 갈 자리를 정한 다음 몸이 편한 때만 나가요.","effects":{"stats":{"health":6,"energy":5,"stress":-4}}},"weakness":{"result":"익숙한 길만 생각하며 나갔다가 오래 걷지 못하고 돌아와요.","effects":{"stats":{"health":-2,"stress":5,"energy":-6}}}},"choices":[
      {"label":"후덥지근한 시간에는 집에서 쉬기","detail":"그늘이 생길 때까지 볼일을 뒤로 미루고 몸을 챙겨요.","tags":["routine"],"effects":{"stats":{"health":7,"energy":8,"stress":-4}}},
      {"label":"그늘이 있는 가까운 길 걷기","detail":"앉아 쉬기 쉬운 곳을 확인하면서 짧게 다녀와요.","tags":["handsOn"],"effects":{"stats":{"health":5,"happiness":4},"skills":{"sports":3}}}
    ]},
    {"id":"publicLibraryReadingSeat","category":"growth","when":{"adult":true,"schoolFinished":true,"fullMin":70,"fullMax":84},"title":"도서관 창가에 있는 큰 글자 책","description":"읽기 편한 글자로 나온 책이 새로 놓였어요. 보고 싶었던 이야기와 같이 듣고 싶은 이야기를 고를 수 있어요.","weight":1.3,"repeat":22,"personality":{"focus":"큰 글자 책 고르기","strength":{"result":"편하게 읽을 책을 골라 오늘 나온 문장 하나를 기억해 둬요.","effects":{"skills":{"language":6},"stats":{"happiness":6,"stress":-4}}},"weakness":{"result":"책과 자리를 여러 번 바꾸다가 읽을 때를 내일로 넘겨요.","effects":{"skills":{"study":2},"stats":{"stress":4,"energy":-3}}}},"choices":[
      {"label":"집에서 천천히 읽을 책 빌리기","detail":"예전에 읽고 싶던 책을 빌려 편한 시간에 펼쳐요.","tags":["study"],"effects":{"skills":{"language":6},"stats":{"happiness":5,"stress":-5}}},
      {"label":"도서관 낭독에 들어 보기","detail":"처음 보는 사람들과 한 편을 같이 읽어요.","tags":["network"],"effects":{"stats":{"social":6,"happiness":4},"skills":{"language":4}}}
    ]},
    {"id":"lateHouseRoute","category":"health","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103},"title":"집 안을 편하게 걸을 길","description":"집 안에서 자주 지나는 길의 물건 배치를 다시 보게 됐어요. 스스로 쓰기 편한 곳부터 바꿀 수 있어요.","weight":1.3,"repeat":20,"personality":{"focus":"집 안에서 걸을 길","strength":{"result":"내가 자주 움직이는 길에 맞춰 물건을 정리해 편하게 지내요.","effects":{"stats":{"health":6,"energy":4,"stress":-4}}},"weakness":{"result":"남겨 두고 싶은 물건까지 검토하다 필요한 길부터 정리하는 데 시간이 들어요.","effects":{"skills":{"logic":2},"stats":{"stress":4,"energy":-4}}}},"choices":[
      {"label":"매일 찾는 물건을 손 닿는 곳으로 옮기기","detail":"물컵과 작은 물건의 위치부터 정리해 움직임을 줄여요.","tags":["handsOn"],"effects":{"stats":{"health":5,"energy":3},"skills":{"logic":4}}},
      {"label":"저녁에 자주 걷는 길 살펴보기","detail":"밝게 두고 싶은 곳과 걸을 때 걸리는 물건을 기록해요.","tags":["routine"],"effects":{"stats":{"health":5,"stress":-4},"skills":{"study":3}}}
    ]},
    {"id":"lateCareNotes","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103},"title":"나에게 편한 하루를 적어 보다","description":"기상이나 식사, 이야기할 시간이 매일 조금씩 달라요. 도움받을 일이 생길 때 내 마음을 어떻게 전달할지 적을 수 있어요.","weight":1.3,"memory":true,"personality":{"focus":"내가 원할 때 받을 도움","strength":{"result":"기분이 편할 때와 스스로 하고 싶은 일을 정리해 가까운 사람도 찾아볼 수 있게 해요.","effects":{"flags":["livingPreferences"],"skills":{"language":6},"stats":{"happiness":5,"stress":-4}}},"weakness":{"result":"내가 원하는 말을 고르는 데 오래 걸려 당장 쓸 부탁 한 가지만 남겨요.","effects":{"skills":{"language":2},"stats":{"stress":5,"energy":-3}}}},"choices":[
      {"label":"내가 직접 하고 싶은 일 적기","detail":"도움이 필요한 것과 내가 정하고 싶은 것을 구분해 적어요.","tags":["care","routine"],"effects":{"flags":["livingPreferences"],"skills":{"language":6},"stats":{"happiness":5,"stress":-5}}},
      {"label":"먼저 바꾸고 싶은 한 가지 이야기하기","detail":"가까운 곳에서 도움을 알아보고 내게 편한 시간 설명을 연습해요.","tags":["network"],"effects":{"stats":{"social":5,"stress":-4},"skills":{"language":4}}}
    ]},
    {"id":"lateCareConversation","category":"society","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103,"flags":["livingPreferences"]},"title":"부탁할 일을 다시 함께 읽기","description":"적어 둔 생활 방식에 관해 앞으로 도움을 받을 때 어떻게 이야기할지 살펴요. 시간이 지나 달라진 점도 있어요.","auto":true,"reason":"도움이 필요할 때 전달할 생활 방식과 부탁을 적었어요.","memory":true,"personality":{"focus":"필요한 도움 먼저 설명하기","strength":{"result":"한 번에 이해하기 좋게 요청을 나누고 앞으로도 바꿀 점을 남겨 둬요.","effects":{"skills":{"language":5,"logic":4},"stats":{"happiness":5,"stress":-4}}},"weakness":{"result":"이야기를 한꺼번에 전하려다 중요한 부탁 한 가지는 나중에 따로 전해요.","effects":{"skills":{"language":2},"stats":{"stress":5,"energy":-4}}}},"choices":[
      {"label":"이번에 달라진 점 직접 말하기","detail":"내가 할 수 있는 일과 시간이 걸리는 일을 구체적으로 전달해요.","tags":["care"],"effects":{"skills":{"language":6},"stats":{"social":5,"stress":-5}}},
      {"label":"다시 읽기 쉬운 크기로 적기","detail":"읽을 일시와 먼저 볼 부분을 한 장으로 줄여요.","tags":["routine"],"effects":{"skills":{"study":6,"logic":4},"stats":{"energy":3}}}
    ]},
    {"id":"lateChildVisit","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103,"hasAdultChild":true},"title":"자녀가 집에 찾아온 오후","description":"{subject} 얼굴 보고 안부를 나누고 싶었다고 해요. 집 안에서 쉬운 일이나 함께 하고 싶은 일을 골라요.","weight":1.3,"repeat":21,"context":"adultChild","personality":{"focus":"자녀와 보내는 오후","strength":{"result":"{withPerson} 둘 다 편할 만큼 앉아 요즘의 일과 필요한 도움을 나눠요.","effects":{"contact":15,"stats":{"happiness":7,"stress":-4}}},"weakness":{"result":"마음에 걸리는 일을 다 해결하려다 서로 쉬고 싶어져 짧게 인사해요.","effects":{"contact":2,"stats":{"stress":5,"energy":-5}}}},"choices":[
      {"label":"고마웠던 일 하나 전하기","detail":"서로 기억하는 일을 말하고 지금 마음을 물어요.","tags":["care"],"effects":{"contact":15,"stats":{"happiness":7},"skills":{"language":4}}},
      {"label":"좋아하는 것을 나누어 먹기","detail":"오래 앉을 곳을 정하고 다음에 또 할 일을 찾아요.","tags":["routine","care"],"effects":{"contact":11,"stats":{"happiness":6,"energy":3}}}
    ]},
    {"id":"lateGrandchildPhoto","category":"family","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103,"hasGrandchild":true},"title":"손주가 보내 온 사진 한 장","description":"{subject} 요즘 자기 모습을 담은 사진을 보내요. 짧게 답장을 보내거나 목소리를 남겨 전할 수 있어요.","weight":1.3,"repeat":22,"context":"grandchild","personality":{"focus":"손주에게 보낼 답장","strength":{"result":"{withPerson} 서로 다른 날을 사진과 말로 나누고 다시 연락할 때를 기억해요.","effects":{"contact":14,"skills":{"language":4},"stats":{"happiness":6}}},"weakness":{"result":"어떤 방식이 편할지 한동안 고민해 짧은 안부만 뒤늦게 보내요.","effects":{"contact":3,"stats":{"stress":4,"energy":1}}}},"choices":[
      {"label":"사진에서 눈에 띈 점 말하기","detail":"얼굴을 봐서 좋았던 마음을 전하고 요즘 하는 일을 물어요.","tags":["care"],"effects":{"contact":14,"skills":{"language":5},"stats":{"happiness":6}}},
      {"label":"내 일상도 사진 한 장으로 보내기","detail":"오늘 가장 마음에 들었던 물건이나 풍경을 골라요.","tags":["creative"],"effects":{"contact":11,"skills":{"art":5},"stats":{"happiness":5}}}
    ]},
    {"id":"lateHandsTogether","category":"growth","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103},"title":"손으로 만들던 것을 다시 꺼내 보다","description":"오래 쓰던 재료와 도구가 서랍에서 나왔어요. 예전에 익숙하던 방식으로 작게 하나 해 볼 수 있어요.","weight":1.3,"repeat":24,"personality":{"focus":"오래 손에 익은 취미","strength":{"result":"손이 편한 동작을 하나 골라 완성한 뒤 어디에 둘지 정해요.","effects":{"skills":{"art":5},"stats":{"happiness":7,"stress":-4}}},"weakness":{"result":"예전처럼 빨리 하고 싶었지만 중간에 쉬는 시간을 더 써야 해요.","effects":{"skills":{"art":3},"stats":{"stress":4,"energy":-6}}}},"choices":[
      {"label":"쉬운 부분부터 다시 하기","detail":"편한 자세로 오래 해 본 동작을 천천히 이어 가요.","tags":["handsOn"],"effects":{"skills":{"art":6},"stats":{"happiness":6,"energy":-3}}},
      {"label":"완성된 것과 재료를 함께 정리하기","detail":"누가 나중에 볼 수 있게 만든 때와 방법을 짧게 적어요.","tags":["creative"],"effects":{"skills":{"art":4,"language":5},"stats":{"happiness":5}}}
    ]},
    {"id":"lateNeighborVoice","category":"society","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103},"title":"이웃과 인사를 나누는 시간","description":"동네에서 같은 시간에 지나가는 사람들이 보여요. 집 밖에 잠깐 나가 안부를 전할 수 있어요.","weight":1.3,"repeat":19,"personality":{"focus":"짧은 동네 인사","strength":{"result":"무리 없는 시간에 나가 인사하고 같이 있을 때의 편한 거리를 찾아요.","effects":{"stats":{"social":6,"health":2,"happiness":5}}},"weakness":{"result":"어디까지 나갈지 걱정이 길어져 오늘은 창으로 사람들만 봐요.","effects":{"stats":{"energy":3,"stress":4,"happiness":-1}}}},"choices":[
      {"label":"대문 가까운 곳에서 먼저 인사하기","detail":"오래 서 있지 않고 서로 지내는 얘기를 한 번 나눠요.","tags":["network"],"effects":{"stats":{"social":6,"happiness":5,"energy":-2}}},
      {"label":"다음에 쉴 곳을 같이 알아보기","detail":"앉을 자리가 있는 시간대를 확인하고 편할 때 보기로 해요.","tags":["care"],"effects":{"civic":4,"stats":{"social":4,"happiness":5}}}
    ]},
    {"id":"lateTableMenu","category":"health","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103},"title":"오래 먹던 메뉴를 다시 고르다","description":"밥을 챙길 때 양과 입맛이 예전과 달라졌어요. 편히 먹을 수 있는 것을 먼저 골라 봐요.","weight":1.3,"repeat":17,"personality":{"focus":"편하게 먹을 한 끼","strength":{"result":"먹기 편한 양과 내가 좋아하는 한 가지를 식탁에 올려요.","effects":{"stats":{"health":6,"happiness":6,"energy":3}}},"weakness":{"result":"예전에 하던 양을 준비하다 오래 서 있게 돼 식사 뒤 밀린 휴식을 챙겨요.","effects":{"stats":{"health":-1,"stress":5,"energy":-6}}}},"choices":[
      {"label":"지금 먹기 편한 만큼 나누기","detail":"한꺼번에 많이 준비하기보다 소량으로 두고 다음 끼니도 생각해요.","tags":["routine"],"effects":{"stats":{"health":6,"energy":5,"stress":-4}}},
      {"label":"오래 좋아하던 음식을 곁들이기","detail":"입맛이 돌아오는 것을 살피며 천천히 한 끼를 즐겨요.","tags":["creative"],"effects":{"stats":{"happiness":7,"health":4,"energy":3}}}
    ]},
    {"id":"lateMusicHour","category":"retire","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103},"title":"오래 듣던 노래가 흘러나오는 때","description":"라디오에서 한동안 듣지 못한 노래가 나와요. 그때 생각나는 사람이나 장면을 떠올릴 수 있어요.","weight":1.3,"repeat":20,"personality":{"focus":"라디오에서 기억난 노래","strength":{"result":"노래의 어느 장면이 마음에 남았는지 기억해 다시 듣고 싶을 때를 남겨요.","effects":{"skills":{"music":6},"stats":{"happiness":7,"stress":-5}}},"weakness":{"result":"이어 듣다 마음이 복잡해져 몇 곡 뒤에는 라디오를 끄고 한동안 쉬어요.","effects":{"skills":{"music":2},"stats":{"happiness":2,"stress":4,"energy":-4}}}},"choices":[
      {"label":"한 곡이 끝날 때까지 듣기","detail":"마음에 남는 부분을 듣고 지금도 좋은 이유를 생각해요.","tags":["creative"],"effects":{"skills":{"music":6},"stats":{"happiness":7,"stress":-6}}},
      {"label":"다음에 같이 듣고 싶은 곡 기억하기","detail":"귀에 떠오른 말을 적고 함께 들을 사람을 생각해요.","tags":["care"],"effects":{"skills":{"music":4,"language":4},"stats":{"happiness":6}}}
    ]},
    {"id":"latePersonalLetter","category":"growth","when":{"adult":true,"schoolFinished":true,"fullMin":85,"fullMax":103},"title":"나중에도 들춰보고 싶은 한 장","description":"오래 기억한 말과 내가 잘했다고 생각하는 날이 떠올라요. 오늘은 그중 무엇을 적어 둘지 정해요.","weight":1.3,"memory":true,"personality":{"focus":"한 장에 남길 내 기억","strength":{"result":"모두 쓰려 하기보다 남겨 두고 싶은 장면 하나를 골라 끝까지 써요.","effects":{"skills":{"language":7},"stats":{"happiness":8,"stress":-4}}},"weakness":{"result":"어디부터 말할지 고르기 어려워 기억나는 문장 몇 개만 적고 쉬어요.","effects":{"skills":{"language":3},"stats":{"energy":2,"stress":4}}}},"choices":[
      {"label":"내가 선택했던 날을 돌아보기","detail":"지난 선택이 지금의 나에게 남긴 일을 짧게 기록해요.","tags":["study"],"effects":{"skills":{"language":7},"stats":{"happiness":7,"stress":-5}}},
      {"label":"기억에 남는 사람에게 말을 남기기","detail":"그날 받은 도움이나 오래 고마웠던 일을 글로 옮겨요.","tags":["care","creative"],"effects":{"skills":{"language":6},"family":5,"stats":{"happiness":6}}}
    ]}
  ],
  "sources": [
    {"label":"고용노동부 · 2026년 최저임금","url":"https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=18144","note":"시급과 주 40시간 월 환산액"},
    {"label":"보건복지부 · 국민연금 제도 개선","url":"https://www.mohw.go.kr/menu.es?mid=a10716020000","note":"2026년 사업장 국민연금 요율 기준"},
    {"label":"보건복지부 · 장기요양보험","url":"https://www.mohw.go.kr/menu.es?mid=a10712030100","note":"2026년 직장 건강보험과 장기요양보험 산정 기준"},
    {"label":"국민연금공단 · 노령연금","url":"https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0056M0.do","note":"가입기간과 수급 개시 연령"},
    {"label":"보건복지부 · 2026년 기초생활보장","url":"https://www.mohw.go.kr/menu.es?mid=a10708010300","note":"가구 규모별 생계급여 선정 기준"},
    {"label":"국가데이터처 · 2025 한국의 사회지표","url":"https://www.kostat.go.kr/boardDownload.es?bid=10820&list_no=443371&seq=9","note":"2026년 공개 자료, 가계 소비 패턴 참고"},
    {"label":"행정안전부 · 2026년 행정구역 현황","url":"https://www.mois.go.kr/frt/bbs/type001/commonSelectBoardArticle.do?bbsId=BBSMSTR_000000000055&nttId=128138","note":"전국 시·도와 시·군·구"},
    {"label":"인천광역시 · 2026년 7월 행정체제 개편","url":"https://www.incheon.go.kr/goodmorning/GM010100/view?nttNo=2042590&srchPblicteIssnoCode=202607%3B","note":"제물포구·영종구·서해구·검단구 주소 개편"},
    {"label":"연합뉴스 · 세대별 출생신고 이름","url":"https://www.yna.co.kr/view/AKR20250929078400505","note":"대법원 출생신고 통계로 본 세대별 이름 참고"},
    {"label":"국가법령정보센터 · 공직선거법","url":"https://www.law.go.kr/법령/공직선거법/제15조","note":"선거권 연령"}
  ],
  "copy": {
    "common":{
      "close":"닫기","confirm":"확인","cancel":"취소","back":"이전","forward":"다음","done":"완료","optional":"선택","free":"무료",
      "year":"{year}년","date":"{year}년 {month}월","dateFull":"{year}년 {month}월 {day}일","numericDate":"{year}.{month}","age":"연 {age}세","fullAge":"만 {age}세",
      "won":"{money}원","pct":"{value}%","none":"없음","valueOf":"{value} / {max}","move":"이사하기","notAvailable":"지금은 선택할 수 없어요.",
      "menu":"메뉴","settings":"설정","lock":"조건 필요","moneyLock":"보유 현금이 부족해요.","actionLock":"이달에 남은 활동이 없어요.",
      "unknownError":"지금은 처리할 수 없어요. 잠시 뒤 다시 시도해 주세요.","location":"{region} {district}","save":"자동 저장","saved":"이 브라우저에 저장됨","unsaved":"브라우저 저장 공간을 사용할 수 없어요.",
      "debtNotice":"현금을 넘는 필수 비용은 생활비 부족액으로 기록돼요.","previous":"이전","next":"다음"
    },
    "navigation":{"life":"인생","relationships":"관계","finances":"자산","journal":"기록","society":"사회"},
    "profile":{
      "kicker":"새로운 인생","title":"당신의 이야기가\n시작됩니다.","intro":"2026년, 대한민국. 초등학교 첫 등교부터 나만의 인생을 살아보세요.",
      "imageAlt":"벚꽃이 핀 봄날의 한국 주택가","firstDay":"첫 등교일","firstDayStage":"초등학교 1학년",
      "heading":"인적사항","introForm":"시작할 인생의 기본 정보를 적어 주세요.","portrait":"새 인생의 프로필",
      "name":"이름","namePlaceholder":"김하늘","birth":"생일","birthYear":"출생 연도","month":"월","day":"일","sex":"성별","gender":{"female":"여성","male":"남성","unspecified":"선택 안 함"},
      "region":"시·도","district":"시·군·구","location":"사는 곳","defaultRegion":"서울특별시","defaultDistrict":"마포구","defaultGender":"unspecified","defaultMonth":5,"defaultDay":18,
      "genes":"물려받은 재능","genesIntro":"부모에게서 물려받은 가능성이에요.","reroll":"다시 굴리기","rerollGenes":"유전자 다시 굴리기",
      "personality":"성격","personalityIntro":"성격은 활동과 관계에 영향을 줘요.","rerollMbti":"성격 다시 굴리기","strengths":"강점","weaknesses":"약점",
      "start":"인생 시작하기","beginNote":"시간을 멈춘 채 시작해요.","formError":"이름, 생일, 사는 곳을 확인해 주세요.",
      "family":"가정환경","potential":"잠재력","schoolSummary":"초등학교부터 시작","ageSummary":"연 나이 기준","wonSummary":"2026년 원화 기준"
    },
    "life":{
      "name":"{name}의 인생","chapter":"인생의 단계","chapterCurrent":"현재 단계","grade":"{stage} {grade}학년","status":"나의 상태","statsDetail":"자세히 보기","dateHeading":"게임 시간",
      "clockRunning":"진행 중","clockPaused":"일시정지","clockChoice":"선택 대기","play":"진행","pause":"일시정지","step":"한 달 넘기기","speed":"배속","speedValue":"{speed}×",
      "monthProgress":"이번 달 진행률","space":"Space","escape":"Esc","keys":"키보드 단축키","keySpace":"진행 · 일시정지","keyEscape":"창 닫기",
      "event":"이번 달 이야기","choose":"선택하기","pendingHint":"선택을 마치면 시간을 진행할 수 있어요.","quietTitle":"아직 도착한 이야기가 없어요","quiet":"시간을 진행하면 한 달 안에도 여러 이야기를 만날 수 있어요.",
      "activities":"이달의 활동","activitySlots":"{remaining}회 남음","activityAll":"전체 활동","activitiesA11y":"할 수 있는 활동","activityDone":"{name} 활동을 마쳤어요.",
      "personality":"성격과 성장","temperament":"MBTI 성향","talent":"계발한 능력","height":"키","heightValue":"{value}cm","career":"진로","careerLink":"진로 관리",
      "adulthood":"성인 계약 가능","schoolMoney":"용돈과 지출","monthMoney":"이달의 수입과 지출","balance":"보유 현금","cashSummary":"지금 쓸 수 있는 돈",
      "last":"최근 기록","viewAll":"모두 보기","activityIncome":"시간제 근로를 마쳤어요.","friendlyHint":"먼저 마음을 나눌 사람을 만나 보세요.",
      "meet":"{withPerson} 알게 됐어요.","noneLog":"이달의 기록이 여기에 쌓여요.","newTerm":"새 학년","newTermDetail":"{school}으로 올라갔어요.",
      "started":"인생의 첫 달","startedDetail":"{place}에서 첫 등교를 맞이했어요.","newDistrict":"우리 동네의 새 주소","newDistrictDetail":"행정구역 개편으로 주소가 {place}로 바뀌었어요."
    },
    "relations":{
      "title":"나의 사람들","intro":"소중한 사람의 안부와 관계를 챙겨요.","affinity":"친밀도","empty":"아직 새로운 관계가 없어요.","all":"모두",
      "groups":{"family":"가족","friends":"친구","mentor":"선생님","romance":"연애"},
      "roles":{"mother":"엄마","father":"아빠","grandparent":"할머니","sibling":"형제자매","teacher":"담임 선생님","friend":"친구","interest":"알아가는 사이","partner":"연인","spouse":"배우자","ex":"이전 연인","child":"자녀","grandchild":"손주"},
      "icons":{"mother":"heart","father":"heart","grandparent":"home","teacher":"book","friend":"users","interest":"heart","partner":"heart","spouse":"heart","ex":"heart","child":"sun","grandchild":"sparkles"},
      "begin":"마음 전하기","break":"관계 정리","breakHeading":"관계를 정리할까요?","breakBody":"{withPerson}의 연애 또는 혼인 관계를 마쳐요.","marry":"혼인신고","planChild":"자녀 계획","waiting":"가족을 맞이할 준비 중","deceased":"고인",
      "dating":"연애를 시작했어요","datingDetail":"{withPerson} 서로 마음을 확인했어요.","separated":"함께한 시간에 인사했어요","separatedDetail":"{withPerson}의 관계를 정리했어요.","married":"가족이 되었어요","marriedDetail":"{withPerson} 혼인신고를 마쳤어요.",
      "childPlanLog":"아이를 맞이할 준비","born":"아이가 태어났어요","bornDetail":"{subject} 태어나 새로운 일상이 시작됐어요.","grandchild":"손주를 만났어요","grandchildDetail":"{subject} 가족에 찾아왔어요.",
      "loss":"{withPerson}의 작별","lossDetail":"함께한 시간을 천천히 떠올렸어요.","actionDone":"{withPerson} {action} 활동을 했어요.",
      "namedPerson":"{role}({name})","eventRoles":{"interest":"지인","ex":"이전 연인"},"particles":{"subject":["가","이"],"withPerson":["와","과"],"object":["를","을"]},
      "quickTitle":"나의 사람들과 시간 보내기","quickLink":"사람들과 활동","sharedBudget":"이달의 활동 {remaining}회 남음","use":"활동 {count}회","contactAction":"{person} · {action}","monthlyCost":"안부, 만남, 선물, 데이트는 이달의 활동을 사용해요.",
      "datingLock":"서로 가까워지고, 두 사람 모두 연애가 가능한 나이가 되면 선택할 수 있어요.","marriageLock":"두 사람 모두 성인이며 친밀도가 충분해야 해요."
    },
    "career":{
      "title":"진로 관리","schoolHint":"학교에서 키운 능력은 졸업 뒤 진학과 취업에 쓰여요.","jobs":"채용 공고","apply":"지원하기","wage":"세전 월급","hired":"새 일터의 첫날","hiredDetail":"{job}에서 일하기 시작했어요.","failed":"이번 채용은 다음 기회에","failedDetail":"{job} 지원 결과를 받았어요. 준비를 더 하거나 다른 공고에 지원할 수 있어요.",
      "requirements":"필요 능력 · {skill} {level} 이상","betterQualifications":"능력을 더 키우거나 관련 과정을 마치면 지원할 수 있어요.","applied":"이번 달 지원함","noOffers":"다음 달에 새 공고가 올라와요.","currentJob":"현재 직무","tenure":"근속 {months}개월",
      "referral":"추천 채용 · {job}","referChance":"이 공고는 추천으로 지원 가능성이 높아져요.",
      "college":"진학과 직업 교육","enroll":"입학하기","tuition":"학기 등록금","graduation":"학업을 마쳤어요","graduationDetail":"{major} 과정을 마쳐 새로운 채용에 지원할 수 있어요.","enrolled":"진학했어요","enrolledDetail":"{major} 과정을 시작했어요.","educationWait":"개강하는 달에 신청할 수 있어요.","collegeRemaining":"수료까지 {months}개월",
      "freelance":"프리랜서 시작","freelanceLog":"독립해서 일하기로 했어요","freelanceDetail":"일감에 따라 수입이 달라져요.","quit":"현재 일 그만두기","quitConfirm":"현재 일을 그만둘까요?","quitBody":"이 일을 마치면 고정된 월급이 끝나요.","quitLog":"일터를 떠났어요","quitDetail":"{job}에서의 근무를 마쳤어요.",
      "retire":"은퇴하기","retireLog":"은퇴했어요","retireDetail":"일에 쓰던 시간을 이제 다르게 쓸 수 있어요.","retireConfirm":"은퇴할까요?","retireBody":"현재 일을 마치고 은퇴 생활을 시작해요.","pensionSince":"연금 가입 {months}개월","promotion":"급여가 올랐어요","promotionDetail":"성과와 근속을 반영해 월급이 인상됐어요."
    },
    "impact":{
      "cause":"이 이야기가 나온 이유","recent":"최근 선택의 결과","leads":"스탯에 따라 달라지는 이야기","possible":"등장 가능","needs":"조건 미달",
      "progressStory":"이야기 확인 · 월 진행률 {value}%","resume":"선택 뒤 시간이 이어져요.","noChange":"스탯 변화 없음",
      "atLeast":"{stat} {limit} 이상","atMost":"{stat} {limit} 이하","check":"{rule} · 현재 {value}","change":"{stat} {delta}",
      "affinity":"친밀도","salary":"세전 월급 {delta}","career":"진로 · {value}","interest":"관심 분야 · {value}","track":"진학 방향 · {value}","partner":"관계 · {value}"
    },
    "personalityEvents":{
      "badge":"{type} {side}","strength":"강점","weakness":"약점","choice":"{focus} · {approach}","detail":"{action} {result}"
    },
    "automation":{
      "title":"자동 활동","on":"켜짐","off":"꺼짐","monthly":"매달","switchLabel":"자동 활동 {state}","checkLabel":"{name} 매달 실행",
      "intro":"시간을 진행하면 체크한 행동을 등록 순서대로 매달 한 번씩 시도해요. 이달에 이미 실행했다면 새로 체크한 행동은 다음 달부터 적용돼요.",
      "empty":"활동이나 관계 행동 옆 ‘매달’을 체크하면 여기에 추가돼요.",
      "manage":"자동 활동 내역","result":"{date} · 완료 {done}개 · 건너뜀 {skipped}개","completed":"완료","skipped":"건너뜀"
    },
    "finances":{
      "title":"자산과 생활비","realWon":"모든 금액은 2026년 구매력 기준이에요.","income":"이달 수입","expense":"이달 지출","net":"순자산","cash":"보유 현금","liquid":"금융자산","debt":"생활비 부족액","totalDebt":"총부채","monthNet":"이번 달 현금 흐름","ledger":"이달의 가계부","lastMonth":"지난달 가계부","emptyLedger":"아직 기록된 거래가 없어요.","trend":"최근 12개월 현금 흐름","schoolBudget":"통학비와 준비물의 용돈 부담분을 기록해요.",
      "home":"주거","parentHome":"가족과 거주","rent":"월세","homeOwned":"자가","rentCatalog":"월세 계약","buyCatalog":"주택 매매","deposit":"보증금","rentPerMonth":"월 임대료","purchasePrice":"매매가","care":"월 관리비","principal":"주택담보대출 잔액","cashRequired":"초기 필요 현금","site":"지역 선택","property":"임대용 부동산","propertyIntro":"매입한 집의 시세와 월 임대료가 자산에 반영돼요.","propertyBuy":"임대 주택 매입","sell":"매도","sellCar":"차량 판매","sellProperty":"부동산 매도","loanPayment":"대출 월 상환액","mortgageLock":"현금 또는 소득이 대출·계약 조건에 부족해요.","homeUnlocked":"성인이 되면 월세 계약과 주택 매매를 할 수 있어요.","houseMove":"거주지를 옮겼어요","houseMoveDetail":"{place}에서 {home} 생활을 시작했어요.","inherited":"가족의 집을 이어받았어요","inheritedDetail":"오래 지냈던 가족의 집이 내 이름으로 바뀌었어요.","propertyBought":"임대 주택을 매입했어요","propertySold":"임대 주택을 매도했어요.",
      "car":"자동차","carNone":"대중교통 이용","carMarket":"차량 구매","carBuy":"구매하기","carPrice":"차량가","carCost":"월 유지비","carUnlocked":"성인이 되면 자동차를 구매할 수 있어요.","carBought":"차량을 구매했어요","carSold":"차량을 판매했어요.","resale":"예상 매각 대금","vehicleValue":"차량 가치",
      "stocks":"주식과 예금","stocksOpen":"투자 관리","savings":"예금 이자","stocksNone":"첫 투자를 선택해 보세요.","invest":"매수","divest":"전량 매도","investmentAmount":"투자할 금액","position":"평가액","return":"수익률","market":"시장 흐름","cashRate":"예금 이율 연 {rate}%","stocksUnlocked":"성인이 되면 금융자산과 임대 부동산을 운용할 수 있어요.","buyTrade":"{asset}를 매수했어요.","sellTrade":"{asset}를 매도했어요.","transaction":"예상 거래 비용","stockValue":"주식 평가액",
      "saleBody":"예상 매각 대금은 {amount}이에요.","investmentError":"최소 매수 금액과 보유 현금을 확인해 주세요.",
      "entries":{
        "schoolSupplies":"학교 준비물",
        "allowance":"용돈","graduationGift":"졸업 축하금","familySupport":"가족 지원","labor":"근로소득","partTime":"시간제 근로소득","freelance":"사업·프리랜서소득","partner":"배우자 생활비 분담","childSupport":"아동수당","welfare":"생계 지원","unemployment":"구직급여","pensionIncome":"노령연금","severance":"퇴직급여","savings":"예금 이자","dividend":"주식 배당금","rentalIncome":"주택 임대소득","stockSale":"주식 매도","stockPurchase":"주식 매수","depositReturn":"보증금 반환","deposit":"보증금","homeSale":"주택 매도","homePurchase":"주택 계약금","propertySale":"임대 주택 매도","propertyPurchase":"임대 주택 매입","carSale":"자동차 판매","carPurchase":"자동차 구매","rent":"월세","maintenance":"관리비","utilities":"공과금","food":"식비","transit":"교통비","telecom":"통신비","leisure":"생활·여가비","healthcare":"의료비","nationalPension":"국민연금 보험료","healthInsurance":"건강보험료","longTerm":"장기요양보험료","employment":"고용보험료","incomeTax":"소득세·지방소득세","carInsurance":"자동차 보험료","carTax":"자동차세 월 지출분","carFuel":"주유비","carCare":"차량 정비비","homeTax":"보유세 월 지출분","mortgage":"주택담보대출 상환","moving":"이사 비용","children":"자녀 돌봄·생활비","tuition":"학기 등록금","business":"사업 경비","debtInterest":"생활비 부족액 이자","debtPayment":"생활비 부족액 상환","event":"이벤트 지출","activity":"활동 지출","relation":"관계 활동비","homeShare":"가족 공동생활비"
      }
    },
    "journal":{
      "title":"인생 기록","intro":"살아온 날과 선택이 시간순으로 쌓여요.","all":"전체","milestones":"주요 장면","monthly":"최근 기록","stats":"생활 통계","recent":"월별 통계","empty":"아직 이 조건의 기록이 없어요.","monthCount":"살아온 달","choiceCount":"선택한 이야기","relationshipCount":"만난 사람","workCount":"일한 달","voteCount":"투표 참여","moments":"주요 장면",
      "historyPrev":"최신","historyNext":"이전 기록","filter":"기록 유형","page":"{page} / {total}쪽","category":"기록 분류"
    },
    "society":{
      "title":"사회와 생활 기준","intro":"대한민국의 제도와 지역 환경이 매달의 선택과 비용에 반영돼요.","basis":"2026년 기준","rates":"임금과 사회보험","minWage":"최저 시급","fullWage":"최저 월 환산액","insurance":"직장 건강보험 본인부담","pension":"사업장 국민연금 본인부담","welfare":"1인 생계급여 선정 기준","politics":"선거와 지역사회","civic":"지역 활동","upcomingElection":"다음 선거","noPolicy":"지금 적용 중인 지역 의제가 없어요.","policy":"적용 중인 지역 의제","periodLeft":"{months}개월 남음","market":"경제 흐름","local":"지역 생활비 지수","sources":"자료 기준","simulation":"생활비·시세·임금의 분포와 미래 경제·제도는 2026년 구매력으로 계산한 게임 추정치예요. 개인별 세금과 연금은 간이 모형으로 계산해요.","ageNote":"연 나이는 현재 연도에서 출생 연도를 뺀 값이에요. 계약과 선거권은 만 나이를 적용해요."
    },
    "settings":{
      "title":"설정","shortcuts":"단축키","saveInfo":"인생은 이 브라우저에 자동 저장돼요.","restart":"새 인생 시작","restartTitle":"새 인생을 시작할까요?","restartBody":"이 브라우저의 현재 인생 기록을 지우고 새 프로필을 작성해요.","export":"단일 HTML로 내려받기","exportBusy":"파일 만드는 중","exportDone":"게임 파일을 만들었어요.","exportFail":"게임 파일을 만들 수 없어요.","exportName":"YourLife.html"
    },
    "ending":{
      "label":"인생의 마지막 장","title":"{name}의 모든 날","farewell":"하루하루가 모여 한 사람의 인생이 되었어요.","death":"마지막 인사를 남겼어요","deathDetail":"살아온 날과 만났던 사람들이 기억에 남았어요.","montage":"인생 몽타주","play":"몽타주 재생","pause":"몽타주 멈춤","replay":"처음부터 보기","summary":"인생 요약","openJournal":"인생 기록 보기","newLife":"새 인생 시작","lastFrame":"그리고, 그 모든 날들","skip":"마지막 장면","timeline":"장면 목록"
    }
  }
};
