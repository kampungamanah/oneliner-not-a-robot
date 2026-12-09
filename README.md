# oneliner-not-a-robot

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
[![rank](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/kampungamanah/oneliner-not-a-robot/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/leaderboard)
[![reward](https://make.fun/badge/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8/kampungamanah/oneliner-not-a-robot/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)

Entry for the make.fun bounty [Funniest "I'm Not a Robot" Proof Wins](https://make.fun/bounty/u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8).

`main.ts` (Node standard library only) writes one sentence — at most 25 words, proving its writer is human — to `/output/entry.txt`. The output is fully deterministic: no network access, no clock reads, and no randomness, so every run produces byte-identical text.

## The line

> I failed the CAPTCHA twice, forgot my password, then remembered it at 2am in the shower with shampoo stinging my eyes.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Set `MAKEFUN_OUTPUT_DIR` to write `entry.txt` somewhere else for local testing.

## License

MIT — see [LICENSE](LICENSE).
