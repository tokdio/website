---
title: "Where your code waits before your customers get it"
description: "Two lines of work, two servers and three checks: a plain account of the path a change takes from your AI to your customer, and what to look at in each place before anybody uses it."
slug: "where-your-code-waits"
date: "2027-01-22"
dateDisplay: "22 January 2027"
lastUpdated: "2027-01-22"
readingTime: "6 min read"
author: "Prakash Poudel"
tags: ["releases", "AI-built apps", "environments"]
---

It is Friday, 4 pm. Your AI has finished the new discount field, you have tried it, and it works. You press publish.

At 4:20 a customer writes that they cannot pay. The discount field is fine. The checkout page beside it, which nobody touched on purpose, is not.

You have no way to take back only the last twenty minutes. And you learn that "I tried it" meant "I tried it on my own computer".

## One place for everything is the real problem

When an app has one copy of its code and one server, three different moments happen at once: the change is finished, it joins the product, and customers get it.

So every experiment is an experiment on paying customers. Every Friday change is a weekend risk. And you start to avoid changing things, which is the opposite of why you built with AI.

Teams that ship calmly are not more careful people. They have more than one place to put a change.

## Two lines of work

A **branch** is a line of work: a full copy of your code's history that can move forward without disturbing the others. You need very few of them.

- **A branch for each change.** Every fix or feature starts on its own short-lived branch. If it goes wrong, you throw the branch away and nothing else has moved.
- **develop.** The line where finished changes meet each other. It always holds "everything we have agreed is done".
- **main.** The line your customers run. Nothing reaches it except from develop, and only when you decide.

A change moves from one line to the next by a **merge**. Before a merge it is proposed, as a pull request, so that it can be checked and read first.

This arrangement has a name, git flow, and it is decades old. You do not need the name. You need the idea that "done" and "with customers" are two different lines.

## Two servers

A line of code does nothing until it runs somewhere. So each of the two lines gets a server.

- **Staging** runs develop. It is a full copy of your product with made-up data, its own database and its own address. Only you and your team open it.
- **Production** runs main. It is the real thing, with real customers and real money.

Your own computer is a third place, and the least trustworthy of the three. It has your settings, your saved passwords and your data. "It works for me" is true far more often than "it works".

Staging must be boring to be useful. If it shares a database with production, or sends real emails, or takes real payments, it is production with a different name.

## The path, with its checks

<!-- drawing: rooms-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Write it on a branch (Whoever writes the code). 2. Check the change (Your own tests). 3. Merge into develop (You). 4. Staging updates (Your release process). 5. Try it on staging (You). 6. Merge into main (You). 7. Check the release (Your own tests). 8. Production updates (Your release process)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Write it on a</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">branch</text><rect x="260" y="6" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">2</text><text x="296" y="53.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check the change</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Merge into develop</text><rect x="514" y="136" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">4</text><text x="550" y="183.44" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Staging updates</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Try it on staging</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Merge into main</text><rect x="6" y="266" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">7</text><text x="42" y="313.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check the release</text><rect x="260" y="266" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="274" y="313" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">8</text><text x="296" y="313.44" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Production updates</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><path d="M206 308L252.0 308.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 313.0L260 308L251.0 303.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="253" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="382" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="405" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="446" y="376" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="469" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<svg class="phone" viewBox="0 0 340 796" role="img" aria-label="The loop. 1. Write it on a branch (Whoever writes the code). 2. Check the change (Your own tests). 3. Merge into develop (You). 4. Staging updates (Your release process). 5. Try it on staging (You). 6. Merge into main (You). 7. Check the release (Your own tests). 8. Production updates (Your release process)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Write it on a branch</text><rect x="6" y="94" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check the change</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Merge into develop</text><rect x="6" y="274" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Staging updates</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Try it on staging</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Merge into main</text><rect x="6" y="544" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check the release</text><rect x="6" y="634" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="670" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">8</text><text x="42" y="670.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Production updates</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><path d="M170 606L170.0 626.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 625.0L170 634L175.0 625.0Z" fill="#b5aea8"/><rect x="6" y="718" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="6" y="744" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="756" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="158" y="744" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="181" y="756" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="6" y="770" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="29" y="782" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<figcaption>Two lines of work and two servers. A change passes two checks and one person before a customer meets it.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | The change is written on its own branch and proposed | Your AI, a developer or a factory |
| 2 | The proposed change is checked | Your own automated tests |
| 3 | The change is merged into develop | You |
| 4 | Staging updates by itself | Your release process |
| 5 | The change is tried on staging, the way a customer would use it | You |
| 6 | develop is merged into main. This is a release | You |
| 7 | The whole release is checked again | Your own automated tests |
| 8 | Production updates by itself | Your release process |

There are two automatic checks and one human one, and they catch different things.

The check at step 2 asks whether this change broke anything by itself. The check at step 7 asks whether all the changes together still work, which is a different question: two changes can each be fine and still break each other. And step 5 is the only place where somebody notices that the feature is correct and confusing.

## What to look at in each place

You can do all of this without reading code.

**On the proposed change.** Is there a green tick from the tests? Does the description say, in words you understand, what was wrong and what was done? If the tests were changed, ask why.

**On staging.** Do the thing the change is for. Then do the things next to it: sign in, pay, send the email. Use a phone. Use the account of an ordinary user, not your own.

**Before the release.** Does this release change the shape of your data? If so, ask how you would go back. Is it Friday afternoon? Then Monday is also a day.

**After the release.** Open the live product and repeat the first check once more. Then look at your error tool ten minutes later.

## Why your merged change is not in the app

This is the question the path answers. When somebody tells you a change is merged and you cannot see it, it is in one of four places.

1. **It is merged into develop.** It is on staging. No customer has it until the next release.
2. **It is in a release that failed its check.** The tests at step 7 stopped it, and it went nowhere.
3. **The release is still on its way.** Building and sending a version takes minutes, not seconds.
4. **It is live, and you are looking at an old page.** Reload, or sign out and in again.

The second one is the hardest to see, and it deserves [a post of its own](/blog/merged-is-not-live/).

## How we run Leave Balance

Leave Balance is our own leave management product. It has exactly these two lines. Every change is proposed against develop and checked there. A release is one merge from develop into main, and that merge runs every test again before anything is sent.

On 27 December 2026 that path carried five releases to customers in one day. Each one had passed every test twice, once as separate changes and once as a whole.

Releasing five times in a day is not bravery. It is what two lines and two checks buy you: each release is small, and anything that is not ready is held back before a customer meets it.

## Your Friday, again

Your AI finishes the discount field at 4 pm. It proposes the change, and the tests pass.

You merge it into develop, and a few minutes later it is on staging. You add a discount, and then you try to pay. The checkout page is broken.

No customer saw it. You tell your AI what you found, it mends the page on the same branch, and you try again on staging on Monday morning. Then you release.

At 4:20 on Friday, nobody wrote to you.

## Set it up this week

You do not have to build this by hand. The next post gives you [the prompts to hand to your AI](/blog/prompts-for-automatic-releases/), one step at a time.

If you would rather hand over the changes themselves, we build a software factory that works inside this path and leaves the release with you. **[Join the waiting list for early access](/sindri/)**.
