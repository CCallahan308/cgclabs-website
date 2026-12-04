---
title: "How to Hire a Data Engineer or Consultant: Cost and Scope"
description: "No data team? Compare a full-time hire, contractor, and consultant, see what data engineering costs, and learn how to scope the first project."
url: https://cgclabs.org/blog/how-to-hire-a-data-engineer
---

[CGC Labs](https://cgclabs.org/) [Insights](https://cgclabs.org/blog)

# How to Hire a Data Engineer (or a Consultant): What It Costs and What You Should Get

By Christian Callahan December 4, 2026 11 min read

## On this page

1. Do you need a data engineer or a data analyst?
2. Full-time hire, contractor, or consultant?
3. What does it cost to hire a data engineer?
4. What a good engagement delivers
5. How to scope a first project
6. Red flags when you hire a data engineer
7. Questions to ask before you hire
8. Where CGC Labs fits
9. Frequently asked questions

Small organizations usually reach this question the same way. A report is wrong, or someone spends two days building it by hand every month. A system is being replaced and nobody can say whether the numbers will match afterward. Somebody says, "We need a data engineer." Then comes the harder part: what that means, who to hire, and what you should have in hand when they're done.

I've been on both sides of this. In my first year at a community hospital, I replaced a vendor build of 30+ dashboards, a $150K project with a $10K-per-year license, by [building in-house in Tableau](https://cgclabs.org/analytics). That experience shaped how I think about hiring for data work. Who builds it matters. Who owns it afterward matters more.

This guide is for organizations without a data team: small and mid-size businesses, nonprofits, and rural and community hospitals.

## Do you need a data engineer or a data analyst?

Here's the short version. An analyst answers questions using data that's already in usable shape. A data engineer gets the data into that shape and keeps it arriving.

You probably need a data engineer if any of these sound familiar:

- **Someone rebuilds a report by hand.** Exports get pasted into a spreadsheet every week or month, and the process lives in one person's head.
- **Two reports give two answers.** Nobody can say which one is right, or why they differ.
- **You're moving off an old system.** The cutover date is set, and nobody has checked what will carry over.
- **Your data sits in several places.** Putting it together takes a person and an afternoon.

You probably need an analyst if the data is already clean and in one place, and what you lack is someone to dig into it, build the charts, and tell you what it means.

My quick test: if your question is "what does the data say?", hire an analyst. If it's "why can't I get or trust the data?", hire an engineer. Many organizations need both, in that order. A dashboard on shaky data just shows you wrong numbers faster.

There's also a third need that often hides inside the first two: nobody has written down what each metric means. If people argue about what counts as a "readmission" or an "active customer," start with definitions. I wrote about [why hospitals struggle to define a KPI](https://cgclabs.org/blog/what-is-a-kpi-in-healthcare), and the same problem exists well outside hospitals.

## Full-time hire, contractor, or consultant?

The labels overlap, so here's how I use them.

### A full-time data engineer

This fits when the work never stops: many sources that change constantly, data that feeds a product, or enough ongoing demand to keep one person busy for years. The real cost goes beyond salary. You also pay for benefits, recruiting time, software, and a manager who can judge whether the technical work is any good.

For a small organization, the bigger risk is isolation. One engineer with no peer has nobody to review their work. When they leave, what they know leaves with them. And a one-person data team tends to get pulled into everything.

### A freelance or contract data engineer

One person, a defined scope, billed hourly or by project. This fits work with an end date: a migration, a rebuild of recurring loads, a reporting layer you need to trust. The tradeoff is that quality varies from person to person, so check the work and make the handoff part of the deal.

### A data engineering consultant

Often the same person with a wider job. A consultant helps you decide what to build, writes the scope, sets the definitions, and may coach your staff to run the result. Watch for one thing: some firms put a layer between you and the builder. The person who sells the project may not be the person writing the code. Ask who does the work.

### A simple way to choose

- **The work has a start and an end:** contractor or consultant.
- **You're not sure what to build yet:** consultant, starting with a short diagnostic.
- **The work is daily, permanent, and growing:** full-time hire.
- **You need a foundation and then upkeep:** a contractor builds it, and a part-time analyst or a trained staff member runs it.

## What does it cost to hire a data engineer?

I'm not going to quote you a market salary range. Published figures for data engineers vary by source, region, and seniority, and I'd rather you check a current one for your area than take a number from me. What I can tell you is what drives the cost of a contract engagement:

- **How many sources.** One system is a different job than five.
- **How clean the data is.** Missing fields, duplicates, and conflicting records take time to sort out.
- **Whether definitions exist.** If nobody has agreed on what a metric means, that work comes first.
- **How it has to run.** A one-time migration is simpler than a load that runs on a schedule and alerts someone when it fails.
- **What you need documented.** A runbook and a data dictionary take real hours.

Contractors usually price in one of three ways. Hourly is flexible, but you carry the risk if the scope grows. A fixed price for a project gives you certainty, but only after the scope is clear. A monthly retainer fits ongoing work. Any of them can be fair. The red flag is a number with no scope behind it.

When you compare against a full-time hire, add up the whole cost: salary, benefits, recruiting, software, and management time. Then add the cost of the gap if that person leaves.

### One example: how I price it

You should see a real set of numbers, so here are mine. Use them as one comparison point, not a market average.

- **Consulting from $125 per hour** for data engineering and data analytics. We agree on the scope and the price before I start. Pipeline and migration projects are quoted once the scope is clear.
- **30-Day Diagnostic, $8,500.** This starts with one specific business question. I deliver a written brief covering the problem, a proposed intervention, cost, and the evidence your data supports. It's credited in full against month 1 of a retainer signed within 90 days.
- **Monthly retainer, $7,500 per month.** For ongoing dashboard and analysis work, with metric governance and MeasureMap included at no separate fee. There's no initiation fee, and it runs month to month after a one-month initial term, with 30 days notice.

The full terms are on the [business analytics](https://cgclabs.org/analytics) page, and the build side of the work is on the [hire a data engineer](https://cgclabs.org/hire-a-data-engineer) page.

## What a good engagement delivers

Whoever you hire, the work should end with things you can hold. Here's the list I'd want in the scope.

### Pipelines that run and check themselves

Data should arrive on a schedule, and the pipeline should check it on the way in: missing fields, record counts, and totals. When a load fails, someone should find out, and there should be instructions for rerunning it.

### Proof that the numbers match

For a migration or a rebuilt report, you should get a reconciliation. Either the new numbers match the old ones, or you get a list of the differences and the reason for each. "It looks right" isn't proof.

### A KPI data dictionary

This is the document most small organizations are missing, and it's the one that stops the arguments. A KPI data dictionary records, for each metric, its name, plain-language definition, formula (numerator and denominator), exclusions, source system, refresh frequency, and owner. At the hospital I mentioned, we cut our measure inventory from more than 700 to about 300, and even then nobody could say which of the 300 were true KPIs. You can see what a good entry looks like in the [MeasureMap KPI data dictionary guide](https://measuremap.cgclabs.org/kpi-data-dictionary).

### A runbook

A plain-language document that says how the pipeline runs, how to rerun it, what to check when it fails, and who owns each piece. If your next hire can't run the system from the runbook, it isn't finished.

### Code and accounts that belong to you

The code lives in a repository your organization controls. The cloud accounts, credentials, and licenses are in your name. Nothing depends on the consultant's laptop or a tool that only they can run. The vendor build I replaced is why I care about this one.

### A real handoff

The last step is a working session where someone on your team runs the pipeline while the engineer watches. If nobody on your team can do that yet, the engagement isn't done.

## How to scope a first project

A first project goes best when it's small and has edges. You don't need a technical spec. You need a page that answers a few questions.

1. **Write the problem in one sentence.** "The monthly report takes two days and nobody trusts it" is a good start.
2. **List the sources.** Name the systems, files, or exports where the data lives. A screenshot of an export or a list of column names is enough.
3. **Describe the output.** What report, table, or dataset should exist at the end? Who reads it, and how often?
4. **Name the date that matters.** A cutover, a reporting deadline, or a budget cycle.
5. **Define done.** Which checks must pass? What counts as a match with the old numbers?
6. **Start with one slice.** One source and one output beats a plan to connect everything.
7. **Agree on price and change rules first.** Know what happens if the scope grows, and who decides.
8. **Decide who owns what.** Code, accounts, documents, and who gets the runbook.

If you're stuck on step one, begin with a short diagnostic instead of a build.

## Red flags when you hire a data engineer

- **A price or deadline before they've seen your sources.** Nobody can scope data work blind.
- **No talk of checks.** If they never mention data quality or reconciliation, assume it won't happen.
- **Code or accounts that stay with them.** You should be able to fire them and keep running.
- **"We'll document it later."** Later means never, and then you're locked in.
- **A tool before a problem.** If the first thing they recommend is a large platform, ask what problem it solves for you.
- **Broad access to everything.** Ask for the least access needed, read-only where possible, and write it down.
- **A different person builds than sells.** You should know who writes the code.
- **No definition of done.** A project meant to end needs an end.

## Questions to ask before you hire

1. **Who will do the work?** Get a name.
2. **What will I own when you're done?** Ask about the code, accounts, licenses, and documents.
3. **How will you prove the new numbers match the old ones?**
4. **How do you write down metric definitions?** Ask to see an example.
5. **What happens when a load fails?** Who finds out, and how?
6. **What access do you need, and can it be read-only?** Have your own privacy or compliance lead decide who may see what, and settle it in writing before work starts.
7. **What do you need from my staff?**
8. **What's in the price, and what changes it?**
9. **Can someone on my team run this without you?**

## Where CGC Labs fits

I'm an independent data engineer and I run CGC Labs from McCook, Nebraska. I build ETL pipelines, migrate legacy data, add data quality checks, and deliver dashboards, with the code and a runbook handed to you. I work directly with each client from scope through handoff. You can read more on the [data engineering](https://cgclabs.org/data-engineering) page, and [rural hospital analytics](https://cgclabs.org/rural-hospital-analytics) covers KPI definitions and recurring reports for smaller hospitals.

I'm not the right fit for everything. If you need a full-time hire, a large staffed team, or 24/7 operations support, I'd tell you so on the first call.

If you'd like to talk through your own situation, [book a 20-minute call](https://calendly.com/christiangcallahan-cgclabs/20min) or [send a project brief](https://cgclabs.org/contact). I'll reply within one business day.

## Frequently asked questions

### Should a small business hire a full-time data engineer or a consultant?

If the work has a start and an end, like a migration or a rebuild of recurring reports, a contractor or consultant usually fits better. A full-time hire makes sense when data work is daily, permanent, and growing. Many small organizations start with a contractor to build the foundation, then hand it to a part-time analyst or a trained staff member.

### How much does a data engineering consultant cost?

It depends on the number of sources, the state of the data, how the work has to run, and how much documentation you need. I bill data engineering and data analytics starting at $125 per hour, and I quote pipeline and migration projects once the scope is agreed. If you begin with a question about your data, my 30-Day Diagnostic is $8,500, and my monthly retainer is $7,500 per month. Treat those as one example, not a market average.

### What's the difference between a data engineer and a data analyst?

A data engineer builds and maintains the pipelines that move data into a usable, checked form. A data analyst uses that data to answer questions, build reports, and find patterns. If you can't get or trust the data, you need an engineer first.

### What should I own when a data engineering project ends?

You should own the code, the accounts and credentials, the field mappings and quality rules, a KPI data dictionary, and a runbook that lets your team run and maintain the work. Someone on your team should have run it once before the engineer leaves.

### What do I need to send a data engineer to get a quote?

Your sources, the output you need, and the date that matters. A screenshot of an export or a list of column names is enough to start. With those three things, a good engineer can tell you whether a build or a short diagnostic makes more sense.

### Can a rural hospital or small organization hire a data engineer without a data team?

Yes. That's the situation where an outside engineer helps most, because the work comes with documentation your staff can follow. Start with one source and one output, write the metric definitions down, and have your own privacy or compliance lead decide who can see what before work begins.

## Tell me what's stuck.

Send your sources, the output you need, and your timeline, or book a short call. We agree on scope and price before any work starts.

[Book a 20-min call](https://calendly.com/christiangcallahan-cgclabs/20min) [Send a project brief](https://cgclabs.org/contact)
