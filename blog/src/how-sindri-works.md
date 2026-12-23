---
title: "Welcome to Sindri"
description: "Sindri is a software factory. You hand it a problem or an agreed plan, and it brings back a finished, tested change for you to approve. Here is how a job runs, what stays in your control, and what it has done for our own products."
slug: "how-sindri-works"
date: "2026-12-20"
dateDisplay: "20 December 2026"
lastUpdated: "2026-12-23"
readingTime: "6 min read"
author: "Prakash Poudel"
tags: ["software factory", "sindri", "product delivery", "AI for business"]
---

Think of the last small job your software team agreed to do. A fix, an update, a feature everyone wanted. Deciding took ten minutes. Then it joined a queue, and you have asked about it twice since.

Sindri takes that job off the queue. You describe what you need, and it brings back a finished change that has passed your own tests, ready for you to approve.

Tokdio builds Sindri, and we call it a software factory because that is how it behaves. Work goes in at one end, passes through the same steps every time, and comes out finished at the other. This page shows you how it works and what stays in your hands.

## Three jobs it takes off your hands

**Bugs.** An error in your product becomes a task with the details already in it. Sindri makes the error happen again, finds the cause and prepares the fix. Read more in [Your customers find the bugs before you do](/blog/your-customers-find-the-bugs-first/).

**Security updates.** Sindri finds the parts of your product with published flaws, updates them and repairs whatever the update breaks. Read more in [Security updates should not wait for a quiet week](/blog/security-updates-that-do-not-wait/).

**Your roadmap.** Give Sindri a list of agreed features in order. It builds the first one, then moves on to the next. Read more in [Your roadmap is not short of ideas. It is short of hands.](/blog/your-roadmap-is-stuck-behind-your-team/)

## How a job runs, step by step

| Step | What happens | Who does it |
|---|---|---|
| 1 | You describe the job: a sentence or two for a fix, a written plan for a feature | You |
| 2 | A record of the job is opened, and everything that follows is written into it | Sindri |
| 3 | A fresh copy of your code is set up, used for this job only | Sindri |
| 4 | The work is done and packaged as a finished change | Sindri |
| 5 | The change is checked | Your own automated tests |
| 6 | If a test fails, the work goes back for a limited number of corrections | Sindri |
| 7 | The change is approved, or merged for you where you have allowed that | You decide which |

To merge a change is to make it part of your product's main version.

Nobody has to sit and watch. If Sindri meets a question that only you can answer, it stops and asks you in writing.

The best jobs start with a clear decision. Your team thinks through what should be built and writes it down, using whichever AI tools they already like. Then Sindri does the building. The thinking stays with the people who know your customers.

## You choose how much it may do alone

A prototype and a payroll system deserve different levels of trust. So you set the level for each codebase separately. There are four.

| Level | What Sindri may do |
|---|---|
| 1. Only proposes | It tells you what it would do, and changes nothing |
| 2. Prepares | It does the work and brings you a finished change to approve |
| 3. Prepares and perseveres | The same, and if an outside service goes down in the middle of a job, it waits and carries on when the service returns |
| 4. Merges | It merges a change by itself when your tests pass on that exact change |

Most companies will want their main product at level 2 and something low-risk at level 4. You can start everything at level 1 and only watch.

Two protections sit around those levels.

**Sindri cannot raise its own level.** The setting lives in a place that the factory can read and cannot change. Before Sindri relies on the setting, it checks that this is still true. If it finds that it could change the setting, it drops to level 1, where it can only propose.

**Sensitive areas always come to you.** Some files guard everything else: how your product is tested, how it is released and where its passwords are kept. Sindri never merges a change to those by itself, at any level. You can add your own areas to that list, such as anything that touches money or customer records.

Going live follows the release process you already have. Sindri does not run releases. If merging a change starts a release in your company, take that into account when you choose level 4.

## Why you can depend on the result

A clever AI is a poor thing to depend on by itself. What you can depend on is the process around it, and that is what we built.

**The steps are fixed.** The path a job takes is written in ordinary software, and it runs the same way each time. AI does the work inside a step. It cannot skip your tests, and it cannot overrule them.

**Every job starts clean.** Each one gets a fresh copy of your code and leaves its finished change and its record behind. Nothing left over from yesterday's job can affect today's.

**Your tests are the judge.** When the AI says the work is finished, Sindri gives that no weight. The change has to pass the same automated tests your developers' work has to pass.

**Every job leaves a record you can read.** It shows what was asked, what happened at each step and how it ended. When someone asks why a change was made, in a review next week or an audit next year, the answer is written down.

## It runs on your machines, with the AI model you choose

Sindri runs on computers you control. For us, that means a few ordinary Macs.

You also choose the AI model, and you can choose a different one for each codebase. Your code stays with you, and the model you pick reads the code it is working on, through the provider you choose. If you run a model on your own equipment, Sindri can use that.

## What it has done for our own products

We use Sindri on the products and tools we build ourselves. These are the results.

| Job | Result |
|---|---|
| All work since 1 December 2026 | More than 260 merged changes in 23 days, across 14 of our own codebases |
| Errors from the live Leave Balance product, our leave management software | Five fixed and merged on 9 December, each in under 45 minutes, each with a new test |
| Aegis, our code quality product | 15 planned features built, tested and merged in under three days |
| Security updates | Two finished updates, 16 and 20 minutes after we asked |
| A sign-in error in Leave Balance | Answered in 13 minutes, with 76 tests run |

About 100 of those changes improved Sindri itself, because we build it with the factory too. The rest went into our other products and tools.

The five Leave Balance errors came from the tool that watches the live product. We assigned each one, and Sindri found the cause, wrote the fix and a test, waited for every automated check to pass, and merged it. Nobody stepped in between.

The sign-in error went differently. Sindri's answer was that the error had already been fixed, and it had the tests to show it. It changed nothing, because nothing needed changing.

The Aegis result was a list of agreed features, worked through in order from the evening of 20 December to 11 in the morning on 23 December. Each one was tested before it was merged.

## Where to start

Pick one job that your team has agreed on and nobody has had time to do.

That is the job we want to hear about. Early access opens through the waiting list, and what you tell us decides where we begin with you.

For technical readers, the documentation is at [docs.tokdio.com/sindri](https://docs.tokdio.com/sindri/). Sindri comes under the PolyForm Shield 1.0.0 licence: you may run it and change it, and you may not sell it or a service built on it. We share it through early access.

**[Join the waiting list for early access](/sindri/)**, and tell us which problem you want solved first.
