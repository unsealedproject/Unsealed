# Unsealed

**Family courts decide where children live. Unsealed shows the money around them.**

Who the judges are. Who paid for their campaigns. What Washington pays each state to collect child support, and how little it pays for parenting time. What parents pay to be heard. Every number links to the record it came from.

- Site: **https://unsealed.is**
- Tor: **rdua7tdy2557n23gsvhndykigmvp4lfpchumcu4dcv3s6azu5ejg3xyd.onion**
- Mistake on a page? [Tell us](https://github.com/unsealedproject/Unsealed/issues/new/choose)
- Want to help? [Pick a job](TASKS.md)

## What's on the site

| Part | What you can look up |
|---|---|
| **Judges and courts** | 14,683 judges and court officers in 3,140 counties and jurisdictions, each with a link to a source that lists them |
| **Campaign money** | Who gave to judges' campaigns and what the campaigns spent, in 29 states so far |
| **Child-support money** | What each state collects, spends and gets back from the federal government, by year. By county where a state publishes it |
| **Parenting time** | The federal parenting-time grant beside the cost of collecting support, for every state |
| **Fees, pay and pensions** | Filing fees, judges' pay, and where court fees help pay for salaries or retirement |
| **How cases end** | Custody, protective orders and divorces, from the courts' own counts |
| **Court decisions** | 44,891 published opinions, by state |
| **Documents** | 3,238 source records: reports, audits, contracts, laws and campaign filings |
| **Articles** | 71 stories that follow the money, with sources and short facts anyone can quote |
| **Share your case** | An anonymous form. Results appear only as totals, and only after 10 or more people from a place have shared |

Counts are from December 29, 2026.

## Why we built it

The federal government pays back 66 cents of every dollar a state spends collecting child support. It doesn't pay back the cost of parenting-time orders. In fiscal 2025, states spent about $699 collecting support for every $1 in federal parenting-time grants. ([See the numbers and sources](https://unsealed.is/compare/).)

Judges in much of the country also run for office, and the lawyers who appear in front of them are often the donors. Those records are public. They're also scattered across court websites, PDFs and paper forms. This project puts them in one place, in plain words.

## How we check facts

1. **We open the source.** Not a summary of it. If we can't open it, it doesn't go in.
2. **We record where it came from.** [`site/mapdata/facts.csv`](site/mapdata/facts.csv) lists 83,007 figures with the source, the link, the table or page, any math we did, and the date we read it.
3. **We add it up.** State totals have to match the federal total in the same report. [The results are public](https://unsealed.is/checks/), including the ones still open.
4. **We match people carefully.** A campaign filing is tied to a judge only when the name agrees and so does the court, county or district. If we aren't sure, it stays out.
5. **We leave private people out.** No parents, no children, no home addresses.

## Run it on your computer

You need Git and Python 3. There's nothing else to install and nothing to build.

```
git clone --depth 1 https://github.com/unsealedproject/Unsealed.git
cd Unsealed/site
python3 -m http.server 8000
```

Open http://localhost:8000. On Windows, type `python` instead of `python3`.

**What works:** every page, the search, the state and county maps, the charts and the data files.

**What doesn't, and why:**

| Missing | Why |
|---|---|
| Street-level background map | The files are too big for GitHub |
| Saved copies of source documents | Too big. Each document's page still links to the original |
| Share, edit and case-search pages | They run on the server |
| Warrant canary | It's signed, so it's published only on the site |

## Where things are

```
site/                    The site as published
  index.html             Home page and map
  style.css              All the styles, one file
  map.js                 The map: country, state, county, courthouse, judge
  ch.js                  Shared chart and number code
  dash.js  years.js      Dashboard and year-by-year charts
  search.js              Site search
  givers.js  pay.js      Donor search and judges' pay search
  vault.js               Document search
  s/<state>/             One folder per state: courts, money, laws, complaints
  s/<state>/<county>/    One page per county, with its judges
  articles/              The stories
  compare/  dashboard/   State against state, and over time
  checks/  methods/      How the numbers are checked and worked out
  lib/                   MapLibre, PMTiles and TopoJSON, hosted here
  mapdata/               The data (see below)
contribute/              Blank spreadsheets to fill in
.github/                 The forms for issues and pull requests
Everything else          The first version of the site, kept for its history
```

The `.html` pages are written by a program that reads the data. That program isn't in this repository yet, so a hand edit to a page gets overwritten the next time it runs. To change a page's words or numbers, open an issue. To change how the site looks or works, edit the `.js` files or `style.css`.

## The data

All of it is free to use. Open any `.csv` in a spreadsheet program.

| File in `site/mapdata/` | One row is | Rows |
|---|---|---|
| `facts.csv` | One checked figure and its source | 83,007 |
| `years.csv` | One state, one figure, one federal fiscal year | 79,711 |
| `county-years.csv` | One county, one figure, one year | 27,711 |
| `case-outcomes.csv` | How one type of case ended in one county in one year | 46,928 |
| `case-length.csv` | How long cases took, by county and year | 6,104 |
| `support_audits.csv` | Child-support money reported in one federal audit | 30,478 |
| `restraining-orders.csv` | How requests ended, by county and year | 1,382 |
| `maryland-protective-orders.csv`, `missouri-family-cases.csv`, `new-hampshire-orders.csv`, `new-jersey-family-court.csv` | State court counts | 4,422 in all |

If you publish something from it, please link to the page or to the original source.

## Privacy

**Reading the site.** No cookies, accounts, analytics, ads or files from other companies. Pages work without JavaScript. The map, the searches, the moving parts of the charts and the letter worksheet need it.

**Sharing a case.** The form never asks for a name. Case numbers and exact days are locked when they're saved, and the key isn't on the server. Nothing is shown on its own. The full explanation is on the [privacy page](https://unsealed.is/privacy/).

**Helping here.** GitHub is a separate company and has its own rules. Read [Protect yourself](CONTRIBUTING.md#protect-yourself) before you post.

## How to help

You don't have to write code. Most of what we need is patient reading.

| If you can… | Start with |
|---|---|
| Read a public record and type what it says | [Research jobs](TASKS.md#research) |
| Write JavaScript, CSS or Python | [Code jobs](TASKS.md#code) |
| Use a screen reader, or an old or slow phone | [Testing jobs](TASKS.md#testing) |
| Look for security holes | [SECURITY.md](SECURITY.md) |

[CONTRIBUTING.md](CONTRIBUTING.md) walks through each one step by step.

## License

Code: [GPL v3](LICENSE). Data and writing: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Contact

- Wrong fact, broken page or new lead: [open an issue](https://github.com/unsealedproject/Unsealed/issues/new/choose)
- Security problem: follow [SECURITY.md](SECURITY.md). Don't open an issue
- Reporters: https://unsealed.is/press/
- Anything else: unsealedproject@proton.me
