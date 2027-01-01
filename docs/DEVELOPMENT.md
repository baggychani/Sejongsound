# 세종말소리 개발과 운영

[프로젝트 소개](../README.md) · [English](../README.en.md) · [운영 사이트](https://www.sejongsound.org/)

## 로컬에서 실행하기

Node.js와 npm을 사용합니다. 저장소를 처음 내려받을 때는 다음 두 명령부터 실행합니다.

```bash
git clone https://github.com/baggychani/Sejongsound.git
cd Sejongsound
```

저장소 루트에서 의존성을 설치하고 개발 서버를 실행합니다. `npm ci`는 기존 `node_modules`를 지우고 잠금 파일에 맞춰 다시 설치합니다.

```bash
npm ci
npm run dev
```

[로컬 첫 화면](http://localhost:3000)과 [ㄴ 상세 페이지](http://localhost:3000/consonants/n)를 열어 봅니다. 공개 화면은 저장소에 포함된 자료로 표시할 수 있습니다. 로컬에서 Redis를 연결하지 않으면 관리자 편집 내용은 기본적으로 Git에서 제외된 `.cms/`에 저장됩니다.

### 경로별 역할

- [공개 화면](../src/app/%28site%29)과 [관리자 화면](../src/app/admin)은 Next.js 14 App Router를 사용합니다. UI는 React 18, TypeScript, Tailwind CSS, Framer Motion으로 작성했습니다.
- [자음](../src/data/consonants.ts)과 [모음](../src/data/vowels.ts) 데이터가 글자별 주소와 미디어 파일명을 정합니다. [해례본 구절](../src/data/hunminjeongeumPassages.ts)에는 한문 원문과 글자별 연결 정보가 있습니다.
- [언어별 설명](../src/data/text)과 [연구 소개](../src/data/research-content.json)는 관리자 편집 내용과 동기화됩니다. 아래의 편집 순서를 먼저 확인하세요.
- [동영상](../public/videos)과 [상형도](../public/images/pictograms)를 추가한 뒤에는 `npm run media-manifest`를 실행합니다. 개발 서버 시작과 빌드 전에도 [생성 스크립트](../scripts/generate-media-manifest.mjs)가 실행됩니다. 생성된 `src/data/mediaManifest.ts`는 커밋하지 않습니다.

## 기능별 환경 변수

[.env.example](../.env.example)을 참고해 필요한 항목만 저장소 루트의 `.env.local`에 설정합니다. 기존 파일이 있으면 필요한 항목만 추가하세요. 운영 환경의 비밀 값이나 관리자 계정을 문서와 커밋에 포함하지 마세요.

- **관리자 로그인**에는 `ADMIN_SESSION_SECRET`과 계정 설정이 필요합니다. 여러 계정은 `ADMIN_USERS`로, 단일 계정은 `ADMIN_USERNAME`과 `ADMIN_PASSWORD`로 설정합니다. [계정 설정 코드](../src/lib/adminAccounts.ts)를 참고하세요.
- **Vercel에서 편집 내용 저장**에는 Upstash Redis가 필요합니다. `UPSTASH_REDIS_REST_URL`과 `UPSTASH_REDIS_REST_TOKEN` 또는 `KV_REST_API_URL`과 `KV_REST_API_TOKEN`을 한 쌍으로 등록합니다. [CMS 저장 방식](../src/lib/cms-storage.ts)에서 지원하는 이름을 확인할 수 있습니다.
- **문의 메일**은 `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`를 사용합니다. `CONTACT_TO`는 공개 문의 수신처, `ADMIN_CONTACT_TO`는 관리자 문의 수신처입니다.
- **GitHub 자동 반영**에는 해당 저장소의 Contents 읽기·쓰기 권한을 가진 `GITHUB_CONTENT_TOKEN`과 예약 호출을 확인하는 `CRON_SECRET`이 필요합니다. [기본 대상](../src/lib/githubContent.ts)은 `baggychani/Sejongsound`의 `main`입니다. 다른 저장소에서 시험할 때는 `GITHUB_CONTENT_REPO`와 `GITHUB_CONTENT_BRANCH`를 명시해 대상을 분리합니다.
- **Sanity Studio**를 연결할 때만 `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION`을 설정합니다. 공개 페이지의 자음·모음 설명은 [현재 CMS 상태](../src/lib/queries.ts)에서 읽습니다.

## 사이트 문구를 코드로 수정하기

관리자가 저장한 글은 사이트에 먼저 표시됩니다. [Vercel 예약 작업](../vercel.json)이 매일 한국 시각 오전 9시에 [동기화 경로](../src/app/api/cron/sync-code/route.ts)를 호출해 대기 중인 변경을 GitHub에 기록합니다. 따라서 오전 9시 이후에 고친 글은 다음 자동 반영 전까지 저장소에 없을 수 있습니다.

1. `git status`로 로컬 변경을 확인하고 진행 중인 작업을 보존합니다. `main`에서 `git pull --ff-only`로 최신 커밋을 받습니다.
2. 오늘 편집한 글까지 필요하거나 관리자 화면에 **코드에 아직 안 들어간 글**이 표시되면, 직접 문구를 수정하기 전에 아래 명령을 실행합니다. 이 작업은 [운영 사이트에서 글을 받아](../scripts/pull-site-text.mjs) 로컬 JSON 파일을 다시 씁니다.
3. 차이를 검토하고 운영 사이트에서 받은 변경을 별도 커밋으로 남긴 뒤, 원하는 문구를 수정합니다.

```bash
npm run pull-site-text
git diff -- src/data/text src/data/research-content.json
```

코드에서 바꾼 문구는 배포 후 사이트와 관리자 화면에 반영됩니다. 양쪽에서 같은 글을 수정하면 [충돌 처리 로직](../src/lib/cms-code-sync.ts)이 해당 변경을 표시합니다. 관리자 화면에서 내용을 대조한 뒤 유지할 버전을 선택하세요.

GitHub 토큰이 없거나 만료되면 자동 커밋이 지연됩니다. Redis에 저장된 글은 사이트에 계속 표시됩니다. 토큰 설정을 점검하고, 코드로 고치기 전에 위 절차로 최신 글을 받아 두세요.

## 빌드와 배포

```bash
npm run build
npm start
```

빌드 과정에서 [글꼴](../src/app/fonts.ts)을 가져오므로 네트워크 연결이 필요합니다. 로컬 빌드를 확인할 때는 개발 서버와 같은 포트를 동시에 사용하지 않도록 합니다.

운영 사이트는 GitHub `main` 브랜치와 Vercel을 연결해 배포합니다. 제목이 `[cms-save]`로 시작하는 자동 커밋은 [Vercel 설정](../vercel.json)에 따라 다시 빌드하지 않습니다.

`npm run check-env`는 **현재 프로세스에 설정된** SMTP, 수신 주소, Redis와 선택 사항인 Sanity를 검사합니다. 이 스크립트는 `.env.local`을 자동으로 읽지 않습니다. 관리자 계정, GitHub 토큰, 예약 작업 설정은 별도로 확인하세요.
