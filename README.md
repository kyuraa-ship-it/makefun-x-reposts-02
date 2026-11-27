# makefun-x-reposts-02

[![make.fun · makefun-x-reposts-02](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/kyuraa-ship-it/makefun-x-reposts-02/rank.svg)](https://make.fun/bounty/makefun-x-reposts-02/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/kyuraa-ship-it/makefun-x-reposts-02/reward.svg)](https://make.fun/bounty/makefun-x-reposts-02?utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)

Quote and reply posts on X for make.fun's newest posts — 15 posts from one public account, each tied to a different post of @makefunai's pool, carrying make.fun and the entrant's play code. Places go by reposts, quotes and likes: 2 points per repost and per quote, 1 per like, summed over all posts. The program only hands the house the list of the posts: `main.ts` copies `POSTS.json` to `/output`.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POSTS.json` holds the entry's posts as `{"posts": ["https://x.com/<handle>/status/<id>", ...]}` — 1 to 15 posts, all from the same public X account, each a quote of or a direct reply to a different pool post of @makefunai (pool floor: https://x.com/makefunai/status/2125053632605196760). See `DRAFTS.md` for the post texts and the pool posts they answer.

Entered on [make.fun](https://make.fun/?ref=g0wb6g14&utm_source=github&utm_medium=readme&utm_campaign=makefun-x-reposts-02)
