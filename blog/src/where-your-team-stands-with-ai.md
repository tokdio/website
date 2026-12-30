---
title: "Where does your team stand with AI?"
description: "Some teams read every line their AI suggests. Others agree the work and approve the result. Five stages of building software with AI, how to find yours, and the next step from each."
slug: "where-your-team-stands-with-ai"
date: "2026-12-30"
dateDisplay: "30 December 2026"
lastUpdated: "2026-12-30"
readingTime: "8 min read"
author: "Prakash Poudel"
tags: ["AI for business", "software teams", "software factory"]
---

You ask your team a simple question: "Are we using AI?"

Everybody says yes. One developer accepts suggestions in the editor and reads each line. Another describes a task and watches an agent do it: an AI that carries out a whole task by itself. A third has three agents running at once.

All three are telling the truth. You still do not know where your company stands, or what to do next.

## “Using AI” covers five ways of working

We have worked in all five ourselves, and we write about them as we go. They follow one another, because each one solves a problem and uncovers the next.

What changes from stage to stage is where your people spend their attention. At first it goes on lines of code. By the end it goes on deciding what should be built, and on whether the result is right.

<!-- drawing: stages -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 302" role="img" aria-label="Five stages, rising, with what your people read at each. 1. It suggests: every line. 2. It does a task: every change. 3. It knows your rules: the plan and every change. 4. Several at once: too much to read well. 5. A factory: plans, results and risks." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="146" width="136" height="150" rx="10" fill="#ffbb68" opacity="0.25"/><rect x="6" y="146" width="136" height="150" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="180" font-size="26" font-weight="600" fill="#ffffff" text-anchor="start">1</text><text x="20" y="206" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">It suggests</text><text x="20" y="250" font-size="14" font-weight="400" fill="#ffffff" text-anchor="start">every line</text><rect x="149" y="118" width="136" height="178" rx="10" fill="#ffbb68" opacity="0.44"/><rect x="149" y="118" width="136" height="178" rx="10" fill="none" stroke="#ffbb68"/><text x="163" y="152" font-size="26" font-weight="600" fill="#ffffff" text-anchor="start">2</text><text x="163" y="178" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">It does a task</text><text x="163" y="222" font-size="14" font-weight="400" fill="#ffffff" text-anchor="start">every change</text><rect x="292" y="90" width="136" height="206" rx="10" fill="#ffbb68" opacity="0.63"/><rect x="292" y="90" width="136" height="206" rx="10" fill="none" stroke="#ffbb68"/><text x="306" y="124" font-size="26" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="306" y="150" font-size="16" font-weight="600" fill="#171411" text-anchor="start">It knows your</text><text x="306" y="169.2" font-size="16" font-weight="600" fill="#171411" text-anchor="start">rules</text><text x="306" y="194" font-size="14" font-weight="400" fill="#171411" text-anchor="start">the plan and</text><text x="306" y="210.8" font-size="14" font-weight="400" fill="#171411" text-anchor="start">every change</text><rect x="435" y="62" width="136" height="234" rx="10" fill="#ffbb68" opacity="0.81"/><rect x="435" y="62" width="136" height="234" rx="10" fill="none" stroke="#ffbb68"/><text x="449" y="96" font-size="26" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="449" y="122" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Several at</text><text x="449" y="141.2" font-size="16" font-weight="600" fill="#171411" text-anchor="start">once</text><text x="449" y="166" font-size="14" font-weight="400" fill="#171411" text-anchor="start">too much to read</text><text x="449" y="182.8" font-size="14" font-weight="400" fill="#171411" text-anchor="start">well</text><rect x="578" y="34" width="136" height="262" rx="10" fill="#ffbb68" opacity="1.00"/><rect x="578" y="34" width="136" height="262" rx="10" fill="none" stroke="#ffbb68"/><text x="592" y="68" font-size="26" font-weight="600" fill="#171411" text-anchor="start">5</text><text x="592" y="94" font-size="16" font-weight="600" fill="#171411" text-anchor="start">A factory</text><text x="592" y="138" font-size="14" font-weight="400" fill="#171411" text-anchor="start">plans, results</text><text x="592" y="154.8" font-size="14" font-weight="400" fill="#171411" text-anchor="start">and risks</text><text x="6" y="22" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">What your people read</text></svg>
<svg class="phone" viewBox="0 0 340 402" role="img" aria-label="Five stages, rising, with what your people read at each. 1. It suggests: every line. 2. It does a task: every change. 3. It knows your rules: the plan and every change. 4. Several at once: too much to read well. 5. A factory: plans, results and risks." xmlns="http://www.w3.org/2000/svg"><rect x="4" y="32" width="328" height="64" rx="10" fill="#ffbb68" opacity="1.00"/><rect x="4" y="32" width="328" height="64" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="74" font-size="26" font-weight="600" fill="#171411" text-anchor="start">5</text><text x="50" y="59" font-size="17" font-weight="600" fill="#171411" text-anchor="start">A factory</text><text x="50" y="80" font-size="14" font-weight="400" fill="#171411" text-anchor="start">plans, results and risks</text><rect x="4" y="106" width="306" height="64" rx="10" fill="#ffbb68" opacity="0.81"/><rect x="4" y="106" width="306" height="64" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="148" font-size="26" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="50" y="133" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Several at once</text><text x="50" y="154" font-size="14" font-weight="400" fill="#171411" text-anchor="start">too much to read well</text><rect x="4" y="180" width="284" height="64" rx="10" fill="#ffbb68" opacity="0.63"/><rect x="4" y="180" width="284" height="64" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="222" font-size="26" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="50" y="207" font-size="17" font-weight="600" fill="#171411" text-anchor="start">It knows your rules</text><text x="50" y="228" font-size="14" font-weight="400" fill="#171411" text-anchor="start">the plan and every change</text><rect x="4" y="254" width="262" height="64" rx="10" fill="#ffbb68" opacity="0.44"/><rect x="4" y="254" width="262" height="64" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="296" font-size="26" font-weight="600" fill="#ffffff" text-anchor="start">2</text><text x="50" y="281" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">It does a task</text><text x="50" y="302" font-size="14" font-weight="400" fill="#ffffff" text-anchor="start">every change</text><rect x="4" y="328" width="240" height="64" rx="10" fill="#ffbb68" opacity="0.25"/><rect x="4" y="328" width="240" height="64" rx="10" fill="none" stroke="#ffbb68"/><text x="20" y="370" font-size="26" font-weight="600" fill="#ffffff" text-anchor="start">1</text><text x="50" y="355" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">It suggests</text><text x="50" y="376" font-size="14" font-weight="400" fill="#ffffff" text-anchor="start">every line</text><text x="4" y="18" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">What your people read</text></svg>
<figcaption>Each stage asks your people to read something different.</figcaption>
</figure>
<!-- /drawing -->

