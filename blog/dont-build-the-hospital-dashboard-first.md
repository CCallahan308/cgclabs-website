---
title: "Don't Build the Hospital Dashboard First: A Better Healthcare Analytics Process"
description: "Hospital dashboards fail when they start with the screen. A practical healthcare analytics process, based on the public CRISP-DM method, that starts with the decision."
url: https://cgclabs.org/blog/dont-build-the-hospital-dashboard-first
---

[CGC Labs](https://cgclabs.org/) [Insights](https://cgclabs.org/blog)

# Don't Build the Hospital Dashboard First

By Christian Callahan December 10, 2026 8 min read

## On this page

1. Why dashboard-first projects stall
2. A process that already exists
3. Start with the decision
4. Understand the data before you promise anything
5. Preparation is most of the work
6. Analysis, then a test against the original question
7. Deployment means someone owns it
8. A short checklist before anyone opens Tableau
9. Frequently asked questions

A request arrives in nearly every hospital analytics department in the same form: we need a dashboard for this. The request is reasonable. Leaders want to see what is happening, and a dashboard is the most familiar way to see anything. The difficulty is that the dashboard is usually the last thing that should be built, and in many projects it is the first.

When the screen comes first, the project inherits every question nobody asked. Which patients count? Which system is the source of record? Who acts when the number moves? Those questions do not disappear. They surface later, in a meeting where two departments bring two versions of the same figure, and the dashboard loses credibility it rarely recovers.

## Why dashboard-first projects stall

A dashboard is a container. It displays whatever logic sits underneath it, and it displays that logic persuasively, which is precisely the risk. A chart built on an unsettled definition looks exactly as authoritative as one built on a settled definition.

Dashboard-first projects tend to stall in a recognizable pattern. The first version is delivered quickly and reviewed with enthusiasm. Then a manager notices that a count does not match the figure she reports to a payer. A second filter is added, then a third. The requester asks for one more view. After a few months the dashboard contains a dozen tabs, and the people it was built for have returned to the spreadsheet they trust.

None of this reflects a lack of skill in building visualizations. It reflects a sequence problem.

## A process that already exists

Analytics teams do not need to invent a sequence. The Cross-Industry Standard Process for Data Mining, usually shortened to CRISP-DM, was developed in the late 1990s and remains one of the most widely used outlines for analytics work. Its six phases are business understanding, data understanding, data preparation, modeling, evaluation, and deployment. The phases are iterative: findings in a later phase routinely send a team back to an earlier one.

The method was written for data mining, but its logic applies to almost any hospital analytics request. Read in plain terms, it says that a project should clarify the question, inspect the data, prepare the data, analyze it, confirm that the analysis answers the question, and only then put the result in front of the people who will use it. A dashboard belongs to that final phase. It is a delivery mechanism, not a starting point.

What follows is how I apply that public process to hospital work, in my own terms.

## Start with the decision

The most useful opening question is not what the dashboard should show. It is what decision the work should inform, who makes that decision, and how often.

A request such as "a length-of-stay dashboard" becomes far more tractable once it is restated as a decision. Perhaps a nursing director needs to know each morning which units have patients who are medically ready for discharge but still occupy a bed. That framing settles a great deal immediately. The audience is one role. The cadence is daily. The relevant population is current inpatients, not a twelve-month history. The action is a specific conversation with case management.

It also exposes requests that are not decisions at all. Some measures exist because a regulator or payer requires them. Those measures should be reported accurately and on time, but they rarely need an interactive dashboard built around them. Separating required reporting from management information at this stage prevents much of the clutter that accumulates later. I wrote about that distinction in more depth in [Everyone Says KPI. Few Can Define One.](https://cgclabs.org/blog/what-is-a-kpi-in-healthcare)

Before moving on, the team should be able to write a single sentence: this work will help this person decide this thing at this frequency. If that sentence cannot be written, the project is not ready for data work.

## Understand the data before you promise anything

The second phase is an inspection, not a build. Where does each required field originate? Is a discharge time recorded when the order is written, when the patient leaves, or when someone remembers to enter it? Does the electronic health record agree with the financial system on how an observation stay is classified?

Hospitals rarely have a single clean source. Clinical, financial, and staffing data usually live in different systems, maintained by different teams, refreshed on different schedules. A short profiling exercise, examining row counts, missing values, date ranges, and obvious inconsistencies, will reveal most of the obstacles that would otherwise appear after launch.

This is also the moment to state constraints honestly. If a field is entered inconsistently, the measure built on it will be inconsistent, and no visualization will correct that. It is better for leaders to hear this in week two than to discover it in month four.

## Preparation is most of the work

Data preparation is the least visible phase and usually the longest. It includes joining sources, resolving identifiers, applying inclusion and exclusion rules, handling late or corrected records, and documenting each decision.

The documentation matters as much as the code. Every measure should carry a written definition: the numerator, the denominator, the exclusions, the source, the refresh schedule, and a named owner. When that definition is written down and agreed, disputes about the number become disputes about the definition, which are far easier to resolve. A [KPI data dictionary](https://measuremap.cgclabs.org/kpi-data-dictionary) is one practical way to keep those definitions in a single place.

## Analysis, then a test against the original question

In CRISP-DM this phase is called modeling. In most hospital work it is simpler than the word suggests: calculations, trends, comparisons, and occasionally a statistical model. The technique should be the simplest one that answers the question stated in the first phase.

Evaluation then asks whether the result actually answers that question. It is a deliberate checkpoint, and it is often skipped. The team returns to the decision sentence and to the person who owns the decision. Does the output arrive in time to be useful? Does it match what the owner sees on the floor? Would it change what anyone does tomorrow? If the answer is no, the right response is to return to an earlier phase, not to add another chart.

## Deployment means someone owns it

Only now does the dashboard, report, or alert get built, and by this point it is usually a modest piece of work. The definitions are settled, the data is prepared, and the audience is known. The design follows from the decision: a daily operational view looks very different from a quarterly board summary.

Deployment also includes the parts that keep the work alive after the analyst moves on. Someone owns the measure. Someone is notified when a load fails. A short runbook explains how the data is refreshed and how a definition is changed. A dashboard without those arrangements tends to decay quietly until nobody trusts it.

This sequence is also how in-house work can replace expensive vendor builds. In my first year at a community hospital, I rebuilt a vendor's set of more than 30 dashboards in-house in Tableau, replacing a $150K vendor project and a $10K annual license. The visual layer was not the difficult part. Knowing what each dashboard was for, and what each number meant, was.

## A short checklist before anyone opens Tableau

- Can you name the decision, the person who makes it, and how often it is made?
- Is this management information, or required reporting that only needs to be accurate and on time?
- Do you know the source system for every field, and has someone examined the data itself?
- Does each measure have a written definition and a named owner?
- Has the decision owner confirmed that a draft output would change what they do?
- Is there a plan for refreshes, failures, and definition changes after launch?

A project that can answer yes to most of these is ready for a dashboard. A project that cannot is ready for a conversation.

## Frequently asked questions

### What is CRISP-DM?

CRISP-DM is the Cross-Industry Standard Process for Data Mining, a public methodology for analytics projects. It describes six iterative phases: business understanding, data understanding, data preparation, modeling, evaluation, and deployment.

### Does a small or rural hospital need a formal analytics process?

A small team benefits from a defined sequence more than a large one, because it has less capacity to absorb rework. The process need not be elaborate. A one-page statement of the decision, a profile of the source data, and written definitions will prevent most of the problems described here.

### How long should the work before the dashboard take?

It depends on the state of the data and the number of measures involved. The aim is not to delay delivery. It is to make sure that the first version delivered is one that people continue to use.

### Can CGC Labs help with this?

Yes. CGC Labs offers a [30-Day Diagnostic](https://cgclabs.org/analytics) for $8,500 that works through a specific business question from definition to delivery, and [rural hospital analytics](https://cgclabs.org/rural-hospital-analytics) support for KPI definitions and automated reporting. Hourly work starts at $125 per hour.

## Where CGC Labs fits

If your team has a dashboard request waiting and an unsettled question underneath it, a short conversation is a reasonable first step. [Book a 20-minute call](https://calendly.com/christiangcallahan-cgclabs/20min) or [send a project brief](https://cgclabs.org/contact).

[Book a 20-minute call](https://calendly.com/christiangcallahan-cgclabs/20min) [Send a project brief](https://cgclabs.org/contact)
