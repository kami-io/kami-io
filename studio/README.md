# Drawing the profile

[Back to KAMI](../README.md) · [Project data](projects.json) · [Renderer](draw.cjs)

The illustrations are SVGs drawn by a Node script. Open a file in a browser to see its animation. The profile also uses static variants for readers who prefer reduced motion.

## Lanterns

![Lanterns beneath a torii gate at dusk](../media/works/festival.svg)

One lantern appears for every entry in [projects.json](projects.json). I add the project after its maintainers merge my pull request. Each entry supplies the repository and PR number so the artwork can be checked against the actual change.

[The renderer](draw.cjs) layers the hills, gate, trees and reflections, then places lanterns from the far shore to the foreground. A seeded generator keeps the stars and ripples in place between runs. The animated and still versions share their geometry.

## Designing a card

[![Google BudouX · Japanese text wraps between phrases](../media/works/budoux-wide.svg)](https://github.com/google/budoux/pull/1640)

The line after the horizontal rule reads **明日は雨です。** (“It will rain tomorrow.”) The [Python fix](https://github.com/google/budoux/pull/1640) preserves phrase wrapping when the previous paragraph has no explicit closing tag. I drew the lettering one phrase at a time so this example works without a Japanese font.

The same files can also generate compact cards when a full illustration would take up too much room.

<p><a href="https://github.com/google/budoux/pull/1640"><img src="../media/works/budoux-link.svg" width="50%" alt="Google BudouX #1640"></a><a href="https://github.com/TelegramMessenger/telegram-macos/pull/9741"><img src="../media/works/telegram-link.svg" width="50%" alt="Telegram for macOS #9741"></a><a href="https://github.com/py-pdf/fpdf2/pull/2469"><img src="../media/works/crop-link.svg" width="50%" alt="fpdf2 #2469"></a><a href="https://github.com/visjs/vis-network/pull/2689"><img src="../media/works/nodes-link.svg" width="50%" alt="vis-network #2689"></a><a href="https://github.com/thiebes/curved-text/pull/93"><img src="../media/works/curved-link-wide.svg" width="100%" alt="Curved Text #93"></a></p>

## Reproduce the illustrations

From the repository root, run these commands with Node.js. Both work offline with no dependencies.

```sh
node studio/draw.cjs
node studio/check.cjs
```

The first command writes the SVGs in [media/works](../media/works/). The second checks the links, local files, lantern count and reduced-motion variants. It does not contact GitHub to verify merge status. I check that separately before editing the project data.
