# 위블 연동과 배포

## 게임 연동

게임 slug는 quit, 개발 포트는 5184다. src/wibble.ts와 vite.config.ts의 slug가 일치해야 한다. src/main.tsx의 WibbleFrame이 호스트 연결과 접근 제한 화면을 제공한다.

게임은 ready를 보내고 호스트의 init을 받은 뒤 실행한다. 게임 내 결과 화면에서 결과 공유를 누르면 game.sendResult가 결과 ID와 내용을 호스트에 전달한다. 단독 개발 실행에서는 결과를 브라우저 공유 또는 클립보드로 처리한다.

결과 ID는 quit-와 src/engine.ts의 ending 키를 조합한다. 위블 결과 설명은 200자 제한이며 후일담과 최근 선택 최대 세 개를 포함한다. 운영 결과 페이지의 등록 및 콘텐츠 서버 설정은 별도로 확인해야 한다.

## 개발

Node.js 24와 pnpm 11.24.0 기준이다.

- pnpm install --frozen-lockfile
- pnpm dev
- http://localhost:5184/host.html 에서 모바일·PC 호스트를 확인한다.
- pnpm verify
- pnpm build

운영 빌드는 dist에 생성되며 상대 경로를 사용한다. 위블 호스트의 init 없이 운영 URL을 직접 열면 접근 제한 화면이 나타나는 것이 정상이다. 로컬 호스트 시뮬레이터와 운영 위블은 별도 검증 대상이다.

## Vercel

프레임워크는 Vite, 빌드 명령은 pnpm build, 출력 디렉터리는 dist다. GitHub 저장소를 연결해 자동 배포할 수 있다. 프라이빗 GitHub 저장소와 배포 URL의 접근 권한은 별개다. 프로덕션 주소는 https://wibble-quit.vercel.app 이고 Vercel 프로젝트는 O2's projects 팀의 wibble-quit이다. 현재는 CLI 직접 배포이며 Git 푸시 자동 배포는 연결되지 않았다. 운영 위블 등록 여부는 확인되지 않았다.
