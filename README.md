# Boost X — boost-x-daily-20261219-2000

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261219-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261219-2000/hermankoles/boost-x-20261219/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261219-2000/hermankoles/boost-x-20261219/reward.svg)

Entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261219-2000).

Four quote posts from [@noverina_dwi](https://x.com/noverina_dwi), each quoting a different @makefunai pool post, each carrying its play code, each target liked:

| Play code | Post |
| --- | --- |
| `makefun-ember-potato-abacus` | https://x.com/noverina_dwi/status/2134511025089331709 |
| `makefun-sandbar-quiver-acorn` | https://x.com/noverina_dwi/status/2134511303679234303 |
| `makefun-truffle-lamb-pencil` | https://x.com/noverina_dwi/status/2134511411598672150 |
| `makefun-mint-fossil-falcon` | https://x.com/noverina_dwi/status/2134511696521932970 |

`POSTS.json` at the root lists the four post addresses. `main.ts` (Node 22, standard library only) validates the list and writes a deterministic dossier plus a copy of `POSTS.json` into `MAKEFUN_OUTPUT_DIR`:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed; see `LICENSE`.
