---
title: "A software factory that knows its place"
description: "Hand it a problem or an agreed plan, and it brings back a finished, tested change for you to approve. Here is how a job runs, what stays in your hands, and what it has done for our own products."
slug: "how-sindri-works"
date: "2026-12-16"
dateDisplay: "16 December 2026"
updatedDisplay: "24 December 2026"
lastUpdated: "2026-12-24"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["software factory", "product delivery", "AI for business"]
---

Think of the last small job your software team agreed to do. A fix, an update, a feature everyone wanted. Deciding took ten minutes. Then it joined a queue, and you have asked about it twice since.

We built something that takes that job off the queue. You describe what you need, and it brings back a finished change that has passed your own tests, ready for you to approve.

We call it a software factory because that is how it behaves. Work goes in at one end, passes through the same steps every time, and comes out finished at the other. It does have a name, Sindri, which we mention about as often as a good tailor mentions the needle.

This page shows you how it works, what it has done, and what stays in your hands.

## Four jobs it takes off your hands

**Bugs.** An error in your product becomes a task with the details already in it. The factory makes the error happen again, finds the cause and prepares the fix. Read more in [Your customers find the bugs before you do](/blog/your-customers-find-the-bugs-first/).

**Broken builds.** When one change breaks the shared version of your product, everyone waits. The factory notices, rules out a false alarm and prepares the repair. Read more in [One broken change, and your whole team is waiting](/blog/one-broken-change-stops-everyone/).

**Security updates.** It finds the parts of your product with published flaws, updates them and repairs whatever the update breaks. Read more in [Security updates should not wait for a quiet week](/blog/security-updates-that-do-not-wait/).

**Your roadmap.** Give it a list of agreed features in order. It builds the first one, then moves on to the next. Read more in [Your roadmap is not short of ideas. It is short of hands.](/blog/your-roadmap-is-stuck-behind-your-team/)

## How a job runs, step by step

