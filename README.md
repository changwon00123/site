# 말랑마을 · MALANG VILLAGE v1.0

초등~중학생 디지털 리터러시 체험 수업용 웹 게임. 학생은 모바일로 집과 슬라임을 꾸미고, 강사는 PC에서 마을을 순찰하고 축제를 진행합니다. GitHub Pages + Firebase Firestore/Auth 방식이며 별도 서버나 AI API가 필요하지 않습니다. 이 버전은 **소스 패키지**입니다. Firebase 설정과 실제 기기 검증이 필요합니다.

## 1. 가장 빠른 실행: 체험 모드 (Firebase 없이)

`js/config.js`가 비어 있으면 자동으로 체험 모드가 됩니다. GitHub Pages에 올린 뒤 `admin.html`을 열고 체험 모드 입장 → 새 마을 생성 → 주민 화면 열기 순서로 진행하세요. 강사 탭과 학생 탭을 같은 브라우저 프로필에서 따로 열면 localStorage를 통해 연동됩니다. 새로운 학생 탭은 강사 화면의 **주민 화면 열기** 버튼을 이용하세요. 다른 스마트폰으로는 체험 데이터가 공유되지 않습니다.

PC에서 개발 테스트할 경우, Python 설치 후 폴더에서 `python -m http.server 8000` (Windows에서 안 되면 `py -m http.server 8000`) 실행 → `http://localhost:8000/admin.html` 접속. 파일을 더블클릭해서 `file://`로 열면 ES module 제한 때문에 동작하지 않을 수 있습니다. Node.js, npm은 운영에 필요 없고 테스트에만 씁니다.

## 2. GitHub Pages 배포

1. GitHub에서 새 저장소(예: `malang-village`) 생성. 무료 공개 Pages를 쓰려면 Public 저장소로 설정하세요.
2. 압축을 푼 폴더의 **내용물** (`index.html`, `admin.html`, `css`, `js`, `data` 등)을 저장소 루트에 업로드합니다. 바깥 폴더를 통째로 중첩하지 마세요. 폴더 구조를 유지해야 합니다. GitHub Desktop 또는 git으로 올리는 것을 권장합니다.
3. Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save.
4. 배포 주소를 확인합니다. 예: `https://YOUR-ID.github.io/malang-village/` (학생), `https://YOUR-ID.github.io/malang-village/admin.html` (강사).
5. `admin.html`에서 마을을 만들면 실제 배포 주소를 사용한 QR이 자동으로 생성됩니다. QR은 외부 API 없이 브라우저에서 그립니다.

## 3. Firebase 설정 (실제 학생 스마트폰 연동 필수)

1. https://console.firebase.google.com/ 에서 프로젝트 생성. Google Analytics는 이 게임에 필요 없으므로 끄셔도 됩니다. Spark 무료 플랜으로 시작하세요.
2. 프로젝트 개요의 웹 앱 `</>` 추가 → 앱 이름 입력 → Hosting 체크 불필요 → SDK 설정에서 `firebaseConfig` 객체 복사.
3. `js/config.js`의 빈 `firebaseConfig` 값을 복사한 설정으로 바꿉니다. `apiKey`, `projectId`가 채워지면 Firebase 모드로 전환됩니다. 웹용 구성은 공개 클라이언트용입니다. **서비스 계정 JSON, 개인 키, 강사 비밀번호는 절대로 GitHub에 올리지 마세요.**
4. Build → Authentication → 시작하기 → Sign-in method에서 **Anonymous(익명)**와 **Email/Password(이메일/비밀번호)** 활성화.
5. Authentication → Users → Add user로 강사용 계정 1개 생성. 이 이메일과 비밀번호는 `admin.html`에서만 입력합니다. 학생에게 알려 주지 마세요. 이 게임에는 회원가입 화면이 없습니다.
6. Authentication → Settings → Authorized domains에서 `YOUR-ID.github.io` 추가 (이미 있으면 생략). 로컬 Firebase 테스트 시 localhost도 추가합니다.
7. Build → Firestore Database → Create database → 가능하면 서울 또는 가까운 리전 선택. 기본 데이터베이스를 프로덕션 모드로 생성합니다.
8. Firestore → Rules에 패키지의 `firestore.rules` 전체 내용을 붙여 넣고 **Publish**. 규칙을 테스트 모드의 전체 허용 상태로 두지 마세요.
9. 수정한 `js/config.js`를 GitHub에 커밋하고 Pages 배포가 반영됐는지 확인합니다. `admin.html`의 배지가 `Firebase 실시간 모드`인지 확인합니다.
10. 강사 로그인 → 새 마을 → QR을 별도 스마트폰 두 대로 스캔 → 닉네임 등록 → 지도에 집이 두 개 뜨는지 확인합니다. 가구 구매/배치, 새로고침, 출품/투표/공동수상까지 수업 전 꼭 확인하세요.

