---
title: "When your credits go on the AI's own bugs"
description: "One fix breaks something else, and you pay for both messages. Why that happens, how to describe a fault so that it is mended once, and when to stop and open a fresh conversation."
slug: "when-credits-go-on-its-own-bugs"
date: "2027-01-06"
dateDisplay: "6 January 2027"
lastUpdated: "2027-01-06"
readingTime: "8 min read"
author: "Prakash Poudel"
tags: ["credits", "bug fixing", "AI-built apps", "prompts"]
---

It is Saturday morning. A customer in another country has booked Tuesday, and your calendar shows Monday. You type: "The calendar is wrong, fix it."

It answers that the calendar is fixed, and it is. Then a reminder email goes out for a visit that took place yesterday.

You ask for the reminders. They come right, and the calendar is back on Monday. You write a longer message, and then one in capital letters.

By lunch you have sent eleven messages. After the twelfth, a small box tells you that this month's credits are used up. The calendar still says Monday.

## You paid for every one of those messages

Most AI builders charge by the message or by the amount of work behind it. The bill is the same whether the message mends your calendar or breaks your reminders. So you paid for the fault, for the repair and for the repair of the repair.

The credits are the part you can see. The Saturday is gone as well. And something in how you work has changed: there is a list of small improvements your customers would like, and you have begun to leave it alone, because the last one cost you a weekend.

## Why one fix breaks another

### You see a page, and it sees a piece

To you, the calendar and the reminders are two things. In the code they may share one small part that turns a date into a day. The calendar asks it, and so do the reminders, the invoice and the weekly report.

Your AI was asked about the calendar. It went to the shared part, changed it until the calendar was right, and stopped. It had done what you asked. The reminders had depended on the old behaviour, and nothing in your message mentioned them.

