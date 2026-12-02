# Sell Sunscreen to a Vampire

[![Competition](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![Rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/lerrboyy/sell-sunscreen-to-a-vampire/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![Reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/lerrboyy/sell-sunscreen-to-a-vampire/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

A make.fun one-liner entry for [Sell Sunscreen to a Vampire](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae): write the one line that gets a vampire to buy sunscreen.

## The entry

> I was skeptical — I'm 400 years old and allergic to daylight — but Daybreak SPF 90 got me through my own daytime wedding. Five stars. Did not burst into flames.

The pitch is a customer review, not a gag: a vampire leaves five stars because the sunscreen got him through the highest-stakes daylight event he could face — his own daytime wedding — without bursting into flames.

## How it works

`main.ts` (Node stdlib only) writes exactly that one line to `/output/entry.txt` — 160 characters, a single line, no trailing newline. It self-checks the competition gate (1–199 characters, single line, not only whitespace) before writing, clears only the contents of the output directory, and is fully deterministic: run it twice and the bytes are identical.

```sh
node main.ts
```

## License

MIT
