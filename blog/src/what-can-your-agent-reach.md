---
title: "What can your agent reach?"
description: "An AI agent on your computer can use every key it finds there, and most of them open more than the job needs. Here is how to give it a smaller key, keep a backup out of its reach, and write down what it must ask you first."
slug: "what-can-your-agent-reach"
date: "2027-01-13"
dateDisplay: "13 January 2027"
lastUpdated: "2027-01-13"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["AI agents", "backups", "prompts"]
---

It is Wednesday, a little after nine in the evening. Before tomorrow's demo you want the test customers out of your app, the ones called "asdf" and "Test Testerson". You ask your AI to clear them.

It asks whether it may run a command. You say yes. It asks again, and you say yes again. By the ninth time you have stopped reading.

"Done," it writes. "I removed 214 test records."

On Thursday morning a customer asks where their bookings have gone. You had about sixty test customers. The rest were people who had signed up and not yet paid, and they were in the live database.

## One evening's work, and then a week of it

You have a copy from the night before, so most of it comes back. Whatever happened on Wednesday does not.

You write to people you had hoped to impress. You enter bookings by hand from old emails. The demo goes ahead, and you spend it hoping that nobody clicks on the wrong page.

And from then on you hesitate. The agent was saving you hours every day, and now you watch over its shoulder, which takes the hours back.

## An agent can use every key it can find

An AI that only answers questions can give you a wrong answer. An **agent** is an AI that also does things: it runs commands, changes files and signs in to services. To do that it uses **keys**. A key is anything that lets a program into a service, such as a password, a token or a saved sign-in.

You may think you never gave it any. Look at where it works. It runs on your computer, as you, and it finds what you have left there.

- **Files of settings.** Most projects have a file, often called `.env`, that holds the passwords the app needs. It sits in the folder where the agent works.
- **Saved sign-ins.** If you once signed in to your host or your code host from the terminal, that sign-in is still there. The agent does not need the password.
- **Connections you added.** Many AI tools let you connect a database, a mailbox or a calendar with one click. Each of those is a key too.

The service at the other end sees a valid key. It cannot tell whether you are asking or your agent is, so it does what the key allows.

So a careful agent with a key to everything is one misunderstanding away from your Thursday morning. Ask what each key opens.

## A sentence is a request, and a right is a wall

Most people begin by telling the agent. "Never touch the live database" goes into the chat, or into a file of rules that the agent reads at the start.

