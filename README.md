# makefun-boost-x-20des

[![make.fun](https://make.fun/badge/boost-x-daily-20261220-2000.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261220-2000/Albertard/makefun-boost-x-20des/rank.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261220-2000/Albertard/makefun-boost-x-20des/reward.svg)](https://make.fun/bounty/boost-x-daily-20261220-2000)

Entry for the make.fun bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261220-2000)
on [make.fun](https://make.fun): quote posts from @Albertardira_, each
answering a different recent post by [@makefunai](https://x.com/makefunai),
each carrying make.fun, a tag of @makefunai, and one play code, with a like
on every make.fun post answered.

## Posts

1. https://x.com/Albertardira_/status/2134806111563997218
2. https://x.com/Albertardira_/status/2134806590960414984
3. https://x.com/Albertardira_/status/2134806892480495988
4. https://x.com/Albertardira_/status/2134807131585171594

See `POSTS.json` and `EVIDENCE.md`.

## Program

`main.ts` (Node 22, standard library only) validates `POSTS.json` — one to
four distinct X status addresses from one account — and writes a normalised
copy plus a deterministic `receipt.txt` to the output directory. No network
needed:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
