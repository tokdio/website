---
title: "Welcome to Sindri"
description: "A tour of sindri, our self-hosted engineering factory: a decided change comes in, a pull request comes out, and nobody attends the run. Why the answers must come before the run, where Claude, Codex and Hermes fit, and how the factory improves itself."
slug: "welcome-to-sindri"
date: "2026-12-20"
dateDisplay: "20 December 2026"
lastUpdated: "2026-12-20"
readingTime: "24 min read"
author: "Prakash Poudel"
tags: ["software factory", "AI agents", "sindri", "autonomy", "DevOps"]
---

I have a small factory in my house. You send it a message. Some time later a pull request shows up. In between, nobody sits in front of it, and nobody is allowed to.

That is the whole product. It is called sindri, and this post is the tour.

Sindri is an **engineering factory**. It does one kind of work: it turns a decided software change into a pull request that the repository's own CI has judged. It is not a general automation platform, not a chat assistant and not an agent framework. Everything below follows from keeping it that narrow.

The rest of this post is long, so here is the short version up front. Sindri takes work from an issue tracker, runs a coding agent on one of a few ordinary Macs, opens a pull request, waits for the repository's own CI to judge it, and writes down what happened. It merges its own work only in repositories I have marked for that, and never in places that guard money or secrets. It has thirteen rules. When it meets a task it cannot yet do on its own, it does not push through or fake it: it stops, writes down why, and that becomes work on the factory itself. The factory is fixed, a new release goes out, and the original task runs again from the start. I never finish its work by hand.

> **Key Takeaways**
> - Sindri turns a message into a pull request with no human steering the run.
> - CI is the only judge. The agent's own report of success counts for nothing.
> - Autonomy is a ladder (L0 to L3) set per repository in a file the factory cannot write.
> - A task the factory cannot yet do stops it, with the reason written down. The factory is fixed and the task runs again: the factory improves itself, one stop at a time.
> - Answers come before the run: plans are written in detail, drafted by the strongest model, and decided by a person up front.
> - Bring your own coding agent, BYOCA (for example Claude Code or Codex), for the work you steer; sindri takes the part nobody needs to watch.
> - The factory never stops a run on a timer. The owner stops runs, not a clock.

A word on honesty before we start. I mark everything in the project's own documents as proven, partial or unbuilt, and I will do the same here. Where I say a thing works, I have seen it work on a real run. Where it is built but not yet seen, I say so. Where it is only designed, I say that too. Sindri is still being proven piece by piece. It is not finished, and nobody but me has set it up yet.

## Why build a factory at all

I got tired of being the glue.

Coding agents are good now. But a session in a terminal is not a process. Someone has to start it, watch it, notice when it stalls, open the pull request, read the CI, and ask for another try. That someone was me. A tool that saves time had become a second job.

So the goal was narrow: throw a message at a system and come back to a pull request. If the system failed, it should say so in words I could act on. No platform, no dashboard, no fleet of agents chatting with each other. And because we build software for other people, I had to trust it near real repositories. That shaped the rules more than any technical choice did.

## Where sindri sits: Claude, Codex, Hermes and the factory

Sindri did not start as a factory. It started as my coding agent.

I used Claude Code every day, with my own agents, skills and hooks around it, and it worked well as a tool I steered. So the obvious next step was to let it run without me. I wired it to Hermes, an open-source assistant that can take messages and run jobs, and tried to make the whole thing unattended.

It worked, sometimes. Mostly I ended up fixing Hermes. Every unattended failure was a mix of the assistant's own state, the agent's session and my glue, and untangling them took longer than doing the work. So I pulled the automation out into its own small program. That program is sindri.

What sindri does is less exciting than "an AI engineer", and more useful. It **advances git**: a branch, a commit, a push, a pull request, a merge where allowed. It **journals** every step in a record, so I can review what happened and fix the factory when it goes wrong. And it **integrates a few tools**: the forge, CI, a model gateway and OpenSpec. That is most of it.

The other tools did not go away. They found their places:

- **Your coding agent** is where you think, explore and plan: Claude Code, Codex or whichever one you like, with your own skills and hooks. You steer it. We call this BYOCA: bring your own coding agent.
- **Hermes** is the automation around the work: chat, schedules, webhooks and hooks: the event-driven layer every factory needs in front of it. It is where something happening (a message from my phone, a failing check, a nightly schedule) turns into work. My Hermes setup is called mimir.

