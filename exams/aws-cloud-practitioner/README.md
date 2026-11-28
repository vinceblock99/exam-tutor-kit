# AWS Certified Cloud Practitioner

Study kit for the AWS CCP (CLF-C02) exam: 21 facts, each with the official page it comes from, and 30 original practice questions with explanations.

| | |
|---|---|
| Run by | Amazon Web Services (AWS) |
| Questions | 65 |
| Time limit | 1 h 30 min |
| Passing score | 700/1000 |
| Exam fee | $100 |
| Official page | https://aws.amazon.com/certification/certified-cloud-practitioner/ |

Check the official page before you book: fees and rules change, and the exam body's page is the authority.

## Files

- [`facts.json`](facts.json): every fact below, with its source link and, where we kept it, the sentence on the source page that states it.
- [`questions.json`](questions.json): 30 practice questions with the answer and a worked explanation.

To study with an AI assistant, open the repository in it and follow [`TUTOR.md`](../../TUTOR.md).

## Facts from the official sources

### Requirements and rules

| Fact | Source |
|---|---|
| The exam can be taken at a Pearson VUE testing center or as an online proctored exam | [AWS](https://aws.amazon.com/certification/certified-cloud-practitioner/) |
| Unanswered questions are scored as incorrect, and there is no penalty for guessing | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |
| The exam has a pass or fail designation | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |
| Candidates can take exams in person at a Pearson VUE test center or remotely through OnVUE online proctoring | [AWS](https://aws.amazon.com/certification/certified-cloud-practitioner/) |
| To schedule an exam, candidates visit aws.amazon.com/certification, select Schedule an exam, and sign in with an AWS Builder ID | [Pearson VUE](https://www.pearsonvue.com/us/en/aws.html) |

### Numbers

| Fact | Source |
|---|---|
| This certification is valid for 3 years | [AWS](https://aws.amazon.com/certification/certified-cloud-practitioner/) |
| The exam has four content domains with published weightings | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |
| Candidates are given 90 minutes to complete the exam | [AWS](https://aws.amazon.com/certification/certified-cloud-practitioner/) |
| The minimum passing score is 700 on a scaled score of 100 to 1,000 | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |
| **Number of questions:** The exam contains 65 questions | [AWS](https://aws.amazon.com/certification/certified-cloud-practitioner/) |
| The exam includes 50 questions that affect your score | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |
| 15 unscored questions that do not affect your score | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |

### What is tested

| Fact | Source |
|---|---|
| Domain 1: Cloud Concepts is 24% of scored content | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |
| Domain 1 covers concepts of cloud economics, including fixed versus variable costs and rightsizing | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html) |
| Domain 1 addresses the benefits of and strategies for migration to the AWS Cloud, including the AWS Cloud Adoption Framework | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html) |
| Content Domain 1: Cloud Concepts is organized into four task statements | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html) |
| Domain 1 covers identifying design principles of the AWS Cloud, including the pillars of the AWS Well-Architected Framework | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain1.html) |
| Domain 2: Security and Compliance is 30% of scored content | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |
| Domain 3: Cloud Technology and Services is 34% of scored content | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |
| Domain 4: Billing, Pricing, and Support is 12% of scored content | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |
| The exam uses two types of questions: multiple choice and multiple response | [AWS](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html) |

## Topics in the practice bank

The full bank on the site has 124 questions. These are our own practice categories; they follow the official outline but may split or merge its sections.

| Topic | Questions in the full bank |
|---|---|
| Billing, Pricing, and Support | 15 |
| Cloud Concepts | 30 |
| Cloud Technology and Services | 42 |
| Security and Compliance | 37 |

## Five of the sample questions

**1. A company is moving from a commercial on-premises database engine to a different open-source engine on AWS. Which combination of AWS tools supports converting the schema and stored procedures and then moving the data with the source kept running?**

- A. AWS Snowball for the schema and AWS Backup for the data
- B. AWS Glue for the schema and Amazon Kinesis for the data
- C. AWS CloudFormation for the schema and Amazon S3 for the data
- D. AWS Schema Conversion Tool and AWS Database Migration Service

<details><summary>Answer and explanation</summary>

**D.** AWS Schema Conversion Tool translates schema objects and procedural code between different database engines, and AWS Database Migration Service copies the data while the source database stays operational, so together they handle a change of engine. AWS Glue does maintain a data catalog and transform data, but its role is analytics-oriented extract, transform, and load work rather than converting a commercial engine's stored procedures for a new target. Snowball is a physical data-transfer device and AWS Backup protects data without converting it. CloudFormation provisions resources from templates and does not convert a database schema, and S3 is storage, not a migration tool.

Topic: Cloud Technology and Services

</details>

**2. An auditor asks a team to prove that no storage volume in the account has been left unencrypted at any point in the past six months, and to show when any non-compliant resource was created and corrected. Which service records that history?**

- A. Amazon CloudWatch
- B. AWS Shield
- C. AWS Config
- D. AWS Artifact

<details><summary>Answer and explanation</summary>

**C.** AWS Config records the configuration of resources over time and evaluates them against rules, so it can show both the current compliance state and the historical timeline of when a resource drifted and when it was remediated. Amazon CloudWatch is the common wrong choice because it also collects data continuously, but CloudWatch records operational metrics and logs describing how resources are performing, not the configuration settings of the resources themselves. AWS Artifact supplies AWS compliance reports, not a customer's own resource history.

Topic: Security and Compliance

</details>

**3. A hospital keeps its patient records system on servers inside its own building for regulatory reasons, while running analytics and reporting workloads on AWS with a private link between the two environments. Which cloud deployment model does this describe?**

- A. A fully cloud-based deployment
- B. A hybrid deployment
- C. A multi-tenant deployment
- D. An entirely on-premises deployment

<details><summary>Answer and explanation</summary>

**B.** A hybrid deployment connects resources that remain in an organization's own facility with resources running in the cloud, which is the arrangement described: the records system stays on local servers while analytics run on AWS over a private link. A fully cloud-based deployment requires every part of the application to run in the cloud, and here the records system deliberately does not. An entirely on-premises deployment would have no AWS workloads, yet the analytics run there. Multi-tenant describes how a provider shares underlying infrastructure among customers and is not a deployment model.

Topic: Cloud Concepts

</details>

**4. An engineering organization changes instance families several times a year as workloads evolve, and a growing share of its compute now runs as containers and functions rather than on instances. It wants a commitment-based discount that follows those shifts instead of binding it to one instance family. Which option fits best?**

- A. A Compute Savings Plan
- B. Standard Reserved Instances
- C. Capacity Reservations in each Region
- D. Dedicated Instances with a term commitment

<details><summary>Answer and explanation</summary>

**A.** A Compute Savings Plan commits to a consistent hourly spend rather than to a specific resource, and the discount applies automatically across instance families, sizes, and Regions as well as to serverless container and function compute. Standard Reserved Instances are the natural instinct because they offer the deepest headline discount, but that discount is tied to a specific instance family in a Region and does not extend to container or function compute, so an organization that keeps changing shape would repeatedly strand its commitment.

Topic: Billing, Pricing, and Support

</details>

**5. A multiplayer game server accepts long-lived, non-cacheable UDP sessions from players worldwide. The team wants traffic to enter the AWS network as close to each player as possible and be routed to the healthiest regional endpoint over static addresses. Which service fits better than a content delivery network?**

- A. Amazon CloudFront with an increased cache duration
- B. AWS Global Accelerator
- C. Amazon Route 53 with a weighted routing policy
- D. Elastic Load Balancing in each participating Region

<details><summary>Answer and explanation</summary>

**B.** AWS Global Accelerator provides static entry addresses, pulls traffic onto the AWS backbone at a nearby edge, and routes each connection to the healthiest available endpoint, which suits non-cacheable session traffic including UDP. Amazon CloudFront is tempting whenever a question mentions global users and edge locations, but CloudFront exists to cache and deliver content, and a game session with no cacheable payload gains nothing from a longer cache duration. Route 53 influences DNS resolution but does not carry the session traffic itself.

Topic: Cloud Technology and Services

</details>

The other 25 are in [`questions.json`](questions.json).

## The rest, free on the site

- [AWS CCP (CLF-C02) practice test](https://www.everyexamprep.com/exams/aws-cloud-practitioner/practice-test): all 124 questions, filter by topic, no signup
- [AWS CCP (CLF-C02) study guide](https://www.everyexamprep.com/exams/aws-cloud-practitioner/study-guide)
- [AWS CCP (CLF-C02) cheat sheet](https://www.everyexamprep.com/exams/aws-cloud-practitioner/cheat-sheet)
- [AWS CCP (CLF-C02) exam overview](https://www.everyexamprep.com/exams/aws-cloud-practitioner)

These questions are original practice questions. They are not real exam questions, and this project is not affiliated with or endorsed by the exam body.