<!-- drawing: job-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Describe the job (You). 2. Open a record (The factory). 3. Take a fresh copy (The factory). 4. Do the work (The factory). 5. Check it (Your own tests). 6. Correct what fails (The factory). 7. Approve, or let it merge (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Describe the job</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="296" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Open a record</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Take a fresh copy</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="183.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Do the work</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check it</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">6</text><text x="42" y="183.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Correct what fails</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Approve, or let it</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">merge</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="198" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="221" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<svg class="phone" viewBox="0 0 340 680" role="img" aria-label="The loop. 1. Describe the job (You). 2. Open a record (The factory). 3. Take a fresh copy (The factory). 4. Do the work (The factory). 5. Check it (Your own tests). 6. Correct what fails (The factory). 7. Approve, or let it merge (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Describe the job</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Open a record</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Take a fresh copy</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Do the work</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check it</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#171411" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Correct what fails</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Approve, or let it merge</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="6" y="654" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<figcaption>Every job takes this path, in this order.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | You describe the job: a sentence or two for a fix, a written plan for a feature | You |
| 2 | A record of the job is opened, and everything that follows is written into it | The factory |
| 3 | A fresh copy of your code is set up, used for this job only | The factory |
| 4 | The work is done and packaged as a finished change | The factory |
| 5 | The change is checked | Your own automated tests |
| 6 | If a test fails, the work goes back for a limited number of corrections | The factory |
| 7 | The change is approved, or merged for you where you have allowed that | You decide which |

To merge a change is to make it part of your product's main version.

Nobody has to sit and watch. If the factory meets a question that only you can answer, it stops and asks you in writing.

The best jobs start with a clear decision. Your team thinks through what should be built and writes it down, using whichever AI tools they already like. Then the factory does the building. The thinking stays with the people who know your customers.

### If you would rather see the plan first

Some jobs deserve a second look before anyone touches the code. For those there is an optional plan step. The factory does its research, changes nothing, and writes you a plan: the cause, what will change, what will not, the risks, and how the result will be checked.

You give one of three answers.

- **Approve.** The building starts from exactly the plan you read.
- **Revise.** You say what to change, and a new plan comes back.
- **Stop.** Nothing is built.

This step is new. So far it has run from start to finish only on a test codebase of ours, where we sent the first plan back with one change, approved the second, and got the finished change.

## You choose how much it may do alone

A prototype and a payroll system deserve different levels of trust. So you set the level for each codebase separately. There are four.

<!-- drawing: levels -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 256" role="img" aria-label="Four levels, rising: 1 prepares a change and you approve it, 2 also corrects it when a test fails, 3 also perseveres through an outage, 4 merges when your tests pass. You set the level." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="158" width="170" height="92" rx="10" fill="#ffbb68" opacity="0.4"/><rect x="6" y="158" width="170" height="92" rx="10" fill="none" stroke="#ffbb68"/><text x="22" y="192" font-size="26" font-weight="600" fill="#ffffff" text-anchor="start">1</text><text x="22" y="218" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Prepares</text><text x="22" y="238" font-size="14" font-weight="400" fill="#ffffff" text-anchor="start">You approve</text><rect x="184" y="114" width="170" height="136" rx="10" fill="#ffbb68" opacity="0.6000000000000001"/><rect x="184" y="114" width="170" height="136" rx="10" fill="none" stroke="#ffbb68"/><text x="200" y="148" font-size="26" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="200" y="174" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Corrects</text><text x="200" y="194" font-size="14" font-weight="400" fill="#171411" text-anchor="start">When a test fails</text><rect x="362" y="70" width="170" height="180" rx="10" fill="#ffbb68" opacity="0.8"/><rect x="362" y="70" width="170" height="180" rx="10" fill="none" stroke="#ffbb68"/><text x="378" y="104" font-size="26" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="378" y="130" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Perseveres</text><text x="378" y="150" font-size="14" font-weight="400" fill="#171411" text-anchor="start">Waits out an outage</text><rect x="540" y="26" width="170" height="224" rx="10" fill="#ffbb68" opacity="1"/><rect x="540" y="26" width="170" height="224" rx="10" fill="none" stroke="#ffbb68"/><text x="556" y="60" font-size="26" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="556" y="86" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Merges</text><text x="556" y="106" font-size="14" font-weight="400" fill="#171411" text-anchor="start">When your tests pass</text><text x="6" y="28" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">More trust, set by you</text></svg>
<svg class="phone" viewBox="0 0 340 300" role="img" aria-label="Four levels, rising: 1 prepares a change and you approve it, 2 also corrects it when a test fails, 3 also perseveres through an outage, 4 merges when your tests pass. You set the level." xmlns="http://www.w3.org/2000/svg"><rect x="4" y="2" width="328" height="64" rx="10" fill="#ffbb68" opacity="1"/><rect x="4" y="2" width="328" height="64" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="44" font-size="26" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="50" y="29" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Merges</text><text x="50" y="50" font-size="14" font-weight="400" fill="#171411" text-anchor="start">When your tests pass</text><rect x="4" y="76" width="282" height="64" rx="10" fill="#ffbb68" opacity="0.8"/><rect x="4" y="76" width="282" height="64" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="118" font-size="26" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="50" y="103" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Perseveres</text><text x="50" y="124" font-size="14" font-weight="400" fill="#171411" text-anchor="start">Waits out an outage</text><rect x="4" y="150" width="236" height="64" rx="10" fill="#ffbb68" opacity="0.6000000000000001"/><rect x="4" y="150" width="236" height="64" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="192" font-size="26" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="50" y="177" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Corrects</text><text x="50" y="198" font-size="14" font-weight="400" fill="#171411" text-anchor="start">When a test fails</text><rect x="4" y="224" width="190" height="64" rx="10" fill="#ffbb68" opacity="0.4"/><rect x="4" y="224" width="190" height="64" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="266" font-size="26" font-weight="600" fill="#ffffff" text-anchor="start">1</text><text x="50" y="251" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Prepares</text><text x="50" y="272" font-size="14" font-weight="400" fill="#ffffff" text-anchor="start">You approve</text></svg>
<figcaption>You choose a level for each codebase, and the factory cannot change it.</figcaption>
</figure>
<!-- /drawing -->

| Level | What the factory may do |
|---|---|
| 1. Prepares | It does the work once and brings you the change to approve. If a test fails, it tells you and stops there |
| 2. Corrects | The same, and if a test fails, it corrects the change, up to two times, before you approve |
| 3. Perseveres | The same, and if an outside service goes down in the middle of a job, it waits and carries on when the service returns |
| 4. Merges | The same, and it merges a change by itself when your tests pass on that exact change |

### How to pick a level

Ask what a mistake would cost you, and how soon you would notice it.

- **You have only just met.** Level 1. See what it brings you for a while. Nothing is merged until you approve it. Trust is better earned than configured.
- **Your customers would notice a mistake.** Level 2. A person reads every change before it counts. Most companies will want their main product here.
- **The same, but the work must survive a bad night.** Level 3. You still approve everything. It simply does not give up when an outside service does.
- **Your tests are good and a mistake is cheap to undo.** Level 4. Internal tools are the natural place to begin.

**Keep money at level 2.** Pay, tax, invoices, prices: have a person approve those changes, however good your tests are. Tests check what somebody thought to write down, and with money the expensive mistake is usually the one nobody thought of.

Three protections sit around those levels.

**It cannot promote itself.** The setting lives in a place that the factory can read and cannot change. Before relying on the setting, it checks that this is still true. If it finds that it could change the setting, it drops to level 1, where every change waits for you.

**Sensitive areas always come to you.** Some files guard everything else: how your product is tested, how it is released and where its passwords are kept. It never merges a change to those by itself, at any level. You can add your own areas to that list, such as anything that touches money or customer records.

**Work it starts by itself ends with a person.** You can let errors from your live product start a job without waiting for anyone. You set how many a day. Whatever level the codebase has, a person merges the result of those jobs.

Going live follows the release process you already have. The factory does not run releases. If merging a change starts a release in your company, take that into account when you choose level 4.

## Why you can depend on the result

A clever AI is a poor thing to depend on by itself. What you can depend on is the process around it, and that is what we built.

**The steps are fixed.** The path a job takes is written in ordinary software, and it runs the same way each time. AI does the work inside a step. It cannot skip your tests, and it cannot overrule them.

**Every job starts clean.** Each one gets a fresh copy of your code and leaves its finished change and its record behind. Nothing left over from yesterday's job can affect today's.

**Your tests are the judge.** When the AI says the work is finished, that carries no weight. The change has to pass the same automated tests your developers' work has to pass.

**Every job leaves a record you can read.** It shows what was asked, what happened at each step and how it ended. When someone asks why a change was made, in a review next week or an audit next year, the answer is written down.

## It runs on your machines, with the AI model you choose

The factory runs on computers you control. For us, that means a few ordinary Macs.

You also choose the AI model, and you can choose a different one for each codebase. Your code stays with you, and the model you pick reads the code it is working on, through the provider you choose. If you run a model on your own equipment, it can use that.

## What it has done for our own products

We are our own first customer, and not an easy one. These are the results on the products and tools we build ourselves.

| Job | Result |
|---|---|
| All work, 1 to 23 December 2026 | 280 merged changes across 15 of our own codebases |
| Errors from the live Leave Balance product, our leave management software | Six fixed and merged on 9 December, five of them in under 45 minutes |
| Aegis, our code quality product | 15 planned features built, tested and merged in under three days |
| PoloThemes, our online store product | A security update ready for review 5 minutes and 51 seconds after we asked |
| An error in Leave Balance that nobody had assigned | Picked up without being asked, and answered in under ten minutes |

Of the 280 changes, 115 improved the factory itself, because we build it with its own help. Another 24 went into a product we had it build a second time, to measure it. The rest went into our other products and tools. Changes to the codebase we keep for testing the factory are not counted.

The six Leave Balance errors came from the tool that watches the live product. We assigned them, and the factory found the cause of each, wrote the fix, waited for every automated check to pass, and merged it. We had allowed it to merge there. Nobody stepped in between. [The full story of those six](/blog/your-customers-find-the-bugs-first/).

The Aegis result was a list of agreed features, worked through in order from the evening of 20 December to 11 in the morning on 23 December. [How a list moves like that](/blog/your-roadmap-is-stuck-behind-your-team/).

The PoloThemes update was merged by a person, because that is the setting we chose for it. [What it found](/blog/security-updates-that-do-not-wait/).

The last row is our favourite. The factory looked into the error, showed that it had already been fixed, and changed nothing. It is a rare engineer who can resist.

## Where to start

Pick one job that your team has agreed on and nobody has had time to do.

That is the job we want to hear about. Early access opens through the waiting list, and what you tell us decides where we begin with you.

For technical readers, there is [full documentation](https://docs.tokdio.com/sindri/), where these four levels are called L0 to L3. The factory comes under the PolyForm Shield 1.0.0 licence: you may use it and change it, for yourself or in your company. You may not use it to offer a product that competes with it, or with a product we offer using it. We share it through early access.

**[Join the waiting list for early access](/sindri/)**, and tell us which problem you want solved first.
