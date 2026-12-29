# Jobs

Pick one. Each has an [open issue](https://github.com/unsealedproject/Unsealed/issues) where you can ask questions and say you’re taking it. If you have your own idea, [open an issue](https://github.com/unsealedproject/Unsealed/issues/new/choose).

New here? Start with an issue labeled [good first issue](https://github.com/unsealedproject/Unsealed/labels/good%20first%20issue).

Whatever you pick, leave out donors’ home addresses and any parent’s or child’s name.

## Research

You need patience and a browser. No code.

### Find where Kansas judges file their campaign reports

The site shows campaign money for judges in 29 states. We found no campaign data for judges in Kansas, so its pages have none.

1. Find which Kansas judges run in contested elections and which are appointed and face a yes-or-no vote. Link to the law or the court page that says so.
2. Find the office that takes candidates’ campaign reports: state, county or both.
3. Look for one real report filed by a judge in the last ten years.
4. Post the link to the search page and the link to the report. Add a note on what the search can and can’t do.
5. If the reports exist only on paper, post the official page that says so and who holds them.

**Done when:** There’s a link to an official page where a judge’s report can be opened, or an official source showing why there isn’t one.

### Find where South Dakota judges file their campaign reports

We found no campaign data for judges in South Dakota.

1. Find how circuit judges and Supreme Court justices get and keep their seats. Link to the law.
2. Find the office that takes candidates’ campaign reports, and check whether judges file there.
3. Look for one real report filed by a judge in the last ten years.
4. Post both links, with a note on how to repeat your search.

**Done when:** There’s a link to a judge’s report, or an official source showing that judges don’t file one.

### Indiana: get the judges’ campaign reports from one county

In Indiana these reports are filed with the county, so there’s no single statewide file to download. Someone has to go county by county.

1. Say in a comment which county you’re taking, so two people don’t do the same one.
2. Find the judges on that county’s page: https://unsealed.is/s/indiana/
3. Look on the county clerk’s or election board’s website for campaign finance reports.
4. Open each judge’s report. Type every gift into `contribute/campaign-gifts.csv`, one per row.
5. Add up your rows and compare them with the total on the report.
6. Attach the `.csv` file here. Link to the reports. Don’t upload them, because they print donors’ home addresses.

**Done when:** Every row has a link and a page number, and the rows match the itemized total on each report’s cover page. If they don’t match, say by how much.

### Arizona: get judges’ campaign reports from a county that keeps its own

Part of Arizona’s judge campaign reports are kept by the counties. Those counties are still missing.

1. Say in a comment which county you’re taking.
2. Confirm that its judges are elected. Some Arizona counties appoint them instead. Link to the source.
3. Find the county’s campaign finance page and open each judge’s reports.
4. Type every gift into `contribute/campaign-gifts.csv` and add it up.
5. Attach the `.csv` file here. Link to the reports. Don’t upload them, because they print donors’ home addresses.

**Done when:** Every row has a link and a page number, and the rows match the itemized total on each report’s cover page.

### Mississippi: read one judge’s original campaign reports

The state’s online search leaves out donors’ jobs, so we can’t tell which ones are lawyers. It has also dropped gifts. For one judge it was missing $17,650. The original reports show what’s missing. The story of what we found in one judge’s reports is in our [Mississippi article](https://unsealed.is/articles/mississippi-judge-campaign-dickie-scruggs-lawyers-custody/).

1. Pick a judge with campaign money from https://unsealed.is/s/mississippi/ and say who in a comment.
2. Go to the [state’s campaign finance search](https://cfportal.sos.ms.gov/online/portal/cf/page/cf-search/Portal.aspx) and open that judge’s filed reports.
3. Type every gift into `contribute/campaign-gifts.csv`, with the giver’s job and employer as printed.
4. Add up each report and compare it with the itemized total on its cover page. Small gifts lumped together and loans are often on separate lines.
5. List any gift the online search left out or got wrong.

**Done when:** One judge’s gifts are typed in, they match each cover page, and the differences from the online search are listed.

### Add the Mississippi and Arkansas appeals court judges

Appeals judges decide whether a custody ruling stands. The supreme courts and courts of appeals in these two states aren’t on the site yet.

1. Open each court’s official page and find the current judges.
2. Fill in `contribute/judges.csv`, one row per judge. Put `Statewide` in the county column. Put the court and district in the court column, like `Mississippi Court of Appeals, District 1`.
3. Add the year they started only if the page says it.
4. Attach the file here.

**Done when:** All four courts are listed, and every judge has a link to an official page.

### Check your own county’s judges

Judges retire, move and get appointed all year. People who live in a county notice first.

1. Find your county at https://unsealed.is/judges/
2. Open the court’s own website and compare the names.
3. List who’s missing, who left and who moved to another court. Link the page that shows it.
4. Post it from an account that isn’t tied to your name, if you have a case there.

**Done when:** You’ve posted the differences with a link, or posted that the county is right and the date you checked.

## Code

Plain JavaScript, CSS or Python. Read [Send code](CONTRIBUTING.md#send-code) first.

### Write a checker for the contribute spreadsheets

People send filled-in spreadsheets. Checking them by eye is slow, and a home address could slip through.

1. Write one Python script, `contribute/check.py`. Use only what comes with Python.
2. It takes a file name and works out which of the three sheets it is from the headings.
3. List each row with: no source link, an amount that isn’t a number, a date that isn’t `YYYY-MM-DD`, or a cell that looks like a street address or phone number.
4. Print the row number, the column and the problem in plain words.
5. Add a small test file with one of each mistake.

**Done when:** It passes the three blank sheets and finds every mistake in the test file.

### Write a checker for broken source links

`site/mapdata/facts.csv` points to 670 different source links. Government sites move files, and a dead link means a reader can’t check us.

1. Write one Python script. Use only what comes with Python.
2. Read the `link` column and check each address once.
3. Go slowly: one request at a time to each website, with a pause between.
4. Treat “not found” as broken. List “refused” and “timed out” separately, since some sites block scripts but work in a browser.
5. Write a plain list: the link, the result, how many facts use it, and one example.

**Done when:** It finishes the whole list without hammering any site, and you’ve posted the results here.

### Make the map work with a keyboard and a screen reader

The map on the home page is built for a mouse or a finger. The state list under it works for everyone, but the map’s own colors and panel don’t.

1. The code is in `site/map.js`.
2. Make every state reachable with Tab or the arrow keys, with a focus ring that’s easy to see.
3. When a state is chosen, say its name and the figure being shown.
4. Enter should do what a click does. Escape should go back.
5. Test with a real screen reader. NVDA is free on Windows, and VoiceOver comes with Macs and iPhones.

**Done when:** With the screen off and no mouse, someone can choose a figure, open any state and hear its number.

### Make search load faster on phones

`site/search.js` loads one file, `site/mapdata/search.json`, which is about 3.5 MB. On a slow phone that’s a long wait before the first result.

1. Measure it first: the size downloaded and the time to the first result on a slow connection. Your browser’s developer tools can slow it down for you.
2. Split the file so a search loads only what it needs. By first letter or by state are two ways.
3. Include the script that splits it, so we can run it again when the data changes.
4. Compare 20 searches before and after. The results should be the same.
5. No frameworks and no outside services.

**Done when:** The first search downloads much less, the results match, and your before-and-after numbers are posted.

## Testing

You need a device and half an hour.

### Test the site with a screen reader or an old phone

Parents read this in courthouse hallways, on whatever phone they have. We need to know where it fails.

1. Name your device, browser and screen reader, if you use one.
2. Try four things: open a state from the map, find a judge with search, read an article and open a county page.
3. For each one, say what was skipped, read wrong, cut off, too small or slow.
4. Add a picture if it helps. Check it for your name first.

**Done when:** You’ve posted what happened for all four, even if everything worked.
