# ASVAB (Armed Services Vocational Aptitude Battery)

Study kit for the ASVAB exam: 9 facts, each with the official page it comes from, and 30 original practice questions with explanations.

| | |
|---|---|
| Run by | US Department of Defense (ASVAB program) |
| Passing score | No pass/fail — AFQT percentile (1-99) determines enlistment eligibility; each branch sets minimums |
| Official page | https://www.officialasvab.com/ |

Check the official page before you book: fees and rules change, and the exam body's page is the authority.

## Files

- [`facts.json`](facts.json): every fact below, with its source link and, where we kept it, the sentence on the source page that states it.
- [`questions.json`](questions.json): 30 practice questions with the answer and a worked explanation.

To study with an AI assistant, open the repository in it and follow [`TUTOR.md`](../../TUTOR.md).

## Facts from the official sources

### Requirements and rules

| Fact | Source |
|---|---|
| Valid ID required; late arrivals turned away and rescheduled | [US Department of Defense (ASVAB Program)](https://www.officialasvab.com/applicants/what-to-expect/) |

### Numbers

| Fact | Source |
|---|---|
| AFQT categories: I 93-99, II 65-92, IIIA 50-64, IIIB 31-49, IVA 21-30, IVB 16-20, IVC 10-15, V 1-9 | [US Department of Defense (ASVAB Program)](https://www.officialasvab.com/applicants/scores/) |
| AFQT computed from AR, MK, PC, and WK standard scores | [US Department of Defense (ASVAB Program)](https://www.officialasvab.com/applicants/scores/) |
| AFQT reported as percentiles 1-99 vs the 1997 norming sample | [US Department of Defense (ASVAB Program)](https://www.officialasvab.com/applicants/scores/) |
| CAT-ASVAB scored questions/time (no tryouts): GS 15/12min, AR 15/55, WK 15/9, PC 10/27, MK 15/31, EI 15/10, AI 10/7, SI 10/6, MC 15/22, AO 15/18 | [US Department of Defense (ASVAB Program)](https://www.officialasvab.com/applicants/cat-asvab/) |
| AFQT gain of 20+ points within 6 months triggers a required Confirmation Test | [US Department of Defense (ASVAB Program)](https://www.officialasvab.com/recruiters/asvab-retest-policy/) |
| 65 MEPS across the U.S. and Puerto Rico, plus MET satellite sites | [US Department of Defense (ASVAB Program)](https://www.officialasvab.com/applicants/what-to-expect/) |
| Retest waits: 1 month, then 1 month, then 6 months for all further retests | [US Department of Defense (ASVAB Program)](https://www.officialasvab.com/recruiters/asvab-retest-policy/) |
| Standard scores normed to 18-23-year-olds: ~50% score ≥50, ~16% score ≥60 | [US Department of Defense (ASVAB Program)](https://www.officialasvab.com/applicants/scores/) |

## Topics in the practice bank

The full bank on the site has 420 questions. These are our own practice categories; they follow the official outline but may split or merge its sections.

| Topic | Questions in the full bank |
|---|---|
| Arithmetic Reasoning (AR) | 52 |
| Auto Information (AI) | 42 |
| Electronics Information (EI) | 45 |
| Exam Format and AFQT Scoring | 5 |
| General Science (GS) | 46 |
| Mathematics Knowledge (MK) | 47 |
| Mechanical Comprehension (MC) | 45 |
| Paragraph Comprehension (PC) | 45 |
| Shop Information (SI) | 42 |
| Word Knowledge (WK) | 51 |

## Five of the sample questions

**1. Monthly rent is $900. The landlord raises it by 12%. What is the new monthly rent?**

- A. $108.00
- B. $792.00
- C. $910.80
- D. $1,008.00

<details><summary>Answer and explanation</summary>

**D.** The increase is 12% of $900 = $108.00, so the new rent is $900 + $108.00 = $1,008.00. Stopping at $108.00 reports only the size of the raise, not the new total. Treating the change as a decrease instead of an increase, $900 × (1−0.12), gives $792.00, the opposite direction. Misplacing a decimal and applying 1.2% instead of 12% gives $910.80, far too small a raise.

Topic: Arithmetic Reasoning (AR)

</details>

**2. The mechanic offered a plausible explanation for the noise, one that matched exactly what the sensor data showed. In this sentence, plausible most nearly means:**

- A. proven true
- B. believable
- C. false
- D. confusing

<details><summary>Answer and explanation</summary>

**B.** Plausible means seeming reasonable or likely to be true, without necessarily being proven. Proven true is tempting because the sentence says the explanation matched the data, but plausible itself only claims believability, not certainty — a plausible story can still turn out to be wrong. False is the opposite, and confusing describes clarity, unrelated to believability. A plausible alibi still needs to be checked against the evidence before anyone accepts it as fact.

Topic: Word Knowledge (WK)

</details>

**3. Two angles are supplementary, and one measures 68 degrees. What does the other measure?**

- A. 112 degrees
- B. 22 degrees
- C. 68 degrees
- D. 292 degrees

<details><summary>Answer and explanation</summary>

**A.** Supplementary angles sum to 180 degrees: 180 − 68 = 112. The 22-degree answer uses 90 — the complementary sum — instead of 180. A memory hook: C for complementary and corner (90°), S for supplementary and straight line (180°).

Topic: Mathematics Knowledge (MK)

</details>

**4. DNA is structured as a double helix in which adenine always pairs with which base?**

- A. Guanine
- B. Cytosine
- C. Thymine
- D. Uracil

<details><summary>Answer and explanation</summary>

**C.** In DNA, complementary base pairing links adenine with thymine (A-T) and cytosine with guanine (C-G), and these pairs hold the two strands of the double helix together. Guanine and cytosine are both DNA bases, but they pair only with each other, so neither bonds with adenine. Uracil does pair with adenine, but it takes the place of thymine in RNA and is not found in DNA, so it is not part of the DNA double helix.

Topic: General Science (GS)

</details>

**5. A circuit has a 12-volt source connected across a 4-ohm resistor. What is the current flowing through the resistor?**

- A. 1.5 amps
- B. 3 amps
- C. 8 amps
- D. 48 amps

<details><summary>Answer and explanation</summary>

**B.** Ohm's law states current equals voltage divided by resistance: I = V / R = 12 / 4 = 3 amps. Choice D comes from multiplying voltage by resistance instead of dividing, which actually gives power's numeric setup, not current. Choice C reverses the division to R / V. Choice A results from mistakenly dividing by 8 instead of 4. Keeping the formula I = V / R straight, with voltage on top, avoids all three errors.

Topic: Electronics Information (EI)

</details>

The other 25 are in [`questions.json`](questions.json).

## The rest, free on the site

- [ASVAB practice test](https://www.everyexamprep.com/exams/asvab/practice-test): all 420 questions, filter by topic, no signup
- [ASVAB study guide](https://www.everyexamprep.com/exams/asvab/study-guide)
- [ASVAB cheat sheet](https://www.everyexamprep.com/exams/asvab/cheat-sheet)
- [ASVAB exam overview](https://www.everyexamprep.com/exams/asvab)

These questions are original practice questions. They are not real exam questions, and this project is not affiliated with or endorsed by the exam body.