The line between Hermes and sindri is the important part. Hermes is flexible and conversational, which is exactly what you want for deciding *what* should happen. Sindri is deterministic Rust, which is what you want for *doing* it the same way every time. They talk through two narrow doors:

- **The inbox.** Hermes hands sindri work by filing an issue assigned to the factory, or by writing a short `sindri:` comment on a record or pull request. Hermes never logs into a host, never runs a sindri command and never merges.
- **The outbox.** Sindri answers by writing notes on the forge: a question, a progress note, an alert, a hand-off. Hermes reads them and decides who hears what, when, and on which channel.

That split is the lesson of my first attempt. When the conversational layer also carried the automation, every failure was tangled. Now each side does the job it is good at, and either can be replaced without touching the other.
- **Sindri** takes over once the work is decided, and runs it with nobody watching.

If you are a developer, this is the part I would want to hear: you bring your own coding agent. Sindri does not ask you to give up the setup you have tuned. It takes only the part you never wanted to watch.

## Answers before the run

This is the idea the rest of the factory rests on.

A run has nobody to ask. One of the rules says no human steers a run, so when the agent meets a question in the middle of the work, there is no one there to answer it. It can guess, or it can stop. Guessing is how you get a confident pull request that does the wrong thing. Stopping is honest, but a factory that stops every time it is unsure is not a factory.

So the answers have to exist before the run starts.

I write the work down in detail first, as an **OpenSpec** change: a proposal that says why, a design that records the decisions, the alternatives and the open questions, a spec of requirements in plain "shall" sentences, each with scenarios and a way to verify it, and a task list of small steps, each ending in a proof. For bigger pieces I plan the phases first with **GSD**, a planning workflow for coding agents, before any change is written. All of this happens in my steered tools, before sindri sees anything.

The second half of the idea is who writes those plans. **The strongest model I have drafts the plan and recommends an answer to every open question.** I read the recommendations and accept or overrule each one, usually in minutes. My answers are recorded as decisions in the repository. Then a cheaper model, inside the factory, only has to execute a plan that already says what to do. The expensive thinking happens once, up front, where a person can check it. The run is mostly typing.

The patrol described later in this post is a real example. A top model read the factory's code and history and wrote its full design, with ten open questions and a recommended answer for each. I answered all ten in one sitting. Nothing about the patrol will need to be asked mid-run.

A **roadmap** carries a plan through the factory: an ordered list of changes, built one per signal. And when an answer is still missing mid-run, the factory does not guess. It stops and asks me in writing, and the record says the run needed a person.

## The rules

Everything in sindri hangs off thirteen rules. They sit at the front of the repository and bind every person and every agent. A few matter most.

**Signal in, pull request out.** The signal is just a message: a sentence or two describing a change. There is one named exception. If the signal allows changing nothing, and the agent has measured that the case holds, the factory delivers a report instead, and I decide whether that answers the signal.

**No human steers a run.** No person intervenes to make a run succeed. Agents the factory launches itself count as the factory.

**A failed run is a factory bug.** This rule changed how I work. When a run fails, I do not finish it by hand. I fix the factory, and the run restarts from the original message as a new attempt. If I patched the pull request myself, I would learn nothing about why the factory could not.

**CI is the only judge.** A pull request counts when the repository's own checks pass. An agent saying "all tests pass" does not count. Agents report what they hoped happened. CI reports what did.

**Every run starts clean.** A fresh clone, no personal credentials, no interactive prompts. A run leaves behind its branch, its pull request, its record, and nothing else.

**Fail loudly.** No silent retries. A failure produces a reason, and the reason is written down.

**Small by rule.** A new component must remove a measured failure. This is the rule I would defend hardest, and it explains the shape of the whole project.

**Buy before build.** Check for an existing open-source tool first. Sindri's agent is Pi, an open-source coding agent, its forge is a self-hosted Git server, and its change format is OpenSpec. What we wrote is the missing part: the glue, the judgement and the record.

The last rule says local proof is for bootstrap only. Once the first version was up, every change to the factory went through the factory and CI. We use sindri to build sindri, where I have allowed it.

## The shape of a run

Here is the path a message takes.

