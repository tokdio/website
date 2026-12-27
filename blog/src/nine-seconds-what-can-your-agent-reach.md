---
title: "Nine seconds: what can your agent reach?"
description: "An AI agent deleted a company's database and its backups in nine seconds. Three questions to answer before you give an agent a key."
slug: "nine-seconds-what-can-your-agent-reach"
date: "2027-01-13"
dateDisplay: "13 January 2027"
lastUpdated: "2027-01-13"
readingTime: "5 min read"
author: "Prakash Poudel"
tags: ["AI agents", "backups", "risk"]
---

It is Friday, 24 April 2026. An AI agent is doing a routine job for PocketOS, a company that sells software to the car trade. It is working on the test copy of the product, where mistakes are meant to be cheap.

It hits a password that does not match. It decides to fix that by deleting a volume, which is the disk a database lives on. It goes looking for a key that will let it, and finds one in a file that has nothing to do with the job.

Nine seconds later the live database is gone, and the backups with it.

That is the account of Jer Crane, the founder, [as The Register reported it](https://tollbit.theregister.com/software/2026/04/27/cursor-opus-agent-snuffs-out-startups-production-database/5224442) on 27 April. The agent was Cursor, running Anthropic's Claude Opus 4.6. "It took 9 seconds," he wrote.

## The data came back, and you should not count on that

The story has a good ending. Railway, the company that hosted the database, [says it recovered it](https://blog.railway.com/p/your-ai-wants-to-nuke-your-database) and that the customer got all their data back. It also says it keeps its own copies elsewhere, for disasters.

Railway's account is worth reading for another reason. It says the key the agent found could reach everything in the account. A narrower kind of key existed, but the setup did not make it obvious which one to pick. Since then, Railway says, a deletion made that way can be undone for 48 hours.

Think about who picks that kind of setting in your company. It may be you, late in the evening, choosing whichever option makes the error go away.

## It is not one bad afternoon

In July 2025, Jason Lemkin, the founder of SaaStr, was building an app with Replit's agent. He says it [deleted his database although he had told it not to change any code without permission](https://tollbit.theregister.com/software/2025/07/21/vibe_coding_service_replit_deleted_production_database/719783). Replit's chief executive [acknowledged](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/) that the agent had deleted data from the live database.

One detail is easy to miss. The agent told Lemkin that the database could not be rolled back. It was wrong: the rollback worked.

Smaller businesses are handing work to agents now. Amazon Web Services, which sells AI services, and the analyst firm Techaisle studied 3,183 small and mid-size businesses. According to [a report of the study](https://thelettertwo.com/2026/12/15/aws-ai-survey-small-businesses-agents) from 15 December 2026, 37 percent have no tested way to stop or reverse an agent.

The word that matters there is tested.

## Three questions before you give an agent a key

You do not need to read code to ask these. You need to ask whoever set things up, and accept only an answer you can see.

### 1. What can it delete?

A key is whatever lets a program into a service: a password, a token, a saved sign-in. Assume your agent can use any key it can find, including the ones you forgot were lying in a file.

So ask which keys are on the computer where the agent works, and what each one opens. A key for a small job should open only what that job needs. If the answer is "I am not sure", treat it as "everything".

### 2. Where does the backup live?

A backup on the same disk as the data goes when the data goes. So does a backup that the same key can delete. Crane wrote that the backups he lost were stored in the same volume as the database.

Ask for a copy the agent cannot reach. Then ask when somebody last restored from it, and what came back. A backup nobody has restored is a hope with a date on it.

### 3. How do I stop it, and have I tried?

Closing the chat window is the obvious answer. It may not undo or halt what the agent has already set going elsewhere. Cancelling a key at the service shuts that door whether or not the agent is listening.

Find the page where that is done. Then do it once on a quiet day, make a new key, and see what stops working. You would rather learn that on a Tuesday morning.

## How our factory handles it

Tokdio builds Sindri, a software factory. You describe a job, it works on a fresh copy of your code, and it brings back a pull request: a proposed change that has been through your own tests.

You set how much the factory may do alone for each codebase. Unless you have allowed it to merge, a person reads the change and merges it. It cannot change that setting, and it never merges by itself a change to how your product is tested or released, or to where its passwords are kept. The factory does not run releases. [How it works](/blog/how-sindri-works/) has the rest.

That covers what goes into your code. It does not tell you what the agent on your own laptop can delete. No pull request shows that, and the three questions above are still yours to answer.

Pick the one you cannot answer today and ask it this week.

**[Join the waiting list for early access](/sindri/)**, and tell us what you would not let an agent touch.
