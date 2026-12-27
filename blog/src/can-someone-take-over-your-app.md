---
title: "Can somebody else take over your app?"
description: "You hire a developer for an app your AI wrote, and their first day goes on questions only you can answer. Here is what they need waiting for them, a checklist for the handover and four prompts that prepare it."
slug: "can-someone-take-over-your-app"
date: "2027-02-20"
dateDisplay: "20 February 2027"
lastUpdated: "2027-02-20"
readingTime: "8 min read"
author: "Prakash Poudel"
tags: ["handover", "AI-built apps", "prompts"]
---

It is Wednesday, and your first developer starts today. You have paid for three days. You send a link to the code and a cheerful message.

At eleven they ask how to start the app on their computer. You have never started it anywhere but on yours, so you ask your AI, and you paste them what it says.

At two they ask what a setting called `SYNC_MODE` is for. You have not seen the word before. At four they ask whether it is safe to change the file with the orders in it, and you say you think so.

At half past five they write, very politely, that it might be quicker to start again.

## The first bill is for finding out

You paid a day's rate, and what you got for it was a list of questions. The next developer will ask the same ones, because the answers went into a chat.

"Start again" is the larger bill. It may be months of work on something your customers already have, and you cannot tell whether the advice is right. Often it means "I cannot see how this fits together", which is a different problem and a much cheaper one.

Nobody invoices the third cost. While only you and one long conversation can change the app, you take your laptop on holiday.

## What you know and the code does not

An app that was written in a chat has two halves. The code is one. The other is everything that was said around it: why orders are rounded that way, which of the two sign-in pages is the real one, what to type when it will not start.

A developer who takes over gets the first half. Your AI is in nearly the same position each morning, because a new conversation begins without the old ones. If it has ever rebuilt something you already had, you have watched somebody take over your app without a handover.

So the work of preparing for a developer pays you back before one arrives. Four things carry most of it.

### One command that checks everything

A **command** is a line somebody types to make the computer do a job. A good project has one that checks the whole app: it builds it, runs the tests and ends with a clear yes or no. **Tests** are small programs that use the app and complain when the answer is wrong.

A newcomer can then change one thing, type that line and learn whether something far away broke. Without it every change is a guess, and a careful person will refuse to guess with your customers.

### Instructions, for people and for agents

The first page a developer opens is a file called **README**. It should say what the app does, how to start it from nothing and how a new version reaches customers.

Coding agents look for a file of their own when they begin, usually named AGENTS.md or CLAUDE.md. It holds the rules you are tired of repeating: which command checks everything, which folder is generated and must be left alone, which words your business uses for what. Keep it to a page, and let it point to the README instead of repeating it.

### Settings, written down

An app reads **settings** when it starts: the address of the database, the key for the payment company, whether it is the real thing or a test. They are kept out of the code on purpose, because some are secret.

Their names are not secret. A file called `.env.example` lists each name with one line on what it is for and an invented value. The real values stay in a password manager that your company owns. With those two, a missing setting takes a minute to find.

### No file that everything passes through

AI tools tend to add new work where the last work was. After some months there can be one enormous file that handles orders, emails, prices and sign-in together. Every change goes through it, so every change can break all four, and two people cannot work on it on the same day.

You can find it without reading any code. Ask which files are the longest and which were changed most often. A file near the top of both lists is where a newcomer will get stuck.

Splitting it is ordinary work with one condition: the check comes first. Until one command can tell you that something broke, leave the big file alone.

## Rehearse the handover before you pay for it

Your AI can play the newcomer. Give it a fresh conversation and a fresh copy, and let it have nothing but what is written down.

