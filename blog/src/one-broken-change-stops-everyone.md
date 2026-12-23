---
title: "One broken change, and your whole team is waiting"
description: "When the shared version of your product breaks, nobody can finish anything. Sindri notices, rules out a false alarm, finds the cause and brings you a tested repair."
slug: "one-broken-change-stops-everyone"
date: "2026-12-21"
dateDisplay: "21 December 2026"
updatedDisplay: "24 December 2026"
lastUpdated: "2026-12-24"
readingTime: "4 min read"
author: "Prakash Poudel"
tags: ["software factory", "broken builds", "sindri", "team productivity"]
---

It is Thursday, and you ask whether the new invoice page is ready. It is. It was finished yesterday.

It just cannot go out. Somebody else's change broke the shared version of the product, and until that is repaired, nothing behind it can move.

"Who is looking at it?" you ask. There is a pause. Everyone thought it was somebody else.

## A small break holds up work that was already done

Your developers each work on their own piece, then add it to one shared version. Every addition sets off your automated tests. When they pass, the next person can build on top.

When they fail, everybody inherits the problem. A finished feature waits. So does the urgent fix for your biggest customer. People who start new work start it from something broken, and lose time wondering whether the fault is theirs.

You pay for all of it, and none of it shows up as a line on a plan.

## It lasts because it belongs to nobody

The person who caused the break has often moved on to something else, or gone home. Whoever notices first has their own deadline.

There is also a quieter reason. Tests sometimes fail for no good reason: a slow machine, a lost connection. After a few of those, your team learns to shrug and try again later. That is sensible, right up to the day the failure is real.

## Sindri treats a broken build as its own job

Tokdio builds Sindri, a software factory. It takes a problem and carries it through to a finished change, ready for your approval. Here the problem finds Sindri. Nobody has to report it.

<!-- drawing: broken-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 272" role="img" aria-label="The loop. 1. Watch the shared version (The factory). 2. Rule out a false alarm (The factory). 3. Find the cause (The factory). 4. Write the repair (The factory). 5. Check everything (Your own tests). 6. Approve (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Watch the shared</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">version</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Rule out a false</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">alarm</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Find the cause</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="183.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Write the repair</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check everything</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Approve</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><rect x="6" y="246" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="258" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="134" y="246" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="157" y="258" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="286" y="246" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="309" y="258" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text></svg>
<svg class="phone" viewBox="0 0 340 590" role="img" aria-label="The loop. 1. Watch the shared version (The factory). 2. Rule out a false alarm (The factory). 3. Find the cause (The factory). 4. Write the repair (The factory). 5. Check everything (Your own tests). 6. Approve (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Watch the shared version</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Rule out a false alarm</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Find the cause</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Write the repair</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check everything</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Approve</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><rect x="6" y="538" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="550" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="134" y="538" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="157" y="550" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="6" y="564" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="576" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text></svg>
<figcaption>From a break to a repair that is ready. You decide once.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | The shared version is checked every ten minutes | Sindri |
| 2 | A failure is looked at twice, and the tests are run once more, to rule out a false alarm | Sindri |
| 3 | The failed tests and their logs are read, and the cause is found | Sindri |
| 4 | The smallest repair is written | Sindri |
| 5 | The whole product is checked again | Your own automated tests |
| 6 | The repair is approved | You |

One break becomes one job, however many people run into it. Your team sees that it is being handled, and by what.

## The easy way out is not allowed

There is a quick way to make a failing test pass, which is to delete the test. A tired person might be tempted. So might an AI.

Sindri's instructions forbid it. A repair has to make the test pass honestly, without skipping or weakening it. And the repair comes to you: a person approves every one, even in a codebase where you let Sindri merge its other work by itself.

## What it has done for us

Leave Balance is our leave management product, and several changes a day go into its shared version. Sindri has been watching it since 20 December 2026.

On 23 December alone, two failures turned out to be false alarms. The tests failed, Sindri ran them again on the very same version, and they passed. No task was opened, and nobody was asked to look.

The repair step is the newest part. It is switched on for Leave Balance and its payroll engine, and the first break it repairs will be written up here, with the times.

The repair itself is work Sindri already does every day: find a cause, write a fix, pass the tests. The same factory has delivered more than 260 merged changes since 1 December 2026. That is 23 days, across 14 codebases, all of them our own products and tools, including Sindri itself.

## Your Thursday, with Sindri

The break happens at ten past six, after the last person has left. By the time your team sits down, the cause has a name and a repair is waiting, with your tests already passed.

Your lead reads it, approves it and pours a coffee. The invoice page goes out in the morning.

Nobody asks who is looking at it.

## Keep finished work moving

If work in your company is often "done, but it can't go out yet", this is a good place to start.

**[Join the waiting list for early access](/sindri/)**, and tell us what held up your last release.