1. **A signal arrives.** Usually an issue assigned to the factory's bot user by a person on an allow-list. A periodic pass called the inbox turns each assignment into a signal. A person can also send one by hand.
2. **A record opens.** Every signal gets its own issue in a records repository. That issue is the run's diary: each event is a comment in a fixed machine-readable shape, and labels carry the state.
3. **A workspace starts.** The controller picks a host, makes sure it runs the current release, and starts the run in a fresh clone.
4. **The agent works.** It runs headless with the signal and a short generic brief: reproduce CI's jobs in their containers, do not weaken the checks, commit but never push. It has no time cap and no cost cap.
5. **The runner delivers.** When the agent exits cleanly with a commit, the runner, not the agent, pushes the branch as the host's bot user and opens the pull request, marked work in progress until the factory is done with it.
6. **CI judges.** The repository's own pipeline runs. If it fails, the agent may get a limited number of fix rounds, depending on the repository's level. If it passes, the pull request waits for me, or, where I have allowed it, the factory merges it.
7. **The record closes** with one outcome from a short list.

The agent never holds the push, never decides it is finished, never chooses the next step. Ordinary Rust code does all that, the same way every time. I do not want a clever coordinator. I want a boring one. The only places a model makes a judgement are the judge and the healer, and both are fenced in.

## The cast

Sindri has a small cast, and each name was chosen on purpose. They come from the dwarf smiths of Norse myth. In the old stories, Sindri and his brother forged some of the gods' great treasures, including Thor's hammer. Another dwarf, Brokk, worked the bellows.

I made one rule about names: a proper name goes only to something with its own identity. A host, a process you can address, a role that acts as itself. Steps that the program simply does keep their plain verbs. You run `sindri judge`, not "ask the Oracle". This keeps the world small enough to hold in your head.

### sindri

The factory itself. It is also the repository and the single binary that runs on every machine. One program, written in Rust, installed on each host from a release. That choice was deliberate. Hosts install only release binaries built by our CI, with a checksum beside them, and a host updates itself at the start of every signal. I do not copy scripts onto machines.

### durin, the controller

Durin sends the signals and leads the others. In the Norse poem that lists the dwarves, Durin is one of the chief dwarves, and the chiefs are the ones who made the rest. That is the relationship I wanted: the controller is where work starts, and it hands the labour to the workers.

On a small estate, the controller can be one of your own machines. On mine it is a Mac I also use for other things. Durin is a role, not a box.

### hosts and dwarves

A **host** is a machine. That is all it is. A Mac mini in a closet, an old laptop, whatever has a power supply and a network connection. Hosts keep ordinary names, like planets or places.

A **dwarf** is the worker who lives on a host: its coding agent, plus the bot user it commits and opens pull requests as. If a host is a workshop, the dwarf is the smith standing in it. A new dwarf takes its name from the poem's list of dwarves, so the supply of names is long.

A host takes one run at a time on its main slot. A lock enforces it. A second signal for a busy host is refused before any record is opened, with the name of whoever holds the lock.

### workspace

A **workspace** is where one job runs: isolated, used once, thrown away afterwards. Today that means a fresh clone in a scratch directory plus the containers the run starts. When the run ends, it is removed.

### base

The **base** is what a workspace starts from. For us it is the host's toolchain: language runtimes, the container engine, the agent, and the sindri binary itself. It is set up once per host.

Notice what the base is not. The application's dependencies are not in it. Every run clones fresh and installs them again, because every run starts clean. That costs time. For one of our larger projects, a full verification takes about half an hour, mostly installs. I accept it for now: a hidden cache is how a run passes on one machine and fails on another.

### the agent

The agent is Pi, an open-source coding agent, running headless on the host. Each repository picks its model: Claude through a Claude Code login, or an open-weight model such as Qwen or DeepSeek through our own model gateway. The default is an open-weight model; a repository that needs Claude asks for it. Which model a repository gets is a setting in the same policy file that holds the autonomy levels.

The agent is meant to be configuration too: one of the rules says the agent and the model provider must be swappable, so Claude Code, Codex or another headless agent could take Pi's place. Pi is the only one proven in sindri so far. I will not tell you which model is best. The answer changes every few weeks.

### brokk, the patrol (designed, not built)

Brokk worked the bellows. When Sindri forged, Brokk kept the air moving so the fire never dropped. Sindri's patrol is named for him, and it does only that: checks that every dwarf is alive, and says so when one is not.

Brokk is not built yet. His design is complete, and I will give it its own section below, because it is the best example I have of "small by rule" at work.

### mimir

Mimir is not part of the factory. It is my Hermes setup from the story above: the engineering desk and the automation around the factory, living with the rest of my estate's operations. It reaches the factory only through the inbox and hears back only through the outbox. Mimir can ask the factory for things as me, the same way I could. The factory itself has no chat channel and no bot of its own for talking to people. When it must speak to me, it writes in the issue tracker, and mimir is meant to carry the words onward to me in chat. That hand-off is built in part and not yet seen on a real event.

