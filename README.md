<h1 align="center">
  <a href="https://www.sejongsound.org/"><img src="docs/readme/home.jpg" width="100%" alt="세종말소리 · Sejong Speech Sounds"></a>
</h1>

<p align="center">
  <strong><a href="https://www.sejongsound.org/">공식 사이트</a></strong> &nbsp;·&nbsp; <a href="https://www.sejongsound.org/research">연구 소개</a> &nbsp;·&nbsp; <a href="docs/DEVELOPMENT.md">개발 문서</a> &nbsp;·&nbsp; <a href="README.en.md">English</a>
</p>

**세종말소리**는 『훈민정음』 해례본에 기록된 한글의 제자 원리를 MRI 영상으로 살펴보는 연구 아카이브입니다. 이 저장소에는 해례본 원문과 풀이, 발음 영상, 상형도를 한 글자씩 연결한 웹사이트의 소스 코드가 담겨 있습니다.

## ‘ㄴ’은 무엇을 본떴을까요?

‘나’를 천천히 발음해 보세요. 처음에 윗잇몸에 닿아 있던 혀끝이 ‘ㅏ’로 넘어가면서 떨어집니다. 해례본의 「제자해」는 혀가 윗잇몸에 닿는 모양을 본떠 ‘ㄴ’을 만들었다고 설명합니다.

<p align="center">
  <a href="https://www.sejongsound.org/consonants/n">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/nieun-still.png">
      <img src="docs/readme/nieun.gif" width="100%" alt="‘나’를 발음하는 동안 혀끝이 윗잇몸에서 떨어지는 모습. 왼쪽은 MRI, 오른쪽은 조음 애니메이션입니다.">
    </picture>
  </a>
  <br>
  <sub>‘나’ [na]　·　왼쪽은 MRI, 오른쪽은 조음 애니메이션입니다. 두 영상의 첫 2초를 절반 속도로 보여 줍니다.</sub>
</p>

