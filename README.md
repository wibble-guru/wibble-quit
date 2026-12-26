# 퇴사 버튼

위블용 Preact 게임. 월요일부터 금요일까지 답장을 고르고 성과급을 받기 전이나 받은 뒤에 퇴사하거나 회사에 남는다. 사직서는 게임 내 연출이다.

## 개발

Node.js 24와 pnpm 11.24.0 기준. pnpm install --frozen-lockfile 후 pnpm dev로 실행한다.

- [단독 플레이](http://localhost:5184/) 및 [호스트 시뮬레이터](http://localhost:5184/host.html)
- pnpm verify로 타입, 린트, 포맷, 경로 테스트를 검사한다.
- pnpm build로 dist에 상대 경로 빌드를 만든다. 운영 빌드는 위블 호스트에서 실행한다.

## 구조

- src/engine.ts에 요일별 선택과 판정, 결과 문구가 있다.
- src/store.ts에서 Zustand로 한 판을 관리한다. 결과 화면에서 인사 기록 카드를 저장하고 결과를 공유하거나 테스트 주소만 복사할 수 있다.
- src/App.tsx에서 메신저와 사직서, 게임 내부 결과를 표시한다.
- 게임 식별자는 quit이다. 결과 식별자는 quit-와 엔딩 키를 조합한다. 15개 엔딩의 원본은 src/engine.ts다. 운영 등록과 배포는 별도다.

## 가로형과 세로형

게임 프레임의 방향에 맞춰 화면이 자동으로 전환된다. 휴대폰은 항상 세로로 유지하며, 대화 아래에 답장을 배치한다. 시작 설명서는 화면 중앙에 표시한다. 회전 시 같은 게임 상태를 유지한다.

넓은 화면에는 desk.webp를 쓰고, 가로세로 비율이 7:10 이하인 세로 화면에는 desk-mobile.webp를 사용한다.

## 설명서 시안

개발 서버 단독 실행에서 [시안 10종](http://localhost:5184/?designs=1)을 비교할 수 있다. 카드를 누르면 해당 시안으로 플레이한다. 개별 주소는 `/?design=1`부터 `/?design=10`까지다. 호스트와 운영 빌드는 2번 사원증을 기본으로 사용한다.

핀터레스트의 [탑승권 정보 배치](https://guide.pinterest.com/design/format-for-flight-ticket/), [주문 라벨과 바코드](https://guide.pinterest.com/diy-and-crafts/starbuck-label/), [불릿 저널 기호](https://guide.pinterest.com/diy-and-crafts/bujo-signifiers/)를 참고했다.

## 문서

- [게임 명세](docs/game.md)
- [위블 연동과 배포](docs/deployment.md)