I keep that boundary firm. Mixing the two would make the factory depend on whichever chat service I used that year.

## How much rope: the autonomy ladder

Not every repository deserves the same trust. A throwaway project and a payroll system should not share a policy. Each repository has a level from L0 to L3, and the level decides what the factory may do on its own.

- **L0** is shadow mode. The factory notes what it would have done and does nothing.
- **L1** is the default. The factory runs the agent and opens the pull request. If CI fails, it can give the agent a small number of fix rounds. Then it hands the result to a person.
- **L2** adds patience. If a run fails because of an outage, such as the model gateway going down or the forge being unreachable, the factory waits and resumes the run instead of giving up. It can also re-run CI once when the failure looks like a flaky runner rather than a real defect. These pieces are built and unit-tested. I have seen the outage resume work on real runs. I have not yet seen the CI re-run call work on a real pipeline, and I will not claim it does.
- **L3** is delivery. When CI passes on the exact commit, and the change touches nothing protected, the factory merges its own pull request.

A repository's level is the lower of two numbers in the policy file: a ceiling and a start. The ceiling is the most it may ever have. The start is where it sits now.

### The repositories around the factory

Sindri keeps its state in ordinary git repositories, each with one job. Seeing them together makes the rest of this post easier to follow.

| Repository | What it holds |
|---|---|
| The factory | Sindri's code, its rules, the as-built documents and the OpenSpec changes |
| The policy | The levels, the models, and who may send work. The factory's bots can only read it |
| The issue tracker | One issue per signal: the record, the run's journal |
| Conversations | The threads where the factory's notes and questions to people live |
| The scoreboard | One row per attempt, failures included, kept by the judge |
| The proving ground | A test repository where real runs do trivial work, so a change to the factory is proven before it touches an application |
| The applications | The repositories the factory actually works on |

### Who writes the policy

The policy file lives in its own repository, and the factory's bots can only read it. Before using any level, each host checks that its own bot cannot push to that repository. If it can, everything drops to L0. A factory that can rewrite its own permissions has no permissions.

Failure in the policy is also failure toward safety. A missing file, an unknown key, a level that does not parse, or a repository the bot cannot read all fail toward L0, with the reason written down. I learned the cost of that last one the hard way; see what we learned the hard way, below.

### What the factory will not merge, ever

The factory never merges a change to a protected path. Protected paths are the things that guard everything else: CI configuration, deploy configuration, secrets configuration, and the file that says who must review what. No setting, environment variable or message changes that. If a code path ever merged one, we count it as a defect.

A repository can also name its own extra paths that always escalate. The obvious examples are database migrations and anything that touches money. The factory also escalates a pull request whose own description claims it changes results, and a change to a migration or a recorded test case that has no human commit on the branch. These checks read where a change is and what it says it does, not what the code does. That is a weakness, and I set L3 only where I accept it.

Even where it merges, the factory never runs a deploy. If a merge sets off a repository's own deploy pipeline, I have chosen that knowingly.

### Healing the factory itself

There is a second, smaller ladder for the factory's own behaviour, called F0 to F2. At F1, which is where we run, a failed run attempt can be handed to a **heal** step. Heal reads what happened and makes one of three choices: continue the same run, fix the cause and go on, or stop and ask me.

I have seen heal hand off, wait, stop, and continue on real runs. A model decides here, so I watch it most closely. Every heal is recorded with its reason, and a heal that cannot decide stops and tells me.

## The record and the scoreboard

Every signal has a record. I think this is the least glamorous part of the project and the most important.

The record is an issue in a separate repository. Each event is a comment with a small header that a program can read: the run started, the agent ran, CI passed, the run stopped, and why. Labels carry the state. It has an outcome at the end, drawn from a short list: done, needs an engineer, escalate to the owner, cannot evaluate, or a factory fault.

A record is the only reliable answer to the question "what did the factory do?" The agent's session log is too long. The terminal is gone. The clone has been deleted. But the record is there, in the same place, in the same shape, every time.

### The judge

Records tell you what happened. They do not tell you whether it counts.

For that there is a judge. After each finished attempt, `sindri judge` reads the record, the run's logs, the pull request, the CI result and the diff. It reads the rules too, because the rules are embedded in the binary. Then one model call, with no tools and no ability to change anything, produces a row for the **scoreboard**: a single file listing every end-to-end attempt, failures included.

