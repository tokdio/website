---
title: "Merged is not live"
description: "A fix can be finished, checked and marked as merged while your customers still have the old version. Here is the path a fix takes after it is merged, and the one question that tells you where it is."
slug: "merged-is-not-live"
date: "2027-01-20"
dateDisplay: "20 January 2027"
lastUpdated: "2027-01-20"
readingTime: "5 min read"
author: "Prakash Poudel"
tags: ["software factory", "releases", "customer support"]
---

A customer reported a fault last week. This morning you look at the list, and the word beside it is "merged". You write back: it is fixed, please try again.

An hour later they reply. It does exactly what it did before.

Nobody lied to you. The fix exists, it passed its checks and it was accepted. It has not reached your customer.

## The second "it is fixed" is the expensive one

Your customer lost time twice, once to the fault and once to your answer. They now try things for themselves before they believe you.

Your support person has to write "it really is fixed now", and knows how that reads. Your developer is pulled off today's work to find out what happened to last week's.

And you start to wonder what else on that list is not where it claims to be.

## Three words that sound like one

Ask your team what each of these means, and you may get one answer three times.

- **Merged:** the change has been accepted into the code.
- **Live:** a version that contains it is running on the servers your customers use.
- **The customer has it:** the person who complained can do the thing that failed, and it works.

Each can be true while the next one is not. A change can be merged and waiting for a release. A release can fail its own checks and never go out. A version can be live while somebody is still looking at an old page.

The list on your screen records the first word. Your customer cares about the third.

## The path from merged to your customer

We build a software factory called Sindri. It takes a problem and brings back a finished, tested change. That is where its part ends, and where this path begins.

<!-- drawing: live-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Fix is merged (The factory). 2. Make a release (You). 3. Check the release (Your own tests). 4. Send it out (Your release process). 5. Is the fix in what went out? (You). 6. Try the customer's steps (You). 7. Tell the customer (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Fix is merged</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Make a release</text><rect x="514" y="6" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check the release</text><rect x="514" y="136" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">4</text><text x="550" y="183.44" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Send it out</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="296" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Is the fix in what</text><text x="296" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">went out?</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Try the customer's</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">steps</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="313.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Tell the customer</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="134" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="157" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="198" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="221" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="350" y="376" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="373" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<svg class="phone" viewBox="0 0 340 706" role="img" aria-label="The loop. 1. Fix is merged (The factory). 2. Make a release (You). 3. Check the release (Your own tests). 4. Send it out (Your release process). 5. Is the fix in what went out? (You). 6. Try the customer's steps (You). 7. Tell the customer (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Fix is merged</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Make a release</text><rect x="6" y="184" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check the release</text><rect x="6" y="274" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Send it out</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Is the fix in what went out?</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Try the customer's steps</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Tell the customer</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="134" y="628" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="157" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="6" y="654" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="6" y="680" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="29" y="692" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<figcaption>From merged to a customer who has it. Most lists stop after the first box.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | The fix is accepted into the code. The list now says "merged" | The factory, or you |
| 2 | Merged changes are gathered into a release, which is a named version | You |
| 3 | The whole release is checked | Your own automated tests |
| 4 | The release is sent to the servers your customers use | Your release process |
| 5 | Somebody asks whether the fix is inside what was sent | You |
| 6 | Somebody repeats the customer's steps on the live product | You |
| 7 | The customer is told | You |

Step 3 is the one people forget. When a release does not pass its checks, the right thing happens: it is not sent. But nothing goes back to the list and removes the word "merged".

## What a good day looks like

Leave Balance is our leave management product, and our factory writes fixes for it. On the afternoon of 27 December 2026, four of its changes were merged between 5:01 and 5:06 pm. A release carried all four to customers at 5:33 pm.

