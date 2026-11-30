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
    "eventTiming":{"warmupMonths":4,"leadRange":18,"reactiveWeight":1.75,"windows":[{"at":0.22,"chance":0.76,"warmupChance":1},{"at":0.55,"chance":0.49,"warmupChance":1},{"at":0.83,"chance":0.24,"warmupChance":0.42}]},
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
    {"id":"firstDay","category":"school","at":0,"title":"처음 열린 교실 문","description":"새 가방을 메고 도착한 교실에서 선생님이 자리를 안내해요. 옆자리에는 아직 이름을 모르는 친구가 앉아 있어요.","context":"peer","memory":true,"choices":[
      {"label":"옆자리 친구에게 인사하기","detail":"{person}에게 이름을 먼저 알려줘요.","result":"새 교실에서 처음으로 친구의 이름을 불렀어요.","tags":["network"],"effects":{"contact":9,"stats":{"social":5,"happiness":3},"skills":{"language":2}}},
      {"label":"선생님에게 교실을 물어보기","detail":"교실과 학교에 조금씩 익숙해져요.","result":"선생님이 학교를 한 바퀴 보여 주었어요.","tags":["routine"],"effects":{"teacher":10,"stats":{"stress":-5},"skills":{"study":3}}},
      {"label":"조용히 자리에 앉기","detail":"새로운 교실을 천천히 살펴봐요.","result":"그날 교실 창으로 들어오던 봄빛이 선명했어요.","tags":["creative"],"effects":{"stats":{"stress":-3,"energy":4},"skills":{"art":2}}}
    ]},
    {"id":"afterSchool","category":"growth","at":3,"title":"방과 후의 첫 선택","description":"수업이 끝나면 학교에 남아 새로운 활동을 배울 수 있어요. 어떤 시간이 기대되나요?","memory":true,"choices":[
      {"label":"합창부에 들어가기","detail":"친구들과 소리를 맞춰요.","tags":["creative","network"],"effects":{"identity":"music","skills":{"music":7},"stats":{"social":4,"happiness":5}}},
      {"label":"미술실에서 그리기","detail":"좋아하는 풍경을 그림으로 남겨요.","tags":["creative"],"effects":{"identity":"art","skills":{"art":7},"stats":{"happiness":5,"stress":-4}}},
      {"label":"운동장에서 뛰기","detail":"학교 운동부 체험에 참가해요.","tags":["handsOn","network"],"effects":{"identity":"sports","skills":{"sports":7},"stats":{"health":5,"social":3}}},
      {"label":"과학 도서 읽기","detail":"쉽게 답이 나오지 않는 문제를 골라요.","tags":["study","strategy"],"effects":{"identity":"logic","skills":{"logic":7,"study":3},"stats":{"stress":2}}}
    ]},
    {"id":"schoolFestival","category":"school","at":19,"title":"가을 학예회","description":"반마다 준비한 공연을 가족에게 보여 주는 날이에요. 아직 몇 자리가 남아 있어요.","choices":[
      {"label":"무대에 오르기","detail":"떨려도 친구들과 함께 나서요.","tags":["creative","network"],"effects":{"skills":{"music":5},"stats":{"happiness":6,"social":4,"stress":2}}},
      {"label":"무대 뒤를 돕기","detail":"소품과 진행 순서를 챙겨요.","tags":["routine","care"],"effects":{"skills":{"art":4,"logic":2},"teacher":6,"stats":{"happiness":3}}},
      {"label":"가족과 관람하기","detail":"객석에서 친구들에게 박수를 보내요.","tags":["care"],"effects":{"family":5,"stats":{"stress":-5,"happiness":4}}}
    ]},
    {"id":"peerConflict","category":"friend","weight":1.25,"when":{"school":["elementary","middle"],"gradeMin":2,"hasFriends":true},"context":"friend","memory":true,"title":"단체 채팅방의 오해","description":"{person}의 말을 농담으로 받아들였는데, 그 뒤로 인사할 때마다 어색해요.","choices":[
      {"label":"따로 만나서 이야기하기","detail":"무슨 일이 있었는지 직접 물어요.","tags":["care","conflict"],"effects":{"contact":12,"stats":{"social":3,"stress":-5}}},
      {"label":"선생님께 도움을 청하기","detail":"둘이 말할 수 있는 자리를 마련해요.","tags":["routine"],"effects":{"teacher":7,"contact":6,"stats":{"stress":-4}}},
      {"label":"당분간 거리를 두기","detail":"친구가 먼저 이야기할 때까지 기다려요.","effects":{"contact":-9,"stats":{"stress":2}}}
    ]},
    {"id":"familyBudget","category":"family","weight":1.0,"when":{"school":["elementary","middle","high"],"parentAlive":true,"noFlags":["budgetTalk"]},"context":"parent","title":"다음 달 방과 후 시간표","description":"저녁을 먹고 {subject} 방과 후 수업 안내문을 함께 봐요. 수업을 더 들을지, 집에 일찍 오는 날을 둘지 물어봐요.","choices":[
      {"label":"학교 방과 후 교실에 신청하기","detail":"관심 있던 수업 하나를 골라 봐요.","tags":["strategy","study"],"effects":{"flags":["budgetTalk"],"family":5,"skills":{"logic":3}}},
      {"label":"집에서 하고 싶은 걸 정하기","detail":"집에 일찍 와서 그림을 그릴 시간을 남겨요.","tags":["creative"],"effects":{"flags":["budgetTalk"],"family":4,"skills":{"art":3},"stats":{"happiness":4}}},
      {"label":"아무 일정 없는 날을 남기기","detail":"숙제를 마치면 쉬거나 동네에서 놀기로 해요.","tags":["care"],"effects":{"flags":["budgetTalk"],"family":7,"stats":{"stress":-5,"energy":4}}}
    ]},
    {"id":"lunchInvite","category":"friend","weight":1.7,"repeat":5,"when":{"school":["elementary","middle"],"hasFriends":true},"context":"friend","title":"급식 먹으러 같이 갈래?","description":"점심 종이 울리자 {subject} 급식실까지 같이 가자고 해요.","choices":[
      {"label":"옆에 앉아 이야기하기","detail":"좋아하는 급식 메뉴 이야기를 하며 조금 더 친해져요.","tags":["network"],"effects":{"contact":7,"stats":{"social":4,"happiness":2}}},
      {"label":"조용히 밥 먹고 쉬기","detail":"점심시간에 여유를 두고 오후 수업을 준비해요.","effects":{"stats":{"stress":-3,"energy":5}}}
    ]},
    {"id":"playground","category":"school","weight":1.3,"repeat":3,"when":{"school":["elementary","middle"]},"title":"쉬는 시간, 운동장에 갈까","description":"쉬는 시간이 되자 운동장으로 나가는 아이들이 보여요. 교실이나 도서관에 남아도 돼요.","choices":[
      {"label":"운동장에 합류하기","detail":"친구들과 한 번 뛰고 들어와요.","tags":["handsOn","network"],"effects":{"skills":{"sports":2},"stats":{"health":2,"social":2,"energy":-3}}},
      {"label":"도서관에서 만화책 보기","detail":"조용한 곳에서 짧게 집중해요.","tags":["creative"],"effects":{"skills":{"language":2},"stats":{"stress":-2}}},
      {"label":"자리에서 쉬기","detail":"오후에 쓸 힘을 남겨 둬요.","effects":{"stats":{"energy":5}}}
    ]},
    {"id":"classLeader","category":"growth","weight":2.2,"lead":true,"when":{"school":["elementary","middle","high"],"statMin":{"social":58}},"title":"모둠 발표 제안","description":"수업 시간에 모둠 친구들 의견을 정리해 줬더니, 다들 다음 발표를 맡아 보라고 해요.","memory":true,"choices":[
      {"label":"대표로 발표하기","detail":"다음 모둠 프로젝트에서 대표 제안을 받을 수 있어요.","result":"발표를 마친 뒤, 선생님이 다음 모둠 프로젝트도 맡아볼지 살펴보기로 했어요.","requires":{"statMin":{"social":68,"energy":35}},"tags":["network"],"effects":{"flags":["schoolPresenter"],"skills":{"language":5},"stats":{"social":6,"stress":5,"energy":-7}}},
      {"label":"친구와 발표를 나누기","detail":"파트를 나눠 연습하고 발표 자료를 함께 만들어요.","tags":["care"],"effects":{"skills":{"language":3,"study":2},"stats":{"social":3,"stress":2}}},
      {"label":"자료 정리를 맡기","detail":"발표할 친구가 설명하기 쉽게 자료를 정리해요.","tags":["routine"],"effects":{"skills":{"logic":4},"stats":{"stress":-2}}}
    ]},
    {"id":"projectFollowup","category":"school","auto":true,"when":{"school":["elementary","middle","high"],"flags":["schoolPresenter"]},"reason":"앞선 모둠 발표에서 대표를 맡았어요.","title":"다음 모둠의 대표 자리","description":"선생님이 다음 과제에서도 모둠 의견을 조율해 달라고 부탁해요. 이번에는 모둠의 주제도 함께 정할 수 있어요.","memory":true,"choices":[
      {"label":"과학 탐구 모둠을 맡기","detail":"친구들의 질문을 모아 함께 실험을 준비해요.","tags":["strategy"],"effects":{"identity":"logic","skills":{"logic":8,"study":3},"stats":{"stress":3,"social":3}}},
      {"label":"이야기를 만드는 모둠을 맡기","detail":"각자 쓴 이야기를 하나의 발표로 만들어요.","tags":["creative","network"],"effects":{"identity":"language","skills":{"language":8,"art":3},"stats":{"happiness":5,"social":3}}}
    ]},
    {"id":"libraryInvitation","category":"school","weight":2.1,"lead":true,"when":{"school":["elementary","middle","high"],"skillMin":{"study":18}},"title":"도서관 탐구 모임 초대","description":"꾸준히 읽고 공부한 모습을 본 선생님이 도서관 탐구 모임을 소개해요.","choices":[
      {"label":"과학 탐구를 맡기","detail":"궁금한 점을 직접 실험으로 확인해요.","requires":{"skillMin":{"logic":20}},"tags":["study","strategy"],"effects":{"identity":"logic","skills":{"logic":7,"study":4},"stats":{"energy":-5}}},
      {"label":"읽은 책을 소개하기","detail":"마음에 남은 책을 골라 친구들에게 들려줘요.","tags":["creative"],"effects":{"skills":{"language":5,"study":2},"stats":{"happiness":4}}},
      {"label":"책만 빌려 가기","detail":"부담 없이 지금 관심 있는 분야부터 읽어요.","effects":{"stats":{"stress":-3},"skills":{"language":2}}}
    ]},
    {"id":"schoolFatigue","category":"health","weight":2.15,"repeat":8,"lead":true,"when":{"school":["elementary","middle","high"],"statMax":{"energy":43}},"title":"수업에 자꾸 집중이 끊겨요","description":"최근 일정을 많이 잡은 탓에 아침부터 피곤해요. 선생님이 오늘만큼은 일찍 들어가 쉬어 보라고 해요.","choices":[
      {"label":"방과 후 일정 하나 비우기","detail":"집에 곧장 가서 푹 쉬어요.","effects":{"stats":{"energy":12,"stress":-7,"health":2}}},
      {"label":"하던 연습을 끝까지 하기","detail":"실력은 조금 더 늘고, 오늘 쓸 힘은 줄어요.","tags":["routine"],"effects":{"skills":{"study":3},"stats":{"energy":-6,"stress":5}}}
    ]},
    {"id":"sportsClub","category":"growth","weight":1.95,"lead":true,"when":{"school":["elementary","middle","high"],"statMin":{"health":68},"skillMin":{"sports":18}},"title":"학교 체육부 체험","description":"운동 시간에 꾸준히 연습한 모습을 본 체육 선생님이 체육부 체험을 권해요.","memory":true,"choices":[
      {"label":"체육을 진로로 생각해 보기","detail":"팀 연습에 참가하고 체육을 진로 관심 분야로 삼아요.","requires":{"statMin":{"energy":40}},"tags":["handsOn","network"],"effects":{"identity":"sports","skills":{"sports":8},"stats":{"health":3,"happiness":4,"energy":-8}}},
      {"label":"취미로 계속 즐기기","detail":"무리 없이 운동할 수 있는 시간을 고정해요.","tags":["handsOn"],"effects":{"skills":{"sports":3},"stats":{"health":3,"stress":-4}}}
    ]},
    {"id":"grandparentStory","category":"family","weight":1.3,"when":{"school":["elementary","middle"],"grandparent":true,"months":[9,10,1,2]},"context":"grandparent","memory":true,"title":"가족 앨범을 펼친 밤","description":"{subject} 낡은 앨범을 꺼내 부모님이 어렸을 때의 사진을 보여줘요.","choices":[
      {"label":"이야기를 받아 적기","detail":"나중에도 떠올릴 수 있게 기록해요.","tags":["care","creative"],"effects":{"contact":12,"skills":{"language":5},"stats":{"happiness":5}}},
      {"label":"새 가족 사진을 찍기","detail":"모두를 한자리에 모아 사진을 남겨요.","tags":["network","creative"],"effects":{"contact":9,"family":5,"skills":{"art":3}}},
      {"label":"곁에 앉아 듣기","detail":"그날의 목소리를 기억해요.","tags":["care"],"effects":{"contact":7,"stats":{"stress":-5}}}
    ]},
    {"id":"schoolCompetition","category":"school","weight":1.1,"when":{"school":["elementary","middle"],"gradeMin":3},"title":"교내 대회 참가 신청","description":"글쓰기, 과학 탐구, 체육 대회 안내문이 붙었어요. 담임 선생님이 한 종목에 도전해 보라고 해요.","choices":[
      {"label":"글쓰기 대회","detail":"매일 조금씩 이야기를 써요.","tags":["creative"],"effects":{"skills":{"language":6,"art":2},"teacher":5}},
      {"label":"과학 탐구 대회","detail":"친구들과 가설을 세우고 실험해요.","tags":["study","strategy"],"effects":{"skills":{"study":4,"logic":6},"stats":{"stress":3}}},
      {"label":"교내 체육 대회","detail":"팀원과 함께 매일 연습해요.","tags":["handsOn","network"],"effects":{"skills":{"sports":7},"stats":{"health":4,"social":3}}}
    ]},
    {"id":"middleEntry","category":"school","at":72,"title":"첫 교복, 새 교실","description":"중학교에 입학했어요. 과목마다 선생님이 다르고, 점심시간에 부를 수 있는 친구도 다시 만나야 해요.","context":"peer","memory":true,"choices":[
      {"label":"새 친구와 매점에 가기","detail":"{withPerson} 함께 학교를 둘러봐요.","tags":["network"],"effects":{"contact":12,"stats":{"social":4,"happiness":3}}},
      {"label":"첫 수업부터 꼼꼼히 기록하기","detail":"공부하는 방법을 바꿔 봐요.","tags":["routine","study"],"effects":{"skills":{"study":6},"stats":{"stress":2}}},
      {"label":"동아리 안내 부스 둘러보기","detail":"다른 반 학생들과 관심사를 나눠요.","tags":["change","creative"],"effects":{"skills":{"art":4,"music":3},"stats":{"happiness":4}}}
    ]},
    {"id":"identity","category":"growth","at":84,"title":"남들이 정한 답 바깥에서","description":"진로 수업에서 내가 잘하는 것과 좋아하는 것을 따로 적어 보라고 해요. 어느 쪽을 더 키우고 싶나요?","memory":true,"choices":[
      {"label":"호기심을 따라 탐구하기","detail":"궁금한 질문부터 공부해요.","tags":["study","strategy"],"effects":{"identity":"study","skills":{"study":8,"logic":4},"stats":{"stress":2}}},
      {"label":"표현하는 사람 되기","detail":"자신만의 방식으로 작업을 이어가요.","tags":["creative"],"effects":{"identity":"art","skills":{"art":7,"music":4},"stats":{"happiness":6}}},
      {"label":"움직이며 배우기","detail":"몸으로 익히는 일에 시간을 써요.","tags":["handsOn","change"],"effects":{"identity":"sports","skills":{"sports":8,"logic":3},"stats":{"health":3}}},
      {"label":"사람과 이야기에 집중하기","detail":"사람을 만나고 세상을 이야기로 알아가요.","tags":["network","care"],"effects":{"identity":"language","skills":{"language":8},"stats":{"social":6}}}
    ]},
    {"id":"teenInterest","category":"romance","weight":1.8,"when":{"school":["middle","high"],"fullMin":13,"hasPartner":false},"context":"interest","memory":true,"title":"하굣길에 함께 갈래?","description":"{subject} 하굣길에 같이 가자고 해요. 버스를 기다리면서 요즘 자주 듣는 노래 얘기를 나눠요.","choices":[
      {"label":"마음을 전하기","detail":"서로의 마음을 확인하고 천천히 만나기로 해요.","tags":["flirt","change"],"effects":{"date":true,"contact":18,"stats":{"happiness":11,"social":2}}},
      {"label":"친구로 더 알아가기","detail":"서두르지 않고 지금의 사이를 이어가요.","tags":["care"],"effects":{"contact":12,"stats":{"happiness":4}}},
      {"label":"예의를 갖춰 마음을 전하기","detail":"친구 이상의 관계는 원하지 않는다고 말해요.","tags":["conflict"],"effects":{"contact":-3,"stats":{"stress":-4}}}
    ]},
    {"id":"highTrack","category":"career","at":104,"title":"어떤 고등학교에 갈까","description":"진로 상담 선생님이 세 가지 길을 소개해요. 어디에 지원할지 오늘 정해요.","memory":true,"choices":[
      {"label":"일반고에 진학하기","detail":"여러 과목을 공부하며 대학과 다른 길을 함께 살펴요.","tags":["study","routine"],"effects":{"track":"general","skills":{"study":6,"language":3}}},
      {"label":"예술·체육계 고교에 지원하기","detail":"실기와 작품에 더 많은 시간을 써요.","tags":["creative","handsOn"],"effects":{"track":"arts","skills":{"art":5,"music":5,"sports":4}}},
      {"label":"직업계고에 진학하기","detail":"현장 실습과 자격 준비를 시작해요.","tags":["handsOn","strategy"],"effects":{"track":"tech","skills":{"logic":7,"study":3}}}
    ]},
    {"id":"highEntry","category":"school","at":108,"title":"세 번째 입학식","description":"{track}의 교문을 열었어요. 시간표와 동아리가 전과 달라요.","context":"peer","choices":[
      {"label":"전공 연습과 학습 계획 세우기","detail":"올해 키우고 싶은 실력을 적어 봐요.","tags":["routine","study"],"effects":{"trackPractice":true,"stats":{"stress":2}}},
      {"label":"반 친구들과 자리 잡기","detail":"새 학급에서 믿고 말할 수 있는 사람을 만나요.","tags":["network"],"effects":{"contact":11,"stats":{"social":6}}},
      {"label":"생활 리듬부터 챙기기","detail":"통학과 수업에 적응할 시간을 둬요.","effects":{"stats":{"stress":-7,"energy":7}}}
    ]},
    {"id":"mockExam","category":"school","weight":1.4,"when":{"school":["high"],"gradeMin":2,"months":[3,6,9,11]},"title":"모의평가 성적표","description":"성적이 오른 과목과 생각보다 잘 풀리지 않은 과목을 확인했어요. 남은 시간을 어떻게 쓸까요?","choices":[
      {"label":"기출문제로 약점 채우기","detail":"공부량을 늘려 성적을 끌어올려요.","tags":["study","routine"],"effects":{"skills":{"study":9,"logic":3},"stats":{"stress":7,"energy":-7}}},
      {"label":"포트폴리오와 실기 준비하기","detail":"시험 밖에서 보여 줄 결과물을 만들어요.","tags":["handsOn","creative"],"effects":{"trackPractice":true,"skills":{"art":3},"stats":{"stress":3}}},
      {"label":"선생님과 현실적인 목표 정하기","detail":"목표를 조정하고 수면 시간을 되찾아요.","tags":["care","strategy"],"effects":{"teacher":8,"stats":{"stress":-5,"energy":5}}}
    ]},
    {"id":"finalYear","category":"career","at":140,"memory":true,"title":"수능과 현장 실습 사이","description":"교실 밖으로 나갈 날이 다가왔어요. 지원서와 시험을 앞두고 남은 시간을 어떻게 쓰고 싶은가요?","choices":[
      {"label":"수능에 집중하기","detail":"기출을 풀고 시험과 대학 지원을 준비해요.","tags":["study","routine"],"effects":{"skills":{"study":8,"logic":4},"stats":{"stress":6,"energy":-6}}},
      {"label":"수시 실기와 면접 준비하기","detail":"준비해 온 작업과 연습을 지원 과정에서 보여줘요.","tags":["creative","handsOn"],"effects":{"trackPractice":true,"skills":{"art":4,"language":3},"stats":{"stress":4}}},
      {"label":"현장 실습과 취업 상담 받기","detail":"일하는 환경을 경험하고 바로 지원할 곳을 찾아요.","tags":["handsOn","strategy"],"effects":{"skills":{"logic":6,"language":4},"teacher":5}}
    ]},
    {"id":"graduation","category":"career","at":144,"title":"졸업 다음에 놓인 길","description":"교복을 벗고 새로운 일상을 시작해요. 지금까지 익힌 능력과 등록금, 생활비를 함께 생각해요.","memory":true,"choices":[
      {"label":"4년제 대학에 진학하기","detail":"쌓은 능력과 관심 분야에 맞는 전공으로 진학해요.","requires":{"collegeReady":true},"effects":{"enroll":"best"}},
      {"label":"전문대·직업 과정 시작하기","detail":"현장 중심으로 2년 동안 기술을 배워요.","effects":{"enroll":"vocational"}},
      {"label":"바로 취업 준비하기","detail":"지역의 채용 공고에 지원할 수 있어요.","tags":["handsOn","strategy"],"effects":{"career":"search","skills":{"logic":3,"language":3}}},
      {"label":"잠시 쉬고 방향 찾기","detail":"아르바이트와 직무 훈련을 하며 준비해요.","effects":{"career":"break","stats":{"happiness":4,"stress":-10}}}
    ]},
    {"id":"collegeLife","category":"career","weight":1.3,"when":{"career":["college","vocational"],"months":[4,5,9,10]},"title":"지도교수의 제안","description":"전공 프로젝트 팀의 자리가 비었어요. 과제를 더 맡으면 조언과 실무 경험을 얻을 수 있어요.","choices":[
      {"label":"프로젝트에 참여하기","detail":"시간을 내서 결과물을 만들어요.","tags":["study","strategy"],"effects":{"majorPractice":true,"skills":{"study":4},"stats":{"stress":5}}},
      {"label":"학과 사람들과 스터디하기","detail":"도움을 주고받으며 수업을 따라가요.","tags":["care","network"],"effects":{"meet":"friend","skills":{"study":4,"language":3},"stats":{"social":4}}},
      {"label":"지금 일정에 집중하기","detail":"과제를 늘리지 않고 무리하지 않아요.","effects":{"stats":{"stress":-5,"energy":7}}}
    ]},
    {"id":"firstJobPressure","category":"career","auto":true,"when":{"career":["work"],"jobMonthsMin":4},"title":"일을 배운다는 것","description":"실수를 수습하고 늦게 퇴근한 날, 동료가 어려운 점을 먼저 이야기해 보라고 해요.","memory":true,"choices":[
      {"label":"모르는 점을 기록해 질문하기","detail":"내가 해낼 수 있는 기준을 다시 잡아요.","tags":["study","routine"],"effects":{"jobPractice":true,"stats":{"stress":-4,"energy":2}}},
      {"label":"도움을 주고받는 동료 되기","detail":"동료와 일을 나누고 신뢰를 쌓아요.","tags":["care","network"],"effects":{"meet":"friend","stats":{"social":6,"happiness":5}}},
      {"label":"혼자서 끝까지 책임지기","detail":"숙련은 빨라지지만 여유 시간이 줄어요.","tags":["strategy"],"effects":{"jobPractice":true,"skills":{"logic":4},"stats":{"stress":9,"energy":-10}}}
    ]},
    {"id":"evaluation","category":"career","when":{"career":["work"],"jobMonthsMin":18,"months":[1,12]},"repeat":30,"weight":1.9,"title":"연말 평가 면담","description":"성과와 맡은 역할을 놓고 면담할 시간이에요. 여기서 요구한 내용이 다음 일상에 영향을 줘요.","choices":[
      {"label":"성과를 정리하고 보상 요청하기","detail":"인상 가능성을 높이는 대신 책임이 커져요.","tags":["strategy","conflict"],"effects":{"promotion":true,"stats":{"stress":5}}},
      {"label":"근무 일정을 조정하기","detail":"일과 생활을 병행할 시간을 확보해요.","tags":["care"],"effects":{"stats":{"stress":-10,"happiness":5,"energy":5}}},
      {"label":"새 기술을 먼저 배우기","detail":"급여보다 앞으로의 선택지를 넓혀요.","tags":["study","change"],"effects":{"jobPractice":true,"skills":{"study":4}}}
    ]},
    {"id":"restructure","category":"career","when":{"career":["work"],"jobMonthsMin":10,"regime":"cool","ageMin":24,"maxAge":65},"repeat":72,"weight":0.6,"memory":true,"title":"팀이 개편된다는 통보","description":"회사가 사업을 줄이고 있어요. 남은 자리는 다른 업무예요. 퇴직 후에 새 일을 찾을 수도 있어요.","choices":[
      {"label":"새 팀의 일을 배운다","detail":"고용을 유지하고 다른 직무에 적응해요.","tags":["change","handsOn"],"effects":{"jobPractice":true,"stats":{"stress":9,"energy":-7}}},
      {"label":"권고사직과 이직을 받아들인다","detail":"현 직무를 마치고 구직을 다시 시작해요.","effects":{"quit":"layoff","stats":{"stress":6}}},
      {"label":"독립해서 일해 보기","detail":"퇴직 후 프로젝트 단위로 일해요.","tags":["change","strategy"],"effects":{"quit":"freelance","stats":{"happiness":5,"stress":4}}}
    ]},
    {"id":"networkReferral","category":"career","weight":2.4,"repeat":18,"lead":true,"when":{"adult":true,"career":["search","break","work","freelance"],"jobReferralReady":true,"statMin":{"social":58}},"title":"지인을 통한 채용 소식","description":"예전에 알던 사람이 이력서를 보낼 만한 자리를 알려줘요. 준비가 되어 있다면 담당자에게 소개해 줄 수 있다고 해요.","choices":[
      {"label":"채용 담당자에게 소개받기","detail":"추천 공고가 열리고, 같은 자리의 채용 가능성이 높아져요.","result":"추천받은 직무에 진로 관리에서 지원할 수 있어요.","requires":{"skillMin":{"language":25}},"tags":["network"],"effects":{"referral":true,"stats":{"social":3,"stress":2}}},
      {"label":"공고를 찾아 보고 준비하기","detail":"지원 조건을 읽고 부족한 능력을 키워요.","tags":["study"],"effects":{"skills":{"study":4,"language":3},"stats":{"stress":-2}}}
    ]},
    {"id":"workProject","category":"career","weight":2.15,"repeat":22,"lead":true,"when":{"career":["work"],"jobMonthsMin":8,"statMin":{"energy":55},"skillMin":{"logic":26}},"title":"직장에서 맡게 된 새 과제","description":"팀에서 자주 생기는 업무 문제를 먼저 찾아냈어요. 팀장이 개선안을 실제 업무에 써 보자고 해요.","memory":true,"choices":[
      {"label":"팀 과제를 이끌기","detail":"업무 성과를 인정받아 월급이 오를 수 있어요.","requires":{"statMin":{"energy":64}},"tags":["strategy"],"effects":{"promotion":true,"skills":{"logic":5},"stats":{"stress":8,"energy":-10}}},
      {"label":"개선안을 정리해 공유하기","detail":"팀에 방법을 전달하고 기존 일정은 지켜요.","tags":["care"],"effects":{"skills":{"logic":4,"language":2},"stats":{"happiness":3,"stress":-2}}}
    ]},
    {"id":"adultMeeting","category":"romance","auto":true,"when":{"fullMin":20,"fullMax":35,"hasPartner":false},"context":"adultInterest","memory":true,"title":"친구를 따라 나간 작은 모임","description":"친구가 모임에서 {object} 소개해 줬어요. 대화가 잘 통해 헤어지기 전에 연락처를 나눌까 생각 중이에요.","choices":[
      {"label":"다시 만나 잘 알아가기","detail":"서로 시간을 내어 연애를 시작해요.","tags":["flirt","change"],"effects":{"date":true,"contact":14,"stats":{"happiness":9,"social":3}}},
      {"label":"친구로 연락하기","detail":"마음을 서두르지 않고 편하게 만나요.","tags":["care"],"effects":{"contact":11,"stats":{"social":4}}},
      {"label":"오늘의 대화로 남기기","detail":"즐거웠던 모임을 좋은 기억으로만 남겨요.","effects":{"stats":{"happiness":3}}}
    ]},
    {"id":"newAcquaintance","category":"friend","when":{"adult":true,"hasPartner":false},"context":"adultInterest","repeat":23,"weight":1.45,"title":"새로운 사람이 있는 자리","description":"취미 얘기를 나누다 보니 {withPerson} 대화가 잘 통했어요. 모임이 끝나기 전에 다음에 같이 할 일을 정할 수 있어요.","choices":[
      {"label":"둘이 다시 만나기","detail":"서로의 호감을 확인해요.","tags":["flirt","network"],"effects":{"date":true,"contact":15,"stats":{"happiness":7}}},
      {"label":"모임에서 다시 보기","detail":"같은 취미를 가진 사람으로 남아요.","tags":["care"],"effects":{"contact":8,"stats":{"social":4}}},
      {"label":"기분 좋게 인사하고 헤어지기","detail":"오늘은 여기까지예요.","effects":{"stats":{"happiness":2}}}
    ]},
    {"id":"dateMemory","category":"romance","when":{"hasPartner":true,"partnerMin":58},"context":"partner","repeat":30,"weight":1.7,"memory":true,"title":"함께 하루를 비워 둔 날","description":"{withPerson} 오랜만에 쉬는 날이 겹쳤어요. 미뤄 둔 약속을 잡거나 천천히 동네를 걸을 수 있어요.","choices":[
      {"label":"동네를 오래 걷기","detail":"사진을 찍고 평소 못한 이야기를 나눠요.","tags":["care"],"effects":{"contact":8,"stats":{"happiness":7,"stress":-5}}},
      {"label":"좋아하는 곳에 함께 가기","detail":"식사와 나들이를 위한 비용이 들어요.","cost":68000,"tags":["flirt","change"],"effects":{"contact":14,"stats":{"happiness":10,"stress":-6}}}
    ]},
    {"id":"partnerDistance","category":"romance","auto":true,"repeat":18,"when":{"hasPartner":true,"partnerMax":41},"context":"partner","memory":true,"title":"얼굴 보고 나눈 이야기","description":"{subject} 요즘 얼굴 보고 얘기할 일이 줄었다고 말해요. 서로 시간을 낼 수 있는 날부터 확인해 볼 수 있어요.","choices":[
      {"label":"듣고, 달라질 계획 세우기","detail":"각자의 시간을 확인하고 연락할 시간을 정해요.","tags":["care","conflict"],"effects":{"contact":17,"stats":{"stress":-4}}},
      {"label":"당분간 서로의 공간을 존중하기","detail":"관계가 더 멀어질 수도 있어요.","effects":{"contact":-9,"stats":{"stress":1}}},
      {"label":"관계를 정리하기","detail":"연인으로 함께한 시간에 인사해요.","tags":["conflict"],"effects":{"separate":true,"stats":{"happiness":-12,"stress":4}}}
    ]},
    {"id":"marriage","category":"romance","auto":true,"when":{"adult":true,"fullMin":23,"hasPartner":true,"married":false,"marriageReady":true},"repeat":36,"context":"partner","memory":true,"title":"앞으로도 함께 살까","description":"{withPerson} 어디서 출퇴근할지, 양가에는 어떻게 인사할지 얘기하다 보니 결혼 이야기가 나왔어요.","choices":[
      {"label":"혼인신고하고 함께 살기","detail":"생활비를 나누고 가족으로서의 일상을 시작해요.","effects":{"marry":true,"contact":12,"stats":{"happiness":12}}},
      {"label":"작은 결혼식으로 축하하기","detail":"가까운 사람들을 초대해 약속을 나눠요.","cost":3200000,"tags":["care","network"],"effects":{"marry":true,"contact":16,"stats":{"happiness":16}}},
      {"label":"지금의 관계를 유지하기","detail":"둘 다 준비되었을 때 다시 이야기해요.","effects":{"contact":2,"stats":{"stress":-4}}}
    ]},
    {"id":"familyPlan","category":"family","auto":true,"repeat":36,"when":{"adult":true,"fullMin":24,"fullMax":45,"hasPartner":true,"married":true,"canPlanChild":true},"context":"partner","memory":true,"title":"둘이서 생각해 보는 육아","description":"{withPerson} 아이를 키우게 되면 근무나 집안일을 어떻게 나눌지, 가까운 어린이집은 어떤지 얘기해요.","choices":[
      {"label":"아이를 맞이할 준비하기","detail":"생활비와 돌봄 일정을 함께 계획해요.","tags":["care","strategy"],"effects":{"planChild":true,"contact":6,"stats":{"happiness":5,"stress":3}}},
      {"label":"둘의 일상을 이어가기","detail":"지금의 가족 형태와 일상을 유지해요.","effects":{"contact":3,"stats":{"stress":-5}}},
      {"label":"다음 기회에 이야기하기","detail":"지금은 준비할 시간이 더 필요해요.","effects":{"stats":{"stress":-3}}}
    ]},
    {"id":"childCare","category":"family","weight":1.6,"repeat":36,"when":{"hasYoungChild":true},"context":"child","title":"일정을 바꿔야 하는 아침","description":"{subject} 아파서 오늘은 집에서 쉬어야 해요. 이미 잡힌 일정이 있어 누가 곁에 있을지 정해야 해요.","choices":[
      {"label":"직접 곁에서 돌보기","detail":"다른 일정을 미루고 아이와 함께 있어요.","tags":["care"],"effects":{"contact":12,"stats":{"energy":-10,"happiness":3}}},
      {"label":"가족에게 도움을 요청하기","detail":"돌봄을 나누고 다음 일정을 정해요.","tags":["network","care"],"effects":{"family":4,"contact":5,"stats":{"stress":-5}}},
      {"label":"유료 돌봄 알아보기","detail":"필요한 서비스를 찾아 예약해요.","cost":96000,"tags":["strategy"],"effects":{"contact":4,"stats":{"stress":-4,"energy":4}}}
    ]},
    {"id":"rentNotice","category":"money","weight":1.25,"repeat":34,"when":{"renting":true},"title":"다음 임대차 계약","description":"집 계약을 갱신할 때가 다가와요. 주변 시세를 살피고 계약 조건을 확인할 수 있어요.","choices":[
      {"label":"주변 매물과 계약 조건 비교하기","detail":"비슷한 조건을 찾아 월세를 조정해요.","tags":["strategy","study"],"effects":{"rentDiscount":true,"stats":{"stress":2}}},
      {"label":"안정적인 조건으로 유지하기","detail":"이사 비용과 시간을 아껴요.","effects":{"stats":{"stress":-3,"energy":3}}}
    ]},
    {"id":"neighborhood","category":"society","weight":1.16,"repeat":42,"when":{"adult":true},"title":"우리 동네의 작은 공청회","description":"주민센터에서 도서관과 버스 노선 의견을 받아요. 자주 쓰는 시설에 대해 말할 수 있어요.","choices":[
      {"label":"대중교통이 필요한 곳 제안하기","detail":"동네 교통과 지역 활동에 관심을 가져요.","tags":["network","strategy"],"effects":{"policy":"transit","civic":5,"stats":{"social":3}}},
      {"label":"돌봄과 문화 시설 이야기하기","detail":"이웃의 생활을 듣고 의견을 나눠요.","tags":["care"],"effects":{"policy":"culture","civic":5,"stats":{"social":4,"happiness":3}}},
      {"label":"자료만 받아 보기","detail":"동네 소식을 기록해 둬요.","effects":{"civic":1}}
    ]},
    {"id":"holiday","category":"family","weight":1.4,"repeat":36,"when":{"adult":true,"months":[1,2,9,10]},"title":"명절 연휴가 다가와요","description":"오랜만에 가족과 일정을 맞출 수 있어요. 귀성길을 알아보거나, 각자 쉬면서 안부를 나눌 수 있어요.","choices":[
      {"label":"가족이 있는 곳에 다녀오기","detail":"함께 식탁을 차리고 오랜 이야기를 나눠요.","cost":81000,"tags":["care","network"],"effects":{"family":10,"stats":{"happiness":7,"energy":-5}}},
      {"label":"동네에서 연휴 보내기","detail":"밀린 휴식을 충분히 챙겨요.","effects":{"stats":{"stress":-10,"energy":11,"happiness":3}}},
      {"label":"전화로 안부를 물으며 근황 나누기","detail":"자주 보지 못한 사람에게 연락해요.","tags":["care"],"effects":{"family":4,"stats":{"happiness":3,"social":2}}}
    ]},
    {"id":"election","category":"society","auto":"election","when":{"fullMin":18},"title":"투표 안내를 받았어요","description":"이번 달은 {election}가 열려요. 관심 있는 생활 의제를 살핀 뒤 투표할 수 있어요.","choices":[
      {"label":"교통·지역 인프라를 살펴 투표하기","detail":"주거지의 교통 의제에 관심을 표현해요.","tags":["strategy"],"effects":{"vote":true,"policy":"transit","civic":5}},
      {"label":"생활비·돌봄 공약을 살펴 투표하기","detail":"지역사회와 가족의 돌봄 의제를 살펴요.","tags":["care"],"effects":{"vote":true,"policy":"care","civic":5}},
      {"label":"이번에는 참여하지 않기","detail":"투표 참여 기록을 남기지 않아요.","effects":{}}
    ]},
    {"id":"burnout","category":"health","auto":true,"repeat":26,"lead":true,"when":{"statMin":{"stress":74},"ageMin":15},"title":"몸이 보내는 신호","description":"아침에 일어날 때마다 몸이 무겁고 쉬는 날에도 생각이 많아요. 이번 달 일정을 조정할 수 있어요.","memory":true,"choices":[
      {"label":"쉬는 일정을 먼저 잡기","detail":"잠과 식사를 챙기며 일을 줄여요.","effects":{"stats":{"stress":-20,"health":5,"energy":14}}},
      {"label":"믿는 사람에게 털어놓기","detail":"상황을 알리고 함께 방법을 찾아요.","tags":["care","conflict"],"effects":{"family":6,"stats":{"stress":-15,"happiness":5}}},
      {"label":"이번 일정을 마친 뒤 쉬기","detail":"해야 할 일은 끝나지만 몸에 부담이 남아요.","effects":{"skills":{"study":3},"stats":{"stress":-3,"health":-5}}}
    ]},
    {"id":"weekendPause","category":"health","weight":2.25,"repeat":12,"lead":true,"when":{"adult":true,"statMax":{"happiness":43}},"title":"주말까지 무기력한 날","description":"쉬는 날인데도 뭘 하고 싶은지 떠오르지 않아요. 이번 주말은 시간을 조금 다르게 써 볼 수 있어요.","choices":[
      {"label":"가까운 하천길 걷기","detail":"집 근처를 한 바퀴 걸으면서 생각을 정리해요.","tags":["handsOn"],"effects":{"stats":{"health":3,"happiness":7,"stress":-5}}},
      {"label":"가족에게 전화해 얘기하기","detail":"요즘 어떻게 지내는지 솔직하게 말해요.","tags":["care"],"effects":{"family":5,"stats":{"happiness":5,"social":3,"stress":-4}}},
      {"label":"조용히 집에서 쉬기","detail":"바빴던 일상을 잠깐 멈추고 잠을 챙겨요.","effects":{"stats":{"happiness":4,"energy":8}}}
    ]},
    {"id":"oldFriend","category":"friend","when":{"adult":true,"hasFriends":true,"ageMin":28},"context":"friend","weight":1.3,"repeat":68,"memory":true,"title":"오랜만에 온 연락","description":"한동안 못 만났던 {person}에게서 안부 메시지가 왔어요. 평일 저녁에 시간이 나는지 묻네요.","choices":[
      {"label":"시간을 내어 만나기","detail":"가까운 식당에 앉아 못다 한 이야기를 나눠요.","cost":32000,"tags":["care","network"],"effects":{"contact":19,"stats":{"happiness":7,"stress":-4}}},
      {"label":"길게 답장을 보내기","detail":"그동안 있었던 일을 차분히 알려줘요.","tags":["care"],"effects":{"contact":10,"stats":{"happiness":3}}},
      {"label":"안부만 짧게 보내기","detail":"바쁜 일상이 조금 더 이어져요.","effects":{"contact":2}}
    ]},
    {"id":"midlife","category":"growth","auto":true,"when":{"ageMin":40},"memory":true,"title":"지금부터의 절반","description":"오래 해 온 일도, 잊고 있던 취미도 있어요. 앞으로 몇 년을 어디에 쓰고 싶은지 생각해요.","choices":[
      {"label":"잊었던 취미 다시 시작하기","detail":"일상을 채울 즐거움을 찾아요.","tags":["creative","change"],"effects":{"stats":{"happiness":12,"stress":-8},"identityPractice":true}},
      {"label":"다음 직업의 가능성 열기","detail":"학습과 직무 기술에 시간을 더 써요.","tags":["study","strategy"],"effects":{"skills":{"study":7,"logic":7},"stats":{"stress":3}}},
      {"label":"곁에 있는 사람들과 지내기","detail":"일정보다 관계를 먼저 돌아봐요.","tags":["care"],"effects":{"family":9,"stats":{"happiness":8,"social":4}}}
    ]},
    {"id":"elderParent","category":"family","when":{"ageMin":37,"parentAlive":true},"context":"parent","repeat":60,"weight":1.25,"memory":true,"title":"부모님의 병원 가는 날","description":"{subject} 요즘 병원에 혼자 오가는 길이 힘들어졌다고 해요. 다음 진료에 맞춰 누구와 갈지 이야기해요.","choices":[
      {"label":"정기적으로 찾아뵙기","detail":"이동 시간과 에너지를 써서 곁을 지켜요.","tags":["care"],"effects":{"contact":15,"stats":{"happiness":4,"energy":-8}}},
      {"label":"동네 돌봄 서비스를 알아보기","detail":"가족이 오래 지속할 수 있는 방법을 찾아요.","tags":["strategy","network"],"effects":{"contact":8,"civic":3,"stats":{"stress":-4}}},
      {"label":"가족과 일정을 나누기","detail":"혼자 감당하지 않고 함께 챙겨요.","tags":["care"],"effects":{"family":5,"stats":{"stress":-3}}}
    ]},
    {"id":"healthReview","category":"health","when":{"fullMin":40,"months":[4,10,11]},"repeat":50,"weight":1.35,"title":"건강검진 안내문","description":"검진 안내가 도착했어요. 꾸준히 관리할 방법을 정하는 기회예요.","choices":[
      {"label":"일정과 검진을 예약하기","detail":"생활습관을 돌아보고 필요한 상담을 받아요.","cost":18000,"tags":["routine"],"effects":{"stats":{"health":9,"stress":-4}}},
      {"label":"운동과 수면 시간을 새로 잡기","detail":"오늘부터 지킬 수 있는 일정을 적어 봐요.","tags":["handsOn"],"effects":{"stats":{"health":5,"stress":-5,"energy":8}}}
    ]},
    {"id":"retiring","category":"retire","auto":true,"when":{"fullMin":60,"retired":false,"notEnrolled":true},"memory":true,"title":"오래 일한 자리의 끝","description":"앞으로의 생활비와 하루의 시간을 함께 생각하게 됐어요. 은퇴할지 일을 조금 더 이어갈지 정해요.","choices":[
      {"label":"일터를 떠나 은퇴하기","detail":"지금 일의 수입은 끝나고 은퇴 생활이 시작돼요.","effects":{"retire":true,"stats":{"happiness":8,"stress":-15,"energy":9}}},
      {"label":"지금 하는 일을 이어가기","detail":"직업과 소득을 유지해요. 진로 메뉴에서 나중에 은퇴할 수 있어요.","effects":{"stats":{"stress":3,"energy":-3}}},
      {"label":"일의 양을 줄여 독립하기","detail":"가능한 일만 맡으며 속도를 조절해요.","tags":["change"],"effects":{"quit":"freelance","stats":{"stress":-7,"happiness":4}}}
    ]},
    {"id":"grownChild","category":"family","auto":true,"repeat":20,"when":{"grownChild":true},"context":"grownChild","memory":true,"title":"집을 나서는 자녀","description":"{subject} 직장이나 학교에 다니기 편한 곳에 방을 구했어요. 주말에 박스를 옮긴 뒤 같이 저녁을 먹기로 해요.","choices":[
      {"label":"이사하는 날 함께 가기","detail":"박스를 들고 첫 저녁을 함께 먹어요.","tags":["care"],"effects":{"launchChild":true,"contact":13,"stats":{"happiness":5,"energy":-5}}},
      {"label":"살림에 보태 주기","detail":"새 출발을 위한 돈을 건네요.","cost":850000,"tags":["care"],"effects":{"launchChild":true,"contact":17,"stats":{"happiness":7}}},
      {"label":"집에 돌아올 때까지 기다리기","detail":"스스로 선택해 나가는 시간을 존중해요.","effects":{"launchChild":true,"contact":4}}
    ]},
    {"id":"grandchild","category":"family","auto":true,"repeat":36,"when":{"grandchildReady":true},"context":"grandchildParent","memory":true,"title":"손주 소식을 들은 날","description":"{subject} 아이가 태어났다고 먼저 연락해요. 가족이 편할 때 처음 만나러 갈 수 있어요.","choices":[
      {"label":"손주를 만나 이야기 들려주기","detail":"세대를 잇는 첫 기억을 만들어요.","tags":["care"],"effects":{"grandchild":true,"contact":11,"stats":{"happiness":12}}},
      {"label":"필요한 돌봄을 함께 계획하기","detail":"가족의 생활 방식에 맞춰 도움을 나눠요.","tags":["care","strategy"],"effects":{"grandchild":true,"contact":9,"stats":{"happiness":8,"energy":-4}}}
    ]},
    {"id":"retireHobby","category":"retire","weight":1.55,"repeat":49,"when":{"retired":true},"title":"시간표가 바뀐 아침","description":"일하던 시간에 이제 내가 하고 싶은 일을 고를 수 있어요. 동네에 새로 열린 수업과 모임이 있어요.","memory":true,"choices":[
      {"label":"동네 문화 수업 다니기","detail":"오래 좋아했던 것을 사람들과 배워요.","cost":39000,"tags":["creative","network"],"effects":{"identityPractice":true,"meet":"friend","stats":{"happiness":10,"social":5}}},
      {"label":"천천히 걷는 모임 시작하기","detail":"가까운 길을 정해 정기적으로 걸어요.","tags":["handsOn"],"effects":{"stats":{"health":7,"happiness":5,"social":6}}},
      {"label":"집에서 오래된 사진 정리하기","detail":"가족에게 건넬 사진들을 골라요.","tags":["creative","care"],"effects":{"family":7,"stats":{"happiness":7,"stress":-4}}}
    ]},
    {"id":"legacy","category":"retire","auto":true,"when":{"fullMin":75},"title":"남겨 두고 싶은 장면","description":"한동안 펼치지 않았던 사진을 골랐어요. 그날의 나를 떠올리면 무엇이 먼저 생각나나요?","memory":true,"choices":[
      {"label":"소중한 사람에게 편지 쓰기","detail":"고마웠던 시간을 글로 남겨요.","tags":["care","creative"],"effects":{"family":8,"stats":{"happiness":10}}},
      {"label":"살아온 동네에 다시 가 보기","detail":"변한 풍경 속에서 아는 자리를 찾아요.","cost":75000,"tags":["change"],"effects":{"stats":{"happiness":10,"stress":-7}}},
      {"label":"나만의 앨범을 완성하기","detail":"그때의 마음을 사진 곁에 적어요.","tags":["creative"],"effects":{"stats":{"happiness":9,"stress":-5}}}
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
