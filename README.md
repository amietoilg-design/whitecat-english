# 하얀고양이 영어 — 웹 버전

하얀 고양이 구름이와 함께하는 일상·여행 영어 퀴즈입니다.
안드로이드 앱(v31)의 `assets/index.html`을 그대로 올린 정적 웹 버전입니다.

- 웹에서 바로 하기: https://amietoilg-design.github.io/whitecat-english/
- 설치 없이 모바일·PC 브라우저에서 동작하고, 발음은 브라우저 음성(Web Speech API)으로 재생됩니다.
- 학습 기록(츄르·최고 기록·오답 노트·출석·영화 발음 기록)은 쓰고 있는 브라우저의 localStorage에 저장됩니다.

## 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 앱 전체(HTML/CSS/JS 한 파일, 외부 리소스 없음) |
| `tts-bridge.js` | 안드로이드 WebView용 TTS 브리지. 일반 브라우저에서는 아무 동작도 하지 않습니다. |
| `og-image.png` | 카카오톡·메신저로 링크를 공유할 때 보이는 미리보기 이미지(1200×630) |
| `favicon.png` · `apple-touch-icon.png` | 브라우저 탭·홈 화면 추가용 아이콘 |
| `.nojekyll` | GitHub Pages가 파일을 그대로 서빙하도록 하는 표시 파일 |

## 내용 (v31 · 2027-01-02 영화 발음 모드 추가)

- 🎬 영화 발음 24문장 (귀 뚫기 · 축약/연음 반복 숙달) — 영화에서 자주 변신하는 소리를 귀로만 듣고 맞히는 모드입니다. 1탄 기본 축약 8문장(`gonna` · `wanna` · `gotta` · `dunno` · `gimme` · `lemme` · `kinda` · `sorta`), 2탄 영화 단골 8문장(`whatcha` · `hafta` · `outta` · `gotcha` · `betcha` · `shoulda` · `coulda` · `woulda`), 3탄 빠른 말투 8문장(`needta` · `tryna` · `imma` · `didja` · `woncha` · `c'mon` · `tell 'em` · `lotsa`), 전체 24문장 한 번에
- 영화 발음 문제는 영어 문장을 가린 채 소리로 먼저 들려줍니다(자동 1회 재생 + `🔊 듣기` · `🐢 느리게 0.75x`). 보기는 듣고 뜻 고르기 / 듣고 원래 문장 고르기(눈의 영어)를 섞었고, 정답을 고르면 ① 영화에서 들리는 소리(한글 발음+축약형) ② 원래 문장 ③ 변신 포인트 ④ 뜻이 열리며 `🔊 다시 듣기` · `🐢 느리게 듣기`로 반복할 수 있습니다
- 한 세트가 끝나면 틀린 문제만 다시 듣기 · 전체 다시 듣기를 할 수 있고, 영화 발음만의 최고 기록과 틀린 발음 목록을 따로 저장합니다(기존 복습·여행·일상의 츄르·오답 노트·최고 점수는 그대로)
- 2027-01-02 수업 ㊵ 반영분(아래)은 그대로 들어 있습니다

