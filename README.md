# Unsealed

Family courts decide where children live. Unsealed shows the money around them: who judges are, who pays for their campaigns, what the federal government pays states to collect child support, and what parents pay to be heard. Every number links to its source.

- Site: **https://unsealed.is**
- Tor: **rdua7tdy2557n23gsvhndykigmvp4lfpchumcu4dcv3s6azu5ejg3xyd.onion**

## Help build it

You don't have to be a programmer.

| You can | Start here |
|---|---|
| Read a state's campaign reports | [Jobs for researchers](TASKS.md#research) |
| Spot a wrong or missing fact | [Report it](../../issues/new/choose) |
| Write JavaScript or CSS | [Jobs for coders](TASKS.md#code) |
| Use a screen reader or an old phone | [Jobs for testers](TASKS.md#testing) |

Read [CONTRIBUTING.md](CONTRIBUTING.md) first. It takes about three minutes.

## Run the site on your computer

You need Python 3. Nothing else to install.

```
git clone https://github.com/unsealedproject/Unsealed.git
cd Unsealed/site
python3 -m http.server 8000
```

Open http://localhost:8000. The pages, the search, the state maps and the data work. Left out: the street-level background map (too big for GitHub), saved copies of source documents, the warrant canary, and the pages that run on the server, such as submissions and the case search.

## What's in here

| Folder or file | What it is |
|---|---|
| `site/` | The site as published: HTML, CSS and plain JavaScript. No framework, no trackers, nothing loaded from another company. |
| `site/mapdata/facts.csv` | Every checked number, with its source link, the page it's on, and how it was worked out. |
| `site/mapdata/years.csv`, `county-years.csv` | The numbers over time, by state and by county. |
| `contribute/` | Blank spreadsheets for new facts and fixes. |
| Everything else in the top folder | The first version of the site, kept for its history. New work goes in `site/`. |

## Privacy

No cookies, no analytics, no ad codes, no third-party scripts. Code that adds any of them won't be merged.

## License

Code: [GPL v3](LICENSE). Data and writing: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Contact

Security problems: see [SECURITY.md](SECURITY.md). Everything else: open an issue, or email unsealedproject@proton.me.