Firebase 문서: https://firebase.google.com/docs/web/alt-setup / https://firebase.google.com/docs/firestore/security/rules-conditions

## 4. 30분 × 2차시 운영

- **1차시**: 0~5분 QR 등록(실명 금지), 5~10분 기본 슬라임·가구 배치, 10~20분 미션과 상점, 20~30분 이장의 집 방문과 꾸미기.
- **2차시**: 0~12분 추가 꾸미기(골든타임 활용), 12~18분 이장의 집 방문, 18~22분 꾸미기 종료/출품, 22~27분 익명 투표, 27~30분 투표 마감/시상식.
- 이장은 지도에서 집을 눌러 실시간 방을 봅니다. 이전/다음 집으로 순찰할 수 있습니다. 학생의 화면 자체가 아니라 저장된 배치와 외형을 다시 그립니다. 드래그 중인 순간의 위치는 공유하지 않고 손을 떼어 확정된 배치만 공유합니다. 학생의 슬라임 이동은 해당 기기에서만 보이고, 호흡·눈깜빡임은 강사 화면에서도 독립적으로 움직입니다.
- 프로젝터 모드 버튼으로 운영 패널을 숨길 수 있습니다. QR 입장 단계에서는 일반 모드를 쓰세요. 실제 현재 온라인 여부가 아니라 **등록된 주민 수**를 보여줍니다.
- 이장은 전체 공지, 지원금 +100, 개인 지원금, 3분 골든타임, 10/30분 타이머를 운영할 수 있습니다. 타이머는 표시용이며 자동 종료하지 않습니다. 단계 변경은 이장 버튼으로 합니다.
- 투표는 최고의 집 한 부문, 주민당 1표, 자기 작품 투표 금지, 동점 공동 수상. 출품하지 않은 방은 후보에서 제외됩니다. 출품 전까지는 자유롭게 꾸미고, 출품 시작 후 방은 잠깁니다. 출품작에는 닉네임 대신 작품명/소개/방 이미지가 표시됩니다. 강사 방문 등으로 서로의 방을 이미 봤다면 작품 주인을 추측할 수 있습니다. 강사는 결과 집계 시 원본 투표 문서에 접근 가능하므로 완전한 비밀투표는 아닙니다.

## 5. 폴더별 수정 안내

```
index.html                    학생 화면 진입점
admin.html                    이장 화면 진입점
css/style.css                 전체 UI / 모바일 / 프로젝터
js/config.js                  Firebase 설정, 시작 코인
js/student.js                 학생 화면과 터치 조작
js/admin.js                   지도, 집 방문, QR, 축제 진행
js/core/model.js              경제/배치/집계 순수 로직
js/core/backend.js            Firebase 또는 체험 모드 선택
js/core/firebase.js           실제 실시간 저장/구독/트랜잭션
js/core/local.js              브라우저 체험용 저장/구독
js/render/pixels.js           도트 그리기 기본 함수
js/render/slime.js            슬라임 호흡, 표정, 스킨, 장식
js/render/items.js            가구·소품별 픽셀 스프라이트
js/render/room.js             방 배경, 배치, 캐릭터 렌더링
js/render/village.js          집, 도로, 나무, 분수, 굴뚝 연기
js/ui/common.js               버튼, 아이템 미리보기, 알림
js/vendor/qr.js               내장 QR 라이브러리 (MIT)
data/items.js                 아이템 108종 및 테마/가격
data/questions.js            디지털 리터러시 사례형 48문제
assets/README.md              향후 PNG 에셋 추가 안내
firestore.rules               Firebase 보안 규칙
tests/                        Node 기본 테스트
```

### 아이템 추가

