---
title: "Merged is not live"
description: "A fix can be finished, checked and marked as merged while your customers still have the old version. It happened on our own product. Here is the rule we tried."
slug: "merged-is-not-live"
date: "2027-01-20"
dateDisplay: "20 January 2027"
lastUpdated: "2027-01-20"
readingTime: "4 min read"
author: "Prakash Poudel"
tags: ["software factory", "releases", "customer support"]
---

A customer reported a fault last week. You look at the list, and next to it is the word "merged". Good. You write back: it is fixed, please try again.

An hour later they reply. It does exactly what it did before.

Nobody lied to you. The fix exists, it passed its checks and it was accepted. It has not reached your customer.

## The same gap turned up on our own product

Leave Balance is our leave management product. Our software factory merges its fixes into one branch of the code, which is one line of work. Customers get another.

On 27 December 2026, the two newest runs that send work to customers had both failed. They failed in a test job, so the release was skipped.

But the fixes still showed as merged, and customers still had the older version. Anyone reading only the list of fixes would have thought the work was done.

## Three words that sound like one

Ask your team what each of these means, and you may get one answer three times.

- **Merged:** the change has been accepted into the code.
- **Deployed:** a version containing it has been put on the servers your customers use.
- **The customer has it:** the person who complained can do the thing that failed, and it works.

Each can be true while the next one is not. A change can be merged and still waiting for a release. A release can be skipped, as ours was. A version can be on the servers while somebody is looking at an old page, or using an app that has not updated yet.

The cost falls on whoever speaks to the customer. A second message saying "it really is fixed now" is harder to believe than the first. Your customer starts to check your answers for themselves, and you have spent something that takes months to earn back.

## The rule we tried

We wanted a question with a yes or no answer that does not depend on anyone's memory. This is the one:

**A fix is live only when the newest release holds its merge commit.**

A merge commit is the mark left in the code's history when a change is accepted. A release is a named version that was actually sent out. So the question is whether that mark is inside what was sent. A green tick beside the change does not answer it, and neither does the date.

We tried the rule by hand on four real pull requests, which are the proposed changes a person or a factory puts forward. It held for all four.

We have designed the job that would ask this by itself. It is not built. Today the comparison is something a person does.

It is also only the second of the three words. A release that holds the fix tells you the code went out. Whether your customer's problem has gone is a question you answer by trying their steps yourself.

## Before you write "it is fixed"

You can do this without reading code. Ask your developer, or your agent, for three things.

1. The newest version your customers have, and when it went out.
2. Whether that version contains this fix. "It was merged" is not the answer to that.
3. Whether someone has repeated the customer's steps on the live product.

If the answer to the second is no, the honest note is short: "We have a fix and it is waiting to go out. I will write again when you have it." Then do that.

If you use Sindri, know where its part ends. It brings you a finished, tested change, and the factory does not run releases. Your release process does that. [How the factory works](/blog/how-sindri-works/) says what stays in your hands.

Next time a list tells you something is merged, ask one more question before you tell anybody.

**[Join the waiting list for early access](/sindri/)**, and tell us about the last fix you announced too soon.