[‘ㄴ’ 발음 보기](https://www.sejongsound.org/consonants/n)에서 **비교하기**를 누르고 오른쪽에 **ㅁ**을 골라 보세요. 두 소리 모두 공기가 코로 빠져나갑니다. ‘ㄴ’을 낼 때는 혀끝이 윗잇몸에 닿고, ‘ㅁ’을 낼 때는 두 입술이 맞닿습니다.

## 해례본에서 발음 영상까지

<p align="center">
  <a href="https://www.sejongsound.org/hunminjeongeum"><img src="docs/readme/haerye.jpg" width="49%" alt="훈민정음 초성자 55번 구절과 ㄴ의 제자 원리 풀이"></a>
  <a href="https://www.sejongsound.org/consonants/n"><img src="docs/readme/letter.jpg" width="49%" alt="ㄴ의 MRI 영상과 조음 애니메이션, 혀 위치 위에 ㄴ을 표시한 상형도"></a>
</p>

- **[훈민정음](https://www.sejongsound.org/hunminjeongeum)**　초성자 55번에서 한자에 마우스를 올리면 훈과 음을 읽을 수 있습니다. 풀이 아래의 **ㄴ 발음 보기**를 누르면 해당 글자의 영상이 열립니다.
- **[자음 19개](https://www.sejongsound.org/consonants)**　현대 음성학의 분류와 [제자해의 배열](https://www.sejongsound.org/consonants?view=hunmin)을 오가며 글자를 살펴보세요. ‘ㄴ’의 상형도를 누르면 혀 위에 글자의 윤곽이 나타납니다.
- **[모음 21개](https://www.sejongsound.org/vowels)**　현대 한국어의 단모음과 이중모음을 비교하거나, [제자해의 모음표](https://www.sejongsound.org/vowels?view=hunmin)에서 ㆍ(하늘), ㅡ(땅), ㅣ(사람)가 다른 글자로 이어지는 과정을 따라가 보세요.

## 연구 과제와 연구진

**훈민정음 제자 원리의 융복합적 실증 및 응용**

연구진은 제주 방언 화자 15명, 서울 방언 화자 51명, 중국어 화자 7명 등 총 73명의 발음을 조사했습니다. 3T MRI로 발음 기관의 움직임을 촬영하면서 음성을 함께 녹음해, 입안의 모양과 소리가 어떻게 달라지는지 분석했습니다. [연구 방법과 주요 성과](https://www.sejongsound.org/research#section-overview)

<table>
  <tr><th width="124">연구 기간</th><td>2023년 6월 1일 – 2026년 5월 31일</td></tr>
  <tr><th>주관 · 협력</th><td>(사)세종대왕기념사업회 · 세종국어문화원</td></tr>
  <tr><th>연구책임자</th><td>김슬옹</td></tr>
  <tr><th>공동연구원</th><td>김진아 · 이은상 · 이호영 · 최홍식　<a href="https://www.sejongsound.org/research#section-team">전체 연구진</a></td></tr>
  <tr><th>연구 지원</th><td>한국연구재단 글로벌인문사회융합연구지원사업(연구그룹형) · <a href="https://www.sejongsound.org/research#section-nrf">NRF-2023S1A5A2A21086078</a></td></tr>
</table>

## 웹사이트 설계와 개발

**배기찬** ([@baggychani](https://github.com/baggychani)) · 참여연구원, 웹사이트 설계 및 개발

해례본에서 읽은 글자의 발음을 바로 확인하고, 여러 발음을 나란히 비교할 수 있도록 화면을 설계했습니다. 연구진은 같은 사이트에서 설명을 고치고 번역을 관리합니다.

- **[원문과 발음 연결](src/data/hunminjeongeumPassages.ts)**　해례본의 각 구절에 관련 자모를 연결했습니다. [글자별 주소](src/lib/phonemeRoutes.ts)로 들어오면 해당 글자의 자료가 바로 열립니다.
- **[영상 비교](src/components/showcase/phonetics/CompareOverlay.tsx)**　양쪽에서 자모와 영상 종류를 따로 고르고, 한쪽만 0.5배속이나 0.7배속으로 늦춰 빠른 조음 동작을 살필 수 있습니다.
- **[14개 언어 지원](src/lib/i18n.ts)**　한국어 자모와 원문을 유지하면서 화면 안내와 풀이를 언어별로 제공합니다. 여러 언어의 글자가 한 화면에서도 잘 보이도록 [문자별 글꼴](src/app/fonts.ts)을 적용했습니다.
- **[연구 자료 편집](src/lib/cms-code-sync.ts)**　연구진이 관리자 화면에서 고친 글을 사이트에 바로 반영합니다. 같은 문장을 코드에서도 수정한 경우에는 두 버전을 대조해 선택할 수 있습니다.

사이트는 Next.js, TypeScript, React로 구현했습니다. 첫 화면의 [해례본 3D 뷰어](src/components/showcase/HunminBookViewer.tsx)는 Three.js와 React Three Fiber를 사용합니다. [로컬 실행과 운영 안내](docs/DEVELOPMENT.md)에서 설치, 빌드, 콘텐츠 동기화 방법을 확인할 수 있습니다.

## 논문과 언론 보도

**관련 논문**

- 최홍식 외 (2026). [훈민정음 제자해 중 어금닛소리(아음, 牙音) 글자의 MRI 기반 조음위치 분석 ―조음위치각 측정을 중심으로―](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003387004). 『한글』 87(3), 727–762.
- 최홍식 외 (2026). [훈민정음 중성자 중 초출자와 재출자 제자해 설명에 대한 MR 영상의학적 융합 연구](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003333123). 『대한후두음성언어의학회지』 37(1), 19–32.

**언론 보도**

- 세종대왕신문 (2026. 9. 13.)　[세종말소리를 안내합니다](https://www.sejongking.co.kr/news/articleView.html?idxno=3627)
- 연합뉴스 (2026. 10. 8.)　[AI시대의 국어문화·MRI로 본 발음 구조…한글날 100돌 학술대회](https://www.yna.co.kr/view/AKR20261008019300005)

## 인용과 자료 이용

웹 자료를 인용할 때는 해당 글자의 주소와 열람일을 함께 적어 주세요. 연구 결과를 인용할 때는 위 논문의 서지 정보를 참고해 주세요.

> 세종말소리. 「ㄴ(니은)」, 자음. [www.sejongsound.org/consonants/n](https://www.sejongsound.org/consonants/n) (열람일 기재).

현재 소스 코드에 별도 라이선스가 명시되어 있지 않습니다. MRI 영상, 음성, 애니메이션, 상형도와 해설의 재사용 범위 및 연구 협력은 [sejong@sejongkorea.org](mailto:sejong@sejongkorea.org)로 문의해 주세요.
