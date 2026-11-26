# 26 November 2026 World News in One Image

[![make.fun · news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/FiluFafayo/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/FiluFafayo/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261126)

A dense one-page newspaper front page that sums up Thursday 26 November 2026 in
a single 1024×1024 image: a masthead with the date, a UTC timeline of the day's
key moments, a "day in numbers" strip, three hero stories with original
illustrations (new US tariffs on 14 partners, two tankers hitting sea mines in
the Strait of Hormuz, the first Pakistani astronaut aboard China's Tiangong),
ten more medium stories, a world map with pins, and a numbered "also on" list —
45 stories in total, every one from 26 November 2026, each carrying its source
and a CONFIRMED / OFFICIAL / REPORTED badge. A footer date check lists the
stories deliberately left out because they happened on an earlier day or have
not happened yet.

Bounty: https://make.fun/bounty/news-image-20261126

## How it works

`main.ts` (Node 22, standard library only, no network) reads the pre-rendered
`entry.png` next to it, validates it before writing anything — it must be a
1024×1024 PNG, at most 1 MiB, starting with the PNG magic bytes and ending
with a well-formed IEND chunk — then copies it to
`$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`), sets the mode to `0644`,
and re-reads the written file to confirm it matches the source byte for byte.
The program is deterministic: every run writes identical bytes.

The image itself was rendered by `compose-frontpage.mjs` (kept out of this
repository), a small Node script using only built-in modules: it decodes the
three hero illustrations with its own PNG decoder, draws the page on a bitmap
canvas with a hand-defined 5×7 font so every word is rendered from exact
strings, and encodes the result with its own PNG encoder.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
