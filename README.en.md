<h1 align="center">
  <a href="https://www.sejongsound.org/"><img src="docs/readme/home.jpg" width="100%" alt="Sejong Speech Sounds · 세종말소리"></a>
</h1>

<p align="center">
  <strong><a href="https://www.sejongsound.org/">Website</a></strong> &nbsp;·&nbsp; <a href="https://www.sejongsound.org/research">Research</a> &nbsp;·&nbsp; <a href="docs/DEVELOPMENT.md">Dev guide (KO)</a> &nbsp;·&nbsp; <a href="README.md">한국어</a>
</p>

**Sejong Speech Sounds** brings together two ways of studying Hangeul, the Korean alphabet. The *Hunminjeongeum Haerye* explains how its letters were designed in the fifteenth century. MRI recordings show how Korean speakers produce the sounds today. This repository contains the code for the web archive that lets readers explore them together.

## Where does your tongue touch when you say “n”?

Say **나** [na] slowly. The tip of your tongue touches the ridge behind your upper teeth, then drops as you move into the vowel. The *Jejahae*, the chapter on letter design, describes the shape of **ㄴ** (*nieun*) as a depiction of that contact.

<p align="center">
  <a href="https://www.sejongsound.org/consonants/n">
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/nieun-still.png">
      <img src="docs/readme/nieun.gif" width="100%" alt="The tongue tip releases as the speaker moves from [n] into [a]. MRI on the left, animation on the right.">
    </picture>
  </a>
  <br>
  <sub>나 [na]　·　MRI recording on the left and an animation of articulation on the right. The first two seconds of each clip play at half speed.</sub>
</p>

[Open ㄴ in the archive](https://www.sejongsound.org/consonants/n), choose **Compare**, and select **ㅁ** [m] on the right. Both sounds let air pass through the nose. Watch where the mouth closes for each sound. For [n], the tongue makes contact behind the teeth. For [m], the lips come together.

## From the text to the recording

<p align="center">
  <a href="https://www.sejongsound.org/hunminjeongeum"><img src="docs/readme/haerye.jpg" width="49%" alt="Passage 55 in the section on initial consonants, with a link to the sound of ㄴ"></a>
  <a href="https://www.sejongsound.org/consonants/n"><img src="docs/readme/letter.jpg" width="49%" alt="MRI, animation, and an anatomical illustration with ㄴ traced over the tongue"></a>
</p>

Choose **English** from the **Language** menu on the site. The screenshots above show the Korean interface.

- **[Hunminjeongeum](https://www.sejongsound.org/hunminjeongeum)**　Find passage 55 in the first chapter. Hover over a Chinese character for its Korean reading and meaning, then follow the link below the passage to open the recordings for ㄴ.
- **[19 consonants](https://www.sejongsound.org/consonants)**　Switch between modern phonetic categories and the [historical arrangement](https://www.sejongsound.org/consonants?view=hunmin). Tap the anatomical diagram for ㄴ to see the letter traced over the tongue.
- **[21 vowels](https://www.sejongsound.org/vowels)**　Explore modern Korean monophthongs and diphthongs. In the [historical chart](https://www.sejongsound.org/vowels?view=hunmin), trace how ㆍ (heaven), ㅡ (earth), and ㅣ (human) combine to form other letters.

## Research and people

**A Convergence Demonstration and Application of the Principles of the Creation of Hunminjeongeum Characters**

The team studied the speech of 73 participants, including speakers of the Jeju and Seoul varieties of Korean and speakers of Chinese. They recorded audio during 3T MRI scans to relate changes in the shape of the vocal tract to the sounds speakers produced. [Methods and findings](https://www.sejongsound.org/research#section-overview)

| Project | Details |
| --- | --- |
| Research period | 1 June 2023 – 31 May 2026 |
| Lead and partner | King Sejong Memorial Society · Sejong Institute of Korean Language and Culture |
| Principal investigator | Kim Seul-ong |
| Co-investigators | Kim Jin-a, Lee Eun-sang, Lee Ho-young and Choi Hong-sik · [Full team](https://www.sejongsound.org/research#section-team) |
| Support | National Research Foundation of Korea · [NRF-2023S1A5A2A21086078](https://www.sejongsound.org/research#section-nrf) |

## Website design and development

**Bae Gi-chan** ([@baggychani](https://github.com/baggychani)) · Participating researcher, web design and development

Readers can move from a passage to a recording and compare two sounds without leaving the page. Researchers use the same site to revise the commentary and manage translations.

| Feature | Implementation |
| --- | --- |
| [Passages and recordings](src/data/hunminjeongeumPassages.ts) | Each passage links to the letters it discusses. Each letter has a shareable address that opens its entry directly. |
| [Video comparison](src/components/showcase/phonetics/CompareOverlay.tsx) | Readers choose the letter, recording or animation, and playback speed independently on each side. Slowing one clip to 0.5× or 0.7× makes brief movements easier to follow. |
| [14 interface languages](src/lib/i18n.ts) | The Korean letters and source text remain visible alongside translated explanations. [Language-specific fonts](src/app/fonts.ts) support mixed scripts on the same page. |
| [Editorial workflow](src/lib/cms-code-sync.ts) | Researchers can publish text changes through the editor. If the same text changes in the repository, the editor flags the difference for review. |

The site uses Next.js, TypeScript and React. The [3D book viewer](src/components/showcase/HunminBookViewer.tsx) uses Three.js and React Three Fiber. For a local preview, run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000). The [development guide](docs/DEVELOPMENT.md) covers builds, configuration and content updates in Korean.

## Research papers and coverage

**Selected papers** · Korean with English abstracts

- Choi et al. (2026). [MRI analysis of articulation for ㄱ, ㅋ, ㄲ and ㆁ in the *Jejahae*](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003387004). *Hangeul*, 87(3), 727–762.
- Choi et al. (2026). [An MRI study of the four primary and four secondary vowel letters](https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003333123). *Journal of Korean Society of Laryngology, Phoniatrics and Logopedics*, 37(1), 19–32.

**Press coverage** · Korean

- 13 September 2026 · 세종대왕신문　[Introducing Sejong Speech Sounds](https://www.sejongking.co.kr/news/articleView.html?idxno=3627)
- 8 October 2026 · Yonhap News Agency　[Hangeul Day conferences and MRI research on speech production](https://www.yna.co.kr/view/AKR20261008019300005)

## Citation and reuse

To cite an entry, include its title, direct link and the date you viewed it. For research findings, cite the relevant paper.

> Sejong Speech Sounds. “ㄴ (Nieun).” Consonants. [www.sejongsound.org/consonants/n](https://www.sejongsound.org/consonants/n) (accessed day month year).

This repository does not specify a public license for the source code. For questions about reusing recordings, animations, diagrams or commentary, or to discuss research collaboration, contact [sejong@sejongkorea.org](mailto:sejong@sejongkorea.org).