- 🏠 일상 생활 영어 65문장 — 일·퇴근·장보기·전화 문의·건강(증상 설명·병원·약국)·하루 일과·계획·지금 하는 일·새해 인사와 새해 계획·도움 요청 문장을 한 카드로 모았습니다
- 해외여행 생존 영어 130문장 (카페 9 · 식당 21 · 호텔 13 · 쇼핑 15 · 길찾기·이동 26 · 약속·소통 46)
- 내가 배운 표현 복습 162문장 — 01-02에 배운 ChatGPT 수업 ㊵의 새 4문장이 맨 앞에 오고, 그 뒤로 ㊳·㊴의 10문장, ㊲의 5문장, ㊱의 4문장, ㉟의 3문장, ㉞의 4문장, ㉝의 5문장, ㉜의 4문장, ㉛의 4문장, ㉚의 5문장, ㉙의 3문장, ㉘의 2문장, ㉗의 4문장, ㉖의 2문장, ㉕의 3문장, ㉔의 3문장, ㉓의 3문장, ㉑·㉒의 9문장, ⑳의 1문장, ⑲의 4문장, ⑱의 4문장, ⑯·⑰의 6문장, ⑪~⑮의 25문장이 이어집니다
- ㊵ 일상에서 부탁하고 도움 요청하기 4문장(`Could you check this for me?` · `Can you show me how?` · `I'm not sure how to do this.` · `Thank you for your help.`) — 4문장 모두 새로워 🏠 일상 생활 영어 맨 뒤와 복습 맨 앞에 넣었습니다
- ㊵의 `Could you help me?` 는 수업 ⑨(12-02)에 이미 있어 빼고 넣었습니다
- ㊳ 전화로 문의하기 5문장(`I'm calling about...` · `Could I speak to the manager, please?` · `Could you speak more slowly, please?` · `Can I leave a message?` · `I'll call back later.`) — 5문장 모두 새로워 🤝 약속·소통 맨 뒤(해외여행 생존 영어 맨 뒤)와 복습 맨 앞에 넣었습니다
- ㊴ 새해 인사와 새해 계획 5문장(`Happy New Year!` · `How was your holiday?` · `I had a great time.` · `I'm planning to exercise more.` · `I hope this year goes well.`) — 5문장 모두 새로워 🏠 일상 생활 영어 맨 뒤와 복습 맨 앞에 넣었습니다
- ㊳·㊴ 10문장은 앱의 기존 문장 전체와 정규화 비교(대소문자·문장부호·공백 제거)해 중복이 없어 모두 새로 넣었습니다. ㊳의 `I'm calling about...` 은 이미 있는 `I'm calling about my order.` 와 틀만 같은 다른 문장이라 그대로 두었고, ㊴의 `I had a great time.` 은 빈칸 채우기로 냈습니다
- ㊲ 예약 변경하고 취소하기 5문장(`I need to change my appointment.` · `Can I reschedule, please?` · `Is there anything available later?` · `I'd like to cancel my appointment.` · `I'll take that time.`) — 5문장 모두 새로워 🤝 약속·소통 맨 뒤(해외여행 생존 영어 맨 뒤)와 복습 맨 앞에 넣었습니다
- ㊱ 전화로 예약하기 4문장(`I'd like to make an appointment.` · `Do you have anything available tomorrow?` · `What time is available?` · `Could you repeat that, please?`) — 🤝 약속·소통 맨 뒤(해외여행 생존 영어 맨 뒤)와 복습 맨 앞에 넣었습니다
- ㊱의 `That works for me.` 는 기본기 Day 6 약속(해외여행 생존 영어 🤝 약속·소통)에 이미 있어 빼고 넣었습니다
- ㉟ 식당에서 주문하고 계산하기 3문장(`I'd like to order.` · `I'll have the chicken, please.` · `Could I get the bill, please?`) — 🍽️ 식당 맨 뒤(해외여행 생존 영어 맨 뒤)와 복습 맨 앞에 넣었습니다
- ㉟의 `A table for two, please.` 는 수업 ㉕(12-18)에, `What do you recommend?` 는 해외여행 생존 영어 🍽️ 식당에 이미 있어 빼고 넣었습니다
- ㉞ 영어로 질문하고 필요한 정보 얻기 4문장(`How much is it?` · `How long does it take?` · `Where can I find it?` · `What time does it open?`) — 🤝 약속·소통 맨 뒤(해외여행 생존 영어 맨 뒤)와 복습 맨 앞에 넣었습니다
- ㉞의 `Could you help me?` 는 처음 기본 문장에 이미 있어 빼고 넣었습니다
- ㉝ 지금 하고 있는 일 말하기 5문장(`What are you doing?` · `I'm eating dinner.` · `I'm watching TV.` · `I'm working right now.` · `I'm waiting for you.`) — 5문장 모두 새로 넣어 🏠 일상 생활 영어 맨 뒤와 복습 맨 앞에 넣었습니다
- ㉜ 하루 일과와 생활 습관 말하기 4문장(`I usually wake up at seven.` · `I have breakfast at home.` · `I go to work by car.` · `I usually go to bed late.`) — 🏠 일상 생활 영어 맨 뒤와 복습 맨 앞에 넣었습니다
- ㉜의 `I take a break after lunch.` 는 수업 ⑮(12-08)에 이미 있어 빼고 넣었습니다
- ㉛ 내일 할 일과 미래 계획 말하기 4문장(`I'm going to work.` · `I'm going to stay home.` · `I will call you later.` · `Do you have any plans this weekend?`) — 🏠 일상 생활 영어 맨 뒤와 복습 맨 앞에 넣었습니다
- ㉛의 `What are you going to do tomorrow?` 는 수업 ⑯(12-09)에 이미 있어 빼고 넣었습니다
- ㉚ 어제 한 일을 영어로 말하기 5문장(`What did you do yesterday?` · `I went to work.` · `I had lunch with my friend.` · `I bought some coffee.` · `I stayed home.`) — 🏠 일상 생활 영어 맨 뒤와 복습 맨 앞에 넣었습니다
- ㉙ 공항에서 출국하고 비행기 타기 3문장(`Where can I check my luggage?` · `How many bags can I carry on?` · `What time does boarding start?`)
- ㉙의 `I'd like to check in.` 은 기본기 Day 7 호텔에, `Can I have a window seat?` 는 수업 ㉑(공항에서 탑승하고 비행기 이용하기)에 이미 있어 빼고 넣었습니다
- ㉘ 호텔에서 체크인하고 요청하기 2문장(`Is breakfast included?` · `Could I get an extra towel?`)
- ㉗ 카페에서 커피 주문하기 4문장(`I'd like a coffee, please.` · `Can I get a large size?` · `I'd like it iced.` · `Is it for here or to go?`)
- ㉖ 길을 물어보고 방향 설명하기 2문장(`Excuse me, where is the station?` · `Is it within walking distance?`)
- ㉕ 식당에서 음식 주문하고 요청하기 3문장(`A table for two, please.` · `Could I see the menu?` · `Could you make it less spicy?`)
- ㉔ 병원과 약국에서 증상 설명하기 3문장(`I have a sore throat.` · `Do I need a prescription?` · `How often should I take this?`)
- ㉓ 쇼핑할 때 가격 묻고 물건 구매하기 3문장(`Do you have this in a larger size?` · `Can I try this on?` · `Is there a discount?`)
- ㉑ 공항에서 탑승하고 비행기 이용하기 4문장(`Where is the boarding gate?` · `Can I have a window seat?` · `How long is the flight?` · `When does boarding start?`)
- ㉒ 택시 타고 목적지 설명하기 5문장(`I'd like to go to this hotel.` · `How much is the fare?` · `How long will it take?` · `Please stop here.` · `Could you take me to the airport?`)
- ㉘의 `I have a reservation.`·`I'd like to check in.`·`Could I have my room key?` 는 기본기 Day 7 호텔에 이미 있어 빼고 넣었습니다
- ㉗의 `Can I pay by card?` 는 해외여행 생존 영어 🛍️ 쇼핑에 이미 있어 빼고 넣었습니다
- ㉖의 `How can I get there?`·`Go straight ahead.` 는 수업 ⑱(12-11)에, `Turn left at the corner.` 는 기본기 길찾기(Day 4)에 이미 있어 빼고 넣었습니다
- ㉕의 `I'd like to order this.`·`Could we have the bill, please?` 는 이미 앱(수업 ⑰·기본기 Day 5 식당)에 있어 빼고, ㉔의 `I have a headache.`·`I don't feel well.` 은 수업 ⑩(몸이 아플 때)에, ㉓의 `How much is this?`·`I'll take it.` 은 기본기 Day 3 쇼핑에, ㉑의 `I'd like to check in.` 은 기본기 Day 7 호텔에 이미 있어 빼고 넣었습니다
- 츄르 먹이기 · 꾸미기(리본·선글라스·베레모·왕관) · 오답 노트 · 연속 출석 도장

## 앱 버전과의 차이

웹판은 앱과 같은 `index.html`에 웹 전용 요소만 더했습니다(`make_web_index.py`가 앱 소스에서 만들어 냅니다).

1. 링크 공유용 메타 태그(`og:*`, `twitter:card`)·설명·아이콘 링크
2. 넓은 화면에서 휴대폰 폭 414px 컬럼으로 가운데에 보여 주는 CSS (`@media (min-width:520px)`)
3. 웹 환경에 맞춘 안내 문구 — 홈 카드의 정적 문장 수(그 뒤로는 앱이 실제 개수로 덮어씀), 하단 발음 안내(앱은 안드로이드 TTS, 웹은 브라우저 음성)

포커스 밀림 수정(`#app,#quiz{overflow:clip}`)은 v6부터 앱 소스에 들어 있어 웹판에서도 그대로 동작합니다.

앱 소스가 바뀌면 `python3 work/whitecat-web/make_web_index.py` 로 `index.html`을 다시 만들고,
`python3 work/whitecat-web/make_web_assets.py` 로 공유 이미지를 맞춘 뒤 올립니다.
