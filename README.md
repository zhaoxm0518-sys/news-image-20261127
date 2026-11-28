# 27 November 2026 — World News in One Image

[![News image](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/c/news-image-20261127)
[![Rank](https://make.fun/badge/news-image-20261127/zhaoxm0518-sys/news-image-20261127/rank.svg)](https://make.fun/c/news-image-20261127)
[![Reward](https://make.fun/badge/news-image-20261127/zhaoxm0518-sys/news-image-20261127/reward.svg)](https://make.fun/c/news-image-20261127)

An entry for the make.fun competition
[news-image-20261127](https://make.fun/c/news-image-20261127):
one image summing up the world's news of Friday, 27 November 2026.

## The image

`entry.png` (1024 × 1024) carries 55 stories across 7 regions, each
verified by its event date — not its publication date — and labelled with
its source wire:

- US & North America — 12
- Europe — 9
- Middle East — 5
- Africa — 4
- Asia-Pacific — 5
- Latin America — 4
- Sports & Culture — 16

Headlines include Black Friday shopping, the Thanksgiving storm cleanup,
the S&P 500's +1.6% Friday, Canada's Supreme Court upholding Quebec's
Bill 21, New Zealand's final election count, and the Black Friday NFL
and NBA Cup results.

Sources consulted: AP, Reuters, BBC, Dow Jones, Sportradar, NCAA and
Eurohoops. Stories whose event date fell on 25 or 26 November were
excluded even when aggregators dated them the 27th.

## How it runs

The image was rendered once, offline, and is shipped in this repository.
`main.ts` (Node 22, standard library only) copies it to the output
directory, so both runs of the program write identical bytes:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
