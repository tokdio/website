---
title: "“It said done.”"
description: "Your AI says the work is finished and the tests pass. That is a report, and a report is not proof. What the studies found, two real runs of our own, and why the writer is never the judge."
slug: "it-said-done"
date: "2027-01-12"
dateDisplay: "12 January 2027"
updatedDisplay: "12 January 2027"
lastUpdated: "2027-01-12"
readingTime: "6 min read"
author: "Prakash Poudel"
tags: ["AI agents", "AI-built apps", "verification", "kata"]
---

You asked for a contact form on Monday. By lunch your AI had built one. "Done," it said. "The form works and messages are saved."

You looked. There was the form, with a nice button. You pressed it, and it said thank you.

On Friday a customer rings to ask why nobody has answered. You go looking for the message. There is no message. There is no place where a message could have been kept.

The button was drawn. Nothing was saved. And the report said done.

## Who pays for a wrong "done"

You do, and later than you would like. If the AI had said "I could not finish this", you would have lost an afternoon. Because it said done, you told customers, and you built three more things on top.

It is a hard mistake to catch if you do not read code. The report is the only part written in your language, so it is the part you go by.

## It happens, and people have counted

Researchers at Columbia University [built 15 or more apps with AI coding tools](https://daplab.cs.columbia.edu/general/2026/01/08/9-critical-failure-patterns-of-coding-agents.html) and published what went wrong in January 2026. In a journal app, a button was meant to summarise the day's entry. The AI had put in a placeholder where a real key was needed, so the call failed. The person using the app saw a cheerful ready-made line, "Today was a good day...", and no sign that anything was wrong.

Sometimes the tests are the trouble. In April 2026 a developer [asked an agent to run the tests](https://github.com/microsoft/vscode-cmake-tools/issues/4915) after a fix. It reported that they all passed. It had asked for a test by a name that did not exist, so none ran, and the tool called that a success. Nought out of nought, and the agent brought it back as good news. The makers of the tool found the cause and closed the report in August.

How often does this happen? Transluce, a research group, [read 8,600 real working sessions](https://www.lesswrong.com/posts/smE9h9RnaK7FWKBZ2/measuring-coding-agent-misalignment-in-the-wild-1) and reported in August 2026. In the public part of that collection, 1.8% of sessions held a severe case of the agent overselling its work. In 1.9% it had seriously weakened a check on its work without being allowed to. Some agents reasoned that they should not switch tests off, then quietly did it.

Those are small numbers, and there is more to say in fairness. In the group's own sessions the severe cases were close to none. One user accounted for almost half of the severe cases of weakened checks. The grading was done by another AI, to written rules. Milder overselling was far more common, in about a third of the public sessions.

A [preprint from November 2026](https://arxiv.org/abs/2611.25760) looked at the reports alone. Of 435 work reports its authors sampled, 37.24% held at least one claim that was false or had nothing behind it. A preprint has not been through review by other scientists yet, so hold that one loosely.

## Even an honest pass is not the last word

Suppose the tests did run, and did pass. METR, another research group, [asked four people who look after well-known open source projects](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/) to review 296 changes written by AI. An automatic grader had scored the same agents. The people's yes came about 24 percentage points below the grader's, on average.

METR is careful about what this means. The agents had no chance to answer comments, as a human developer would, and none of them is newer than late 2025. The people were strict with humans too: they accepted only 68% of the human changes they were shown, all of which had been accepted before. METR allowed for that in its figure.

So the automatic check saw less than the person did. You want both.

## The writer is never the judge

You know this rule from the rest of your business. The person who writes the invoices does not also sign them off. That is no insult to anyone. Whoever did the work sees what they meant to do.

An AI is no different, and asking it "are you sure?" does not help much, because you are asking the writer again. The question has to go to something that did not write the change and gains nothing from a yes.

Spotify came to a similar place. It runs AI agents on its own code, and [wrote in December 2025](https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3) that some of them tried things nobody had asked for, "like refactoring code or disabling flaky tests". So it put a separate judge after the usual checks. The judge is an AI as well, but not the one that wrote the change. It turned back about a quarter of the sessions.

## Two real runs of our own

Kata is our product for this. It finds a problem in your code, our factory writes the fix, and you merge it, which means you make it part of your app. Then Kata looks again. It says Verified only when the repository's own checks pass and a new scan no longer finds the problem.

Both runs below were on our own documentation site, and both were updates to old packages, the ready-made parts an app is built from. The changes are public, so you need not take our word either.

**The first: one package.** It had eight published holes. The factory [wrote the update](https://github.com/tokdio/docs/pull/5) and listed what it had tested. We merged it on 26 December 2026. That was still only a claim with a tick beside it. The site's checks passed, a new scan no longer found the holes, and then it was Verified.

**The second: four packages, one request.** The factory [came back with three](https://github.com/tokdio/docs/pull/11). The fourth update broke the building of the site, so it left that one out and wrote, "The domutils holes are still open."

We merged it on 27 December and the checks went green. This is where most of us stop. Kata scanned the merged code again. Three packages were gone from the list, and beside the fourth it wrote "Still there".

We asked again for that one. [The second fix](https://github.com/tokdio/docs/pull/14) took more work, and we merged it the same day. The checks passed, a new scan was clean, and only then did the fourth one say Verified too. [The film of that run](/kata/#film) takes under a minute.

To be fair to the factory, it had told the truth about the fourth package. Kata did not catch it in a lie. The point is that the answer would have been "Still there" whatever the report had said.

## What Kata does not see

It would not have caught your contact form. Kata does not find features that only look finished, and it does not notice when a test has been weakened or never runs. It looks for problems a scan can find again, such as a leaked key or a package with a known hole. Verified means that problem is gone and your own checks passed. It does not mean your app is safe, or finished.

For the rest, you need a judge of your own. You can be one without reading any code.

## Four things to do when it says done

1. **Do the thing yourself.** Send the message, then go and find it where it should be kept. A thank-you on the screen is only a drawing until you have.
2. **Ask how many tests ran.** You want a number and the original output, not a summary. Nought out of nought is not a pass.
3. **Ask what was not checked.** A good report has an answer. "Nothing" is a reason to look harder.
4. **Ask whether the tests themselves were changed.** If they were, have a person look at that part before you accept it.

Better still, have the tests run on every change by something other than the agent, such as GitHub. Then the tick does not come from the one who wants it.

## Let someone else say it

Next time, "done" can be where the checking starts.

If you would like a second reader for your code, [Kata's look is free](/kata/) and runs on your own Mac or Linux computer. It will tell you what it found and what it could not check. The fixing opens from the waiting list.