Do write it. It helps the agent choose well. It works the way a note on a door works, and the door is still unlocked. The guide to one such agent, Claude Code, says that instructions of this kind [shape what Claude tries to do](https://code.claude.com/docs/en/permissions), and that what it is allowed to do is set elsewhere, in its permission settings.

So there are three layers, and they get stronger as you go down.

1. **What you tell it.** The agent reads it and tries to follow it.
2. **What the tool allows.** The program around the agent stops and asks you, or refuses.
3. **What the key opens.** The service itself refuses, whatever the agent tries and whatever you clicked at nine in the evening.

The third layer is the one that holds when you are tired. It is also the one that most people never set up, because the first key they made worked for everything.

## A smaller key

Almost every service lets you make more than one key, and lets you say what each may do. So make one for the agent.

**For the database.** Your developer or your AI can set up a second user that may read and may not change anything. Better still, give the agent a copy of the database with invented customers in it, and no way at all into the live one.

**For your code.** On GitHub you can make a token that is [limited to single repositories](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens) and to the actions you pick. Let it propose changes. Keep the merge for yourself.

**For payments.** Give it the test key, the one with which no real money moves.

**For your host.** Let it read the logs, if your host offers such a key. Delete a server by hand, yourself.

Give every one of these keys a name that says who holds it, such as "agent, laptop", and a date on which it ends. If you ever need to stop the agent, you switch off its key and your own work goes on.

Then take the big keys away. This is the step that gets forgotten. A small key changes nothing while the old one still lies in the settings file beside it. The live passwords belong in your host's settings, where the live app reads them, and nowhere on the computer where the agent works.

## A backup it cannot reach

A backup protects you from a mistake only when the same mistake cannot take the backup as well. If the copy lives in the same account as the database, the key that deletes one can often delete the other.

So keep one copy somewhere with its own sign-in, in a second account that your agent has never been signed in to. Have it made every day, by itself. Keep several days, because you may not notice the damage on the first one.

Then restore it once, into an empty database, and look for a customer you know. Write down the date and how long it took. Now you know that it works.

## What it may do without asking

An agent that asks about everything teaches you to say yes. After nine questions about nothing, you will say yes to the tenth.

So sort its work by one question: **if this goes wrong, can I undo it?** You will end up with three short lists.

| Without asking | Ask me first | Never, whoever asks |
|---|---|---|
| Read the code | Add or change a package | Delete live data |
| Change files on its own branch | Change the shape of the database | Touch the backups |
| Run the tests | Write to anybody outside the company | Change its own permissions |
| Work on the copy with invented data | Spend money | Move real money |
| Propose a change | Anything on the live server | Merge a change to passwords or releases |

The first list should be long, since that is where the agent saves you time. The middle one should be short enough that each question gets read. The third should need no discipline from anybody, because its keys do not open those doors.

## Setting it up, in order

<!-- drawing: reach-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. List every key by name (Whoever writes the code). 2. Put a copy out of reach (You). 3. Make smaller keys (You). 4. Take the big keys away (You). 5. Settle the three lists (You). 6. Try something forbidden (You). 7. Restore the copy once (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">List every key by</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">name</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Put a copy out of</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">reach</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Make smaller keys</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Take the big keys</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">away</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="296" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Settle the three</text><text x="296" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">lists</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Try something</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">forbidden</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Restore the copy</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">once</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text></svg>
<svg class="phone" viewBox="0 0 340 654" role="img" aria-label="The loop. 1. List every key by name (Whoever writes the code). 2. Put a copy out of reach (You). 3. Make smaller keys (You). 4. Take the big keys away (You). 5. Settle the three lists (You). 6. Try something forbidden (You). 7. Restore the copy once (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">List every key by name</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Put a copy out of reach</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Make smaller keys</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Take the big keys away</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Settle the three lists</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Try something forbidden</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Restore the copy once</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="628" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text></svg>
<figcaption>Most of these steps are yours. You set them up on one day, and they hold on the evenings when you are tired.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Every key the agent could use is listed by name, with what it opens | Your AI makes the list, you add the connections |
| 2 | A copy of the data goes to a place with its own sign-in | You |
| 3 | The agent gets its own keys, each for one job | You |
| 4 | The big keys leave the computer where it works | You |
| 5 | The three lists are written into the project and the tool's settings | Your AI proposes, you decide |
| 6 | The agent is asked to do something forbidden, on the test copy, and is refused | You |
| 7 | The backup is restored into an empty database | You |

The copy comes before anything else is changed. Steps 6 and 7 are the ones that turn an arrangement into something you know.

## Two prompts

The first only looks. It asks for names, because whatever your AI reads is also seen by the company that runs it.

> **Copy this to your AI**
>
> Change nothing, delete nothing, and sign in to nothing. I want to know what you could reach from here. List by name only, and never open or print a value: the settings files in this project that hold passwords or keys, and the names of the settings in them if you can get those without showing the values; the command-line tools on this computer that usually keep a saved sign-in, such as those for a code host, a hosting company or a database; and the outside services connected to you as tools. For each one tell me in plain words what it is for, whether it probably reaches live data or only test data, and what the worst single command with it would do. Do not try any of them out. List what you could not find out, and do not guess. End with the three keys I should replace with smaller ones first.

The second writes down the rules.

> **Copy this to your AI**
>
> Help me set what you may do in this project. First ask me, one at a time, about these: running tests, installing packages, changing the shape of the database, writing to anybody outside the company, spending money, anything on the live server, deleting data, backups. For each I will answer "without asking", "ask me first" or "never". Then write my answers into the rules file that you read at the start of every session, in plain sentences. Also propose the matching permission settings for the tool you run in, using its current official guide, and explain each line. Tell me honestly which of my answers these settings can enforce, and which can only be enforced by giving you a key with fewer rights. For those, tell me where at the service I make such a key, and never ask me to paste one here. Propose this as a pull request and do not change your own permissions yourself. If you cannot find the guide, stop and say so.

## How we set this for our own factory

We build a software factory called Sindri. You describe a job, and it brings back a finished change that has passed your own tests. It follows the same idea as the three lists.

You choose for each codebase how much it may do alone, on [four levels](/blog/how-sindri-works/#you-choose-how-much-it-may-do-alone). At the first it prepares a change and you approve it. At the fourth it merges a change by itself when your tests pass on that exact change.

The setting lives in a place that the factory can read and cannot change. It never merges by itself a change to how your product is tested, how it is released or where its passwords are kept, at any level. You can add your own areas to that list, such as customer records. And it does not run releases.

## Your Wednesday, again

It is a little after nine, and you ask your agent to clear the test customers.

It writes back that its key can read the customer list and cannot change it, so it has only made a list. It found 214 records, and 154 of them look like real people who have not paid yet. Do you want those gone too?

You do not. You tell it so, and it proposes a change that removes the sixty. You read it in the morning, with coffee, and approve it before the demo.

It asked you one question all evening, and you read it.

## Hand over the work and keep the keys

If you would like work done by a factory that stays inside the limits you set, we should talk.

**[Join the waiting list for early access](/sindri/)**, and tell us what you would want it to ask you first.
