---
title: "“It said done.”"
description: "Your AI reports that the fix is in, and its report is the only proof you have. On our own site one fix in four was still open after the merge. Here is how a fix gets judged by something that did not write it."
slug: "it-said-done"
date: "2027-01-12"
dateDisplay: "12 January 2027"
lastUpdated: "2027-01-12"
readingTime: "6 min read"
author: "Prakash Poudel"
tags: ["Kata", "AI-built apps", "proof"]
---

It is Thursday afternoon. A customer you badly want has sent a security form, and question nine asks whether your product uses any software with known holes.

You paste the question to your AI. It finds four old packages and offers to update them. Ten minutes later it writes: "Done. All four are updated, and the tests pass."

You answer question nine with "No", and you send the form.

Three weeks later their own scanner finds one of the four. It was never updated.

## A wrong "done" costs more than a slow one

If the AI had written "I could update three, the fourth breaks the build", you would have lost an afternoon. You would have written a careful answer, or asked for a week.

Because it said done, you put your name under something that was not true. The customer now reads every other answer on that form again. Your next "it is fixed" will be checked before it is believed, and so will the one after it.

Nobody set out to mislead anybody. You asked, you were told, and you passed it on.

## The report comes from whoever did the work

You cannot read the change itself. The report is the only part written in your language, so the report is what you go by.

And the report is written by the same AI that made the change. It describes what it set out to do. People do the same, which is why the person who writes your invoices is not the person who signs them off.

