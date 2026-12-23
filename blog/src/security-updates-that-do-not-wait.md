---
title: "Security updates should not wait for a quiet week"
description: "Security updates slip because they compete with everything else your team has promised. Sindri finds what is affected, updates it, repairs what breaks and brings you a tested change to approve."
slug: "security-updates-that-do-not-wait"
date: "2026-12-23"
dateDisplay: "23 December 2026"
lastUpdated: "2026-12-23"
readingTime: "4 min read"
author: "Prakash Poudel"
tags: ["software factory", "security updates", "sindri", "risk"]
---

A big prospect sends over their security questionnaire. Question 14 asks how quickly you apply security updates.

You ask your lead developer. There is a pause. "We do them when things calm down."

You both know when things last calmed down. So you write something careful in the box, and you hope nobody asks a follow-up question.

## Every week you wait, you carry the risk

Your product is built on parts that other people made. Every software company works this way. When a flaw is found in one of those parts, it is published so that everyone can fix it. Attackers read the same announcement.

From that day, an old part in your product is a known way in. If someone uses it, you will be the one calling customers.

The cost shows up well before that. Deals slow down while a buyer's security team waits for an answer. Your developers carry a job they feel guilty about. You carry a worry you cannot measure, and it tends to visit at night.

## The update is small, and the job around it is not

Changing a part to its safe version can take a minute. That is why the delay is so frustrating.

Somebody first has to hear about the flaw, and then find out whether your product even uses that part. After the update, something else may stop working, and somebody has to repair it. Then it all needs testing.

Nobody owns that whole chain. It sits below the features on every list, because a feature has a customer asking for it and an update has no one. It gets done in a quiet week, and your company does not have quiet weeks.

## Sindri carries the update all the way through

Tokdio builds Sindri, a software factory. It takes a job like this from the request to a finished change, ready for your approval.

| Step | What happens | Who does it |
|---|---|---|
| 1 | You ask for a security check | You |
| 2 | The parts your product uses are compared with published flaws | Sindri |
| 3 | The affected parts are updated | Sindri |
| 4 | Anything the update breaks is repaired | Sindri |
| 5 | The whole change is checked | Your own automated tests |
| 6 | The finished change is approved | You |

Step 4 is where these jobs usually stall. An update that breaks something becomes a project, and a project needs a slot in the plan. Sindri treats the repair as part of the same job.

## Fixed steps, your tests, your approval

Security work has to be done the same way every time, so the steps in Sindri are fixed in ordinary software. AI does the work inside a step, such as repairing what an update broke. It cannot decide that the checking can be left out today.

Your own tests decide whether the change is good. You choose what needs your approval, and a security update can always be on that list.

Sindri runs on your own machines and answers to your own tests. Your code stays with you. An AI model reads the code it is working on, through the provider you choose, so that choice stays yours as well.

## Asked for an update, finished in 16 minutes

We trust Sindri with our own products, and this is what it did for them.

On 2 December 2026 we asked it to check for security problems. RecapCRM, our customer relationship product, had two finished security updates, one 16 minutes after we asked and one 20 minutes after we asked. PoloThemes, our online store product, had its update the same day, and so did one more of our products.

On 3 December it delivered the fix for a serious published flaw in the framework behind Leave Balance, our leave management product. A framework is the foundation a product is built on, so this is the kind of update teams dread. The fix came with a new test to keep it fixed.

Those updates are part of a bigger number. Since 1 December, Sindri has delivered more than 260 merged changes in 23 days, across 14 codebases, all of them our own products and tools, including Sindri itself.

The largest companies already work this way. Stripe says [over 1,300 changes a week](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) are merged from its own system, all reviewed by people (February 2026). Now you can.

## Question 14, with Sindri

The questionnaire arrives. You ask your lead developer how quickly you apply security updates.

This time there is no pause. Your lead opens the record of finished updates, which shows when each one was asked for and how its tests went. You copy the answer into the box and send the form back that afternoon.

Your developers did not lose a week to it. They read a few finished changes, approved them and carried on with the work your customers are waiting for.

## Take security off the "when it calms down" list

If your updates are waiting for a quiet week, hand them to a factory that does not need one.

**[Join the waiting list for early access](/sindri/)**, and tell us which problem you want solved first. If it is an update your team has been putting off for months, even better.
