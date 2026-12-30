<picture>
  <source media="(prefers-reduced-motion: reduce) and (max-width: 640px)" srcset="media/hero-mobile-still.webp">
  <source media="(prefers-reduced-motion: reduce)" srcset="media/hero-still.webp">
  <source media="(max-width: 640px)" srcset="media/hero-mobile.webp">
  <img src="media/hero.webp" width="100%" alt="KAMI · A traveler in red faces a white dragon beneath a red moon">
</picture>

I build tools for AI coding agents. I like questions you can answer with a line of code, a test result or a commit.

## [Before You PR](https://github.com/kami-io/before-you-pr)

Four small checks for the moments when a pull request can go sideways. Each runs on its own, in a terminal or through an agent.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/kami-io/before-you-pr/main/media/demo-still.webp">
  <img src="https://raw.githubusercontent.com/kami-io/before-you-pr/main/media/demo.webp" width="100%" alt="Four offline examples. A similar pull request, a prior approval rule, a missing test and a changed file after a rebase.">
</picture>

[Watch the demo](https://github.com/kami-io/before-you-pr/blob/main/media/demo.mp4) · [Try it offline](https://github.com/kami-io/before-you-pr#try-it-offline) · [Read the code](https://github.com/kami-io/before-you-pr/tree/main/skills)

| When | Ask |
| --- | --- |
| [Issue Overlap](https://github.com/kami-io/before-you-pr/tree/main/skills/issue-overlap) | Is someone already working on this? |
| [Contribution Rules](https://github.com/kami-io/before-you-pr/tree/main/skills/contribution-rules) | Does this project need approval first? |
| [Test Delta](https://github.com/kami-io/before-you-pr/tree/main/skills/test-delta) | Did that failing test pass or disappear? |
| [Review Drift](https://github.com/kami-io/before-you-pr/tree/main/skills/review-drift) | What changed since the last review? |

```sh
npx skills add kami-io/before-you-pr --list
```