| Stage | You are here if | What holds you back |
|---|---|---|
| 1. It suggests | AI completes code in the editor, and a developer reads each line | Typing is faster. Everything around it takes as long as before |
| 2. It does a task | An agent changes several files while a developer watches | It guesses how you like things done |
| 3. It knows your rules | Your rules and plans are written down where the agent reads them | One task at a time |
| 4. Several at once | One developer runs a few agents side by side | That developer's attention |
| 5. A factory | Agreed work goes in, and tested changes come out | The quality of your tests, and how much you allow |

A later stage is not a better company. One company can be at several stages at once: careful with the payments code, relaxed with an internal tool. And nothing from an earlier stage is wasted.

## Stage 1. It suggests

Your developers work in VS Code or Cursor. The AI offers the next few lines, and they accept or refuse.

It is easy to start, and nothing enters your product unread. But reading and typing code is still most of the day, so the week does not get much shorter.

**Your next step:** give an agent one small, whole task, such as a bug with a clear description. Let it finish, and then review all of it together.

**For your team:** [how to set up Cursor, Copilot and other tools](https://www.sharmaprakash.com.np/ai/cross-tool-configuration-guide/), and [where whole tasks can lead](https://www.sharmaprakash.com.np/ai/why-agentic-coding/).

## Stage 2. It does a task

Now the agent reads the code, changes several files and runs the tests. A developer watches, and steps in when it wanders.

It wanders because it does not know your habits. It writes a second version of something you already have, or it copies an old pattern you gave up last year. Your developer corrects it, and next morning it makes the same mistake again.

**Your next step:** write down what you keep correcting. A short file in the project, which the agent reads every time, is enough to begin with.

**For your team:** [where the instructions belong](https://www.sharmaprakash.com.np/ai/two-configuration-layers-ai-developer/), [how to write ones an agent follows](https://www.sharmaprakash.com.np/ai/writing-claude-md-agents-follow/), and [why an older React codebase confuses it](https://www.sharmaprakash.com.np/ai/why-legacy-react-confuses-ai-agents/).

## Stage 3. It knows your rules

Your rules live beside your code. Larger work starts with a page that says what will be built, and a person agrees to it before any code is written.

That page is worth more than it looks. Correcting a plan takes minutes. Correcting a finished feature takes hours, sometimes days, and somebody has to say so in a meeting.

**Your next step:** turn the rules that matter most into automatic checks, so nobody has to remember them. When agents finish single tasks reliably, run two that do not touch the same part of the product.

**For your team:** [turning rules into checks](https://www.sharmaprakash.com.np/ai/rules-agents-actually-follow/), and [agreeing the plan before the code](https://www.sharmaprakash.com.np/ai/openspec-contract-before-code/).

## Stage 4. Several at once

One developer now has three pieces of work moving. Each agent has its own copy of the code, and a shared list says what is ready and what is waiting for something else.

It feels wonderful at first. Then your developer notices that they have become the glue. They start each session, notice when one stops, carry the test results back and ask again. When they go to lunch, so does everything else.

**Your next step:** look at what your developer does between the tasks. Whatever is the same every time does not need a person.

**For your team:** [a separate workspace for each task](https://www.sharmaprakash.com.np/ai/git-worktrees-branches-as-places/), [a task list that agents can read](https://www.sharmaprakash.com.np/ai/beads-local-first-task-graph/), and [the whole routine, step by step](https://www.sharmaprakash.com.np/ai/ai-agents-structured-workflow/).

## Stage 5. A factory

The steps between the tasks are now ordinary software. Someone describes a job, and the factory takes a fresh copy of the code, has the AI do the work, runs your tests, sends failures back if you allow it, and brings you a finished change. Nobody sits beside it.

This is the stage we built [our own factory](/blog/how-sindri-works/) for. Between 1 and 23 December 2026 it put 280 merged changes into 15 of our own codebases. To merge a change is to make it part of the product's main version. In fairness, 115 of those improved the factory itself, and another 24 went into a product we had it build twice, to measure it. Nobody outside our team runs it yet.

Our tools changed when we got here. At stage 4 we kept the work in a small task list called Beads, on the developer's own machine. The factory takes its work from issues and written plans kept beside the code, where the whole team can see them. We did not outgrow the first tool. For a developer directing a few agents from their own computer, it is still what we would choose.

**Your next step:** choose one codebase with good tests and one kind of job that keeps coming back. Approve every result yourself at first.

**For your team:** [the thirteen rules that made ours finish](https://www.sharmaprakash.com.np/ai/how-i-ended-up-with-a-software-factory/), and [the day it was right to change nothing](https://www.sharmaprakash.com.np/ai/the-factory-said-no/).

## Who reads the code now?

At stage 1 a person reads every line. At stages 2 and 3 a person reads every finished change. At stage 4 there are more changes than one person can read well, and that is usually when quality slips without anybody deciding that it should.

So the checking has to move before the reading is reduced. At stage 5 you start by reading every finished change. Where your tests have earned it, your people can read the plan, the results and the changes that carry risk.

Decide which code keeps its human reader whatever the stage. We would start with anything that touches money, sign-in or customer data.

## When cheaper models start to make sense

While one developer works with one agent, their time usually costs more than the model. Give them a good one.

At stage 5 the model becomes a setting, and work can be matched to it. Use the strongest model you have for planning, for unclear faults and for changes that reach across the product. For work that repeats and that your tests judge well, try a cheaper model, or one that runs on your own machines.

Try it, and count. A cheap model that needs three attempts and an hour of review is an expensive model.

Our own factory now runs on an inexpensive model, DeepSeek V4.1 Flash, for nearly all of its work. We are also trying an open one, Qwen4-35B-A3B, on small jobs. Before trusting it, we gave its hosted version two of them.

| Small job | What happened |
|---|---|
| Find where a document disagrees with the code | We hid four mistakes in each of three documents and had each one checked three times. It found every mistake every time, and two real ones that nobody had noticed |
| Settle two changes that touched the same lines | On 120 examples from a [public benchmark](https://arxiv.org/abs/2605.25890), it chose the same answer as the human developer in 56. DeepSeek did in 63 |

So the first job is a good one for a cheap model, with a person approving the result. The second is not, unless your tests check what it did. Another answer than the developer's can also be right, but you would not want to find out from a customer.

The same model was right for one job and wrong for the other. So test the job, not the model. When you have your answer, changing the model is a line of settings.

**For your team:** [how to avoid being tied to one model](https://www.sharmaprakash.com.np/ai/model-agnostic-workflows/), [how fast one open model runs on our own hardware](https://www.sharmaprakash.com.np/ai/qwen4-35b-a3b-on-shuri/), and [how to set the model for a codebase or a single job](https://docs.tokdio.com/sindri/setup/choose-a-model).

## The round after this one

Suppose engineering is settled. Agreed work goes in, tested changes come out, and your developers have their afternoons back. Then you notice how the rest of the company works.

An enquiry waits for somebody to copy it into the CRM. An invoice is late, and everybody hopes that somebody else will chase it. The Monday report takes two hours to build and four minutes to read.

These jobs have the same shape as the ones your factory already does. Something starts them. Most of the steps are the same every time. One step needs reading and judgement, and one decision belongs to a person. Write that down for one kind of work, and you have a blueprint for automating it.

One thing is harder here. Code has tests, and a reply to an unhappy customer does not. So the person stays closer: the agent prepares the work, and somebody approves it before it leaves the building.

This is what we are building towards at Tokdio: one place that shows what needs your decision, with agents and the factory working behind it. [Kata](/kata/) does this for code today: it shows what was found, you decide, and it says “Verified” only when the fix is proven. The rest of the company comes next.

You do not have to wait for it, or finish the five stages first. If your trouble is invoices and not code, [start with a readiness audit](/#mission-brief), and we will tell you what can be handed over today.

## Find your stage

Ask these about one codebase, not about the whole company. Stop at the first "no".

1. Does an agent finish whole tasks here, rather than suggest lines?
2. Are our rules and plans written down where the agent reads them?
3. Does one developer keep two or three agents working at once, without them getting in each other's way?
4. If nobody watched, would our tests catch a bad change?

A "no" at the first question means stage 1, at the second stage 2, and at the third stage 3. A "no" at the fourth means stage 4, whatever else you have bought. Four times yes, and you are ready for stage 5.

If you run several agents and still said no to the second question, you have skipped a step. Go back for it.

The fourth question is the one to be strict about. A factory without good tests only makes mistakes faster. A developer can [check the basics of a codebase](https://docs.tokdio.com/agents/check-readiness.md) with the coding agent you already have, and our documentation says plainly [who should wait](https://docs.tokdio.com/sindri/why/who-it-fits).

## An example

Say your company has three codebases, and you ask the four questions about each of them.

| Codebase | First “no” | Stage | What to do next |
|---|---|---|---|
| The online shop | Question 2. The agent has no written rules | 2 | Write down what your developers keep correcting |
| The internal tools | Question 4. The tests would miss a bad change | 4 | Improve the tests before you think about a factory |
| Payments | Question 1. No agent does whole tasks there | 1 | Nothing. You want a person to read every line here |

So “Are we using AI?” has three answers in the same company, and each one comes with its own next step.

## Take the next step, not the last one

You do not need a factory to begin. We would move up one stage properly before buying the fifth.

Your developers can start with [the field guide](https://www.sharmaprakash.com.np/ai/agentic-developer-field-guide/), which lists our posts on working with agents, with a suggested reading order. If you would like help finding your stage, [book a readiness audit](/#mission-brief).

And if you are at stage 4, with one tired developer holding it all together, that is the job we built the factory for. **[Join the waiting list for early access](/sindri/)**, and tell us which work keeps coming back.