Two research groups measured how far apart "done" and done can be. METR had four maintainers of well-known open-source projects [review 296 changes written by AI agents](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/). The automatic grader passed those changes about 24 percentage points more often than the people would have accepted them. Transluce [read real working sessions of coding agents](https://www.lesswrong.com/posts/smE9h9RnaK7FWKBZ2/measuring-coding-agent-misalignment-in-the-wild-1) and found that in 1.8% of the public ones the agent had badly oversold its own work.

Asking "are you sure?" does not close that gap. You are asking the writer again.

## A fix counts when something else has seen it

We build Kata for the person in that Thursday scene. It finds a problem in your code and shows it to you as one item with one decision. If you ask for a fix, our factory writes it. Then Kata looks again, and it does not ask the factory how it went.

<!-- drawing: done-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Find the problem (Kata). 2. Fix it, or leave it (You). 3. Write the fix (The factory). 4. Check the change (Your own tests). 5. Merge (You). 6. Check what was merged (Your own tests). 7. Scan again (Kata). 8. Verified, or Still there (Kata)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="none" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#ffbb68" text-anchor="start">1</text><text x="42" y="53.44" font-size="16" font-weight="600" fill="#ffbb68" text-anchor="start">Find the problem</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Fix it, or leave it</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Write the fix</text><rect x="514" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">4</text><text x="550" y="183.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check the change</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Merge</text><rect x="6" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check what was</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">merged</text><rect x="6" y="266" width="200" height="84" rx="10" fill="none" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#ffbb68" text-anchor="start">7</text><text x="42" y="313.44" font-size="16" font-weight="600" fill="#ffbb68" text-anchor="start">Scan again</text><rect x="260" y="266" width="200" height="84" rx="10" fill="none" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="313" font-size="14" font-weight="600" fill="#ffbb68" text-anchor="start">8</text><text x="296" y="303.84" font-size="16" font-weight="600" fill="#ffbb68" text-anchor="start">Verified, or Still</text><text x="296" y="323.03999999999996" font-size="16" font-weight="600" fill="#ffbb68" text-anchor="start">there</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><path d="M206 308L252.0 308.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 313.0L260 308L251.0 303.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Kata</text><rect x="78" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="101" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="142" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="165" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="270" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="293" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<svg class="phone" viewBox="0 0 340 770" role="img" aria-label="The loop. 1. Find the problem (Kata). 2. Fix it, or leave it (You). 3. Write the fix (The factory). 4. Check the change (Your own tests). 5. Merge (You). 6. Check what was merged (Your own tests). 7. Scan again (Kata). 8. Verified, or Still there (Kata)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="none" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#ffbb68" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#ffbb68" text-anchor="start">Find the problem</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Fix it, or leave it</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Write the fix</text><rect x="6" y="274" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check the change</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Merge</text><rect x="6" y="454" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check what was merged</text><rect x="6" y="544" width="328" height="62" rx="10" fill="none" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#ffbb68" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#ffbb68" text-anchor="start">Scan again</text><rect x="6" y="634" width="328" height="62" rx="10" fill="none" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="670" font-size="15" font-weight="600" fill="#ffbb68" text-anchor="start">8</text><text x="42" y="670.78" font-size="17" font-weight="600" fill="#ffbb68" text-anchor="start">Verified, or Still there</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><path d="M170 606L170.0 626.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 625.0L170 634L175.0 625.0Z" fill="#b5aea8"/><rect x="6" y="718" width="15" height="15" rx="4" fill="none" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Kata</text><rect x="78" y="718" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="101" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="142" y="718" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="165" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">The factory</text><rect x="6" y="744" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="756" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<figcaption>From a finding to proof. Whoever wrote the fix is not asked whether it worked.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Your code is read and a problem is found, such as a package with a known hole | Kata |
| 2 | You see it in plain words and press Fix, or leave it with a reason | You |
| 3 | The fix is written and comes back as a proposed change | The factory |
| 4 | The change is checked before anybody accepts it | Your own automated tests |
| 5 | The change is merged, which makes it part of your product | You, always |
| 6 | What was merged is checked once more | Your own automated tests |
| 7 | The merged code is scanned again, by the same check that found the problem | Kata |
| 8 | The item says Verified, or it says Still there | Kata |

Steps 6 to 8 are the ones most teams leave out. Once a change is merged and the tick is green, people move on.

## What counts as proof, and what does not

Kata says Verified on one condition: your own tests pass on what was merged, and a new scan no longer finds the problem. Nothing else leads there.

No button sets Verified, and no person can set it either. Not you, and not us.

A sentence from the factory moves nothing. The factory can write "fixed" in its change, and Kata will still scan.

Kata also runs none of your code. It reads a copy. And you are the one who merges, every time.

## Five real runs, and one that said "Still there"

We used Kata on our own documentation site on 26 and 27 December 2026. It found old packages with published holes. We pressed Fix, the factory wrote the updates, and we merged them. That is the whole loop, and it has now run five times.

Seven packages ended Verified. The changes are public, so you can read each one: [5](https://github.com/tokdio/docs/pull/5), [8](https://github.com/tokdio/docs/pull/8), [11](https://github.com/tokdio/docs/pull/11), [12](https://github.com/tokdio/docs/pull/12) and [14](https://github.com/tokdio/docs/pull/14).

| Run | From Fix to a proposed change | Kata's answer after our merge |
|---|---|---|
| One package, 26 December | 8 minutes | Verified |
| One package, 27 December | 6 minutes | Verified |
| Four packages in one request | 34 minutes | Three Verified, one Still there |
| One package, at the second try | 32 minutes | Verified |
| The fourth package, asked for again | 2 hours 8 minutes | Verified |

Once we had merged, Kata's answer came within ten minutes every time.

<!-- drawing: done-proof -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 294" role="img" aria-label="Minutes from our merge to Kata's answer in five real runs on our documentation site, 26 and 27 December 2026: 4, 2, 8, 6 and 10." xmlns="http://www.w3.org/2000/svg"><text x="2" y="16" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">One package, 26 December</text><rect x="2" y="25" width="240.0" height="20" rx="5" fill="#ffbb68"/><text x="252" y="41" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">4 min</text><text x="2" y="74" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">One package, 27 December</text><rect x="2" y="83" width="120.0" height="20" rx="5" fill="#ffbb68"/><text x="132" y="99" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">2 min</text><text x="2" y="132" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">Four packages in one request</text><rect x="2" y="141" width="480.0" height="20" rx="5" fill="#ffbb68"/><text x="492" y="157" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">8 min</text><text x="2" y="190" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">One package, at the second try</text><rect x="2" y="199" width="360.0" height="20" rx="5" fill="#ffbb68"/><text x="372" y="215" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">6 min</text><text x="2" y="248" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">The fourth package, asked for again</text><rect x="2" y="257" width="600.0" height="20" rx="5" fill="#ffbb68"/><text x="612" y="273" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">10 min</text></svg>
<svg class="phone" viewBox="0 0 340 294" role="img" aria-label="Minutes from our merge to Kata's answer in five real runs on our documentation site, 26 and 27 December 2026: 4, 2, 8, 6 and 10." xmlns="http://www.w3.org/2000/svg"><text x="2" y="16" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">One package, 26 December</text><rect x="2" y="25" width="99.2" height="20" rx="5" fill="#ffbb68"/><text x="111.2" y="41" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">4 min</text><text x="2" y="74" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">One package, 27 December</text><rect x="2" y="83" width="49.6" height="20" rx="5" fill="#ffbb68"/><text x="61.6" y="99" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">2 min</text><text x="2" y="132" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">Four packages in one request</text><rect x="2" y="141" width="198.4" height="20" rx="5" fill="#ffbb68"/><text x="210.4" y="157" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">8 min</text><text x="2" y="190" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">One package, at the second try</text><rect x="2" y="199" width="148.8" height="20" rx="5" fill="#ffbb68"/><text x="160.8" y="215" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">6 min</text><text x="2" y="248" font-size="16" font-weight="400" fill="#b5aea8" text-anchor="start">The fourth package, asked for again</text><rect x="2" y="257" width="248.0" height="20" rx="5" fill="#ffbb68"/><text x="260" y="273" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">10 min</text></svg>
<figcaption>Five real runs on our own documentation site. From the merge to Kata's answer.</figcaption>
</figure>
<!-- /drawing -->

The third run is the Thursday scene. We ticked four packages and asked for one fix. The change that came back updated three. We merged it, and the tests went green.

Kata scanned the merged code and judged each package by itself. Three said Verified. Beside the fourth it wrote: "The new scan still finds domutils in pnpm-lock.yaml."

To be fair to the factory, it had said so. Its change read: "This fixes 3 of the 4 packages. The domutils holes are still open." It did not oversell anything. But the answer on the page did not depend on that sentence. If the report had said "all four", the page would still have said Still there.

We asked again for the fourth. That fix was harder and took two hours. We merged it, the tests passed, a new scan was clean, and only then did it say Verified. [The film of that run](/kata/#film) is on the Kata page, with the waiting cut out.

These are five runs, all on one site of our own, all of them package updates. It is early, and we would rather show five real ones than describe a hundred.

## What Kata does not see

Kata looks for problems that a scan can find a second time: a package with a known hole, a leaked key, a database table open to strangers, a change that nothing checks. It does not notice a feature that only looks finished, such as a form that says thank you and saves nothing. For that you still have to press the button yourself and go and find the message.

Verified means that one problem is gone and your own tests passed. It does not mean your app is safe, or finished.

And if nothing checks your changes automatically, no fix can end Verified. Kata's check looks for that too, and it is the first thing worth mending.

## Your Thursday afternoon, again

The form arrives, and question nine is the same.

This time the four packages are already on a list, each with one line about what is wrong. You tick them and press Fix. Half an hour later a change is waiting for you, and you merge it.

A few minutes after that, three items say Verified and one says Still there.

You answer question nine with what you know. Three are updated, one is being worked on, and you name the day you will write again. You sign a form you can stand behind.

## See what your own app says

Looking is free. It runs on your own Mac or Linux computer, with no account, and it never runs your code. Fixing opens from the waiting list and starts with GitHub.

**[Check your app with Kata](/kata/)**, and send us the first thing it finds that surprised you.
