# How to contribute

Thank you for helping. This guide covers the rules, how to protect yourself, and the steps for each kind of work.

**Jump to:** [Rules](#the-rules) · [Protect yourself](#protect-yourself) · [Fix a fact](#fix-a-fact) · [Add a judge](#add-or-update-a-judge) · [Campaign money](#add-campaign-money) · [Send a lead](#send-a-money-lead) · [Code](#send-code) · [Review](#what-happens-next) · [What we turn down](#what-we-turn-down)

## The rules

1. **Every fact needs a source a stranger can open.** Best: a court, a state agency, a law, a campaign filing, an audit, a published opinion. Good: a news story that names its source. Not enough: "everyone knows," a social media post, or an AI answer.
2. **Point to the exact spot.** Give the link and the page, table or line. "Page 36" saves an hour. "It's in the report" doesn't.
3. **Judges and officials are public. Families are not.** Never post a parent's or child's name, a birth date, or a home address. Only name a case if it's a published court opinion.
4. **Donors' home addresses stay out.** Campaign reports often print them. Leave them out of spreadsheets, issues and screenshots.
5. **Say what the record says.** Don't stretch it. If two people only share a last name, say so and call it a lead.
6. **Nothing that tracks visitors.** No analytics, cookies, outside fonts, embeds, or scripts from another site.

## Protect yourself

Everything on GitHub is public. Your user name, your comments, and the name, email and time zone on each commit can be seen by anyone, including the people you're writing about.

- **User name.** If you don't want this work tied to you, make a separate account with a name you don't use anywhere else.
- **Email.** In GitHub's settings, open Emails and turn on **Keep my email addresses private** and **Block command line pushes that expose my email**.
- **Name on commits.** Set it for this project only:
  ```
  git config user.name "your-user-name"
  git config user.email "the no-reply address GitHub shows you in Emails"
  ```
- **Time zone.** Commits show the time zone you're in. Before you commit, type `export TZ=UTC0` in the same window. On Windows, do it in Git Bash.
- **Check before you push.** This shows the name, email and time zone other people will see. The time should end in `+0000`:
  ```
  git log -1 --format="%an <%ae> %ai"
  ```
- **Screenshots.** Check for your name, your open tabs and your case number before you post one.
- **Files.** Photos can carry your location, and Excel or PDF files can carry your name. Save spreadsheets as `.csv`, and post screenshots instead of phone photos.
- **Your own case.** Don't write about it here. Use the anonymous form: https://unsealed.is/share.php

## Fix a fact

1. Open [a new issue](https://github.com/unsealedproject/Unsealed/issues/new/choose) and choose **Something is wrong or out of date**.
2. Paste the link to the page.
3. Write what it says now and what it should say.
4. Paste the link to the source, with the page or table.

Have more than one? Fill in [`contribute/fixes.csv`](contribute/fixes.csv), one row per fix, and drag it into the issue. The columns are the page's link, what it says now, what it should say, the link to the source, and the page number.

## Add or update a judge

Use this for new judges, retired judges, wrong courts and missing counties.

1. Find the court's own list. Look for "judges," "chambers" or "directory" on the state or county court's website.
2. For one judge, choose **Add, remove or update a judge** in [a new issue](https://github.com/unsealedproject/Unsealed/issues/new/choose).
3. For a whole court or county, fill in [`contribute/judges.csv`](contribute/judges.csv):

| Column | What goes in it | Example |
|---|---|---|
| state, county | Where the judge sits. One row per county. For a statewide court, write `Statewide` | Mississippi, DeSoto |
| judge | The name as the court prints it | |
| title | Judge, chancellor, magistrate, referee | Chancellor |
| court | The full name of the court | Third Chancery District |
| since | Only if a source says | 2022 |
| link | An official page that lists this judge today | |

We need judges who hear custody, support, divorce, adoption, guardianship or protective orders. If a court doesn't say who hears what, add everyone and tell us.

## Add campaign money

1. Pick a state or a judge from [TASKS.md](TASKS.md#research), or one you know.
2. Find where judges file. Usually it's the secretary of state, an ethics commission or the county clerk.
3. Open the **original report**, not only the state's search results. Search tools sometimes drop donors, jobs or whole reports.
4. Fill in [`contribute/campaign-gifts.csv`](contribute/campaign-gifts.csv), one gift per row:

| Column | What goes in it |
|---|---|
| judge, court | The candidate and the office |
| giver | The name exactly as printed |
| giver job or employer | Exactly as printed. If it's blank, leave it blank |
| amount | Numbers only: `2500` |
| date | `2020-10-28` |
| in-kind | `yes` if it was goods or services instead of money |
| loan | `yes` if it's a loan |
| link, page number | The report and the page the gift is on |

5. **Add it up.** Your rows should match the **itemized** contributions on the report's cover page. Small gifts lumped together and loans are often on separate lines, so note those apart. If it still doesn't match, tell us the difference. The report may be wrong, and that's worth knowing.
6. Open an issue with the **Money lead** form and attach your `.csv`. **Link** to the report. Don't upload it, because it probably prints donors' home addresses.

## Send a money lead

Did a lawyer give to a judge and then appear in front of them? Does a court vendor share an owner with a donor? Send it, even if it's only half finished.

Tell us who paid whom, how much, when, and the link. Then tell us what you **don't** know yet. We'll follow it. Leads aren't published until the record backs them up.

## Send code

**Set up**

1. Fork this repository on GitHub.
2. Copy your fork to your computer:
   ```
   git clone --depth 1 https://github.com/YOUR-NAME/Unsealed.git
   cd Unsealed
   git checkout -b short-name-for-your-change
   ```
3. Start it: `cd site`, then `python3 -m http.server 8000`, then open http://localhost:8000.

**Make the change**

- For the site itself, edit the `.js` files in `site/` and `site/style.css`.
- Small helper scripts in Python go in `contribute/`. Use only what comes with Python.
- Don't edit `.html` pages by hand. A program writes them, so your change would be lost. Describe the change in an issue.
- Don't edit `site/lib/`. Don't change numbers in `site/mapdata/` by hand. A script that splits or checks a file there is fine if a [job](TASKS.md#code) asks for it.
- Plain JavaScript, CSS and Python only. No frameworks, build steps or new libraries.
- Keep pages light. Many people open this on an old phone in a courthouse hallway.
- Every control needs to work with a keyboard and have a name a screen reader can say.
- Use plain words on buttons and labels. Name a thing for what it does.
- Anything typed or loaded from a file has to be escaped before it goes on the page.

**Check it**

- [ ] Open the pages you touched at phone size (about 390 pixels wide) and full size
- [ ] Try light mode and dark mode
- [ ] Use only the Tab, Enter and arrow keys
- [ ] Open the browser's Network tab. Every request should go to `localhost`
- [ ] Open the Console tab. There should be no new errors

**Send it**

1. Commit. Say what changed in one line: `Make map states reachable by keyboard`.
2. Push your branch and open a pull request.
3. Do one thing per pull request. Two fixes means two pull requests.
4. Fill in the form: what changed, and how you checked it. Add a picture if it changes how something looks.

New to this? GitHub's own guide to [pull requests](https://docs.github.com/pull-requests) covers the buttons.

## What happens next

- **Facts:** we open your source, read it, check it against what's on the site, and add it or tell you why not.
- **Code:** we run it and read it. We may ask for changes.
- **When it shows up:** the site is updated in batches, so an accepted fix can take a little while to appear.
- **Credit:** your GitHub name stays on your issue or commit. We don't add names to the site.

## What we turn down

- Facts that are invented, guessed, or written by AI without a source someone opened
- Private people's information
- Accounts, logins, comments, share buttons or social features
- Frameworks, build tools or outside services
- Changes to how cases are submitted, stored, locked or logged. We maintain those ourselves. If you see a problem there, use [SECURITY.md](SECURITY.md)
- Threats, insults, or anything aimed at a judge's family or home

## License on your work

Code you send is released under [GPL v3](LICENSE). Data and writing are released under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
