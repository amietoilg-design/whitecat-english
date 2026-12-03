# 하얀고양이 영어 — 웹 버전

하얀 고양이 구름이와 함께하는 해외여행 생존 영어 퀴즈입니다.
안드로이드 앱(v6)의 `assets/index.html`을 그대로 올린 정적 웹 버전입니다.

- 웹에서 바로 하기: https://amietoilg-design.github.io/whitecat-english/
- 설치 없이 모바일·PC 브라우저에서 동작하고, 발음은 브라우저 음성(Web Speech API)으로 재생됩니다.
- 학습 기록(츄르·최고 기록·오답 노트·출석)은 쓰고 있는 브라우저의 localStorage에 저장됩니다.

## 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 앱 전체(HTML/CSS/JS 한 파일, 외부 리소스 없음) |
| `tts-bridge.js` | 안드로이드 WebView용 TTS 브리지. 일반 브라우저에서는 아무 동작도 하지 않습니다. |
| `og-image.png` | 카카오톡·메신저로 링크를 공유할 때 보이는 미리보기 이미지(1200×630) |
| `favicon.png` · `apple-touch-icon.png` | 브라우저 탭·홈 화면 추가용 아이콘 |
| `.nojekyll` | GitHub Pages가 파일을 그대로 서빙하도록 하는 표시 파일 |

## 내용 (v6 · 2026-12-03)

- 해외여행 생존 영어 58문장 (카페 5 · 식당 8 · 호텔 10 · 쇼핑 7 · 길찾기·이동 8 · 약속·소통 20)
- 내가 배운 표현 복습 40문장 — 오늘(12-03) 배운 11문장이 먼저 나오고 나머지는 섞입니다
- 츄르 먹이기 · 꾸미기(리본·선글라스·베레모·왕관) · 오답 노트 · 연속 출석 도장

## 앱 버전과의 차이

웹판은 앱과 같은 `index.html`에 웹 전용 요소만 더했습니다(`make_web_index.py`가 앱 소스에서 만들어 냅니다).

1. 링크 공유용 메타 태그(`og:*`, `twitter:card`)·설명·아이콘 링크
2. 넓은 화면에서 휴대폰 폭 414px 컬럼으로 가운데에 보여 주는 CSS (`@media (min-width:520px)`)
3. 웹 환경에 맞춘 안내 문구 — 홈 카드의 정적 문장 수(그 뒤로는 앱이 실제 개수로 덮어씀), 하단 발음 안내(앱은 안드로이드 TTS, 웹은 브라우저 음성)

포커스 밀림 수정(`#app,#quiz{overflow:clip}`)은 v6부터 앱 소스에 들어 있어 웹판에서도 그대로 동작합니다.

앱 소스가 바뀌면 `python3 work/whitecat-web/make_web_index.py` 로 `index.html`을 다시 만들고,
`python3 work/whitecat-web/make_web_assets.py` 로 공유 이미지를 맞춘 뒤 올립니다.
