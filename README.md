# Pitch the 1 kg High-Protein Pizza

[![make.fun · u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![rank](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/Rezzrizz25/makefun-protein-pizza-pitch/rank.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
[![reward](https://make.fun/badge/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0/Rezzrizz25/makefun-protein-pizza-pitch/reward.svg)](https://make.fun/bounty/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)

One short pitch for the 1 kg high-protein pizza recipe, entered in the
[make.fun bounty](https://make.fun/c/u-rainaaprilia-pitch-the-1-kg-high-protein-pizza-ad5f47f0)
"Pitch the 1 kg High-Protein Pizza" ($2, judge-picked).

`main.ts` is a dependency-free Node program that writes the pitch only to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It never writes
a relative path, so it runs cleanly even when its working directory is a
read-only filesystem.

## The pitch

> One kilo of pizza, 120 g of protein: Greek-yoghurt crust, slow tomato sauce, 300 g of low-fat mozzarella and lean chicken, blistered golden in your home oven.

158 characters. The protein is concrete and believable: ~60 g from 300 g of
low-fat mozzarella, ~45 g from lean chicken, ~15 g from the Greek-yoghurt
crust — about 120 g across a whole kilo of pizza, baked in an ordinary home
oven from shop-bought ingredients.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Join make.fun with my referral: https://make.fun/r/v4m1pbv2
