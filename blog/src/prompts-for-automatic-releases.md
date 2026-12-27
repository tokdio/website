---
title: "Five prompts that set up automatic releases"
description: "Copy these five prompts to your AI, one at a time, and a merge into main will test, send and record a release by itself. With the checks that keep it from sending a broken one."
slug: "prompts-for-automatic-releases"
date: "2027-01-26"
dateDisplay: "26 January 2027"
lastUpdated: "2027-01-26"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["releases", "AI-built apps", "prompts"]
---

Every release of your product starts the same way. You open a chat and type "deploy it".

Some days that takes four minutes. Some days your AI forgets a step it took last time, and you find out from a customer. Nobody wrote the steps down, because the steps live in a conversation that is gone.

You would like to release on a Tuesday afternoon without holding your breath.

## A release by hand is a different release every time

A release has an order: test everything, build the version, send it, see that it started, write down what went out. Done by hand, any of these can be skipped, and the one that gets skipped is the test, because it is slow and you are in a hurry.

A release that depends on one person also waits for that person. And when something goes wrong a week later, nobody can say which version customers had on the day.

The answer is to make the release a thing your code does, set off by one deliberate act of yours.

## What one merge should set off

This post assumes the arrangement from [the one before it](/blog/where-your-code-waits/): a line called develop where finished work meets, and a line called main that customers run. A release is a merge from develop into main.

<!-- drawing: release-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 272" role="img" aria-label="The loop. 1. Merge into main (You). 2. Run every test again (Your own tests). 3. Build this exact version (Your release process). 4. Send it to production (Your release process). 5. Ask the app if it is well (Your release process). 6. Write the release note (Your release process)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Merge into main</text><rect x="260" y="6" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Run every test</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">again</text><rect x="514" y="6" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">3</text><text x="550" y="43.839999999999996" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Build this exact</text><text x="550" y="63.03999999999999" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">version</text><rect x="514" y="136" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Send it to</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">production</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">5</text><text x="296" y="173.84" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Ask the app if it</text><text x="296" y="193.04" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">is well</text><rect x="6" y="136" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Write the release</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">note</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><rect x="6" y="246" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="258" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="246" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="93" y="258" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="222" y="246" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="245" y="258" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<svg class="phone" viewBox="0 0 340 590" role="img" aria-label="The loop. 1. Merge into main (You). 2. Run every test again (Your own tests). 3. Build this exact version (Your release process). 4. Send it to production (Your release process). 5. Ask the app if it is well (Your release process). 6. Write the release note (Your release process)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Merge into main</text><rect x="6" y="94" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Run every test again</text><rect x="6" y="184" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Build this exact version</text><rect x="6" y="274" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Send it to production</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Ask the app if it is well</text><rect x="6" y="454" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Write the release note</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><rect x="6" y="538" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="550" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="538" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="93" y="550" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="6" y="564" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="29" y="576" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<figcaption>What one merge into main sets off. If any box fails, the ones after it do not run.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | You merge develop into main. This is the only thing you do | You |
| 2 | Every test runs again, on exactly what was merged | Your own automated tests |
| 3 | That exact version is built | Your release process |
| 4 | It is sent to production | Your release process |
| 5 | The running app is asked whether it is well | Your release process |
| 6 | A release note is written, naming the exact version that went out | Your release process |

The rule that makes it safe is in the caption: when a step fails, the later ones do not run. A failed test means nothing is sent.

## Before you paste anything

The prompts below work with any coding AI that can read your repository. Three habits make them safe.

- **One prompt at a time.** Read what comes back before you send the next.
- **Proposed, never direct.** Each prompt asks for a pull request, so every change can be read and checked before it counts.
- **No secrets in the chat.** Passwords and keys belong in your code host's secret settings. The prompts say so, and you should refuse an AI that asks you to paste one.

## Prompt 1: find out what you have

This one changes nothing. Its answer tells you which of the others you need.

> **Copy this to your AI**
>
> Read this repository and change nothing. Tell me in plain words: which branches exist and which one my customers run; where the app is hosted and how a new version gets there today; which automated tests exist and when they run; whether there is a staging copy; and where passwords and keys are kept. List what you could not find out, and do not guess. End with the three biggest risks in how I release today.

## Prompt 2: check every proposed change

> **Copy this to your AI**
>
> Set up automated checks for this repository, using the workflow system of the code host it is on. On every pull request, and on every push to develop, run the tests and the linter that this project already has. If the project has no tests, say so and stop: do not write empty tests to make a tick green. The checks must fail when a test fails. Keep the file short and explain each step in one comment line. Propose this as a pull request and tell me how I can see it fail on purpose.

Ask to see it fail. A check that has never been red has not been shown to work.

## Prompt 3: two lines and a staging copy

> **Copy this to your AI**
>
> I want two lines of work. Create a branch called develop from main. From now on every change is proposed against develop, and main changes only by a merge from develop. Tell me which settings on my code host protect main from direct pushes, and I will switch them on myself. Then set up a staging copy of the app at my host: it deploys by itself on every push to develop, has its own database with made-up data, sends no real email and takes no real payments. Name every secret you need, tell me where to enter it in the host's settings, and never ask me to paste one here. Propose this as a pull request.

