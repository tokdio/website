---
title: "Four hours waiting for CI that was never coming"
description: "Our factory found a pull request with no CI run and waited the full 240 minutes for one. What it had assumed, the empty commit that fixed it, and the ten-minute rule we added the same day."
slug: "waiting-for-ci-that-never-came"
date: "2026-12-23"
dateDisplay: "23 December 2026"
lastUpdated: "2026-12-23"
readingTime: "5 min read"
author: "Prakash Poudel"
tags: ["software factory", "CI", "sindri", "automation", "reliability"]
---

At 04:21 on 23 December 2026, Nepal time, our factory began waiting for CI on a pull request. At 08:21 it was still waiting. It had used the full 240 minutes it allows, so it handed the pull request to me, marked "cannot evaluate".

No check had failed, and none was running. No CI run had ever existed for that pull request, and none was going to appear.

For four hours, "nothing yet" and "never" looked exactly the same. They will always look the same to a program until somebody decides how long is too long.

## How it got there

The factory is called sindri. It runs a coding agent, opens a pull request on our git server, and lets the repository's own CI judge the result. I described it in [an earlier post](/blog/how-sindri-works/).

| Time | Event |
|---|---|
| 02:09 | The factory asks the git server to open a pull request, and the request times out |
| 04:19 | After a fix to the factory, it resumes the same job |
| 04:21 | It finds the pull request and starts waiting for CI |
| 08:21 | 240 minutes are up, and it hands the pull request to me |
| about 10:47 | The run pushes one empty commit |
| 10:56 | CI has passed, and the factory merges |

The 02:09 request timed out, but the server had created the pull request anyway. A timeout tells you that you did not hear the answer. It does not tell you what the answer was.

The factory got this wrong the first time. It recorded a failure, retried, and was told that the pull request already existed. It had no idea what to do with that. It filed the bug on itself and wrote the fix. I merged it, a release went out, and at 04:19 the factory resumed the job.

This time it handled the situation properly. It looked for the pull request, found it, and adopted it as its own. That was the fix working as designed. Then it walked straight into the next problem.

## The assumption underneath

The factory had already decided that opening a pull request starts CI. That is a fair thing to believe, and it is nearly always true. I have a number for that further down.

But the resumed run had not opened a pull request. It had found one. The step that was supposed to start CI had happened two hours earlier, in a request that timed out, and no CI run had come out of it. The new code took over the pull request and took over the assumption with it.

So it waited for the result of something that had never started. The waiting code did its job without a fault. It asked for the status, saw nothing, and asked again. An empty answer meant "not finished", because that was the only meaning we had given it.

Our earlier bug fix made this possible. Before it, the job stopped with an error. After it, the job got further and then sat still for four hours without an error. The second failure was much quieter than the first.

## I blamed the wrong thing

My first explanation was a flat battery. One of our hosts had run down that morning and slept from 10:08 to 10:28. A sleeping machine and a stuck pull request, on the same morning, make a very convincing story.

It had nothing to do with it. The wait had begun at 04:21 and run out at 08:21. By the time that host went to sleep, the pull request had been stalled for hours. Two timestamps, side by side, were enough to rule my theory out.

## One empty commit

The repair for that pull request was a single empty commit. A push is a new event, and a new event gives CI another reason to start. The run made the commit at about 10:47. CI passed in under ten minutes. The factory merged the pull request at 10:56.

After four hours of waiting, the whole cure took about nine minutes and changed no files.

The lasting fix gives the factory that same move, with a limit on when it may use it. If a pull request has had no check at all for 10 minutes, the factory pushes one empty commit. It does this once per attempt. It does not do it at all when:

- a check has already reported
- a run is queued
- the branch has moved
- the status could not be read

The last condition is the one I care about most. "I looked, and there is no CI" is a fact about the pull request. "I could not look" is a fact about the network or the server. If the factory confused them, it could push commits because our git server was having a bad ten minutes. That would replace a missing answer read as "wait" with a missing answer read as "act".

The limit of one matters too. If an empty commit does not wake CI, a second one is unlikely to teach us anything, and a person should look.

## Why ten minutes

Across 67 of our recent pull requests, the CI run appeared a median of 1 second after the pull request.

Against that, ten minutes is very patient. A median says nothing about the slowest case, so I would rather be late than push into a pull request whose CI was about to start. The cost of being too patient is ten minutes. That night, the cost of having no opinion was 240.

## A timer that starts something

We have a rule that no timer ever stops a run. A long run may be a good run, and a clock cannot tell the difference. A new timer therefore needs a justification.

This one starts something. When it expires, the factory pushes a commit, and no work is ended. The older 240-minute limit is a different kind of timer: it ends a wait, and gives the pull request to a person with nothing thrown away.

Stripe has a limit on the same part of the process, for a different reason. In [a February 2026 post](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) about its coding agents, Stripe says it runs one or two rounds of CI and then sends the branch back to a person. Its reason is that CI runs cost tokens, compute and time, and that it sees diminishing returns when a model keeps going round the full loop.

That limit counts how many answers you are willing to pay for. Ours covers the case where no answer comes at all. A factory needs both limits.

## Where this stands

**Built:** finding and adopting a pull request that already exists. It has worked on a real job, the one in this post.

**Built, not yet proven:** the ten-minute rule. The factory wrote it, and I reviewed it and merged it at 11:49 the same day. It has been tested against a stand-in server. It has not yet met a real lost event, so I cannot tell you that it works in production.

**Not fixed by any of this:** the lost event itself. The ten-minute rule recovers from a pull request with no CI run. It does not stop one from happening.

## Try this in your own setup

Find the longest wait in your automation. It may be a CI poll, a deploy check, or a job that watches for a file. Then write down, next to the code, what it means when nothing arrives.

If your sentence is "it is still running", ask what evidence you would have if it had never started. Check how long the thing normally takes to appear, and pick the point at which silence becomes news.

Sindri is not open to download yet. If you want to hear when it is, [join the waiting list](/sindri/).
