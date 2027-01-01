<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 640px)" srcset="media/hero-mobile-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="media/hero-still.webp">
  <source media="(max-width: 640px)" srcset="media/hero-mobile.webp">
  <img src="media/hero.webp" width="100%" alt="KAMI · A traveler in red faces a white dragon beneath a red moon">
</picture>

I build open-source tools for code review. I work in **JavaScript**, **TypeScript** and **Python**.

## Merged upstream

| Project | What changed |
| --- | --- |
| [vis-network #2689](https://github.com/visjs/vis-network/pull/2689) | Fixed DOT imports so `DiGraph` and `NODE` work while node IDs `A` and `a` stay distinct. Shipped in [v10.3.22](https://github.com/visjs/vis-network/releases/tag/v10.3.22). |
| [Planning with Files #438](https://github.com/OthmanAdi/planning-with-files/pull/438) | Fixed Git Bash hooks that missed Python when a WindowsApps alias came first on `PATH`. Shipped in [v3.37.3](https://github.com/OthmanAdi/planning-with-files/releases/tag/v3.37.3). |
| [fpdf2 #2469](https://github.com/py-pdf/fpdf2/pull/2469) | Fixed SVG `slice` cropping. A square image now fills a 100 × 50 frame without leaving blank margins. [Contributor credit](https://github.com/py-pdf/fpdf2/pull/2516). |
| [pytest-check #246](https://github.com/okken/pytest-check/pull/246) | Fixed the failure limit so a test and its helper threads report the first failures together. |
| [fastavro #987](https://github.com/fastavro/fastavro/pull/987) | Fixed mypy errors when using `fastavro.reader` and its aliases in type annotations. |

<details>
<summary>More merged changes</summary>

| Project | What changed |
| --- | --- |
| [Translate Toolkit #6893](https://github.com/translate/translate/pull/6893) | Added `resx2po --monolingual` so a resource like `InsertCard` keeps the same translation key across languages. |
| [eslint-plugin-lit #293](https://github.com/43081j/eslint-plugin-lit/pull/293) | Fixed false positives on static HTML tag names. Mutable tags still trigger the rule. |

</details>

## [PatchFilm](https://github.com/kami-io/patchfilm)

Turn a Git diff and test output into a three-scene animation. The browser editor, CLI and agent skill use the same SVG renderer.

[Version 1.3.0](https://github.com/kami-io/patchfilm/releases/tag/v1.3.0) keeps edits near the end of long lines in view. You can see `false` change to `true` even after a long, identical prefix.

<a href="https://kami-io.github.io/patchfilm/#lit">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/kami-io/patchfilm/main/media/lit-still.svg">
    <img src="https://raw.githubusercontent.com/kami-io/patchfilm/main/media/lit.svg" width="100%" alt="Lit reports two errors on one button. After a change to the lint rule, the same code has no errors.">
  </picture>
</a>

[Edit this film](https://kami-io.github.io/patchfilm/#lit) · [Check the two runs](https://github.com/kami-io/patchfilm/tree/main/examples#one-button-two-false-positives) · [Read the source](https://github.com/kami-io/patchfilm)

## [Before You PR](https://github.com/kami-io/before-you-pr)

Four skills for coding agents and the terminal. [Test Delta](https://github.com/kami-io/before-you-pr/tree/main/skills/test-delta) catches a missing test even when the total stays the same. [Review Drift](https://github.com/kami-io/before-you-pr/tree/main/skills/review-drift) shows what needs another look after a rebase.

<a href="https://github.com/kami-io/before-you-pr#try-it-offline">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/kami-io/before-you-pr/main/media/demo-still.webp">
    <img src="https://raw.githubusercontent.com/kami-io/before-you-pr/main/media/demo.webp" width="100%" alt="Four checks find a similar pull request, a prior approval rule, a missing test and a changed file after a rebase.">
  </picture>
</a>

[Run the offline demo](https://github.com/kami-io/before-you-pr#try-it-offline) · [Explore all four skills](https://github.com/kami-io/before-you-pr/tree/main/skills) · [Watch the walkthrough](https://github.com/kami-io/before-you-pr/blob/main/media/demo.mp4)
