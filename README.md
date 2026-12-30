# 원 AI앱 개발 동호회 홈페이지

공공기관 포털처럼 단정한 스타일로 만든 동호회 운영 홈페이지입니다. 빌드 도구 없이 HTML·CSS·JS만으로 동작합니다.

## 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | 메인 (비주얼, 바로가기, 공지·활동 소식, 주요 일정, 시연장) |
| `about.html` | 인사말, 비전, 조직도, 연혁, 회칙 |
| `activities.html` | 주요 활동, 모임 일정, 프로젝트 현황 |
| `notice.html` | 공지사항, 자료실, 자주 묻는 질문 |
| `rules.html` | 회칙 전문 (7장 29조, 부칙) |
| `join.html` | 모집 안내(D-day), 가입 안내, 가입 신청서 |
| `youtube-app.html` | 챗GPT·클로드에게 말로 만드는 유튜브 활용 앱 개발 방법 (메인 시연장 위에서 연결) |
| `login.html`, `signup.html`, `mypage.html` | 로그인, 회원가입, 내 정보 (Firebase 인증) |
| `assets/auth.js`, `assets/firebase-config.js` | 로그인 기능 코드와 Firebase 설정값 |
| `assets/apps.js` | 메인 "시연장"에 보일 앱과 시연 링크 목록 |
| `assets/fun.js` | 시연장 카드 표시 |
| `demo/recreation.html` | 레크레이션 웹 (시연장에서 연결) |
| `demo/task-note.html` | 과제 노트 (시연장에서 연결) |
| `demo/inventory.html` | 전산장비 AI 재고관리 (시연장에서 연결, 차트는 `demo/lib/chart.umd.js`) |
| `demo/rfp-analyzer.html` | 국방 RFP 분석기 (시연장에서 연결) |
| `demo/proposal-eval.html` | 제안서 평가 종합 (시연장에서 연결, 서버 없이 제출 코드로 점수를 모음) |
| `demo/ai-simulator.html` | 국방 AI 실습 시뮬레이터 (시연장에서 연결) |
| `assets/style.css` | 공통 스타일 (색상은 `:root` 변수에서 변경) |
| `assets/common.js` | 모든 페이지 공통 헤더·메뉴·푸터 |
| `assets/logo.svg` | 동호회 로고 |

## 보는 방법

`index.html`을 브라우저로 열면 됩니다.

## 수정이 필요한 곳

- 푸터의 모임 장소·문의 이메일: `assets/common.js`
- 모집 기간: `assets/common.js`(상단 모집 배너)와 `join.html`(안내 문구, D-day 마감일)
- 공지·일정·프로젝트 내용: 각 페이지의 표와 목록
- 가입 신청서는 아직 실제 접수처와 연결되어 있지 않습니다. 구글 폼이나 이메일 등 접수 방법을 정하면 연결하세요.

## 참고

정부·공공기관의 상징(문장, 기관명 등)은 사용하지 않았으며, 푸터에 민간 동호회 홈페이지임을 밝혀 두었습니다.

## 회원가입·로그인 (Firebase) 설정

1. https://console.firebase.google.com 에서 프로젝트를 만듭니다.
2. Authentication > 로그인 방법에서 **이메일/비밀번호**와 **Google**을 사용 설정합니다.
3. Authentication > 설정 > 승인된 도메인에 `kongsu02-hue.github.io`를 추가합니다.
4. 프로젝트 설정 > 내 앱에서 웹 앱을 추가하고, 나오는 `firebaseConfig` 값을 `assets/firebase-config.js`에 붙여 넣습니다.

설정 전에는 로그인·회원가입 화면이 "준비 중"으로 표시되고 버튼이 비활성화됩니다. 가입한 회원 목록은 Firebase 콘솔 > Authentication > 사용자에서 볼 수 있습니다.

## 시연장에 앱 추가하기

`assets/apps.js`의 `APPS` 배열에 항목을 추가하면 메인 화면 시연장에 카드가 생깁니다. 형식은 파일 안 주석을 참고하세요. 화면 이미지는 `assets/apps/` 폴더에 넣고 경로를 적습니다.
