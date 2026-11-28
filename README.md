# Exam Tutor Kit

Turn Claude Code, Cursor, ChatGPT or any other AI assistant into a study tutor for a certification or licensing exam, one that answers from the exam body's own published rules and does not guess.

Each exam folder holds two files:

- **Facts with their sources.** Fees, question counts, time limits, passing scores, retake rules, eligibility. Every fact carries a link to the official page it was taken from.
- **Original practice questions.** Thirty per exam, each with the answer and a worked explanation, spread across the exam's topics.

[`TUTOR.md`](TUTOR.md) tells the assistant how to teach from those files: quiz first, explain after, cite the source for every rule, and say "that is not in the sources I have" when it is not.

## Exams

<!-- exams:start -->
| Exam | Sourced facts | Sample questions | Full free practice test |
|---|---|---|---|
| [Claude Certified Associate – Foundations](exams/claude-certified-associate-foundations/) | 40 | 30 | [150 questions](https://www.everyexamprep.com/exams/claude-certified-associate-foundations/practice-test) |
| [CompTIA Security+ (SY0-701)](exams/comptia-security-plus/) | 33 | 30 | [328 questions](https://www.everyexamprep.com/exams/comptia-security-plus/practice-test) |
| [AWS Certified Cloud Practitioner](exams/aws-cloud-practitioner/) | 21 | 30 | [124 questions](https://www.everyexamprep.com/exams/aws-cloud-practitioner/practice-test) |
| [Microsoft Certified: Power BI Data Analyst Associate (Exam PL-300)](exams/power-bi-data-analyst-pl-300/) | 19 | 30 | [160 questions](https://www.everyexamprep.com/exams/power-bi-data-analyst-pl-300/practice-test) |
| [General Securities Representative Exam (Series 7)](exams/series-7/) | 40 | 30 | [200 questions](https://www.everyexamprep.com/exams/series-7/practice-test) |
| [IRS Enrolled Agent Exam (Special Enrollment Examination)](exams/enrolled-agent/) | 28 | 30 | [152 questions](https://www.everyexamprep.com/exams/enrolled-agent/practice-test) |
| [ServSafe Manager Certification Exam](exams/servsafe-manager/) | 27 | 30 | [239 questions](https://www.everyexamprep.com/exams/servsafe-manager/practice-test) |
| [California Notary Public Exam](exams/ca-notary/) | 40 | 30 | [155 questions](https://www.everyexamprep.com/exams/ca-notary/practice-test) |
| [ASVAB (Armed Services Vocational Aptitude Battery)](exams/asvab/) | 9 | 30 | [420 questions](https://www.everyexamprep.com/exams/asvab/practice-test) |
| [NREMT Emergency Medical Technician (EMT) Exam](exams/nremt-emt/) | 8 | 30 | [232 questions](https://www.everyexamprep.com/exams/nremt-emt/practice-test) |

10 exams, 265 sourced facts, 300 sample questions. Data exported 2026-11-28.
<!-- exams:end -->

## Quick start

**Claude Code, Cursor, Codex or another coding assistant**

```bash
git clone https://github.com/vinceblock99/exam-tutor-kit.git
cd exam-tutor-kit
```

Open the folder in your assistant and say which exam you are studying, for example: `Tutor me for the Security+ exam`. The assistant reads `CLAUDE.md` or `AGENTS.md`, which point it to `TUTOR.md`.

**ChatGPT, Claude.ai or another chat assistant**

Upload three files to a new chat: `TUTOR.md`, and the `facts.json` and `questions.json` from your exam's folder. Then say `Follow TUTOR.md and start`.

**No assistant**

Each exam's `README.md` is readable on its own: the facts as tables, five questions with answers you can reveal, and the rest in `questions.json`.

## Tracking your progress

Copy [`progress/TEMPLATE.md`](progress/TEMPLATE.md) to `progress/<exam>.md`. The tutor updates it after each session with what you got right, what you missed and what to review next, so the next session starts where the last one stopped. Your progress files stay on your machine unless you commit them.

## How the content is made

This kit is published by [Every Exam Prep](https://www.everyexamprep.com), a free exam-prep site. The same process produces the site and this repository:

1. We collect the exam body's own documents (outline, candidate handbook, fee schedule, statute or rule) and store each fact with the URL of the page that states it.
2. Questions and explanations are drafted with AI from those stored facts.
3. A second, separate AI check reviews every draft and is told to assume it is wrong. A wrong answer key, a number that differs from the source, or a claim the source does not support fails the whole question, and failed questions are not published.

What that does not give you: no subject-matter specialist has signed off on these files, and an automated check can miss what a specialist would catch. Treat the official page as the authority, and tell us when you find a mistake.

The questions here are a sample. The full question banks, study guides and cheat sheets are free on the site, with no signup.

## Found an error?

Open an issue with the file, the fact or question number, and a link to the official page that shows the correct information. Corrections with a source are fixed first. See [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Not affiliated

This project is independent. It is not affiliated with, endorsed by or sponsored by any exam body named here. Exam and certification names are trademarks of their owners. The practice questions are original and are not real exam questions.

## License

The facts, questions and tutor instructions are licensed under [CC BY 4.0](LICENSE). You may reuse and adapt them, including commercially, if you credit Every Exam Prep and link to https://www.everyexamprep.com.
