[![make.fun](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/farah2222/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/farah2222/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126)

# news-image-20261126 — The World Today: Thursday 26 November 2026

A flat-colour newspaper front page that sums up the world's news of
Thursday 26 November 2026 in one image (1024×1024 PNG). The program is a
one-line Node 22 script that copies the image to the output directory; the
image itself is drawn from scratch with PIL primitives by `build_image.py`
(masthead, date strip, one lead story and five more stories, each with a
small flat icon).

Bounty: https://make.fun/bounty/news-image-20261126

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`build_image.py` regenerates `entry/entry.png` deterministically
(two runs produce identical bytes).

## The six stories

All six happened or were first reported on Thursday 26 November 2026.

| # | Beat | Story | Source |
|---|------|-------|--------|
| 1 | Energy (lead) | Brent crude topped $94 after Yemen's Houthis claimed attacks on Saudi Arabia's largest refinery, Ras Tanura, and Riyadh's financial district, raising fears of Middle East energy disruption. | SimpleLife.news daily brief, 26 Nov 2026 |
| 2 | Trade | The US proposed new tariffs on 14 trading partners under a Section 301 overcapacity probe — Taiwan facing up to 15% (lowest tier, with Japan, South Korea, EU, Switzerland); Trump announced new tariffs on Japan, China, the EU and others. | SimpleLife.news, 26 Nov 2026 |
| 3 | Technology | Nvidia turmoil — Jensen Huang resigned amid espionage probes and a scramble for Nvidia; the US attorney general dodged questions on an Nvidia investigation; the US tightened remote AI chip access rules as thousands of Nvidia B300 GPUs seek new buyers. | C54 News / SimpleLife.news, 26 Nov 2026 |
| 4 | Space | Pakistan's first astronaut, Muhammad Zeeshan Ali, flew aboard China's Shenzhou-24 and docked with the Tiangong space station — the first foreign astronaut to visit Tiangong. | selfstudys / studmentor 26 Nov 2026 headlines |
| 5 | Ukraine war | Russia's own figures show nearly 500,000 Russian military deaths in the Ukraine war (BBC analysis of leaked statistics: at least 490,334). | JagranJosh / EUR Radio, 26 Nov 2026 |
| 6 | World | Norway's supreme court ruled climate-disputed oil licences invalid; Kenya discharged its last Ebola patient as the DRC death toll surpassed 5,300. | C54 News, 26 Nov 2026 |

## License

MIT — see [LICENSE](LICENSE).