<!-- drawing: handover-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Take a fresh copy (Whoever writes the code). 2. Start it from the README (Whoever writes the code). 3. Run that one command (Your own tests). 4. Change one small thing (Whoever writes the code). 5. Check the change (Your own tests). 6. Merge, and see it live (You). 7. Write down every question (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Take a fresh copy</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Start it from the</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">README</text><rect x="514" y="6" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">3</text><text x="550" y="43.839999999999996" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Run that one</text><text x="550" y="63.03999999999999" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">command</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Change one small</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#171411" text-anchor="start">thing</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check the change</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Merge, and see it</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">live</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Write down every</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">question</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="253" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="382" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="405" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text></svg>
<svg class="phone" viewBox="0 0 340 680" role="img" aria-label="The loop. 1. Take a fresh copy (Whoever writes the code). 2. Start it from the README (Whoever writes the code). 3. Run that one command (Your own tests). 4. Change one small thing (Whoever writes the code). 5. Check the change (Your own tests). 6. Merge, and see it live (You). 7. Write down every question (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Take a fresh copy</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Start it from the README</text><rect x="6" y="184" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Run that one command</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Change one small thing</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check the change</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Merge, and see it live</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Write down every question</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="6" y="654" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="158" y="654" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="181" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text></svg>
<figcaption>A first day, rehearsed. Every question that comes up is a line missing from a file.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | A fresh copy of the code is taken into an empty folder | Your AI, in a new conversation |
| 2 | The app is started by following the README, and nothing else | Your AI |
| 3 | The one command checks everything | Your own automated tests |
| 4 | One small change is made, such as a word on a button, and proposed | Your AI |
| 5 | The proposed change is checked | Your own automated tests |
| 6 | You merge it, which accepts it into the code, and see it arrive | You |
| 7 | Every question that came up is written into the README | You |

Step 7 is the one that improves the app. A question asked in a rehearsal is a line missing from a file, and once the line is there nobody has to ask again.

When the real developer comes, give them the same seven steps as their first day. If the changed button is live by the evening, the handover worked, and you have seen how they work on something that could do no harm.

## The checklist

| What | It is ready when |
|---|---|
| The code | It is in an account that belongs to your company, and the newcomer has their own sign-in |
| The start | Somebody who has never seen the app started it from the README |
| The check | One command ends in yes or no, and it runs on every proposed change |
| The settings | Every name is in `.env.example` and every value is in the password manager |
| The release | A page says how a new version goes out and how to go back |
| The accounts | There is a list of host, domain, email, payments and app stores, with who can open each |
| The data | Someone has [restored a backup](/blog/a-backup-you-have-restored/) and written down the date |
| The odd parts | One page lists the decisions that look like mistakes and are not |

Two of these need you, whatever your AI can do. Invite people to each account by their own name instead of sharing your password, so that you can also take them out again. And write the last page yourself, because you are the only one who remembers why.

## Prompts to copy

Send them one at a time and read what comes back. The first changes nothing. The others come to you as a pull request, which is a proposed change you can read before it counts.

### Prompt 1: the questions a newcomer would ask

> **Copy this to your AI**
>
> Read this repository as a developer who sees it for the first time, and change nothing. Use only what is written in the files and nothing from our earlier conversations. List every question you would have to ask me before you could start the app, check it, change it and release it. Then name the ten longest files and the ten changed most often in the last three months, and say which files are on both lists. Never print the value of a key or password. If something cannot be known from the files, write "not written down" and do not guess.

### Prompt 2: one command

> **Copy this to your AI**
>
> Give this repository one command that checks everything: it installs what is needed, builds the app, and runs every test and check that already exists here. It must end with a clear pass or fail, and it must fail when any part fails. Do not skip, loosen or delete a test to make it pass. If there are no tests, say so and stop, then suggest the three things customers do most often as the first ones to write. Make the same command run on every pull request. Propose this as a pull request and tell me in plain words what the command does not check.

### Prompt 3: write it down

> **Copy this to your AI**
>
> Prepare this repository for somebody new. Write or repair three files. README.md: what the app does, how to start it from an empty folder, the one command that checks it, and how a version reaches customers. AGENTS.md: one page of rules for coding agents, pointing to the README instead of repeating it. .env.example: the name of every setting the code reads, one line on what each is for, and an invented value. Never open or print a real value. Where you do not know something, leave a line that starts with "ASK THE OWNER:". Try the README yourself in an empty folder and tell me where it failed. Propose this as a pull request.

The lines that start with "ASK THE OWNER" are your homework.

### Prompt 4: the big file, one piece at a time

> **Copy this to your AI**
>
> The file I name below does too many jobs. First check that the tests cover what it does. If they do not, propose only the missing tests as a pull request, and stop there. If they do, move one job out of it into a file of its own, the smallest and most separate one. Move the code without changing what it does, and improve nothing else on the way. Run the one command that checks everything. Propose this as a pull request that says what was moved and what you would move next. The file is:

Send prompt 4 again next week, and the week after. Customers go on using the app in the meantime.

## Our own newcomer starts every day

We build a software factory called Sindri, and it is a newcomer on every job. Each one starts with a fresh copy of the code, used for that job only, and nothing left over from yesterday can affect it. The finished change has to pass the same automated tests a developer's work has to pass. If it meets a question that only a person can answer, it stops and asks in writing.

From 1 to 23 December 2026 that way of working brought 280 merged changes across 15 of our own codebases. [How a job runs](/blog/how-sindri-works/) has the steps.

## Your Wednesday, again

Your developer starts, and you send the link to the code.

At half past ten they write that the app is running. At noon a pull request arrives that changes one word on a button, with a green tick beside it. You merge it, and after lunch you see the new word on the live page.

At two they ask a question. It is about your customers: why do some of them order twice on a Friday? You know the answer, and it is a good conversation.

You have paid for three days. There are more than two left, and you spend them on the feature you hired them for.

## Hand over a job before you hire

If you would like to see how your app looks to somebody who has never met it, start with one small job. Our factory brings back a finished, tested change, and you decide whether it is merged.

**[Join the waiting list for early access](/sindri/)**, and tell us the question about your app that only you can answer.
