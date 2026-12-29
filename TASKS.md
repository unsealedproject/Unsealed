# Jobs

Take one. Comment on its issue so two people don't do the same work. No issue yet? Open one.

## Research

You need patience and a browser.

- **Judges' campaign money in Kansas and South Dakota.** We found no campaign data for judges there. Find where the reports are kept and send the link.
- **Judges' campaign money in Indiana.** Candidates file with the county. Pick one county, get its judges' reports, and fill in `contribute/campaign-gifts.csv`.
- **Judges' campaign money in Arizona's county-filing counties.** Same job as Indiana.
- **Mississippi reports that list no jobs.** The state's online copy leaves out donors' jobs. The original reports have them. Pick one judge from the Mississippi page and read the originals.
- **Missing judges.** We still need the Mississippi and Arkansas appeals courts, New Hampshire's superior court, Massachusetts district courts, Alaska and Puerto Rico. Use `contribute/judges.csv`.
- **Retired and new judges.** Check your own county's page against your court's website.

## Code

- **Faster search.** `site/search.js` loads one large file. Split it so a phone downloads less.
- **Keyboard and screen-reader support on the map.** `site/map.js`. Every state should be reachable and named without a mouse.
- **Spreadsheet checker.** A small Python script that reads a filled-in file from `contribute/` and lists rows with no source, a bad date or a home address.
- **Link checker.** A script that reads `site/mapdata/facts.csv` and lists source links that no longer open.

## Testing

- **Screen readers.** Try the map, a state page and an article. Say what gets skipped or read wrong.
- **Old or slow phones.** Which pages are slow? Which text is cut off?
- **Color.** Can you read the map colors if you're colorblind?