<!-- drawing: live-proof -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 236" role="img" aria-label="Minutes from merged to live for four Leave Balance changes on 27 December 2026: 32, 27, 27 and 27." xmlns="http://www.w3.org/2000/svg"><text x="2" y="16" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">A feature, merged 5:01 pm</text><rect x="2" y="25" width="600.0" height="20" rx="5" fill="#ffbb68"/><text x="612" y="41" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">32 min</text><text x="2" y="74" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">A security update, merged 5:06 pm</text><rect x="2" y="83" width="506.3" height="20" rx="5" fill="#ffbb68"/><text x="518.25" y="99" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">27 min</text><text x="2" y="132" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">A steadier test, merged 5:06 pm</text><rect x="2" y="141" width="506.3" height="20" rx="5" fill="#ffbb68"/><text x="518.25" y="157" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">27 min</text><text x="2" y="190" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">An email fix, merged 5:06 pm</text><rect x="2" y="199" width="506.3" height="20" rx="5" fill="#ffbb68"/><text x="518.25" y="215" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">27 min</text></svg>
<svg class="phone" viewBox="0 0 340 236" role="img" aria-label="Minutes from merged to live for four Leave Balance changes on 27 December 2026: 32, 27, 27 and 27." xmlns="http://www.w3.org/2000/svg"><text x="2" y="16" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">A feature, merged 5:01 pm</text><rect x="2" y="25" width="248.0" height="20" rx="5" fill="#ffbb68"/><text x="260" y="41" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">32 min</text><text x="2" y="74" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">A security update, merged 5:06 pm</text><rect x="2" y="83" width="209.3" height="20" rx="5" fill="#ffbb68"/><text x="221.25" y="99" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">27 min</text><text x="2" y="132" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">A steadier test, merged 5:06 pm</text><rect x="2" y="141" width="209.3" height="20" rx="5" fill="#ffbb68"/><text x="221.25" y="157" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">27 min</text><text x="2" y="190" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">An email fix, merged 5:06 pm</text><rect x="2" y="199" width="209.3" height="20" rx="5" fill="#ffbb68"/><text x="221.25" y="215" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">27 min</text></svg>
<figcaption>Leave Balance, 27 December 2026. From merged to live, on a smooth day.</figcaption>
</figure>
<!-- /drawing -->

That is a smooth day, with a release that runs by itself, and merged and live were still half an hour apart. In that half hour the list says "merged" and the customer has the old version.

On other days the distance is longer, and it should be. When a release does not pass its tests, it is held back until it does. We would not want it any other way: a held release is a broken version your customers never met. But the list still says "merged" the whole time.

So we stopped reading the list as an answer.

## One question with a yes or no answer

We wanted a question that does not depend on anybody's memory. This is the one:

**Is the fix inside the newest release that actually went out?**

Every accepted change leaves a mark in the code's history. Every release of Leave Balance records which point in that history was sent. So the question can be put to the code itself, and it answers yes or no. A green tick beside the change does not answer it, and neither does the date.

We put the question for those four changes, and the answer was yes four times. It takes a minute, and it has replaced "I think so" in our own replies to customers.

It reaches the second word, not the third. Whether your customer's problem has gone is step 6, and that is still a person repeating their steps.

## Before you write "it is fixed"

You can do this without reading code. Ask your developer, or your AI, for three things.

1. The newest version your customers have, and when it went out.
2. Whether that version contains this fix. "It was merged" is not an answer to that.
3. Whether somebody has repeated the customer's steps on the live product.

If the answer to the second is no, the honest note is short: "We have a fix, and it is waiting to go out. I will write again when you have it." Then do that.

## Your morning, again

The fault is on the list and the word beside it is "merged". This time you ask the one question first.

The answer is no. The release that holds the fix failed a test last night and was never sent.

You do not write to the customer yet. Your developer mends the test, the release goes out before lunch, and somebody repeats the customer's steps on the live product. It works.

Now you write: it is fixed, please try again. And the reply you get is a thank-you.

## Set up the path once

Two more posts take you through it: [where your code waits before your customers get it](/blog/where-your-code-waits/), and [five prompts that set up automatic releases](/blog/prompts-for-automatic-releases/).

If you would rather hand over the fixes too, our factory brings you finished, tested changes and leaves the release in your hands. [How the factory works](/blog/how-sindri-works/) says exactly what stays with you.

**[Join the waiting list for early access](/sindri/)**, and tell us about the last fix you announced too soon.
