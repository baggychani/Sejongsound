<h1 align="center">
  <a href="https://www.sejongsound.org/"><img src="docs/readme/home.jpg" width="100%" alt="세종말소리 · Sejong Speech Sounds"></a>
</h1>

<p align="center">
  <strong><a href="https://www.sejongsound.org/">공식 웹사이트</a></strong> &nbsp;·&nbsp; <a href="https://www.sejongsound.org/research">연구 소개</a> &nbsp;·&nbsp; <a href="docs/DEVELOPMENT.md">개발 문서</a> &nbsp;·&nbsp; <a href="README.en.md">English</a>
</p>

<strong>세종말소리(Sejong Speech Sounds)</strong>는 한국연구재단의 지원을 받은 연구 과제 「훈민정음 제자 원리의 융복합적 실증 및 응용」의 성과를 공개하기 위해 구축한 디지털 아카이브다.

『훈민정음』 해례본의 원문과 풀이, MRI 영상, 조음 애니메이션, 상형도를 자모 단위로 연결하였다.

## 웹사이트 구성

[자음](https://www.sejongsound.org/consonants)과 [모음](https://www.sejongsound.org/vowels) 페이지는 「제자해」의 체계와 현대 음성학의 분류에 따라 두 가지 자모표를 제공한다. [훈민정음](https://www.sejongsound.org/hunminjeongeum) 페이지는 해례본 원문과 풀이를 구절 단위로 병기하고, 본문에 등장하는 자모를 해당 영상 자료와 연결한다.

<p align="center">
  <a href="https://www.sejongsound.org/vowels?view=hunmin"><img src="docs/readme/vowel-chart.jpg" width="49%" alt="모음 페이지의 제자해 분류 화면"></a>
  <a href="https://www.sejongsound.org/hunminjeongeum"><img src="docs/readme/haerye-view.jpg" width="49%" alt="훈민정음 해례본의 원문과 풀이를 병기한 열람 화면"></a>
</p>

자모별 상세 화면에서 열리는 영상 비교 창은 MRI 영상과 조음 애니메이션을 나란히 재생한다. 두 영상의 자모, 유형, 재생 속도는 각각 독립적으로 설정할 수 있다.

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/comparison.jpg">
    <img src="docs/readme/comparison.gif" width="100%" alt="세종말소리 웹사이트의 영상 비교 창. 두 재생 영역에 각각 MRI 영상과 조음 애니메이션을 표시한 화면">
  </picture>
</p>

## 설계 및 구현

Next.js와 TypeScript를 기반으로 공개 웹사이트와 연구진용 콘텐츠 관리 시스템을 하나의 애플리케이션으로 구현하였다. 화면 구성에는 React와 Tailwind CSS를, 첫 화면의 [해례본 3D 뷰어](src/components/showcase/HunminBookViewer.tsx)에는 Three.js와 React Three Fiber를 사용하였다.

- **[자모별 주소 체계](src/hooks/usePhoneticsDeepLink.ts)**　자모별 고유 주소에 선택한 분류 방식을 반영한다. 서버는 자모별로 [페이지 제목과 공유용 설명](src/lib/phonemeRoutes.ts)을 생성한다.
- **[영상 관리](scripts/generate-media-manifest.mjs)**　빌드 시 영상과 상형도 파일 목록을 생성한다. [비교 창](src/components/showcase/phonetics/CompareOverlay.tsx)은 이 목록을 기준으로 재생 가능한 영상 유형만 활성화한다.
- **[다국어 지원](src/lib/i18n.ts)**　한국어를 포함한 14개 언어를 지원한다. 원문과 번역문을 함께 표시하는 화면에는 [언어별 글꼴](src/app/fonts.ts)을 적용하였다.
- **[콘텐츠 관리](src/lib/cms-code-sync.ts)**　연구진이 수정한 해설과 번역은 사이트에 즉시 반영되며, 변경 내역은 매일 GitHub 저장소와 동기화된다. 동일한 항목이 양쪽에서 수정되면 관리자 화면에 두 버전을 표시한다.

## 프로젝트 정보

<table>
  <tr><th width="122">설계·개발</th><td><strong>배기찬</strong> (<a href="https://github.com/baggychani">@baggychani</a>) · 참여연구원</td></tr>
  <tr><th>주관</th><td>(사)세종대왕기념사업회</td></tr>
  <tr><th>협력</th><td>세종국어문화원</td></tr>
  <tr><th>연구 지원</th><td>한국연구재단 글로벌인문사회융합연구지원사업(연구그룹형)<br><a href="https://www.sejongsound.org/research#section-nrf">NRF-2023S1A5A2A21086078</a></td></tr>
  <tr><th>관련 보도</th><td>세종대왕신문 · <a href="https://www.sejongking.co.kr/news/articleView.html?idxno=3627">세종말소리 웹사이트 소개 기사</a> (2026. 9. 13.)</td></tr>
</table>
