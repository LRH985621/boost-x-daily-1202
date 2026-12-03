# Boost X — make.fun daily round

[![make.fun · boost-x-daily-20261202-0600](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/LRH985621/boost-x-daily-1202/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/LRH985621/boost-x-daily-1202/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261202-0600):
up to four quote posts from one public X account, each quoting a different
@makefunai post from the pool (posts at or above the floor post
https://x.com/makefunai/status/2127530658725556464), each carrying `make.fun`
and the play code `makefun-nectar-applause-flapjack`, with a like on each
@makefunai post answered. The top 50 entries share $100; scoring is 2 points
per repost and per quote and 1 point per like, summed over the posts.

## The posts

`POSTS.json` at the repository root names the quote posts, all by
[@LIRONGHUAutlp](https://x.com/LIRONGHUAutlp), all public, all published
2026-12-03 before the deadline 2026-12-03 14:00 CST. Each quotes a
different @makefunai post from the pool and carries `make.fun` plus the play
code `makefun-nectar-applause-flapjack`; each quoted @makefunai post was
liked.

1. https://x.com/LIRONGHUAutlp/status/2128281847641866319 — quotes the floor post https://x.com/makefunai/status/2127530658725556464 ("Make Minecraft (with a twist!)")
2. https://x.com/LIRONGHUAutlp/status/2128282117838950471 — quotes CiteSure https://x.com/makefunai/status/2127569594709884952
3. https://x.com/LIRONGHUAutlp/status/2128282331568071157 — quotes Nat Eliason / Felix and Claw Mart https://x.com/makefunai/status/2127762996738888175
4. https://x.com/LIRONGHUAutlp/status/2128282555573227751 — quotes Wave AI / Josh Mohrer https://x.com/makefunai/status/2127815299768492175

## The program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
to `/output/posts.json`. It runs twice and writes the same bytes both times.
Nothing it writes is scored — the house reads `POSTS.json` from this
repository and the posts themselves.
