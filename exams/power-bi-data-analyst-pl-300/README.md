# Microsoft Certified: Power BI Data Analyst Associate (Exam PL-300)

Study kit for the PL-300 exam: 19 facts, each with the official page it comes from, and 30 original practice questions with explanations.

| | |
|---|---|
| Run by | Microsoft |
| Time limit | 1 h 40 min |
| Passing score | 700 of 1000 |
| Exam fee | $165 (US list price; Microsoft prices the exam by the country or region it is proctored in) |
| Valid for | 1 year |
| Official page | https://learn.microsoft.com/en-us/credentials/certifications/exams/pl-300/ |

Check the official page before you book: fees and rules change, and the exam body's page is the authority.

## Files

- [`facts.json`](facts.json): every fact below, with its source link and, where we kept it, the sentence on the source page that states it.
- [`questions.json`](questions.json): 30 practice questions with the answer and a worked explanation.

To study with an AI assistant, open the repository in it and follow [`TUTOR.md`](../../TUTOR.md).

## Facts from the official sources

### Requirements and rules

| Fact | Source |
|---|---|
| Case studies present a scenario you can reread while several questions are asked against it | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/frequently-asked-questions) |
| Microsoft does not publish which specific exams include labs | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/support/exam-duration-exam-experience) |
| No points are deducted for an incorrect answer | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports) |
| No refund for a failed exam or a missed appointment | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/frequently-asked-questions) |
| Register with a personal Microsoft account; records on a work/school account are lost and unrecoverable if you leave that organization | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exams/pl-300/) |
| The renewal assessment is short, open-book and unproctored, and may be retaken as many times as needed before expiration | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/renew-your-microsoft-certification) |
| After 5 failed attempts, the next attempt is available 12 months from the first attempt | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/support/retake-policy) |
| A scaled score may not equal the percentage of points earned | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports) |
| Per-skill-area score report bars cannot be summed to reconstruct the overall result | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports) |
| Some exam questions are unscored pretest items used to improve future exams | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exam-scoring-reports) |
| Associate certifications expire annually and renew free on Microsoft Learn | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300) |
| Prices can change and local taxes may be added | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/frequently-asked-questions) |
| Preview features can appear when they are commonly used | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300) |
| The fee is set per country/region of proctoring | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exams/pl-300/) |
| Proctored, and may include interactive (lab-style) components | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exams/pl-300/) |

### Numbers

| Fact | Source |
|---|---|
| **Time limit:** 100 minutes | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exams/pl-300/) |
| **Passing score:** 700 points | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300) |
| **Wait before a retake:** 24 hours | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exams/pl-300/) |

### What is tested

| Fact | Source |
|---|---|
| English, Japanese, Chinese (Simplified), Korean, German, French, Spanish, Portuguese (Brazil), Chinese (Traditional), Italian | [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/certifications/exams/pl-300/) |

## Topics in the practice bank

The full bank on the site has 160 questions. These are our own practice categories; they follow the official outline but may split or merge its sections.

| Topic | Questions in the full bank |
|---|---|
| Manage and secure Power BI | 28 |
| Model the data | 44 |
| Prepare the data | 44 |
| Visualize and analyze the data | 44 |

## Five of the sample questions

**1. A 1.8-billion-row Import fact table stores one row per point-of-sale scan, but every report aggregates to store, product, and day. The model exceeds the capacity's memory limit. Which data-reduction technique addresses the size while keeping the reports correct?**

- A. Convert the fact table's numeric columns to Text so the VertiPaq dictionary can compress them further
- B. Add a calculated column with the day-level total so visuals read the column instead of summing the rows
- C. Replace the integer keys with the descriptive Product and Store names so fewer lookup tables are needed
- D. Pre-summarize the table in Power Query with Group By to one row per store, product, and day before loading

<details><summary>Answer and explanation</summary>

**D.** Microsoft describes Group by and summarize as perhaps the most effective technique to reduce model size: loading pre-summarized data raises the grain of the fact table, and because the reports never go below store, product, and day, nothing they show is lost. Text columns compress worse than numbers and can't be summed. A calculated column adds storage on every one of the 1.8 billion rows instead of removing rows. Replacing integer keys with names increases cardinality and size while dismantling the star schema.

Topic: Model the data

</details>

**2. A query merges customer records from an internal SQL Server database with exchange rates from a public web API. Refresh fails with 'Formula.Firewall: Query is accessing data sources that have privacy levels which cannot be used together.' What is the correct fix?**