## Prompt 4: the release itself

> **Copy this to your AI**
>
> Add a workflow that runs on every push to main, with jobs in this order, each waiting for the one before: first, run the whole test suite on the exact commit that was pushed; second, build and deploy that same commit to production; third, call the app's health address until it answers, and fail if it does not within two minutes; fourth, publish a release with the next version number whose notes list the merged pull requests and end with the line "Deployed revision:" and the full commit. If any job fails, the later ones must not run. Add a way to start the workflow by hand in a mode that only inspects the production target and deploys nothing. Propose this as a pull request and explain what each job protects me from.

The last line of that release note matters more than it looks. It is what lets anybody ask later, with a yes or no answer, [whether a fix is live](/blog/merged-is-not-live/).

## Prompt 5: the way back

> **Copy this to your AI**
>
> Write a short file called RELEASING.md for this repository, for a reader who does not code. It says: how I make a release; how I see which version customers have right now; how I go back to the previous version, as exact steps; and what going back does not undo, especially changes to the shape of the database. Then go through the last release with me as a rehearsal of going back, on staging, not on production.

Rehearse it on staging once. The first time you go back should not be the night you need to.

## What these prompts do not do

They do not write your tests. If prompt 1 says you have none, start there, because every step above leans on them.

They do not make a release safe for your data. A change to the shape of your database needs its own thought, and prompt 5 only makes you ask.

And the result is only as good as what you read. If a pull request from these prompts is longer than you can follow, ask for it in smaller pieces.

## How our own release runs

Leave Balance, our leave management product, releases this way. A merge into main runs the tests again, builds and sends that exact version, and then publishes a release whose note ends with the deployed revision.

<!-- drawing: release-proof -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 294" role="img" aria-label="Minutes from a merge into main to the published release for five Leave Balance releases on 26 and 27 December 2026: 29, 39, 62, 28 and 21." xmlns="http://www.w3.org/2000/svg"><text x="2" y="16" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">26 December, 2:02 pm</text><rect x="2" y="25" width="280.6" height="20" rx="5" fill="#ffbb68"/><text x="292.64516129032256" y="41" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">29 min</text><text x="2" y="74" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">27 December, 10:34 am</text><rect x="2" y="83" width="377.4" height="20" rx="5" fill="#ffbb68"/><text x="389.4193548387097" y="99" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">39 min</text><text x="2" y="132" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">27 December, 12:43 pm</text><rect x="2" y="141" width="600.0" height="20" rx="5" fill="#ffbb68"/><text x="612" y="157" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">62 min</text><text x="2" y="190" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">27 December, 5:53 pm</text><rect x="2" y="199" width="271.0" height="20" rx="5" fill="#ffbb68"/><text x="282.96774193548384" y="215" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">28 min</text><text x="2" y="248" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">27 December, 10:14 pm</text><rect x="2" y="257" width="203.2" height="20" rx="5" fill="#ffbb68"/><text x="215.2258064516129" y="273" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">21 min</text></svg>
<svg class="phone" viewBox="0 0 340 294" role="img" aria-label="Minutes from a merge into main to the published release for five Leave Balance releases on 26 and 27 December 2026: 29, 39, 62, 28 and 21." xmlns="http://www.w3.org/2000/svg"><text x="2" y="16" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">26 December, 2:02 pm</text><rect x="2" y="25" width="116.0" height="20" rx="5" fill="#ffbb68"/><text x="128" y="41" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">29 min</text><text x="2" y="74" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">27 December, 10:34 am</text><rect x="2" y="83" width="156.0" height="20" rx="5" fill="#ffbb68"/><text x="168" y="99" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">39 min</text><text x="2" y="132" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">27 December, 12:43 pm</text><rect x="2" y="141" width="248.0" height="20" rx="5" fill="#ffbb68"/><text x="260" y="157" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">62 min</text><text x="2" y="190" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">27 December, 5:53 pm</text><rect x="2" y="199" width="112.0" height="20" rx="5" fill="#ffbb68"/><text x="124" y="215" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">28 min</text><text x="2" y="248" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">27 December, 10:14 pm</text><rect x="2" y="257" width="84.0" height="20" rx="5" fill="#ffbb68"/><text x="96" y="273" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">21 min</text></svg>
<figcaption>Leave Balance: from the merge into main to the release note, with nobody doing anything.</figcaption>
</figure>
<!-- /drawing -->

Five releases on 26 and 27 December 2026 took between 21 and 62 minutes from the merge to the release note. Most of that time is the tests. Nobody typed "deploy it".

And when a release does not pass its tests, it is not sent. Customers keep the version they have until the next one is ready, which is the rule from the drawing doing its work.

## Your Tuesday afternoon

The week's work is on develop and you have tried it on staging. You merge it into main and go back to what you were doing.

Half an hour later there is a release note with a version number and a list of what changed. You open the live product and try the new thing once.

When a customer asks next week which version they were on, the answer is written down.

## If you would rather not write the changes either

We build a software factory called Sindri. It works inside this arrangement: it proposes finished, tested changes against your develop line, and the release stays in your hands.

**[Join the waiting list for early access](/sindri/)**, and tell us what your release looks like today.
