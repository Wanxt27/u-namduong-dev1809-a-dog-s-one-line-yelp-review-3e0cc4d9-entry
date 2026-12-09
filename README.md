# A Dog's One-Line Yelp Review

[![Competition](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9.svg)](https://make.fun/competitions/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Rank](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/Wanxt27/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9-entry/rank.svg)](https://make.fun/competitions/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)
[![Reward](https://make.fun/badge/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9/Wanxt27/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9-entry/reward.svg)](https://make.fun/competitions/u-namduong-dev1809-a-dog-s-one-line-yelp-review-3e0cc4d9)

One dog, one vacuum, one star — a Yelp review in a single line.

## The review

> The vacuum: 1 star. It eats my fur, screams at the rug, and never once shares the crumbs it steals. Would not recommend — it chased me, and it never even said sorry.

## How it works

`main.ts` builds the review from its three beats (subject + rating, grievances, punchline) and writes it to `/output/entry.txt`, then reads it back and checks it against the gate: 1–200 characters, not only whitespace, a single line. The 1-star rating is part of the joke — the vacuum is judged the way a dog would judge it: by the crumbs it steals and the apology it never gives.

## Run

```sh
node main.ts
```