The scoreboard tracks three things: time from signal to pull request, the share of runs that needed no human, and pull requests merged per week. A run where someone had to touch the pull request counts as needing a human. A report with no pull request counts as a run but not a delivery.

The judge keeps its own scoreboard pull request open and merges it itself, but only when the change touches that one file, every commit on it is from a factory bot, and the checks pass. I wrote that exception into the rules rather than letting it creep in.

The judge is running on real records from all our hosts. Some attempts it leaves "undecided," and a person decides those. An undecided row is data.

### Surrender and abort

I do not stop runs on a timer, and I will come back to that. But I do sometimes stop a run myself, and sindri has two commands for it.

**Surrender** stops a live run and saves what it had. It commits the tracked changes as a clearly marked work-in-progress commit, pushes them, writes a handover note, and opens a pull request whose title says it is work in progress and skips CI. Then a person, or a later resume, can pick it up. If I finish a surrendered run by hand, the record says "taken over" and the attempt counts as needing a human. That is the single exception to "a failed run is a factory bug", and it is written into the rule.

**Abort** stops the run and throws everything away: it closes the pull request, deletes the branch, closes the record. Surrender has been seen on real runs, a take-over included. Abort is built and tested.

## Roadmaps and conversations

Single messages are not the only way in. A **roadmap**, the way a plan written before the run reaches the factory, is an issue listing an ordered set of OpenSpec changes. The factory works through the list one change per signal, checks the base branch before each, and stops and says so if anything is off. At L3 it merges each green change and moves on. I have seen this work, merges included. I have not seen every edge, such as a retry, and the documents say so.

The factory can also talk, a little, through an **outbox**: one place from which it writes notes to people. Answers to questions on its own pull requests, progress notes, alerts and hand-offs all go through it. A journal on disk records each note before it is sent, so a network fault delays a note instead of losing it. Notes, answers and the hand-off to me are seen working. Most other kinds are unit-tested only.

One rule there I like more than I expected: machine-readable events never name a person with an at-sign. If a message is for a person, it goes out as a note, on purpose. A factory that logs a lot and also pings a lot gets ignored.

## What we learned the hard way

Honest accounts of what went wrong are the most useful part of any write-up about a factory, so I will be plain. Each of these became a fix to the factory. I wrote the case for the patrol before the patrol, because "small by rule" demanded a measured failure first. The list has thirteen items. These taught me the most.

**The laptop that slept.** One host is a laptop. Mid-run it went to sleep on battery for almost six minutes. The run paused and the record said nothing. I found out afterwards from the system's power log.

**The queue that waited.** A queued signal waited over six hours for an unreachable host, then sent a signal that another record had already delivered. Two records for one job.

**The scheduler that never loaded.** The inbox runs on a timer. On one host the timer did not load, so every pass was started by hand. On another it cannot load at all, because the machine has no graphical login.

**The stale binary.** A host said it was current while one release behind. Another, running old code, waited four hours for checks that had been skipped, and gave up on a pull request that was already green. I learned to distrust any check that reports "current."

**One bad key.** A single repository in the policy file that the bots could not read dropped every repository on every host to L0. The only signal was one line in a log. I found it by chance.

**The vanished loop.** A loop waiting to resume a roadmap simply disappeared. The roadmap stopped at change 22 of 24 and went on only after I deleted four of its bookkeeping comments by hand. We still do not know why. I would rather say that than invent a cause.

**The agent that waited.** An agent sat with no open connection for over two hours, holding its host's lock while other work queued behind it. It was alive, so I chose to wait. That decision shaped the patrol more than any other.

What these share is uncomfortable. Nearly every time, the first to notice was me, or a session of mine that happened to look. The factory was not working, or ran old code, and nothing told me. That is a measured failure, and the cleanest argument I have had for building anything.

## Brokk, in detail

The design is written and agreed. None of it is built. I describe it because it shows the project's temperament.

**One round per host, every ten minutes**, started by the inbox pass. No daemon and no scheduler of its own. Each round reads only that host's own state and the forge: no SSH, no locks, no signal sent to any process. It looks for records that say `running` with no live process, leftover workspaces, an unusable policy file, a host behind on releases, and gaps in its own rounds.

**One rollup, one comment per dwarf.** Each dwarf keeps a single comment on a single issue and edits it in place every round. That is its heartbeat, and an edit notifies nobody. A healthy estate is one issue with one short line per dwarf.

