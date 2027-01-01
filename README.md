<p>
<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 640px)" srcset="media/hero-mobile-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="media/hero-still.webp">
  <source media="(max-width: 640px)" srcset="media/hero-mobile.webp">
  <img src="media/hero.webp" width="100%" alt="KAMI · A traveler in red faces a white dragon beneath a red moon">
</picture>
</p>

I build **[PatchFilm](https://github.com/kami-io/patchfilm)** and **[Before You PR](https://github.com/kami-io/before-you-pr)** to make code changes easier to review. I work in TypeScript, JavaScript and Python.

## Merged upstream

<p><a href="https://github.com/py-pdf/fpdf2/pull/2469"><picture><source media="(prefers-reduced-motion: reduce) and (max-width: 640px), (prefers-reduced-motion: reduce) and (min-width: 768px) and (max-width: 960px)" srcset="media/crop-wide-still.svg" width="100%"><source media="(prefers-reduced-motion: reduce)" srcset="media/crop-still.svg"><source media="(max-width: 640px), (min-width: 768px) and (max-width: 960px)" srcset="media/crop-wide.svg" width="100%"><img src="media/crop.svg" width="33.3%" align="top" alt="fpdf2 #2469 merged. SVG images fill the frame without blank margins."></picture></a><a href="https://github.com/visjs/vis-network/pull/2689"><picture><source media="(prefers-reduced-motion: reduce) and (max-width: 640px), (prefers-reduced-motion: reduce) and (min-width: 768px) and (max-width: 960px)" srcset="media/nodes-wide-still.svg" width="100%"><source media="(prefers-reduced-motion: reduce)" srcset="media/nodes-still.svg"><source media="(max-width: 640px), (min-width: 768px) and (max-width: 960px)" srcset="media/nodes-wide.svg" width="100%"><img src="media/nodes.svg" width="33.3%" align="top" alt="vis-network #2689 merged. DOT imports preserve the distinct nodes A and a."></picture></a><a href="https://github.com/OthmanAdi/planning-with-files/pull/438"><picture><source media="(prefers-reduced-motion: reduce) and (max-width: 640px), (prefers-reduced-motion: reduce) and (min-width: 768px) and (max-width: 960px)" srcset="media/path-wide-still.svg" width="100%"><source media="(prefers-reduced-motion: reduce)" srcset="media/path-still.svg"><source media="(max-width: 640px), (min-width: 768px) and (max-width: 960px)" srcset="media/path-wide.svg" width="100%"><img src="media/path.svg" width="33.3%" align="top" alt="Planning with Files #438 merged. Git Bash finds Python past a WindowsApps alias."></picture></a></p>

<details>
<summary><strong>Explore the seven merged pull requests and releases</strong></summary>

| Project | What changed |
| --- | --- |
| [vis-network #2689](https://github.com/visjs/vis-network/pull/2689) | Fixed DOT imports so `DiGraph` and `NODE` work while node IDs `A` and `a` stay distinct. Shipped in [v10.3.22](https://github.com/visjs/vis-network/releases/tag/v10.3.22). |
| [Planning with Files #438](https://github.com/OthmanAdi/planning-with-files/pull/438) | Fixed Git Bash hooks that missed Python when a WindowsApps alias came first on `PATH`. Shipped in [v3.37.3](https://github.com/OthmanAdi/planning-with-files/releases/tag/v3.37.3). |
| [fpdf2 #2469](https://github.com/py-pdf/fpdf2/pull/2469) | Fixed SVG `slice` cropping. A square image now fills a 100 × 50 frame without leaving blank margins. [Contributor credit](https://github.com/py-pdf/fpdf2/pull/2516). |
| [pytest-check #246](https://github.com/okken/pytest-check/pull/246) | A test and its worker threads now share one limit for failure details. [Maintainer’s follow-up](https://github.com/okken/pytest-check/pull/246#issuecomment-8271798661). |
| [fastavro #987](https://github.com/fastavro/fastavro/pull/987) | Fixed mypy errors when using `fastavro.reader` and its aliases in type annotations. |
| [Translate Toolkit #6893](https://github.com/translate/translate/pull/6893) | Added `resx2po --monolingual` so a resource like `InsertCard` keeps the same translation key across languages. |
| [eslint-plugin-lit #293](https://github.com/43081j/eslint-plugin-lit/pull/293) | Fixed false positives on static HTML tag names. Mutable tags still trigger the rule. |

</details>

> “In Git Bash, the hook and doctor both found the interpreter in a path with spaces.”
>
> [@OthmanAdi](https://github.com/OthmanAdi/planning-with-files/pull/438#issuecomment-8256988550) · Released in [Planning with Files v3.37.3](https://github.com/OthmanAdi/planning-with-files/releases/tag/v3.37.3)

**Recent submissions** · [Telegram for macOS](https://github.com/TelegramMessenger/telegram-macos/pull/9741) · [VS Code LSP](https://github.com/microsoft/vscode-languageserver-node/pull/2012) · [Smithy Python](https://github.com/smithy-lang/smithy-python/pull/1092) · [Google Fonts](https://github.com/googlefonts/ufo2ft/pull/1031) · [Azure CLI](https://github.com/Azure/azure-cli-dev-tools/pull/567) · [Vercel styled-jsx](https://github.com/vercel/styled-jsx/pull/870)

## Tools I build

### [PatchFilm](https://github.com/kami-io/patchfilm)

A Git diff and a test run become a short animation you can put in a README. Try the example below in the browser, then export it as an SVG.

<a href="https://kami-io.github.io/patchfilm/#lit">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/kami-io/patchfilm/main/media/lit-still.svg">
    <img src="https://raw.githubusercontent.com/kami-io/patchfilm/main/media/lit.svg" width="100%" alt="Lit reports two errors on one button. After a change to the lint rule, the same code has no errors.">
  </picture>
</a>

[Edit this film](https://kami-io.github.io/patchfilm/#lit) · [Check the two runs](https://github.com/kami-io/patchfilm/tree/main/examples#one-button-two-false-positives) · [Read the source](https://github.com/kami-io/patchfilm)

### [Before You PR](https://github.com/kami-io/before-you-pr)

Four checks for pull requests, available as agent skills and command-line scripts. [Test Delta](https://github.com/kami-io/before-you-pr/tree/main/skills/test-delta) catches a missing test even when the total stays the same. [Review Drift](https://github.com/kami-io/before-you-pr/tree/main/skills/review-drift) shows what needs another look after a rebase.

<a href="https://github.com/kami-io/before-you-pr#try-it-offline">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/kami-io/before-you-pr/main/media/demo-still.webp">
    <img src="https://raw.githubusercontent.com/kami-io/before-you-pr/main/media/demo.webp" width="100%" alt="Four checks find a similar pull request, a prior approval rule, a missing test and a changed file after a rebase.">
  </picture>
</a>

[Run the offline demo](https://github.com/kami-io/before-you-pr#try-it-offline) · [Explore all four skills](https://github.com/kami-io/before-you-pr/tree/main/skills) · [Watch the walkthrough](https://github.com/kami-io/before-you-pr/blob/main/media/demo.mp4)
