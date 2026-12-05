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

Somebody in the building says you need a data engineer. Maybe a report came out wrong again. Maybe one person still spends two days every month building it by hand. Maybe you're replacing a system and nobody can tell you whether the numbers will match on the other side. Then you're stuck with the real question: what does that hire even mean, and what should you have when they're done?

I've been on both sides of this. In my first year at a community hospital, I replaced a vendor's 30+ dashboards. That was a $150K project plus a $10K-per-year license. I [built the replacements in-house in Tableau](https://cgclabs.org/analytics). The work got done, and we didn't keep paying for a tool we couldn't change. That's most of what I care about when someone asks me how to hire for this.

## Do you need a data engineer or a data analyst?

An analyst answers questions with data that's already in usable shape. A data engineer gets it into that shape and keeps it arriving. That's the whole distinction, and people mix them up all the time.

You probably need an engineer if someone on your staff is still pasting exports into a spreadsheet every month, and the steps live in that person's head. Or if two reports give two answers and nobody can say which one's right. Or you're moving off an old system, the cutover date is set, and nobody's checked what will actually carry over. Or the data sits in three places and putting it together takes an afternoon.

If the data's already clean and in one place, and what you're missing is someone to dig into it and tell you what it means, that's an analyst.

Here's the test I use. If your question is "what does the data say?", hire an analyst. If it's "why can't I get the data, or why can't I trust it?", hire an engineer. A lot of organizations need both, in that order. A dashboard on shaky data just shows you the wrong numbers faster.

There's usually a third problem hiding under those two: nobody wrote down what each metric means. If people argue about what counts as a "readmission" or an "active customer," start with definitions. I wrote about [why hospitals struggle to define a KPI](https://cgclabs.org/blog/what-is-a-kpi-in-healthcare), and it isn't just a hospital problem.

## Full-time hire, contractor, or consultant?

People use these words interchangeably, so I'll tell you how I use them.

### A full-time data engineer

This makes sense when the work never really stops. Lots of sources that keep changing, data that feeds a product, or enough ongoing work to keep one person busy for years. Salary isn't the whole cost, either. You're also paying benefits, recruiting time, software, and somebody who can tell whether the technical work is any good.

For a small organization, isolation is the bigger problem. One engineer with no peer has nobody looking at their work. When they leave, what they know leaves with them. And a one-person data team tends to get pulled into everything.

### A freelance or contract data engineer

One person, a defined scope, billed hourly or by the project. That fits work with an end date: a migration, a rebuild of recurring loads, a reporting layer you actually need to trust. Quality varies a lot from person to person, so check the work, and make the handoff part of the deal.

### A data engineering consultant

Often the same person, just with a wider job. They help you decide what to build, write the scope, get the definitions down, and maybe coach your staff to run it afterward. Watch for this, though: some firms put a layer between you and the person writing the code. The person who sold you the project may not be the one who builds it. Ask who does the work.

### A simple way to choose

If the work has a start and an end, get a contractor or a consultant. If you're not sure what to build yet, start with a consultant and a short diagnostic. If the work is daily, permanent, and growing, that's a full-time hire. And if you need a foundation and then just upkeep, have a contractor build it and hand it to a part-time analyst or someone on your staff you've trained.

## What does it cost to hire a data engineer?

I'm not going to quote you a market salary. The published numbers bounce around depending on the source, the region, and how senior the person is. Look up a current figure for your area. Don't take one from me.

What I can tell you is what actually drives the cost of a contract. One system is a different job than five. Missing fields, duplicates, and records that disagree take time to sort out. If nobody's agreed on what a metric means, that work has to come first. A one-time migration is simpler than a load that runs on a schedule and pings someone when it fails. And a runbook and a data dictionary take real hours, even if they don't look like "building."

Contractors usually price this three ways. Hourly is flexible, but you carry the risk if the scope grows. A fixed price for a project gives you a number you can plan around, but only once the scope is clear. A monthly retainer fits work that keeps going. Any of those can be fair. The thing I wouldn't accept is a price with no scope behind it.

If you're comparing that to a full-time hire, add up the whole cost: salary, benefits, recruiting, software, and the time it takes to manage them. Then think about the gap if that person leaves.

### One example: how I price it

You should see a real set of numbers, so here are mine. They're one shop's prices, not a market average.

- **Consulting from $125 per hour** for data engineering and data analytics. We agree on the scope and the price before I start. I quote pipeline and migration projects once I know what I'm walking into.
- **30-Day Diagnostic, $8,500.** This starts with one specific business question. I write you a brief covering the problem, a proposed intervention, the cost, and the evidence your data supports. It's credited in full against month 1 of a retainer signed within 90 days.
- **Monthly retainer, $7,500 per month.** That's for ongoing dashboard and analysis work, with metric governance and MeasureMap included at no separate fee. There's no initiation fee. After a one-month initial term, it runs month to month, with 30 days notice.

The full terms are on the [business analytics](https://cgclabs.org/analytics) page. The build side is on the [hire a data engineer](https://cgclabs.org/hire-a-data-engineer) page.

## What a good engagement delivers

Whoever you hire, you should walk away with things you can actually hold. Here's what I'd put in the scope.

### Pipelines that run and check themselves

Data should arrive on a schedule, and the pipeline should check it on the way in: missing fields, record counts, totals. When a load fails, somebody should find out, and there should be instructions for running it again.

### Proof that the numbers match

For a migration or a rebuilt report, ask for a reconciliation. Either the new numbers match the old ones, or you get a list of the differences and why each one exists. "It looks right" isn't proof.

### A KPI data dictionary

This is the document most small organizations don't have, and it's the one that stops the arguments. For each metric it should have a name, a definition in plain language, the formula (numerator and denominator), the exclusions, the source system, how often it refreshes, and who owns it. At the hospital I mentioned, we cut our measure inventory from more than 700 down to about 300. Even then, nobody could tell me which of those 300 were the real KPIs. You can see what a good entry looks like in the [MeasureMap KPI data dictionary guide](https://measuremap.cgclabs.org/kpi-data-dictionary).

### A runbook

That's just a plain-language document that says how the pipeline runs, how to rerun it, what to check when it fails, and who owns each piece. If your next hire can't run the system from that document, it isn't finished.

### Code and accounts that belong to you

The code should live in a repository your organization controls. The cloud accounts, credentials, and licenses should be in your name. Nothing should depend on the consultant's laptop, or on a tool only they can run. The vendor build I replaced is why I care about this one.

### A real handoff

The last step should be a working session where someone on your team runs the pipeline while the engineer watches. If nobody on your team can do that yet, you're not done.

## How to scope a first project

A first project goes better when it's small and has a clear end. You don't need a technical spec. A page that answers a few questions is enough.

1. **Write the problem in one sentence.** "The monthly report takes two days and nobody trusts it" is a good start.
2. **List the sources.** Name the systems, files, or exports where the data lives. A screenshot of an export or a list of column names is enough.
3. **Describe the output.** What report, table, or dataset should exist at the end? Who reads it, and how often?
4. **Name the date that matters.** A cutover, a reporting deadline, or a budget cycle.
5. **Define done.** Which checks must pass? What counts as a match with the old numbers?
6. **Start with one slice.** One source and one output beats a plan to connect everything.
7. **Agree on price and change rules first.** Know what happens if the scope grows, and who decides.
8. **Decide who owns what.** The code, the accounts, the documents, and who gets the runbook.

If you can't get through step one, don't start a build. Start with a short diagnostic.

## Red flags when you hire a data engineer

A few of these show up often enough that I'll just list them.

- **A price or a deadline before they've seen your sources.** Nobody can scope data work blind.
- **No talk of checks.** If they never mention data quality or reconciliation, assume it won't happen.
- **Code or accounts that stay with them.** You should be able to fire them and keep running.
- **"We'll document it later."** Later means never, and then you're locked in.
- **A tool before a problem.** If the first thing they recommend is a large platform, ask what problem it solves for you.
- **Broad access to everything.** Ask for the least access needed, read-only where you can, and write it down.
- **A different person builds than sells.** You should know who writes the code.
- **No definition of done.** A project that's supposed to end needs an end.

## Questions to ask before you hire

Take these into the first call. If someone can't answer them plainly, that's useful information too.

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

I'm an independent data engineer, and I run CGC Labs out of McCook, Nebraska. I build the pipelines, move the legacy data, put checks on it, and hand you the dashboards along with the code and a runbook. You work with me, not a team I hand you off to. There's more on the [data engineering](https://cgclabs.org/data-engineering) page, and [rural hospital analytics](https://cgclabs.org/rural-hospital-analytics) covers KPI definitions and recurring reports for smaller hospitals.

I'm not the right person for everything. If you need a full-time hire, a big staffed team, or someone on call around the clock, I'll tell you that on the first call.

If you want to talk through your situation, [book a 20-minute call](https://calendly.com/christiangcallahan-cgclabs/20min) or [send a project brief](https://cgclabs.org/contact). I reply within one business day.

## Frequently asked questions

### Should a small business hire a full-time data engineer or a consultant?

If the work has a start and an end, like a migration or a rebuild of recurring reports, a contractor or consultant usually fits better. A full-time hire makes sense when the data work is daily, permanent, and growing. A lot of small organizations start with a contractor to build the foundation, then hand it to a part-time analyst or someone on staff they've trained.

### How much does a data engineering consultant cost?

It depends on how many sources you have, how messy the data is, how the work has to run, and how much documentation you need. I bill data engineering and data analytics starting at $125 per hour, and I quote pipeline and migration projects once we've agreed on the scope. If you start with a question about your data, my 30-Day Diagnostic is $8,500, and my monthly retainer is $7,500 per month. Those are my prices, not a market average.

### What's the difference between a data engineer and a data analyst?

A data engineer builds and maintains the pipelines that get data into a usable, checked form. A data analyst uses that data to answer questions, build reports, and find patterns. If you can't get the data, or you can't trust it, you need an engineer first.

### What should I own when a data engineering project ends?

The code, the accounts and credentials, the field mappings and quality rules, a KPI data dictionary, and a runbook your team can actually follow. Someone on your team should have run it once before the engineer leaves.

### What do I need to send a data engineer to get a quote?

Your sources, the output you need, and the date that matters. A screenshot of an export or a list of column names is enough to start. With those three things, a good engineer can tell you whether a build or a short diagnostic makes more sense.

### Can a rural hospital or small organization hire a data engineer without a data team?

Yes. That's the situation where an outside engineer helps the most, because the work should come with documentation your staff can follow. Start with one source and one output, write the metric definitions down, and have your own privacy or compliance lead decide who can see what before work begins.

## Tell me what's stuck.

Send your sources, the output you need, and your timeline, or book a short call. We agree on scope and price before any work starts.

[Book a 20-min call](https://calendly.com/christiangcallahan-cgclabs/20min) [Send a project brief](https://cgclabs.org/contact)
