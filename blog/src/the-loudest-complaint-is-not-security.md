---
title: "What founders of AI-built apps complain about most is not security"
description: "The credits are gone and the bug is still there. What people who build with AI complain about, how far those counts can be trusted, and what you can do about it this week."
slug: "the-loudest-complaint-is-not-security"
date: "2027-01-06"
dateDisplay: "6 January 2027"
updatedDisplay: "6 January 2027"
lastUpdated: "2027-01-06"
readingTime: "5 min read"
author: "Prakash Poudel"
tags: ["AI-built apps", "vibe coding", "bug fixing", "credits"]
---

It is ten at night. The filter on your orders page has stopped working, so you ask your AI to mend it. It says the filter is fixed. It is, and now the table under it is empty.

You ask for the table. The table comes back and the filter goes. You try a longer message, then a stern one. Then a small box tells you that this month's credits are used up.

The bug is still there. You have paid for every attempt at it.

## What people actually write about

Most of the numbers published about AI-built apps are about security. We will come to why. When people describe their own trouble, though, they tend to start somewhere else.

Afterbuild Labs, a company that sells repairs for apps like these, [sorted the complaints it had collected](https://afterbuildlabs.com/resources/state-of-vibe-coding-2026) in April 2026. It counted quotes from public places such as Trustpilot, Reddit and Hacker News.

| The complaint | Quotes counted |
|---|---|
| Credits spent on the AI's own bugs | 28 or more |
| Works in the preview, breaks when published | 18 or more |
| Each fix breaks something else | 15 or more |
| Payments, sign-in, email or the domain will not connect | 12 or more |

The open database, the subject of so many headlines, comes fifth on that list.

A second page points the same way. DesignRevision [read public discussions](https://designrevision.com/blog/why-developers-switch-from-lovable-survey-results.md) about one builder, Lovable, from January 2025 to February 2026. It puts the cost of credits first, "mentioned in 60% of negative reviews". Second come bug loops, where one fix brings the next bug.

## How far to trust those counts

Not very far, and both pages say so themselves.

Afterbuild Labs calls its work a meta-analysis and says "there is no single 100-app sample". It gathered quotes. People who are content seldom write one, and the company earns its money from the unhappy ones. DesignRevision says its percentages are shares of the discussions it read, "rather than a formal probability sample". Its page also recommends another builder.

So nobody can tell you from this that 28 founders in 100 lose their credits to bugs. What you can take from it is smaller and still useful. If this is your evening, you are not unusual, and you are probably not doing it wrong.

## Why the research is about something else

When we looked for published counts in December 2026, nearly all we found were security scans. Symbiotic Security [scanned 1,072 apps](https://symbioticsec.ai/blog/we-scanned-1-072-vibe-coded-apps-98-had-security-flaws) and published in June. Talon [scanned 12,250 domains](https://talonwatch.com/blog/state-of-vibe-coded-security-2026) and published in April. Both sell security products.

That does not make them wrong. An open database is a serious thing, and you should know if you have one. But a scan like that works from the outside, on a thousand strangers' sites at once. Nobody can stand outside your app and see that the filter broke when the table was mended. Nobody can see your credits either.

What gets measured is what can be measured from the street. Your worst evening happens indoors.

## The three complaints are often one

Look at the first and third rows again. The AI mends one thing and breaks another, and you pay for both messages. Afterbuild Labs gives that as the cause of the lost credits: the AI "charges for both the bug and the re-fix".

Why does it break the other thing? Researchers at Columbia University [built 15 or more apps with five AI coding tools](https://daplab.cs.columbia.edu/general/2026/01/08/9-critical-failure-patterns-of-coding-agents.html) and wrote down every failure. They found that as an app gains files, the AI loses track of how it fits together. It "may mistakenly edit the wrong component or introduce breaking changes".

You see one page. The AI sees one part of the code. The thing that broke is in neither view, so you find it on Thursday, or a customer does.

The second row, the one about publishing, often has a duller cause. Your app has one address in the preview and another when it is live, and something still expects the old one. Lovable's own guide has an entry named ["Sign-in works in preview but fails on my published app"](https://docs.lovable.dev/features/authentication-redirect-urls.md). The usual answer is a missing address in a list of settings. No amount of rewriting the sign-in page will put it there.

## What you can do this week, without us

**Fix one thing at a time.** One message, one problem. Before you send it, save a version you can go back to. If the AI offers to tidy something else on the way, say no. When something breaks, you will then know which change did it.

**Write down what must keep working.** Five lines are plenty. A new person can sign up. An order can be paid. The filter filters. This is the list the AI does not have.

**Let something other than the AI say whether it worked.** This matters most, and it can be very simple. After each change, walk through your five lines yourself, on the published address, in a private window where you are not signed in. You are a perfectly good judge of whether an order went through.

When that gets tiresome, have the walk turned into automated tests that run on every change, started by something other than the AI. GitHub can do this. Ask the AI to write the tests, then ask to see one fail on purpose. A test that cannot fail tells you nothing.

**Stop after the second failed try.** Go back to the saved version. Ask for the cause, in plain words, and say that nothing may be changed yet. An explanation is usually cheaper than a third guess, and it is something you can show to a person who knows.

None of this makes the AI cleverer. It makes the bill shorter, because you stop paying for the same bug from two sides.

## Where Kata comes in

Kata is our product, and it works by the same two rules. It reads a copy of your code, runs nothing, and shows you each problem it finds as one item with one decision. It says Verified only when your own checks pass on the merged change and a new scan no longer finds the problem. The AI's opinion of its own work does not count. Kata has limits you should know before you try it. It looks for things like leaked keys and packages with known holes, so it would not have noticed your empty table. It cannot give you your credits back or put your app online. If your app has no checks, it says that nothing can be proven. Looking is free and happens on your own computer, and fixing opens from a waiting list. [See what Kata checks today](/kata/).