`data/items.js`에 아이템을 추가합니다. 예: `group('furniture','sofa',['복숭아 소파', ...], [90, ...])`의 배열 끝에 이름과 가격을 추가하면 상점에 바로 표시됩니다. 같은 art의 색상 변형은 기존 스프라이트를 이용합니다. 완전히 새로운 종류를 추가하려면 `js/render/items.js`의 `switch(item.art)`에 새로운 sprite case를 추가하세요. `id`는 이미 배포한 뒤에는 변경하면 저장된 아이템이 사라질 수 있으므로 유지해야 합니다. `group`은 배열 인덱스로 ID를 만들기 때문에 기존 항목 중간 삽입/순서 변경 대신 끝에 추가하세요. 상점 UI에는 자동으로 반영됩니다. 기본 가구 보유는 `STARTER`, 최초 배치는 `model.js`의 `initialRoom`을 수정합니다.

### 문제 추가

`data/questions.js`에서 난이도별 배열 끝에 `[문제, [선택지들], 정답 인덱스(0부터), 해설, 주제, 'chat' 또는 'card']`를 추가하세요. 기존 문제의 ID도 순서를 유지합니다. 난이도 보상은 `data/items.js`의 `DIFFICULTIES`를 편집합니다. 문제는 사례형 교육용 창작 문제이며 실제 사건을 그대로 재현한 것은 아닙니다.

### 애니메이션 추가

스프라이트는 PNG 파일 대신 Canvas의 픽셀 단위 도형으로 제작했습니다. `t`는 밀리초 단위 애니메이션 시간입니다. `Math.sin(t/500)` 등으로 흔들림이나 부유를 조절하고 정수 좌표로 그리면 픽셀 분위기가 유지됩니다. 슬라임의 호흡/깜빡임/장식, 창 밖의 구름/별, 마을 나무/굴뚝/분수, 수족관 물고기, 벽난로, 게임기, 로봇, 식물, 수정, 펫, 포털 등이 움직입니다. 일반 가구처럼 움직일 이유가 없는 사물은 정적으로 표현했습니다. 방은 8×5 스냅 타일을 사용하며 동일 가구 ID는 한 개씩만 구입합니다. 방향 전환은 좌우 반전입니다.

## 6. 운영 및 보안 제한 (수업 전 확인)

- 인증된 마을 이장만 전체 주민 방을 구독하고, 학생은 자신의 방·보관함만 읽도록 구성했습니다. 투표 시 작품 복사본에서 닉네임을 제외하며, 다른 학생의 투표 문서는 읽을 수 없습니다. 투표 문서 ID를 인증 UID로 고정해 동일 UID의 중복 투표와 자기 작품 투표를 제한합니다. 단, 익명 인증 세션을 버리고 새 주민으로 가입하는 것을 완전히 막지는 못합니다.
- 이 버전은 무료 서버리스 수업용으로 문제 정답 및 코인 계산이 클라이언트에 있습니다. 보안 규칙에서 소유권과 값 범위를 검사하지만, 개발자 도구/API로 자신의 코인·아이템을 변조하는 경우까지 막지 못합니다. 보안 경쟁·상품 지급용으로 사용하려면 Cloud Functions 등 서버 검증을 추가해야 합니다.
- Firestore에는 닉네임, 배치, 코인, 문제 ID, 출품작, 투표를 저장합니다. 이름/연락처/학교/사진 등 개인정보는 받지 마세요. 수업 종료 뒤 데이터는 자동 삭제되지 않습니다. Firebase 콘솔에서 해당 마을의 하위 컬렉션까지 삭제하는 절차를 운영자가 관리해야 합니다. 마을 문서만 지우면 하위 컬렉션이 자동 삭제되지 않습니다.
- 익명 인증은 탭 세션 단위입니다. 같은 탭에서 새로고침하면 복구되지만, 탭을 닫거나 다른 브라우저에서 접속하면 새 주민이 될 수 있습니다. 수업 중 같은 탭을 유지하세요. 인터넷 끊김 상태에서는 거래 저장을 보장하지 않습니다.
- 최대 100명으로 번호를 제한했지만 실제 동시 접속은 테스트하지 않았습니다. 한 학급 기준으로 먼저 검증하세요. Firestore 무료 제공량 및 실제 읽기·쓰기 사용량은 Firebase 콘솔에서 확인하세요. 실시간 구독은 강사 전체 방, 학생 자신의 방만 사용합니다.
- 실제 Firebase 프로젝트 접속, Rules 컴파일/배포, 실제 모바일 터치 및 브라우저 전체 E2E는 미검증입니다. 로컬 Node 모델/렌더러/QR/체험 흐름 테스트는 `npm test`로 다시 실행할 수 있습니다. 브라우저 테스트 시도는 실행 환경의 URL 차단 정책으로 중단됐습니다. 설정 완료 후 별도 기기 사전 리허설이 필요합니다.