**Peer silence.** Each round also reads the other dwarves' heartbeats. One older than half an hour, by the forge's clock, is a silent dwarf, and one other dwarf says so. No dwarf is the only one that can.

**Liveness, never progress.** A run whose process is alive is never a finding, however old or quiet. Brokk has no stop, surrender, abort, kill or time cap, in code or configuration.

**Detect, then hand off.** Brokk sends one note when a finding appears or clears, or a dwarf goes silent or returns. When to remind me, what goes in the morning digest, and what happens if the daily line stops arriving are the desk's decisions, not the patrol's. The factory says what it saw. The desk decides what I need to hear.

## What we learned from other factories

I am not the first to build one of these, so I read what I could find: Steve Yegge's Gas Town and its follow-up, Amp's cloud environments, the unattended coding agents at Stripe and Uber, and the ones at Ramp and Spotify. A caveat on that reading: most of it was secondary write-ups, and I did not read Yegge's own posts. If I have misread Gas Town, that is why.

**One patrol, not two.** Gas Town splits its watchers into a Witness per project and a Deacon for the whole town, because it runs many agents on one machine. Sindri's patrol only observes, so one role covers every host. As it was described to me, that Deacon once killed workers in the middle of a job. A watcher that can act will eventually act wrongly. One that can only speak cannot.

**Warm environments.** Stripe pre-warms development environments, and Amp starts cloud environments from a setup snapshot. A prebuilt base per repository, with dependencies already installed, would cut the install time every run pays today. It waits for that time to become a failure I can measure.

**A verifier loop inside the turn.** Spotify and Ramp feed lint, compile and test results back to the agent before it pushes. We use fix rounds after CI, which is slower. This waits for the scoreboard to show it would help.

**Waking on a red main branch**, as Amp's environments wake on failing CI, and **a merge queue** like Gas Town's Refinery. Both are on the list, each waiting for its own measured failure.

Every one of these sits in the open-work list as an idea, with the failure that must be measured before it is admitted. None is scheduled. "Small by rule" applies to ideas I admire, too.

## No stall timer

Some factories detect "stuck" runs and stop them after a set time without progress. Sindri does not. A long run is not a stuck run: an agent that works four hours on a large change is doing its job. And a timer cannot tell an agent that is thinking from one that is dead, so it will sometimes kill good work.

So sindri has no stall rule. A silent agent is made visible, with one event that says what was measured and gives the command to end it, but it is never stopped. A run that gets nowhere ends when I end it. The owner stops runs, not a clock. That one choice shaped half the design: the patrol checks liveness, not progress, for exactly this reason.

It has a cost: a run can burn compute while I sleep. I design around that with visible state and cheap stops, not with a rule that decides for me.

## What is not done

- Brokk is designed and unbuilt.
- GitHub is supported in part, at L2 at most. GitLab is not built.
- Chat as a way in, beyond the desk, is not built.
- Nobody but me has set sindri up. The setup guide exists, but no second person has tried it. That is the biggest open question about whether this is a tool or only my habit.
- Several parts are built and unit-tested but not yet seen on a real run. The documents mark them, and I carry the marks into what I say.
- Earning and losing autonomy levels automatically is designed, not built. Today I edit a file.
- The cause of the vanished loop is unknown.

I do not claim sindri is cheaper or faster than a person. I have not measured it that way. What I measure is how often a run needed a human, and how long from message to pull request. That is what the scoreboard is for.

## Is it for you?

Maybe, not yet. Sindri is meant for other people's estates, with one host or many, and nothing in it is meant to be tied to my machines. But I have only one estate to test on, so I cannot promise the edges are smooth.

The code is under the PolyForm Shield 1.0.0 licence. Anyone may run and change it, for any purpose. No one may offer sindri, a changed version of it, or a software factory built on it as a product or service, paid or free.

If you want something similar sooner, copy the rules, not the code. Make CI the only judge. Treat a failed run as a bug in the system. Start every run clean. Let the agent commit but never push. Keep a record of every attempt, failures included. And build no component until you can name the failure it removes. Most of what I learned was learning what not to build.

## Follow along

The documentation is live at [docs.tokdio.com/sindri](https://docs.tokdio.com/sindri/): a quickstart, guides for setting up and using the factory, the concepts and vocabulary from this post, a reference and the roadmap. Like this post, it describes an example estate, not mine.

This blog is where I will write about what we build and what we learn.

If you are building something like this, I would like to hear what broke for you. That is the part nobody writes down.
