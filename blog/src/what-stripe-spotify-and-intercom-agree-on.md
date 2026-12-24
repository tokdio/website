---
title: "How seven teams run coding agents, what we copied, and what we refused"
description: "Stripe, Spotify, Intercom, OpenAI, DoorDash, PostHog and LangChain agree on more than the headlines suggest. What our factory took from them, what it refused for now, and what hardly any of them write about."
slug: "what-stripe-spotify-and-intercom-agree-on"
date: "2026-12-23"
dateDisplay: "23 December 2026"
lastUpdated: "2026-12-23"
readingTime: "6 min read"
author: "Prakash Poudel"
tags: ["software factory", "AI agents", "sindri", "code review", "CI"]
---

At 10:56 on 23 December 2026, Nepal time, our factory merged one of its own pull requests. CI was green on that exact commit, and I had set that repository, by hand, to a level that allows it. No model was asked whether the change looked safe.

Intercom also merges without a person. It says [over 19% of its pull requests](https://www.intercom.com/blog/ai-is-approving-our-pull-requests-heres-how-we-made-it-safe) are auto-approved with no human reviewer (April 2026). There, a set of review agents makes the call.

Same outcome, opposite idea of who decides. The disagreements in these write-ups are where the thinking is.

## What this draws on

Seven teams that run coding agents: Stripe, Spotify, Intercom, OpenAI, DoorDash, PostHog and LangChain. For DoorDash the source is InfoQ's report, not DoorDash's own post. For PostHog it is product documentation.

Three more sources are not about a team running coding agents: Meta's post on its investigation platform, the abstract of a paper on flaky tests, and the README of Warp's Open Factory Spec.

Nearly all of this is companies writing about themselves. They choose which numbers to show. This blog has the same problem. We build a factory called [sindri](/blog/how-sindri-works/), and I am telling you about it.

## What we copied

**Fixed code around the agent.** Stripe says its agents run inside ["blueprints"](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) (February 2026), where steps like running linters and pushing changes are plain code that never calls a model. Spotify says [pushing code and talking to users](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3) are handled outside the agent (December 2025). Sindri does the same. The agent commits. Ordinary code pushes, opens the pull request and reads CI.

**Few fix rounds.** Stripe allows at most two rounds of CI, then sends the branch back to a person, because it sees diminishing returns after that. We allow two fix rounds.

**Checks before a person looks.** Spotify runs its verifiers before a pull request is opened, and if one fails, the pull request is not opened. InfoQ reports that [DoorDash](https://www.infoq.com/news/2026/09/doordash-feature-flag-cleanup/) also opens one only after builds, tests and static analysis pass (September 2026). Ours is a weaker form. We open the pull request early, marked as work in progress, and CI has to pass before it is offered to me.

**One simple loop first.** A LangChain engineer built [a loop for a single deployment](https://www.langchain.com/blog/how-my-agents-self-heal-in-production) (April 2026): deploy, watch for new errors, decide whether the deploy caused them, open a fix. It does one job from end to end. We started with one path too, from a message to a pull request.

**A memory for "we meant that".** Ours is built but not switched on, so I cannot tell you how well it works. In [PostHog's product](https://posthog.com/docs/self-driving/reports), you can dismiss a report as "Won't fix - intentional behavior". New signals that match then join the dismissed report and do not come back to you. Ours will show a run the earlier errors we marked as intended. Until it is on, a run can still "fix" something I did on purpose.

## What we refused, for now

**A model as the merge gate.** Intercom makes the strongest case for one. It reports a revert rate of 0.53% for AI-authored backend code, against 5.39% for human-authored code. It also says its agent refuses large pull requests. I take those numbers seriously, but they do not show how much the reviewer contributed. The two groups of changes may not be equally hard.

Spotify went the other way. In December 2025 it wrote that a model judge vetoed about a quarter of agent sessions. In March 2026 [InfoQ reported](https://www.infoq.com/news/2026/03/spotify-honk-rewrite/), from a Spotify talk, that the judge had been too rigid, had blocked valid changes, and was eventually removed as models improved. Two serious teams, two answers. I will wait.

We do have a model called the judge. It scores finished runs, and it cannot stop or approve a merge.

**An agent that chooses the next step.** OpenAI describes [an internal product](https://openai.com/index/harness-engineering/) (February 2026) where agents review each other's work, respond to feedback, and often merge their own pull requests. OpenAI also warns that this depends on heavy investment in that one repository and should not be assumed to generalise. In our factory, code picks the next step. There is one fenced exception: after a failed attempt, a model may choose to continue, fix the cause, or stop and ask me.

**Merging because a model rated the risk low.** InfoQ reports that DoorDash plans confidence scoring for its lower-risk cleanups. I understand the appeal. But a confident model and a safe change are separate things.

So here is our rule for merging without a person. I set the repository to that level by hand. CI must be green on that exact commit. No protected path may be touched, such as CI, deploy or secrets configuration. It is cruder than a good reviewer. It checks where a change is, and it cannot tell whether the change is wise. I can read the whole rule in a minute, though, and a well-written pull request description cannot talk it round.

## What hardly anyone writes about

Four problems get little or no space in these pages.

| Problem | What I found in these pages |
|---|---|
| Duplicates: one fault, several reports | PostHog groups signals into one report. LangChain's post groups matching errors and says some related ones probably still slip through |
| Past decisions: "we did that on purpose" | PostHog's dismissal reasons. OpenAI keeps decision logs in the repository |
| Severity changing the path the work takes | PostHog ranks reports by priority. LangChain's post names choosing between a rollback and a fix by severity as future work |
| Telling the customer afterwards | Nothing |

The last row is the emptiest. None of these loops includes a step that tells the person who hit the error that it is fixed.

The three other documents help at the edges. [Meta says](https://engineering.fb.com/2025/12/19/data-infrastructure/drp-metas-root-cause-analysis-platform-at-scale/) its investigation platform runs 50,000 analyses a day (December 2025), using playbooks that engineers write as code and send through code review. That is fixed code around the hard part again, this time for finding causes. The [FlakyGuard paper](https://arxiv.org/abs/2511.14002v1) (November 2025) reports repairing 47.6% of reproducible flaky tests, with developers accepting 51.8% of the fixes. The second number matters as much as the first. About half the repairs were not accepted, and a post that gave only the repair rate would have hidden that.

## What comes next for us

We have started on named loops, and three of them matter here:

1. A direct fix. It has produced one merged change in a product of ours, and I did the merging.
2. An urgent bug. It has reached a pull request that passed its checks, in a test repository.
3. A researched fix, with a plan that a person approves. The same: it passed its checks in a test repository, and nothing has been merged.

They are described in the file format of Warp's [Open Factory Spec](https://github.com/warpdotdev/open-factory-spec), which is at version 0.2.0 as I write. It already has stages, and gates where work pauses for a person. It also brings one of my disagreements with it: its transitions are written in natural language, so that agents can decide the path. In our factory, code decides. The format allows extra fields, so a step can carry both: the sentence, for people, and an exact rule beside it that our code follows.

## Try this in your own setup

Take your own agent setup and list every point where something is decided: start, retry, merge, stop. Next to each one, write "code", "model" or "person".

Then look at the ones marked "model" and ask what happens when it is wrong. If you cannot say who would notice, that is the first one to change.

Sindri is not open to download yet. If you want to hear when it is, [join the waiting list](/sindri/).