The larger the app, the more often this happens. Researchers at Columbia University built a series of apps with AI coding tools and noted where they failed. As more files are added, [they write](https://daplab.cs.columbia.edu/general/2026/01/08/9-critical-failure-patterns-of-coding-agents.html), "the agent may mistakenly edit the wrong component or introduce breaking changes".

### "Fix it" leaves the guessing to the AI

"The calendar is wrong" has many possible meanings. The day could be wrong for everybody or for one person. It could be stored wrongly, or stored correctly and shown wrongly. Your AI has to pick one.

When it picks badly, the change it makes is real. It stays in your app, and the next attempt is built on top of it.

### A long conversation carries its failures along

Your AI works from what is in the conversation. After four failed attempts, a large part of what it reads each time is those four attempts: the wrong theory, the change that did not help, your message in capitals.

Anthropic, which makes Claude Code, [says it plainly in its own guide](https://code.claude.com/docs/en/best-practices): "after two failed corrections run `/clear` and write a better prompt instead of a third". In that tool `/clear` begins a new conversation.

## The order that costs less

<!-- drawing: credits-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Save a working version (You). 2. Describe one fault (You). 3. Explain the cause (Whoever writes the code). 4. Make one small change (Whoever writes the code). 5. Check everything (Your own tests). 6. Try it and its neighbours (You). 7. Accept it, or go back (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Save a working</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">version</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Describe one fault</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Explain the cause</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Make one small</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#171411" text-anchor="start">change</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check everything</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Try it and its</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">neighbours</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Accept it, or go</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">back</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="294" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="317" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<svg class="phone" viewBox="0 0 340 680" role="img" aria-label="The loop. 1. Save a working version (You). 2. Describe one fault (You). 3. Explain the cause (Whoever writes the code). 4. Make one small change (Whoever writes the code). 5. Check everything (Your own tests). 6. Try it and its neighbours (You). 7. Accept it, or go back (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Save a working version</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Describe one fault</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Explain the cause</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Make one small change</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check everything</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Try it and its neighbours</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Accept it, or go back</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="6" y="654" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<figcaption>One fault, once round. After two failed rounds, go back and open a fresh conversation.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | A version that works is saved, so that there is something to go back to | You |
| 2 | One fault is described, with what you did, saw and expected | You |
| 3 | The cause is explained in plain words, and nothing is changed yet | Your AI |
| 4 | One small change is made, for that cause only | Your AI |
| 5 | The change is checked | Your own automated tests |
| 6 | The thing that was mended is tried, and then the things that share its cause | You |
| 7 | The change is accepted. If it failed, you go back to the version from step 1 | You |

It looks slower than typing "fix it". You will send three or four messages where you used to send one, and the ones that came after it are no longer needed.

### Save first

Every builder has some way to keep a version: a history page, a "publish" point, or a **commit**, which is a named save in the code. Find yours today, while nothing is wrong, and learn how to go back to one. Check too whether going back also returns your data. In many tools it returns only the code.

### Describe one fault, as a witness would

A good description has five parts, and none of them needs a technical word.

- **Where** you were: the page, and whose account.
- **What you did**, click by click.
- **What you saw**, in the exact words on the screen.
- **What you expected** to see.
- **When it is fine:** another customer, another browser, last week.

The last one is worth the most. "Customers here see the right day, and customers in Australia see the day before" is almost a diagnosis. It sends your AI to the one part that treats those two people differently.

Leave your theory out, or label it as one. If you write "the database is saving the wrong date", your AI may go and change how dates are saved.

### Ask for the cause before the change

This is the message that saves the most. An explanation changes nothing in your app, so a wrong one costs you a single message.

Read it as you would listen to a plumber. It should name one cause, explain everything you saw, and say what else uses the same part. If it explains the calendar and has nothing to say about Australia, tell it so. If you get three possible causes, ask how to find out which one it is. Its list of what else uses that part is what you will try in step 6.

### Small, and nothing extra

One fault, one change. When your AI offers to tidy the page while it is there, say no, and write the idea down for another day. If two things change and something breaks, you cannot tell which one did it.

### A check that runs before you say yes

Write down the five things your customers do that must never break. Somebody signs up, books, pays, gets the email, cancels. Then have your AI turn each into an **automated test**: a small program that does the thing the way a customer would and says whether it worked.

Let them run on every change, before you accept it. Now the broken reminder shows up as a red mark beside a change you have not taken yet. No customer gets an email about yesterday.

## When to stop

Two failed attempts at the same fault is enough. A third is built on two changes that did not work and a conversation full of them.

Then do four things, in this order.

1. **Go back** to the version you saved, so that the failed changes are out of the app.
2. **Ask for a summary** of what was tried and what was learned, with prompt 3 below.
3. **Open a fresh conversation** and begin with your description and that summary.
4. **Ask for the cause** again, before any change.

If the fresh conversation fails twice as well, the fault needs a person who can look at the running app. Send them the description and the summary. They can begin where you stopped.

When a fault is mended, end there too, and start the next job in a clean conversation.

## Prompts to copy

### Prompt 1: the cause first

> **Copy this to your AI**
>
> Something in my app is wrong, and I want to understand it before anything changes. Change nothing yet. Where I was: [page and account]. What I did: [click by click]. What I saw: [exact words]. What I expected: [what should happen]. When it is fine: [who or where it works for]. Find the cause in the code and explain it in plain words. Show how it accounts for everything I saw, including the cases that work. List every other part of the app that uses the same code. If more than one cause is possible, say so and tell me how to find out which it is. If you cannot find it, say that and do not guess.

### Prompt 2: one small change

Send this only when the explanation makes sense to you.

> **Copy this to your AI**
>
> Repair that cause and nothing else. First write a test that shows the fault and fails today. Then make the smallest change that lets it pass. Do not tidy, rename or improve anything on the way, and do not change, skip or delete any other test. Run all the tests. If any of them fails, stop and tell me which, and do not repair it by changing something else. Propose the result as a pull request that says in plain words what was wrong, what you changed, and which other parts of the app I should try by hand.

### Prompt 3: before you leave a conversation

> **Copy this to your AI**
>
> We are stopping here. Change nothing more. Write a short summary for somebody who has not seen this conversation: the fault as I described it, what we know for certain and how we know it, each thing we tried and what happened, and which causes are now ruled out. Keep facts and guesses in separate lists. Leave out keys, passwords and customers' names. Then tell me how to go back to the last version from before we started, and what going back does not undo.

### Prompt 4: the five that must never break

> **Copy this to your AI**
>
> These five things must always work in my app: [list them]. Write one automated test for each, doing what a customer would do, with made-up data and no real payments or emails. Set them up to run on every pull request, before it can be merged. Do not change how the app behaves to make a test pass. If one of the five is broken today, leave its test failing and tell me. Propose this as a pull request, and explain what I will see when one of them fails.

If you do only one of the four, do this last one, on a day when nothing is broken.

## Our factory has the same limit

We build a software factory called Sindri, and it mends faults in our own products in this order. The error is made to happen again, the cause is found, and then the fix is written with a test. Our own tests decide whether the change is good.

When a test fails, the work goes back for correction a limited number of times. At the level we suggest for a company's main product, the limit is two.

On 9 December 2026 it took six live errors in Leave Balance, our leave management product, from start to finish. Five took between 20 and 43 minutes, and each of those left a test behind, so the same fault is caught if it ever returns. [The story of those six](/blog/your-customers-find-the-bugs-first/) has the details.

## Your Saturday, again

A customer in Australia has booked Tuesday, and your calendar shows Monday.

You save a version. You write down where, what, and who it works for, and you ask for the cause. The answer comes back in five sentences: the day is worked out by the clock of whoever is looking. The reminders and the invoice use the same part.

You ask for the one change. It arrives with a green tick, because the reminder test ran as well. You look at the calendar, at a reminder and at an invoice, and you accept it.

It is a quarter past ten, and you have sent two messages. You look at the list of small improvements, and you pick one.

## Hand over the fault that keeps coming back

Some faults are worth passing on. Our factory takes one from the description to a finished, tested change, and you decide whether it is merged.

**[Join the waiting list for early access](/sindri/)**, and send us the bug you have already paid for twice.
