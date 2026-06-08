const dbLC = [
    // ==========================================
    // ■ PART 1 : 인물 및 사물/배경 중심 (1~5번)
    // ==========================================
    {
        q: "Part 1: 사진 속 남자의 행동을 가장 잘 묘사한 것을 고르세요.",
        options: [
            "(A) He is adjusting a computer monitor.", 
            "(B) He is typing on a keyboard.", 
            "(C) He is organizing papers in a cabinet.", 
            "(D) He is staring at a blank wall."
        ],
        Answer: "A", answer: "A",
        translation: `화자는 사진 속 남자의 행동을 어떻게 묘사하는가?\n(A) 그가 컴퓨터 모니터를 조절하고 있다.\n(B) 그가 키보드로 타이핑을 하고 있다.\n(C) 그가 캐비닛의 서류들을 정리하고 있다.\n(D) 그가 빈 벽을 응시하고 있다.`,
        explanation: `<strong>[사무실 배경 1인 사진 - 인물 동작 중심]</strong>\n\n남자가 모니터 가장자리를 양손으로 잡고 화면 각도를 비틀며 맞추는 역동적인 동작이 사진의 핵심 단서입니다. "He is adjusting a computer monitor"라고 하였습니다. 이를 통해 남자가 모니터 위치를 수정하는 사무실 작업 분주함 속에 있음을 알 수 있습니다. 따라서 정답은 <strong>(A) adjusting</strong>입니다.\n\n(B) 키보드를 치는 손동작은 없으므로 오답입니다.\n(C) 캐비닛이나 서류 뭉치는 배경에 보이지 않으므로 오답입니다.`,
        vocab: [
            { w: "adjust", m: "조절하다, 맞추다" }, 
            { w: "monitor", m: "모니터, 화면" },
            { w: "organize", m: "정리하다, 조직하다" }
        ],
        difficulty_text: "하", stars: 1,
        rates: [72.5, 12.1, 8.4, 7.0]
    },
    {
        q: "Part 1: 사진 속 두 사람의 상황을 가장 잘 묘사한 것을 고르세요.",
        options: [
            "(A) They are shaking hands across a table.", 
            "(B) They are reviewing a document together.", 
            "(C) One of them is pointing at a projector screen.", 
            "(D) They are exiting a conference room."
        ],
        Answer: "B", answer: "B",
        translation: `사진 속 두 사람의 상황을 가장 잘 묘사한 것은?\n(A) 그들이 테이블을 사이에 두고 악수를 하고 있다.\n(B) 그들이 서류를 함께 검토하고 있다.\n(C) 그들 중 한 명이 프로젝터 스크린을 가리키고 있다.\n(D) 그들이 회의실을 나가고 있다.`,
        explanation: `<strong>[사무실 2인 사진 - 시선 및 공통 행동]</strong>\n\n두 명의 인물이 나란히 회의 테이블에 앉아 중앙에 놓인 인쇄물 서류를 집중해서 쳐다보고 있습니다. "They are reviewing a document together"라며 공통의 동작 상태를 정확하게 포착했습니다. 서류를 들여다보거나 읽는 행위를 대변하는 'reviewing'이 쓰였으므로 정답은 <strong>(B)</strong>입니다.\n\n(A) 손을 맞잡는 동작이 없으므로 오답입니다.\n(C) 시선이 정면 스크린이 아닌 테이블 위 바닥을 향하므로 오답입니다.`,
        vocab: [
            { w: "review", m: "검토하다, 복습하다" }, 
            { w: "document", m: "서류, 문서" },
            { w: "shake hands", m: "악수하다" }
        ],
        difficulty_text: "하", stars: 1,
        rates: [8.5, 81.2, 5.3, 5.0]
    },
    {
        q: "Part 1: 야외 카페의 풍경을 가장 잘 묘사한 것을 고르세요.",
        options: [
            "(A) Some bicycles are parked along a railing.", 
            "(B) Patrons are dining inside a restaurant.", 
            "(C) An awning shaded an outdoor seating area.", 
            "(D) Tables are being cleared by a waiter."
        ],
        Answer: "C", answer: "C",
        translation: `야외 공간의 풍경을 가장 잘 묘사한 것은?\n(A) 몇 대의 자전거가 난간을 따라 주차되어 있다.\n(B) 고객들이 식당 안에서 식사를 하고 있다.\n(C) 차양이 야외 좌석 구역에 그늘을 드리우고 있다.\n(D) 웨이터가 테이블을 치우고 있는 중이다.`,
        explanation: `<strong>[야외 매장 사진 - 사물 상태 및 배경]</strong>\n\n실전 시험에서 자주 출현하는 고난도 단어인 'awning(차양, 천막)'과 'shaded (~에 그늘을 드리우다)'의 결합을 묻는 문제입니다. 카페 야외 테라스 위로 펼쳐진 천막이 좌석에 그늘을 만들고 있는 풍경 묘사입니다. 따라서 정답은 <strong>(C)</strong>입니다.\n\n(B) 사람들은 식당 안(inside)이 아닌 야외에 있으므로 오답입니다.\n(D) 'being cleared(치워지는 중)'라는 동작은 사진 속에서 웨이터가 움직이고 있어야 하므로 오답입니다.`,
        vocab: [
            { w: "awning", m: "차양, 천막" }, 
            { w: "shade", m: "그늘을 드리우다" },
            { w: "patron", m: "고객, 단골손님" }
        ],
        difficulty_text: "상", stars: 3,
        rates: [14.1, 15.3, 59.8, 10.8]
    },
    {
        q: "Part 1: 식료품점 내부 상황을 가장 잘 묘사한 것을 고르세요.",
        options: [
            "(A) Items have been arranged on shelves.", 
            "(B) A cashier is checking out a customer.", 
            "(C) Produce is being loaded onto a delivery truck.", 
            "(D) The store is closed for renovation."
        ],
        Answer: "A", answer: "A",
        translation: `식료품점 내부 상황을 가장 잘 묘사한 것은?\n(A) 물품들이 선반 위에 배열되어 있다.\n(B) 계산원이 고객의 계산을 도와주고 있다.\n(C) 농산물이 배달 트럭에 실리고 있는 중이다.\n(D) 상점이 수리를 위해 문을 닫았다.`,
        explanation: `<strong>[마트 내부 사진 - 사물 진열 상태]</strong>\n\n사람이 없거나 중요하지 않은 사진에서 현재완료 수동태(have been arranged)를 사용해 선반 위 진열 상태를 완벽히 묘사한 <strong>(A)</strong>가 정답입니다. 물건들이 흐트러짐 없이 정렬된 상태를 포착했습니다.\n\n(B) 계산대나 결제 중인 인물이 묘사되지 않았으므로 오답입니다.\n(C) 'being loaded(실리는 중)'는 사람이 상자를 트럭에 집어던지거나 싣고 있는 역동적 동작이 있어야 하므로 오답입니다.`,
        vocab: [
            { w: "arrange", m: "배열하다, 정리하다" }, 
            { w: "shelf", m: "선반 (복수형: shelves)" },
            { w: "produce", m: "농산물, 청과물 (명사)" }
        ],
        difficulty_text: "중", stars: 2,
        rates: [76.4, 10.2, 8.5, 4.9]
    },
    {
        q: "Part 1: 작업 현장의 모습을 가장 잘 묘사한 것을 고르세요.",
        options: [
            "(A) Workers are putting on safety helmets.", 
            "(B) Materials are stacked in a storage area.", 
            "(C) Heavy machinery is blocking a driveway.", 
            "(D) A ladder is leaning against a tree."
        ],
        Answer: "B", answer: "B",
        translation: `현장의 모습을 가장 잘 묘사한 것은?\n(A) 인부들이 안전모를 착용하고 있는 중이다.\n(B) 자재들이 보관 구역에 쌓여 있다.\n(C) 중장비가 진입로를 막고 있다.\n(D) 사다리가 나무에 기대어 있다.`,
        explanation: `<strong>[공사 현장/창고 사진 - 상태 vs 동작 구별]</strong>\n\n(A)의 'putting on'은 모자를 머리에 쓰는 '동작'이 진행 중이어야 하므로 이미 머리에 쓰고 일하는 상태라면 오답 처리되는 단골 함정입니다. 대신 야외 창고 바닥에 건축 자재들이 차곡차곡 쌓여 있는 상태를 뜻하는 "Materials are stacked"인 <strong>(B)</strong>가 정확한 정답입니다.`,
        vocab: [
            { w: "put on", m: "~을 착용하다 (동작 진행)" }, 
            { w: "stack", m: "포개다, 쌓다, 더미" },
            { w: "material", m: "자재, 재료" }
        ],
        difficulty_text: "중", stars: 2,
        rates: [18.4, 62.5, 10.2, 8.9]
    },

    {
        q: "Part 2: When will the quarterly budget report be finalized?",
        options: [
            "(A) In the conference room.", 
            "(B) By the end of this week, hopefully.", 
            "(C) Yes, I checked the numbers."
        ],
        Answer: "B", answer: "B",
        translation: `분기별 예산 보고서는 언제 최종 확정되나요?\n(A) 대회의실에서요.\n(B) 바라건대 이번 주 말까지는요.\n(C) 네, 제가 수치를 확인했어요.`,
        explanation: `<strong>[의문사 의문문 - When]</strong>\n\n시점이나 기한을 묻는 'When' 의문문이므로 시점 부사구가 나와야 합니다. 화자가 "By the end of this week, hopefully"라고 답변하여 이번 주 말이라는 명확한 기한 조항을 제시하고 있으므로 정답은 <strong>(B)</strong>입니다.\n\n(A) 장소를 나타내는 'In the~' 구문은 Where 의문문에 대한 오답 함정입니다.\n(C) When 의문문에는 Yes/No로 시작하는 직접 답변이 올 수 없으므로 오답입니다.`,
        vocab: [
            { w: "quarterly", m: "분기별의, 연 4회의" }, 
            { w: "finalize", m: "마무리 짓다, 확정하다" },
            { w: "budget", m: "예산" }
        ],
        difficulty_text: "하", stars: 1,
        rates: [14.2, 68.9, 16.9, 0.0]
    },
    {
        q: "Part 2: Why hasn't the marketing campaign launched yet?",
        options: [
            "(A) Because we are waiting for executive approval.", 
            "(B) At the design studio downstairs.", 
            "(C) To increase our international sales."
        ],
        Answer: "A", answer: "A",
        translation: `마케팅 캠페인이 왜 아직 시작되지 않았나요?\n(A) 임원진의 승인을 기다리고 있기 때문입니다.\n(B) 아래층 디자인 스튜디오에서요.\n(C) 해외 매출을 늘리기 위해서요.`,
        explanation: `<strong>[의문사 의문문 - Why]</strong>\n\n프로젝트나 마케팅이 지연되는 이유를 묻는 단골 유형입니다. 여자가 "Because we are waiting for executive approval"라고 말하며 아직 경영진의 결재(approval)가 나지 않아 홀딩되었다는 구체적 지연 원인을 설명하므로 정답은 <strong>(A)</strong>입니다.\n\n(B) 장소를 나타내는 'At the~'는 Where 의문문의 함정입니다.\n(C) 'To increase~'는 목적을 나타내므로, 캠페인을 시행하려는 궁극적 이유(목적)라면 정답이 될 수 있으나 '아직 시작하지 못한 이유'에는 어긋납니다.`,
        vocab: [
            { w: "launch", m: "출시하다, 착수하다" }, 
            { w: "executive", m: "임원의, 경영진의" },
            { w: "approval", m: "승인, 인가" }
        ],
        difficulty_text: "하", stars: 1,
        rates: [65.2, 18.3, 16.5, 0.0]
    },
    {
        q: "Part 2: Who is responsible for organizing the retirement party?",
        options: [
            "(A) I think Sarah from HR is handling it.", 
            "(B) No, it was very affordable.", 
            "(C) Yesterday afternoon."
        ],
        Answer: "A", answer: "A",
        translation: `은퇴 파티 기획 책임자가 누구인가요?\n(A) 인사과의 Sarah가 담당하고 있는 것 같아요.\n(B) 아니요, 매우 저렴했어요.\n(C) 어제 오후에 했습니다.`,
        explanation: `<strong>[의문사 의문문 - Who]</strong>\n\n행사의 기획 및 총괄 담당자(Who is responsible)를 조회하는 대화입니다. 이에 대해 "I think Sarah from HR is handling it"이라며 특정 부서의 인물명('Sarah')을 명확히 대답한 <strong>(A)</strong>가 확실한 정답입니다.\n\n(B) 'Who' 질문에는 Yes/No 수락 거절이 원칙적으로 올 수 없어 소거해야 합니다.\n(C) 시점을 뜻하는 대답은 'When' 의문문에 대한 대응입니다.`,
        vocab: [
            { w: "responsible", m: "~에 책임이 있는, 담당하는" }, 
            { w: "retirement", m: "은퇴, 퇴직" },
            { w: "HR (Human Resources)", m: "인사과, 인사 부서" }
        ],
        difficulty_text: "하", stars: 1,
        rates: [79.4, 11.2, 9.4, 0.0]
    },
    {
        q: "Part 2: We should probably test the sound system before the presentation starts.",
        options: [
            "(A) He presented a great idea.", 
            "(B) The technician already did that.", 
            "(C) Volume controls are on the side."
        ],
        Answer: "B", answer: "B",
        translation: `발표 시작 전에 오디오 시스템을 테스트해보는 게 좋겠어요.\n(A) 그는 훌륭한 아이디어를 발표했습니다.\n(B) 기술자가 이미 완료했습니다.\n(C) 볼륨 조절 장치는 측면에 있습니다.`,
        explanation: `<strong>[비의문문 - 평서문 제안]</strong>\n\n의문문이 아닌 평서문 제안입니다. "~해야겠다"라는 상대방의 행동 촉구 의견에 대해 "The technician already did that(이미 조치가 완료되었다)"라고 답하는 실전 최다 빈출 반전 반응 패턴입니다. 따라서 정답은 <strong>(B)</strong>입니다.\n\n(A) 질문의 'presentation' 명사 발음을 'presented' 동사로 변형하여 낚는 전형적인 파트 2 발음 유사성 오답 함정입니다.`,
        vocab: [
            { w: "probably", m: "아마도, 대개" }, 
            { w: "technician", m: "기술자, 기사" },
            { w: "sound system", m: "음향/오디오 장비" }
        ],
        difficulty_text: "중", stars: 2,
        rates: [11.2, 72.4, 16.4, 0.0]
    },
    {
        q: "Part 2: Could you help me move these boxes to the warehouse, or are you too busy?",
        options: [
            "(A) The storage unit is full.", 
            "(B) I have a client meeting in five minutes.", 
            "(C) Yes, it's a dynamic moving company."
        ],
        Answer: "B", answer: "B",
        translation: `이 상자들을 창고로 옮기는 것을 도와주실 수 있나요, 아니면 너무 바쁘신가요?\n(A) 보관고가 가득 찼습니다.\n(B) 5분 후에 고객 미팅이 있습니다.\n(C) 네, 역동적인 이삿짐 회사입니다.`,
        explanation: `<strong>[기타 의문문 - 선택/부탁 의문문]</strong>\n\n도와줄 수 있냐는 요청(A)과 바쁘냐는 상황 질문(B) 중 하나를 선택하는 맥락입니다. 질문에 대해 "I have a client meeting in five minutes"라고 말하며 5분 뒤 미팅 일정이 있어 직접 도와줄 수 없음을 에둘러 표명하는 '우회적 거절' 패턴입니다. 정답률이 낮게 집계되는 까다로운 유형이므로 정답은 <strong>(B)</strong>입니다.`,
        vocab: [
            { w: "warehouse", m: "창고, 보관소" }, 
            { w: "moving company", m: "이삿짐 회사" },
            { w: "client", m: "의뢰인, 고객" }
        ],
        difficulty_text: "상", stars: 3,
        rates: [11.5, 73.6, 14.9, 0.0]
    },
    {
        q: "Part 3: What problem are the speakers discussing?",
        options: [
            "(A) A software program is malfunctioning.", 
            "(B) A shipment of office supplies is late.", 
            "(C) A client canceled an important contract.", 
            "(D) A budget proposal was rejected."
        ],
        Answer: "A", answer: "A",
        translation: `화자들은 어떤 문제점에 대해 논의하고 있는가?\n(A) 소프트웨어 프로그램이 오작동하고 있다.\n(B) 사무용품 배송이 지연되고 있다.\n(C) 고객이 중요한 계약을 취소했다.\n(D) 예산안이 거절되었다.`,
        explanation: `<strong>[대화 초반부 - 문제점 파악]</strong>\n여자가 "My accounting database keeps freezing whenever I try to generate a report"라고 불편을 토로합니다. 시스템이 멈추고 에러가 나는 상황을 지칭하는 'software program is malfunctioning'이 정답입니다. 정답은 <strong>(A)</strong>입니다.`,
        vocab: [{ w: "malfunction", m: "오작동하다" }, { w: "shipment", m: "배송" }, { w: "freeze", m: "(시스템이) 멈추다" }],
        difficulty_text: "중", stars: 2,
        rates: [63.9, 15.3, 7.9, 10.7]
    },
    {
        q: "Part 3: What does the woman mention about the upcoming conference?",
        options: [
            "(A) It has been rescheduled for next month.", 
            "(B) The registration fee is fully waived.", 
            "(C) Keynote speakers have not been selected yet.", 
            "(D) The venue has changed to a larger hall."
        ],
        Answer: "D", answer: "D",
        translation: `여자는 다가오는 컨퍼런스에 대해 무엇을 언급하는가?\n(A) 다음 달로 일정이 변경되었다.\n(B) 등록비가 전액 면제된다.\n(C) 기조 연설자가 아직 선정되지 않았다.\n(D) 장소가 더 큰 홀로 변경되었다.`,
        explanation: `<strong>[대화 중반부 - 세부 정보 변화]</strong>\n여자가 "Due to high demand, they moved our seminar from Room 102 to the Grand Ballroom"이라고 말합니다. 장소가 대형 홀로 바뀌었음을 뜻하므로 정답은 <strong>(D)</strong>입니다.`,
        vocab: [{ w: "upcoming", m: "다가오는" }, { w: "venue", m: "장소" }, { w: "demand", m: "수요" }],
        difficulty_text: "중", stars: 2,
        rates: [12.4, 10.5, 13.2, 63.9]
    },
    {
        q: "Part 3: What will the man most likely do next?",
        options: [
            "(A) Contact the IT department.", 
            "(B) Print out updated itineraries.", 
            "(C) Speak with the branch manager.", 
            "(D) Confirm a hotel reservation."
        ],
        Answer: "C", answer: "C",
        translation: `남자는 다음에 무엇을 할 것으로 보이는가?\n(A) IT 부서에 연락한다.\n(B) 업데이트된 여정표를 출력한다.\n(C) 지점장과 대화한다.\n(D) 호텔 예약을 확인한다.`,
        explanation: `<strong>[대화 후반부 - 향후 행동 유추]</strong>\n남자의 마지막 대사 "I'll go down to Mr. Kim's office right away to get his final approval"에서 관리자급 인물(지점장)과 면담할 것임을 암시하므로 정답은 <strong>(C)</strong>입니다.`,
        vocab: [{ w: "likely", m: "아마도" }, { w: "itinerary", m: "일정표" }, { w: "branch", m: "지점" }],
        difficulty_text: "중", stars: 2,
        rates: [15.2, 11.4, 61.5, 11.9]
    },
    {
        q: "Part 3: 여자가 \"Our budget is extremely tight this quarter\"라고 말한 의도는 무엇인가요?",
        options: [
            "(A) To request an advance payment.", 
            "(B) To object to an expensive proposal.", 
            "(C) To praise the team's saving efforts.", 
            "(D) To postpone a financial audit."
        ],
        Answer: "B", answer: "B",
        translation: `여자가 "이번 분기 예산이 극도로 타이트하다"고 말한 의도는?\n(A) 선금을 요청하기 위해\n(B) 비용이 많이 드는 제안에 반대하기 위해\n(C) 팀의 절약 노력을 칭찬하기 위해\n(D) 회계 감사를 연기하기 위해`,
        explanation: `<strong>[의도 파악 유형]</strong>\n예산이 타이트하다는 말은 상대방의 지출 제안을 거절하거나 반대(object to)하려는 의도입니다. 정답은 <strong>(B)</strong>입니다.`,
        vocab: [{ w: "extremely", m: "극도로" }, { w: "object", m: "반대하다" }, { w: "quarter", m: "분기" }],
        difficulty_text: "상", stars: 3,
        rates: [10.2, 64.8, 12.1, 12.9]
    },
    {
        q: "Part 3: What does the man offer to provide?",
        options: [
            "(A) A discount code.", 
            "(B) A complimentary lunch.", 
            "(C) A list of local vendors.", 
            "(D) A ride to the airport."
        ],
        Answer: "C", answer: "C",
        translation: `남자는 무엇을 제공하겠다고 제안하는가?\n(A) 할인 코드\n(B) 무료 점심 식사\n(C) 지역 업체 명단\n(D) 공항까지 태워다 주기`,
        explanation: `<strong>[제안 의문문]</strong>\n남자가 업체 연락처 정보를 이메일로 보내주겠다고 제안했으므로 지역 업체 리스트인 <strong>(C)</strong>가 정답입니다.`,
        vocab: [{ w: "complimentary", m: "무료의" }, { w: "vendor", m: "업체" }, { w: "provide", m: "제공하다" }],
        difficulty_text: "중", stars: 2,
        rates: [12.1, 11.4, 65.4, 11.1]
    },

    {
        q: "Part 4: Where is the announcement most likely taking place?",
        options: [
            "(A) On an airplane.", 
            "(B) At a train station.", 
            "(C) Inside a department store.", 
            "(D) At a sports stadium."
        ],
        Answer: "B", answer: "B",
        translation: `안내 방송은 어디에서 진행되고 있는가?\n(A) 비행기 안에서\n(B) 기차역에서\n(C) 백화점 내부에서\n(D) 경기장에서`,
        explanation: `<strong>[장소 유추]</strong>\n안내 방송에서 플랫폼과 기차(train) 단서가 나오므로 기차역임을 알 수 있습니다. 정답은 <strong>(B)</strong>입니다.`,
        vocab: [{ w: "announcement", m: "안내 방송" }, { w: "passenger", m: "승객" }, { w: "platform", m: "승강장" }],
        difficulty_text: "하", stars: 1,
        rates: [9.1, 74.3, 10.2, 6.4]
    },
    {
        q: "Part 4: According to the speaker, why are some streets closed?",
        options: [
            "(A) For a community marathon.", 
            "(B) Because of emergency road repairs.", 
            "(C) To film a television commercial.", 
            "(D) For an outdoor music festival."
        ],
        Answer: "A", answer: "A",
        translation: `화자에 따르면, 일부 도로가 폐쇄된 이유는 무엇인가?\n(A) 지역 사회 마라톤 때문에\n(B) 긴급 도로 보수 작업 때문에\n(C) TV 광고를 촬영하기 위해\n(D) 야외 음악 축제를 위해`,
        explanation: `<strong>[원인 유추]</strong>\n달리기 대회(City Charity Race) 때문에 도로가 막혔다고 했으므로 marathon인 <strong>(A)</strong>가 정답입니다.`,
        vocab: [{ w: "closed", m: "폐쇄된" }, { w: "charity", m: "자선" }, { w: "marathon", m: "마라톤" }],
        difficulty_text: "중", stars: 2,
        rates: [54.2, 22.8, 11.5, 11.5]
    },
    {
        q: "Part 4: What are the listeners reminded to do?",
        options: [
            "(A) Submit their hours by Friday.", 
            "(B) Wear their identification badges.", 
            "(C) Keep all fire exits clear.", 
            "(D) Turn off electronics before leaving."
        ],
        Answer: "B", answer: "B",
        translation: `청중들이 당부받고 있는 사항은 무엇인가?\n(A) 금요일까지 근무 시간을 제출할 것\n(B) 신분증 배지를 착용할 것\n(C) 모든 비상구를 비워둘 것\n(D) 나가기 전 전자기기 전원을 끌 것`,
        explanation: `<strong>[안내/지시 사항]</strong>\n사내 ID 카드를 항상 착용(display)해야 한다고 했으므로 (B)가 정답입니다.`,
        vocab: [{ w: "remind", m: "상기시키다" }, { w: "badge", m: "배지" }, { w: "display", m: "보여주다" }],
        difficulty_text: "중", stars: 2,
        rates: [12.5, 61.2, 11.4, 14.9]
    },
    {
        q: "Part 4: Who most likely is the speaker?",
        options: [
            "(A) A tour guide.", 
            "(B) A museum curator.", 
            "(C) A hotel receptionist.", 
            "(D) A restaurant chef."
        ],
        Answer: "A", answer: "A",
        translation: `화자는 누구일 것으로 보이는가?\n(A) 여행 가이드\n(B) 박물관 큐레이터\n(C) 호텔 접수원\n(D) 레스토랑 요리사`,
        explanation: `<strong>[화자 유추]</strong>\n셔틀버스에서 유적지와 명소를 소개하고 있으므로 정답은 tour guide인 <strong>(A)</strong>입니다.`,
        vocab: [{ w: "board", m: "탑승하다" }, { w: "landmark", m: "명소" }, { w: "historic", m: "역사적인" }],
        difficulty_text: "하", stars: 1,
        rates: [78.5, 9.2, 7.1, 5.2]
    },
    {
        q: "Part 4: What does the speaker ask the listeners to do at the end?",
        options: [
            "(A) Sign a sign-up sheet.", 
            "(B) Fill out a feedback questionnaire.", 
            "(C) Collect their personal belongings.", 
            "(D) Form small groups for discussion."
        ],
        Answer: "B", answer: "B",
        translation: `화자는 시간 끝에 청중들에게 무엇을 하라고 요청하는가?\n(A) 참가 명단에 서명하기\n(B) 피드백 설문지 작성하기\n(C) 개인 소지품 챙기기\n(D) 토론을 위해 소그룹 만들기`,
        explanation: `<strong>[요청 사항 파악]</strong>\n책상 위의 평가서(evaluation form)를 작성해 달라고 했으므로 <strong>(B)</strong>가 정답입니다.`,
        vocab: [{ w: "questionnaire", m: "설문지" }, { w: "belongings", m: "소지품" }, { w: "evaluation", m: "평가" }],
        difficulty_text: "중", stars: 2,
        rates: [10.3, 63.9, 15.1, 10.7]
    }
];

