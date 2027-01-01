<h1 align="center">
  <a href="https://www.sejongsound.org/"><img src="docs/readme/home.jpg" width="100%" alt="Sejong Speech Sounds · 세종말소리"></a>
</h1>

<p align="center">
  <strong><a href="https://www.sejongsound.org/">Website</a></strong> &nbsp;·&nbsp; <a href="https://www.sejongsound.org/research">Research</a> &nbsp;·&nbsp; <a href="docs/DEVELOPMENT.md">Development (KO)</a> &nbsp;·&nbsp; <a href="README.md">한국어</a>
</p>

**Sejong Speech Sounds** is a digital archive for a research project on the design of Hangeul letters funded by the National Research Foundation of Korea. The archive links passages from the *Hunminjeongeum Haerye* to MRI recordings, animations and illustrations for individual letters.

This repository contains the source code for the public website and the research team’s content management system.

## Website structure

The [consonant](https://www.sejongsound.org/consonants) and [vowel](https://www.sejongsound.org/vowels) charts offer two arrangements of the archive, one based on the *Jejahae* and the other on modern phonetics. The [digital edition](https://www.sejongsound.org/hunminjeongeum) pairs each passage with its interpretation and links the letters in the text to their corresponding media.

<p align="center">
  <a href="https://www.sejongsound.org/vowels?view=hunmin"><img src="docs/readme/vowel-chart.jpg" width="49%" alt="Vowel chart arranged according to the Jejahae"></a>
  <a href="https://www.sejongsound.org/hunminjeongeum"><img src="docs/readme/haerye-view.jpg" width="49%" alt="Text and commentary in the digital edition of the Hunminjeongeum Haerye"></a>
</p>

Individual entries group MRI recordings, animations, anatomical illustrations and commentary. The comparison window has two video players with independent controls for letter, media type and playback speed.

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/readme/comparison.jpg">
    <img src="docs/readme/comparison.gif" width="100%" alt="The website’s comparison window displaying an MRI recording and an animation in separate players">
  </picture>
</p>

## Design and implementation

The public website and the editorial interface share a Next.js application written in TypeScript. The interface uses React and Tailwind CSS. The [3D book viewer](src/components/showcase/HunminBookViewer.tsx) on the home page uses Three.js and React Three Fiber.

- **[Entry URLs](src/hooks/usePhoneticsDeepLink.ts)** Each letter has a dedicated URL that also records the selected classification. The server generates a [title and description](src/lib/phonemeRoutes.ts) for each entry when shared.
- **[Media inventory](scripts/generate-media-manifest.mjs)** The build generates an inventory of videos and diagrams. The [comparison window](src/components/showcase/phonetics/CompareOverlay.tsx) uses it to enable playback controls only for available media.
- **[Localization](src/lib/i18n.ts)** The interface supports 14 languages, including Korean. [Language-specific fonts](src/app/fonts.ts) allow the original text and translations to appear alongside each other.
- **[Content management](src/lib/cms-code-sync.ts)** Editorial changes appear on the website immediately and sync to GitHub daily. If an entry changes in both places, the editor displays both versions for review.

## Project credits

| Role | Details |
| --- | --- |
| Website design and development | **Bae Gi-chan** ([@baggychani](https://github.com/baggychani)) · Participating researcher |
| Lead institution | King Sejong Memorial Society |
| Partner institution | Sejong Institute of Korean Language and Culture |
| Research funding | National Research Foundation of Korea · [NRF-2023S1A5A2A21086078](https://www.sejongsound.org/research#section-nrf) |
| Press | 세종대왕신문 · [Introduction to the Sejong Speech Sounds website](https://www.sejongking.co.kr/news/articleView.html?idxno=3627) (13 September 2026, in Korean) |
