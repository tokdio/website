---
title: "Security updates should not wait for a quiet week"
description: "Security updates slip because they compete with everything else your team has promised. Ours was ready for review 5 minutes and 51 seconds after we asked. Here is how."
slug: "security-updates-that-do-not-wait"
date: "2026-12-07"
dateDisplay: "7 December 2026"
updatedDisplay: "24 December 2026"
lastUpdated: "2026-12-24"
readingTime: "4 min read"
author: "Prakash Poudel"
tags: ["software factory", "security updates", "risk"]
---

A big prospect sends over their security questionnaire. Question 14 asks how quickly you apply security updates.

You ask your lead developer. There is a pause. "We do them when things calm down."

You both know when things last calmed down. So you write something careful in the box, and you hope nobody asks a follow-up question.

On 2 December 2026 we asked our software factory for a security check on PoloThemes, our own online store product. The finished update was in front of us 5 minutes and 51 seconds later. By the factory's own count, serious published flaws went from 31 to 2, and the two that stayed came with the reason in writing.

This post is about how your answer to question 14 can sound like that.

## Every week you wait, you carry the risk

Your product is built on parts that other people made. Every software company works this way. When a flaw is found in one of those parts, it is published so that everyone can fix it. Attackers read the same announcement.

From that day, an old part in your product is a known way in. If someone uses it, you will be the one calling customers.

The cost shows up well before that. Deals slow down while a buyer's security team waits for an answer. Your developers carry a job they feel guilty about. You carry a worry you cannot measure, and it tends to visit at night.

## The update is small, and the job around it is not

Changing a part to its safe version can take a minute. That is why the delay is so frustrating.

Somebody first has to hear about the flaw, and then find out whether your product even uses that part. After the update, something else may stop working, and somebody has to repair it. Then it all needs testing.

Nobody owns that whole chain. It sits below the features on every list, because a feature has a customer asking for it and an update has no one. It gets done in a quiet week, and your company does not have quiet weeks.

## One job, carried all the way through

The factory is called Sindri. It takes a job like this from the request to a finished change, ready for your approval.

<!-- drawing: security-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 272" role="img" aria-label="The loop. 1. Ask for a check (You). 2. Find affected parts (The factory). 3. Update them (The factory). 4. Repair what breaks (The factory). 5. Check everything (Your own tests). 6. Approve (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Ask for a check</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="296" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Find affected parts</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Update them</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="183.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Repair what breaks</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check everything</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Approve</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><rect x="6" y="246" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="258" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="246" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="258" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="198" y="246" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="221" y="258" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<svg class="phone" viewBox="0 0 340 590" role="img" aria-label="The loop. 1. Ask for a check (You). 2. Find affected parts (The factory). 3. Update them (The factory). 4. Repair what breaks (The factory). 5. Check everything (Your own tests). 6. Approve (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Ask for a check</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Find affected parts</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Update them</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Repair what breaks</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check everything</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Approve</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><rect x="6" y="538" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="550" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="538" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="550" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="6" y="564" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="576" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<figcaption>One job from the request to your approval, repairs included.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | You ask for a security check | You |
| 2 | The parts your product uses are compared with published flaws | The factory |
| 3 | The affected parts are updated | The factory |
| 4 | Anything the update breaks is repaired | The factory |
| 5 | The whole change is checked | Your own automated tests |
| 6 | The finished change is approved | You |

Step 4 is where these jobs usually stall. An update that breaks something becomes a project, and a project needs a slot in the plan. Here the repair is part of the same job.

## Fixed steps, your tests, your approval

Security work has to be done the same way every time, so the steps are fixed in ordinary software. AI does the work inside a step, such as repairing what an update broke. It cannot decide that the checking can be left out today.

Your own tests decide whether the change is good. You choose what needs your approval, and a security update can always be on that list. The controls are all on one page: [how the factory works](/blog/how-sindri-works/).

It runs on your own machines. Your code stays with you. An AI model reads the code it is working on, through the provider you choose, so that choice stays yours as well.

## Ready in 5 minutes and 51 seconds

Our request to the factory was one sentence: check for the latest security issues in PoloThemes.

It updated the framework the store is built on, the part that sends its email, and a set of smaller parts underneath them. Then it ran the store's tests and handed over the finished change. The store's own automated checks passed a few minutes later, and a person merged it that night.

By the factory's own count, using a standard audit tool, the store went in with 5 critical and 26 high-severity flaws. It came out with none critical and 2 high.

It could have kept quiet about those two. Instead it named them and gave its reason: fixing them needs a bigger upgrade of the platform underneath, and rushing that could break the store. That is a decision for a person, so it left it to one.

Our totals across every product are [on the main page](/blog/how-sindri-works/#what-it-has-done-for-our-own-products).

## Question 14, again

The questionnaire arrives. You ask your lead developer how quickly you apply security updates.

This time there is no pause. Your lead opens the record of finished updates, which shows when each one was asked for and how its tests went. You copy the answer into the box and send the form back that afternoon.

Your developers did not lose a week to it. They read a few finished changes, approved them and carried on with the work your customers are waiting for.

## Take security off the "when it calms down" list

If your updates are waiting for a quiet week, hand them to a factory that does not need one.

If your technical lead wants the reasoning behind all this, with sources, send them [our guide to patching faster than attackers move](/blog/ai-made-attackers-faster/).

**[Join the waiting list for early access](/sindri/)**, and tell us which problem you want solved first. If it is an update your team has been putting off for months, even better.