- A. Set the SQL Server source to Private and the web API to Public, then keep the merge inside a single query
- B. Turn on 'Ignore the Privacy levels' (Fast Combine) in the published semantic model's settings in the service
- C. Assign compatible privacy levels, such as Organizational, to both sources so they may be combined
- D. Change the merge to an inner join so no data from the SQL Server source has to be sent to the web API

<details><summary>Answer and explanation</summary>

**C.** The Data Privacy Firewall raises this error when one partition of a query combines sources whose privacy levels forbid folding data between them. Setting both sources to levels that may be combined, such as Organizational, lets the merge run. Private data can't fold into any other source, so Private plus Public still fails. Fast Combine is a Power BI Desktop and dataflow option, not something the semantic model settings in the service offer, and ignoring privacy levels risks leaking data to the public API. The join kind doesn't change which sources are combined, so an inner join doesn't satisfy the firewall.

Topic: Prepare the data

</details>

**3. Selecting a region on a map currently shades the non-matching bars in a column chart while keeping them visible. Stakeholders want the column chart to show only the selected region's bars. How should the author change the interaction?**

- A. Turn on Edit interactions, select the map, and choose the Filter icon on the column chart
- B. Turn on Edit interactions, select the column chart, and choose the Highlight icon on the map
- C. Turn on Edit interactions, select the map, and choose the None icon on the column chart
- D. Set the column chart's Data colors to transparent for categories outside the selection

<details><summary>Answer and explanation</summary>

**A.** Interactions are configured from the source visual: with Edit interactions on and the map selected, each other visual shows Filter, Highlight, and None icons, and choosing Filter on the column chart makes the map cross-filter it so only matching bars remain. Selecting the column chart and editing the map configures the opposite direction. None removes the interaction entirely. Transparent data colors are static formatting and don't respond to the selection.

Topic: Visualize and analyze the data

</details>

**4. One app must serve both the sales and finance teams: sales should see three pages and finance a different set of content, without the team maintaining two apps. How should the app be configured?**

- A. Share the workspace with both teams and use report-level filters per team
- B. Create two audiences in the app and show or hide content per audience
- C. Publish the app twice under different names and assign each team to one copy
- D. Apply row-level security roles named Sales and Finance to the app's reports

<details><summary>Answer and explanation</summary>

**B.** An app can have multiple audiences, and the publisher can show or hide different content to each audience, which keeps a single app while sales and finance each see their own pages. Publishing two apps doubles the maintenance the requirement rules out. Row-level security filters rows within a report; it doesn't control which reports or pages an audience receives. Sharing the workspace grants roles on everything in it and report-level filters can't hide content per team.

Topic: Manage and secure Power BI

</details>

**5. A Sales table has an integer OrderYear column. When a report author drags it into a table visual it appears as a summed total such as 40,480 instead of listing the individual years. Which column property should the modeler change?**

- A. Set the column's default summarization (Summarize by) to Don't summarize
- B. Set the column's data type to Text so the years are treated as categories
- C. Set the column's Data category to Year so the visual sorts it chronologically
- D. Hide the column and expose a measure MAX(Sales[OrderYear]) for the visual instead

<details><summary>Answer and explanation</summary>

**A.** Numeric columns default to Sum, so a year column is aggregated like a measure. Microsoft's guidance for numeric ID-style columns that Power BI shouldn't sum is the Do Not Summarize option, which makes each value appear separately in visuals while the column stays numeric for sorting and arithmetic. Changing the type to Text would stop the summing but breaks numeric comparisons and date math. There is no Year data category that controls aggregation. A MAX measure returns one value per context and would still hide the list of years.

Topic: Model the data

</details>

The other 25 are in [`questions.json`](questions.json).

## The rest, free on the site

- [PL-300 practice test](https://www.everyexamprep.com/exams/power-bi-data-analyst-pl-300/practice-test): all 160 questions, filter by topic, no signup
- [PL-300 study guide](https://www.everyexamprep.com/exams/power-bi-data-analyst-pl-300/study-guide)
- [PL-300 cheat sheet](https://www.everyexamprep.com/exams/power-bi-data-analyst-pl-300/cheat-sheet)
- [PL-300 exam overview](https://www.everyexamprep.com/exams/power-bi-data-analyst-pl-300)

These questions are original practice questions. They are not real exam questions, and this project is not affiliated with or endorsed by the exam body.
