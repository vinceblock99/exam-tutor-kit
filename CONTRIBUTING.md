# Contributing

## Report an error

Open an issue and include:

1. the file and the fact or question number,
2. what is wrong,
3. a link to the exam body's own page that shows the correct information.

A report with an official source is fixed first. A report without one is still welcome; it takes longer because we have to find the source ourselves.

## Why pull requests to `exams/` are not merged directly

The JSON files under `exams/` are exported from the database behind [Every Exam Prep](https://www.everyexamprep.com), and the Markdown is generated from them with `node tools/build.mjs`. A change made only here would be overwritten by the next export. We make the correction at the source, credit you in the commit, and re-export.

Pull requests that improve `TUTOR.md`, the progress template or the build script are welcome as they are.

## Request an exam

Open an issue with the exam's name and the link to its official page. The site covers more exams than this kit does; exams are added here when their facts and questions are in good enough shape to publish.