const dbRC_All = [

    {
        q: "Part 5: Ms. Reynolds was promoted to regional manager because she handles client disputes ------- than her peers.",
        options: [
            "(A) efficient", 
            "(B) efficiently", 
            "(C) more efficiently", 
            "(D) efficiency"
        ],
        Answer: "C", answer: "C",
        translation: `Reynolds 씨는 동료들보다 고객 분쟁을 ------- 처리하기 때문에 지역 매니저로 승진했다.\n(A) 효율적인\n(B) 효율적으로\n(C) 더 효율적으로\n(D) 효율성`,
        explanation: `<strong>[문법 - 부사의 비교급 판별]</strong>\n\n빈칸 뒤에 비교 대상의 기준을 나타내는 접속사 <strong>than</strong>이 있으므로 빈칸은 비교급 자리입니다. 또한, 타동사 문장 구조에서 'handles(동사) + client disputes(목적어)' 뒤에 붙어 동사의 행위를 수식해야 하므로 부사가 와야 합니다. 따라서 부사 'efficiently'의 비교급인 <strong>(C) more efficiently</strong>가 정답입니다.`,
        vocab: [
            { w: "promote", m: "승진시키다" }, 
            { w: "dispute", m: "분쟁, 논쟁" },
            { w: "peer", m: "동료" }
        ],
        difficulty_text: "중", stars: 2,
        rates: [12.4, 18.5, 61.2, 7.9]
    },
    {
        q: "Part 5: The technical support team recommends making a backup copy of all data before ------- the new software update.",
        options: [
            "(A) install", 
            "(B) installed", 
            "(C) installing", 
            "(D) installation"
        ],
        Answer: "C", answer: "C",
        translation: `기술 지원 팀은 새 소프트웨어 업데이트를 ------- 하기 전에 모든 데이터의 백업 복사본을 만들어 둘 것을 권장한다.\n(A) 설치하다\n(B) 설치된\n(C) 설치하는 것\n(D) 설치`,
        explanation: `<strong>[문법 - 전치사 뒤 동명사 목적어]</strong>\n\n문맥상 'before'는 전치사 또는 접속사로 모두 쓰일 수 있습니다. 빈칸 뒤에 'the new software update'라는 명사 목적어가 직접 이어지고 있으므로, 목적어를 취할 수 있으면서 전치사 뒤에 올 수 있는 성분은 동명사입니다. 명사 (D) installation은 뒤에 목적어를 바로 가질 수 없으므로(of가 필요함) 오답입니다. 따라서 정답은 <strong>(C) installing</strong>입니다.`,
        vocab: [
            { w: "recommend", m: "권장하다, 추천하다" }, 
            { w: "backup copy", m: "백업 복사본" },
            { w: "installation", m: "설치" }
        ],
        difficulty_text: "중", stars: 2,
        rates: [11.2, 10.4, 69.5, 8.9]
    },
    {
        q: "Part 5: The contract terms state that all repairs must be completed within thirty days, ------- agreed otherwise in writing.",
        options: [
            "(A) unless", 
            "(B) although", 
            "(C) besides", 
            "(D) during"
        ],
        Answer: "A", answer: "A",
        translation: `계약 조건에 따르면, 서면으로 달리 합의되지 ------- 모든 수리는 30일 이내에 완료되어야 한다.\n(A) ~하지 않는 한\n(B) ~일지라도\n(C) ~외에도\n(D) ~동안에`,
        explanation: `<strong>[어휘/문법 - 조건 부사절 접속사의 축약 구조]</strong>\n\n빈칸 뒤에 'agreed otherwise(달리 합의되다)'라는 과거분사(p.p.) 형태가 이어지고 있습니다. 접속사 뒤에 '주어 + be동사'가 생략된 분사구문 형태를 취하면서 "서면으로 달리 합의되지 않는 한"이라는 자연스러운 예외 조건을 구성하는 접속사는 <strong>(A) unless</strong>(unless they are agreed otherwise...)입니다. 토익 정형화 패턴(unless otherwise p.p.)으로 기억해 두면 좋습니다.`,
        vocab: [
            { w: "state", m: "명시하다, 진술하다" }, 
            { w: "otherwise", m: "달리, 그렇지 않으면" },
            { w: "in writing", m: "서면으로" }
        ],
        difficulty_text: "상", stars: 3,
        rates: [58.7, 18.4, 11.2, 11.7]
    },
    {
        q: "Part 5: Employees who display exceptional ------- in their daily duties will be considered for the annual leadership award.",
        options: [
            "(A) initiative", 
            "(B) initially", 
            "(C) initiate", 
            "(D) initial"
        ],
        Answer: "A", answer: "A",
        translation: `일상 업무에서 뛰어난 -------을 보이는 직원들이 연례 리더십 상의 후보로 고려될 것이다.\n(A) 주도성, 솔선수범\n(B) 처음에\n(C) 시작하다\n(D) 처음의`,
        explanation: `<strong>[문법/어휘 - 품사 판별 및 단어 뜻]</strong>\n\n타동사 'display(보여주다/발휘하다)'의 목적어 자리이므로 빈칸에는 명사가 들어가야 합니다. 형태상 형운처럼 보이지만 'initiative'는 토익에서 가장 사랑하는 핵심 **명사(주도성, 솔선, 결단력)**입니다. 형용사 'exceptional'의 수식을 받는 명사 자리이므로 정답은 <strong>(A) initiative</strong>입니다.`,
        vocab: [
            { w: "exceptional", m: "뛰어난, 이례적인" }, 
            { w: "initiative", m: "주도성, 진취성, 계획" },
            { w: "consider", m: "고려하다" }
        ],
        difficulty_text: "상", stars: 3,
        rates: [62.4, 10.8, 11.5, 15.3]
    },
    {
        q: "Part 5: Due to a sudden mechanical failure at the main plant, production has been ------- suspended until further notice.",
        options: [
            "(A) highly", 
            "(B) temporary", 
            "(C) temporarily", 
            "(D) transparently"
        ],
        Answer: "C", answer: "C",
        translation: `본사 공장의 갑작스러운 기계 고장으로 인해, 추후 통지가 있을 때까지 생산이 ------- 중단되었다.\n(A) 매우, 높이\n(B) 일시적인\n(C) 일시적으로\n(D) 투명하게`,
        explanation: `<strong>[문법/어휘 - 동사 수식 부사 선택]</strong>\n\n현재완료 수동태 시제 구조인 'has been + p.p.(suspended)' 사이에 위치하여 과거분사(형용사 역할)인 'suspended(중단된)'를 수식해 주는 문맥상 알맞은 부사 자리입니다. 기계 결함으로 인해 "일시적으로" 중단되었다고 표현하는 것이 가장 자연스러우므로 정답은 <strong>(C) temporarily</strong>입니다.`,
        vocab: [
            { w: "mechanical failure", m: "기계적 결함, 고장" }, 
            { w: "suspend", m: "중단하다, 유예하다" },
            { w: "until further notice", m: "추후 통지가 있을 때까지" }
        ],
        difficulty_text: "하", stars: 1,
        rates: [8.4, 15.2, 71.3, 5.1]
    },
    {
        q: "Part 5: The legal department will review the modified lease agreement before it is ------- sent to the client.",
        options: [
            "(A) final", 
            "(B) finally", 
            "(C) finalize", 
            "(D) finality"
        ],
        Answer: "B", answer: "B",
        translation: `법무 부서는 수정된 임대 계약서가 고객에게 ------- 발송되기 전에 이를 검토할 것이다.\n(A) 최종적인\n(B) 마침내, 최종적으로\n(C) 마무리 짓다\n(D) 최종 상태`,
        explanation: `<strong>[문법 - 수동태 구문 사이의 부사 자리]</strong>\n\n'is(be동사) ------- sent(p.p.)'의 수동태 구문 사이에 들어갈 문장 성분을 고르는 문제입니다. 동사구를 수식하는 자리는 부사 영역이므로 문맥상 "최종적으로 발송되다"를 완성하는 <strong>(B) finally</strong>가 정답입니다.`,
        vocab: [
            { w: "modified", m: "수정된" }, 
            { w: "lease agreement", m: "임대 계약서" },
            { w: "legal department", m: "법무 부서" }
        ],
        difficulty_text: "하", stars: 1,
        rates: [11.5, 78.4, 5.2, 4.9]
    },

    {
        q: "Part 6: [지문 연동 문항]\n\nQuestions refer to the following email.\n\nTo: All Staff\nFrom: Facilities Management\nSubject: Elevator Maintenance Schedule\n\nPlease be advised that the main elevators in the North Tower will undergo scheduled safety inspections this Thursday. Consequently, these elevators will be out of service from 9:00 A.M. to 1:00 P.M. \n\nWe apologize for any inconvenience this may cause. During this period, employees are encouraged to use the freight elevator located near the loading dock. [빈칸 A] -------, you can utilize the stairs if you are traveling between lower floors. \n\nTechnicians from Apex Lift Solutions will be working diligently to complete the inspections promptly. We [빈칸 B] ------- your cooperation in maintaining a safe work environment.\n\n[빈칸 C] -------.\n\n\n**문맥상 [빈칸 A]에 들어갈 가장 알맞은 연결어는?**",
        options: ["(A) Furthermore", "(B) Alternatively", "(C) Therefore", "(D) However"],
        answer: "B", Answer: "B",
        translation: `[빈칸 A 관련 문맥 번역]\n이 기간 동안 직원들은 하역장 근처에 있는 화물 엘리베이터를 이용하시기 바랍니다. [빈칸 A] -------, 낮은 층 사이를 이동하는 경우 계단을 이용하실 수도 있습니다.\n(A) 게다가 (B) 그 대신에, 대안으로 (C) 그러므로 (D) 그러나`,
        explanation: `<strong>[Part 6 - 문맥에 맞는 부사 선택]</strong>\n\n빈칸 앞 문장에서는 대안으로 '화물 엘리베이터 이용'을 권장했고, 빈칸 뒤에서는 '계단 이용'이라는 또 다른 선택지를 제공하고 있습니다. 따라서 앞의 제안에 대한 또 다른 대안을 연결해 주는 부사인 <strong>(B) Alternatively</strong>가 흐름상 가장 적절합니다.`,
        vocab: [{ w: "undergo", m: "~을 거치다" }, { w: "out of service", m: "운행 중단된" }, { w: "freight elevator", m: "화물 엘리베이터" }],
        difficulty_text: "상", stars: 3, rates: [16.2, 54.9, 15.1, 13.8]
    },
    {
        q: "Part 6: [지문 연동 문항]\n\n(위 'Elevator Maintenance' 지문의 연동 문항입니다)\n\nWe [빈칸 B] ------- your cooperation in maintaining a safe work environment.\n\n\n**문맥상 [빈칸 B]에 들어갈 가장 알맞은 동사 형태는?**",
        options: ["(A) appreciate", "(B) appreciated", "(C) will appreciate", "(D) appreciation"],
        answer: "A", Answer: "A",
        translation: `[빈칸 B 관련 문맥 번역]\n안전한 근무 환경을 유지하기 위한 귀하의 협조에 [빈칸 B] ------- 드립니다.\n(A) 감사하다 (현재) (B) 감사했다 (과거) (C) 감사해할 것이다 (미래) (D) 감사 (명사)`,
        explanation: `<strong>[Part 6 - 시제 및 문장 구조 판별]</strong>\n\n문장의 주어 'We' 뒤에 동사가 필요한 자리입니다. 안내문이나 공지문에서 현재 협조를 해주고 있는 직원들에게 상시적인 사의를 표하는 구문이므로 현재 시제 동사인 <strong>(A) appreciate</strong>가 정답입니다.`,
        vocab: [{ w: "cooperation", m: "협조, 협력" }, { w: "diligently", m: "열심히" }, { w: "promptly", m: "신속하게" }],
        difficulty_text: "중", stars: 2, rates: [68.4, 12.1, 10.3, 9.2]
    },
    {
        q: "Part 6: [지문 연동 문항]\n\n(위 'Elevator Maintenance' 지문의 연동 문항입니다)\n\n[빈칸 C] -------. Thank you for your cooperation.\n\n\n**문맥상 [빈칸 C]에 들어갈 가장 알맞은 문장은?**",
        options: [
            "(A) Budget cuts have delayed the maintenance work.", 
            "(B) Thank you for making your reservations in advance.", 
            "(C) Updates will be posted on the employee portal if schedules change.", 
            "(D) The North Tower office space is currently available for lease."
        ],
        answer: "C", Answer: "C",
        translation: `[빈칸 C 문장 삽입 선택지]\n(A) 예산 삭감으로 정비가 지연되었습니다.\n(B) 미리 예약해 주셔서 감사합니다.\n(C) 일정이 변경될 경우 직원 포털에 업데이트 사항이 게시될 것입니다.\n(D) North Tower 사무실 공간은 현재 임대 가능합니다.`,
        explanation: `<strong>[Part 6 - 전체 맥락에 어울리는 문장 삽입]</strong>\n\n엘리베이터 정비 공지의 결론 부분입니다. 혹시 모를 정비 일정 변동 가능성에 대비하여 "일정이 바뀌면 직원 포털에 공지하겠다"고 추가 안내를 제공하는 <strong>(C)</strong>가 가장 자연스럽습니다.`,
        vocab: [{ w: "post", m: "게시하다" }, { w: "in advance", m: "미리, 사전에" }],
        difficulty_text: "상", stars: 3, rates: [11.2, 14.5, 60.4, 13.9]
    },

    {
        q: "Part 6: [지문 연동 문항]\n\nQuestions refer to the following notice.\n\nAttention All Employees,\n\nWe are pleased to announce that Oakridge Industries will be transitioning to a new digital payroll platform, effective next month. This modern system will allow you to access your monthly pay stubs, tax documents, and benefits information securely online. \n\nTo ensure a smooth transition, the HR department has scheduled several mandatory training sessions. [빈칸 D] ------- member of staff must attend one of these 30-minute briefings. \n\nDuring the session, you will receive your new login credentials. Please note that failure to attend could [빈칸 E] ------- your access to the payroll portal when it goes live.\n\n[빈칸 F] -------. Thank you for your cooperation as we work to improve our internal systems.\n\n\n**문맥상 [빈칸 D]에 들어갈 가장 알맞은 한정사는?**",
        options: ["(A) All", "(B) Every", "(C) Many", "(D) Several"],
        answer: "B", Answer: "B",
        translation: `[빈칸 D 관련 문맥 번역]\n인사부는 몇 차례의 의무 교육 세션을 일정에 잡았습니다. [빈칸 D] ------- 직원은 이 30분짜리 브리핑 중 하나에 반드시 참석해야 합니다.\n(A) 모든 (복수명사 수식) (B) 모든 (단수명사 수식) (C) 많은 (D) 몇몇의`,
        explanation: `<strong>[Part 6 - 명사 수식 한정사 판별]</strong>\n\n빈칸 뒤의 명사 'member'가 가산 단수 명사 형태입니다. 선택지 중 All, Many, Several은 뒤에 복수 명사가 와야 하므로 오답입니다. 단수 명사를 수식하면서 전원을 뜻하는 <strong>(B) Every</strong>가 문법적으로 유일하게 올바릅니다.`,
        vocab: [{ w: "transition", m: "전환하다" }, { w: "payroll", m: "급여 관리" }, { w: "mandatory", m: "의무적인" }],
        difficulty_text: "중", stars: 2, rates: [18.2, 64.5, 9.1, 8.2]
    },
    {
        q: "Part 6: [지문 연동 문항]\n\n(위 'Payroll Platform' 지문의 연동 문항입니다)\n\nPlease note that failure to attend could [빈칸 E] ------- your access to the payroll portal when it goes live.\n\n\n**문맥상 [빈칸 E]에 들어갈 가장 알맞은 동사는?**",
        options: ["(A) delay", "(B) process", "(C) grant", "(D) accelerate"],
        answer: "A", Answer: "A",
        translation: `[빈칸 E 관련 문맥 번역]\n참석하지 않을 경우(failure to attend) 포털이 가동될 때 급여 포털에 대한 귀하의 접속이 [빈칸 E] -------될 수 있음을 유의하시기 바랍니다.\n(A) 지연시키다 (B) 처리하다 (C) 승인하다 (D) 가속화하다`,
        explanation: `<strong>[Part 6 - 문맥에 알맞은 동사 어휘 선택]</strong>\n\n의무 교육 세션에 참석하지 않는 부정적인 행동(failure to attend)의 대가로 발생할 결과이므로, 시스템 접속 권한이 "지연될 수 있다"고 경고하는 <strong>(A) delay</strong>가 논리적입니다.`,
        vocab: [{ w: "credentials", m: "자격 증명서" }, { w: "failure", m: "~하지 못함" }, { w: "go live", m: "가동되다" }],
        difficulty_text: "중", stars: 2, rates: [71.2, 10.4, 8.9, 9.5]
    },
    {
        q: "Part 6: [지문 연동 문항]\n\n(위 'Payroll Platform' 지문의 연동 문항입니다)\n\n[빈칸 F] -------. Thank you for your cooperation as we work to improve our internal systems.\n\n\n**문맥상 [빈칸 F]에 들어갈 가장 알맞은 문장은?**",
        options: [
            "(A) The previous payroll provider has filed for bankruptcy.", 
            "(B) A detailed schedule of the sessions is attached below.", 
            "(C) Digital pay stubs will no longer be issued by HR.", 
            "(D) Please update your physical mailing address immediately."
        ],
        answer: "B", Answer: "B",
        translation: `[빈칸 F 문장 삽입 선택지]\n(A) 이전 급여 제공업체가 파산 신청을 했습니다.\n(B) 세션에 대한 자세한 일정이 아래에 첨부되어 있습니다.\n(C) 인사부에서는 더 이상 디지털 급여 명세서를 발급하지 않습니다.\n(D) 즉시 실제 우편 주소를 업데이트해 주시기 바랍니다.`,
        explanation: `<strong>[Part 6 - 문장 삽입 유형]</strong>\n\n앞 문단에서 안내한 의무 교육 세션(training sessions)에 직접적으로 연결되는 내용인 "그 교육 세션들의 구체적인 시간표/일정이 아래에 첨부되어 있다"는 공지인 <strong>(B)</strong>가 흐름상 가장 유기적입니다.`,
        vocab: [{ w: "attach", m: "첨부하다" }, { w: "file for bankruptcy", m: "파산 신청을 하다" }],
        difficulty_text: "상", stars: 3, rates: [10.5, 68.4, 11.2, 9.9]
    },

    {
        q: "Part 7: [지문 연동 문항]\n\nQuestions refer to the following email.\n\nTo: Mark Spencer (mspencer@vanguardtech.com)\nFrom: Laura Vance (lvance@lumina-events.com)\nDate: November 4\nSubject: Catering Options for Annual Gala\n\nDear Mr. Spencer,\n\nThank you for reaching out to Lumina Event Planning regarding your company's upcoming annual gala on December 15. Per our telephone conversation yesterday, I have prepared a customized proposal for the catering services.\n\nWe offer three distinct menu packages: Executive, Premium, and Standard. Given that Vanguard Technology wishes to host a formal, sit-down dinner for approximately 200 guests, I highly recommend the Premium Package. This includes a three-course meal with vegetarian options, which you mentioned was a priority for several board members. \n\nPlease review the attached document containing the pricing itemization and ingredient sourcing details. Note that a 15% non-refundable deposit is required by November 15 to secure the date. Do not hesitate to contact me if you require any modifications.\n\nSincerely,\nLaura Vance\nLead Event Coordinator\n\n\n**Why did Ms. Vance send the email?**",
        options: [
            "(A) To cancel an event reservation", 
            "(B) To provide a customized catering proposal", 
            "(C) To request feedback on a past event", 
            "(D) To interview for a coordinator position"
        ],
        answer: "B", Answer: "B",
        translation: `Vance 씨가 이메일을 보낸 이유는 무엇인가?\n(A) 행사 예약을 취소하기 위해\n(B) 맞춤형 출장 요리 제안서를 제공하기 위해\n(C) 지난 행사에 대한 피드백을 요청하기 위해\n(D) 코디네이터 직무 면접을 보기 위해`,
        explanation: `<strong>[Part 7 - 이메일의 목적 파악]</strong>\n\n이메일 첫 단락에서 "I have prepared a customized proposal for the catering services"라고 명시했으므로 제안서 발송이 주 목적입니다. 따라서 정답은 <strong>(B)</strong>입니다.`,
        vocab: [{ w: "catering", m: "출장 요리 서비스" }, { w: "proposal", m: "제안서" }, { w: "customized", m: "맞춤형의" }],
        difficulty_text: "하", stars: 1, rates: [6.2, 85.4, 4.3, 4.1]
    },
    {
        q: "Part 7: [지문 연동 문항]\n\n(위 'Catering Options' 이메일 지문의 연동 문항입니다)\n\n**What is indicated about Vanguard Technology's event?**",
        options: [
            "(A) It will take place in November.", 
            "(B) It is a casual networking lunch.", 
            "(C) It will include around 200 attendees.", 
            "(D) It has been sponsored by a local vendor."
        ],
        answer: "C", Answer: "C",
        translation: `Vanguard Technology의 행사에 대해 알 수 있는 것은 무엇인가?\n(A) 11월에 개최될 것이다.\n(B) 캐주얼한 네트워킹 점심 식사이다.\n(C) 약 200명의 참가자가 포함될 것이다.\n(D) 지역 업체에 의해 후원되었다.`,
        explanation: `<strong>[Part 7 - 사실 관계 세부 정보 파악]</strong>\n\n지문 문맥 중 "host a formal, sit-down dinner for approximately 200 guests"라는 문장을 통해 하객 규모가 약 200명임을 알 수 있습니다. 'guests'가 'attendees'로 패러프레이징된 <strong>(C)</strong>가 정답입니다.`,
        vocab: [{ w: "approximately", m: "대략, 약" }, { w: "attendee", m: "참가자" }],
        difficulty_text: "중", stars: 2, rates: [11.5, 10.3, 72.8, 5.4]
    },
    {
        q: "Part 7: [지문 연동 문항]\n\n(위 'Catering Options' 이메일 지문의 연동 문항입니다)\n\n**What must Mr. Spencer do by November 15 to secure the event date?**",
        options: [
            "(A) Submit a list of vegetarian guest names", 
            "(B) Pay a 15% non-refundable deposit", 
            "(C) Sign a long-term commercial lease", 
            "(D) Provide the final ingredient sourcing details"
        ],
        answer: "B", Answer: "B",
        translation: `Spencer 씨는 행사 날짜를 확정하기 위해 11월 15일까지 무엇을 해야 하는가?\n(A) 채식주의자 하객 명단 제출하기\n(B) 15%의 환불 불가능한 보증금 지불하기\n(C) 장기 상업 임대 계약서에 서명하기\n(D) 최종 재료 원산지 세부 정보 제공하기`,
        explanation: `<strong>[Part 7 - 특정 날짜/기한 조건 찾기]</strong>\n\n지문 세 번째 단락의 "Note that a 15% non-refundable deposit is required by November 15 to secure the date" 구문에서 날짜 확정 조건으로 15% 보증금 납부를 명시했습니다. 따라서 정답은 <strong>(B)</strong>입니다.`,
        vocab: [{ w: "non-refundable", m: "환불 불가능한" }, { w: "deposit", m: "보증금" }, { w: "secure", m: "확보하다" }],
        difficulty_text: "중", stars: 2, rates: [10.2, 78.1, 6.3, 5.4]
    },

    {
        q: "Part 7: [지문 연동 문항]\n\nQuestions refer to the following notice.\n\n**Beacon Hill Library: Temporary Closure and Service Updates**\n\nBeginning Monday, April 10, the Beacon Hill Library will be closed to the public for approximately three weeks to accommodate major structural renovations. The project will involve replacing the roof, upgrading the central heating and cooling system, and expanding the children's reading section. \n\nDuring the closure period, patrons will not be able to enter the building or browse the physical collections. However, our digital catalog, including e-books and online journals, will remain fully accessible through the library's website. Additionally, any books currently on loan have had their due dates automatically extended until May 8, so no late fees will accrue during this time.\n\nWe expect to hold a grand reopening ceremony on Monday, May 1. We appreciate your patience as we improve our facilities to serve you better.\n\n\n**According to the notice, why is the library closing?**",
        options: [
            "(A) Due to severe winter weather", 
            "(B) To undergo structural renovations", 
            "(C) Because of a staffing shortage", 
            "(D) To prepare for a book sale event"
        ],
        answer: "B", Answer: "B",
        translation: `안내문에 따르면 도서관이 문을 닫는 이유는 무엇인가?\n(A) 혹독한 겨울 날씨 때문에\n(B) 구조적 개보수 공사를 거치기 위해\n(C) 직원 부족 때문에\n(D) 도서 판매 행사를 준비하기 위해`,
        explanation: `<strong>[Part 7 - 폐쇄 원인 파악]</strong>\n\n지문 첫 문장에서 "closed to the public for approximately three weeks to accommodate major structural renovations"라고 언급되어 있으므로 정답은 <strong>(B)</strong>입니다.`,
        vocab: [{ w: "closure", m: "폐쇄" }, { w: "renovation", m: "수리, 개보수" }],
        difficulty_text: "하", stars: 1, rates: [4.2, 88.5, 3.1, 4.2]
    },
    {
        q: "Part 7: [지문 연동 문항]\n\n(위 'Library Closure' 안내문 지문의 연동 문항입니다)\n\n**What can library patrons still do during the closure?**",
        options: [
            "(A) Attend the children's reading workshops", 
            "(B) Access e-books via the website", 
            "(C) Return borrowed items in person", 
            "(D) Rent a private study room"
        ],
        answer: "B", Answer: "B",
        translation: `휴관 기간 동안 도서관 이용객들이 여전히 할 수 있는 것은 무엇인가?\n(A) 어린이 독서 워크숍에 참석하기\n(B) 웹사이트를 통해 전자책에 접속하기\n(C) 대출한 물품을 직접 반납하기\n(D) 개인 스터디룸 예약하기`,
        explanation: `<strong>[Part 7 - 가불가 행위 판별]</strong>\n\n지문에서 "our digital catalog, including e-books and online journals, will remain fully accessible through the library's website"라고 나와 있으므로 정답은 <strong>(B)</strong>입니다.`,
        vocab: [{ w: "patron", m: "이용객" }, { w: "accessible", m: "접속 가능한" }],
        difficulty_text: "중", stars: 2, rates: [12.4, 71.2, 9.8, 6.6]
    },
    {
        q: "Part 7: [지문 연동 문항]\n\n(위 'Library Closure' 안내문 지문의 연동 문항입니다)\n\n**What is true about books currently on loan?**",
        options: [
            "(A) They must be returned by April 10.", 
            "(B) They can be swapped for digital copies.", 
            "(C) Their due dates have been deferred.", 
            "(D) They are subject to increased late fees."
        ],
        answer: "C", Answer: "C",
        translation: `현재 대출 중인 도서에 대해 올바른 사실은 무엇인가?\n(A) 4월 10일까지 반드시 반납해야 한다.\n(B) 디지털 사본으로 교환할 수 있다.\n(C) 반납 예정일이 연기되었다.\n(D) 인상된 연체료가 부과될 수 있다.`,
        explanation: `<strong>[Part 7 - 세부 문맥 패러프레이징]</strong>\n\n지문에서 대출 도서의 기한이 자동으로 연장(due dates automatically extended)된다고 했으므로, 기한이 미루어졌다는 뜻을 가진 <strong>(C) Their due dates have been deferred</strong>가 정답입니다.`,
        vocab: [{ w: "due date", m: "반납 예정일" }, { w: "defer", m: "미루다, 연기하다" }, { w: "accrue", m: "(연체료 등이) 붙다" }],
        difficulty_text: "상", stars: 3, rates: [14.1, 10.5, 62.9, 12.5]
    }
];
