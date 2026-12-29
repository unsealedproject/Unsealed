# Contributing

Thank you. Pick a job from [TASKS.md](TASKS.md), or bring your own.

## Four rules

1. **Every fact needs a source a stranger can open.** A state report, a court page, a law, a campaign filing. Link to the exact page. "I heard" isn't a source.
2. **Judges and officials are public. Parents, children and donors' homes are not.** Never post a parent's or child's name, a case that isn't a published court opinion, or anyone's home address. Campaign reports often print donors' home addresses. Leave them out.
3. **Nothing that tracks visitors.** No analytics, cookies, outside fonts, embeds or scripts from another site.
4. **Keep it plain.** Short words, short sentences, no jargon.

## Protect yourself

GitHub shows your user name, and your commits can show your email and time zone.

- Use a user name that isn't your real one if that matters to you.
- Turn on **Keep my email addresses private** in GitHub's email settings.
- To hide your time zone, commit with `TZ=UTC0 git commit`.
- Don't post about your own open case here. Use https://unsealed.is/share.php.

## Send a fact or a fix, without code

1. Open [a new issue](../../issues/new/choose) and pick a form.
2. Or fill in a spreadsheet from `contribute/` and attach it.

We open the source, check it, and add it to the site.

## Send code

1. Fork the repository and make a branch.
2. Change files in `site/`. The best ones to work on are the `.js` files and `style.css`.
3. Run it (see the [README](README.md)) and look at it on a phone-size screen.
4. Watch the Network tab in your browser. Every request should go to `localhost`.
5. Open a pull request that does one thing. Say what changed and how you checked it.

**Before you edit an `.html` page:** those pages are made by a program from the data, so a hand edit gets overwritten. For a page's words or numbers, open an issue instead.

## What we won't merge

- Accounts, logins, comments or social features
- Frameworks or build tools
- Invented, guessed or AI-written facts without a source
- Private people's information
- Changes to how the site takes submissions, unless we've talked first

## License

Code you send is released under GPL v3. Data and writing are released under CC BY-SA 4.0.
