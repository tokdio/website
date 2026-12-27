---
title: "A thousand sign-ups by morning"
description: "Overnight your app gained a thousand accounts and no customers. Three gates that stop robots from joining, what each one costs the real people who want in, and the prompts to set them up."
slug: "a-thousand-sign-ups-by-morning"
date: "2027-02-06"
dateDisplay: "6 February 2027"
lastUpdated: "2027-02-06"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["AI-built apps", "sign-up", "prompts"]
---

On Tuesday evening your app has 212 accounts. You know the number because you look at it before bed.

On Wednesday morning it has 1,240. For about a minute you are very happy. You wonder who wrote about you.

Then you open the list. The names are strings of letters. The addresses follow a pattern. They arrived every few seconds between two and five in the morning, and not one of them has done anything since.

At nine a real customer writes. She asked for a new password an hour ago and the email has not come.

## What a thousand strangers cost you

You have lost your best number. How many people joined, and how many came back? Both answers are now mostly robots, and you had promised that chart to somebody on Friday.

You may be paying for them. If a new account comes with free credits, a trial or a few questions to an AI model, a thousand accounts is a thousand helpings.

And your email suffers. Your app wrote to a thousand addresses in one night. Some do not exist, and some belong to people who never heard of you and marked the message as junk. The services that sort mail remember that, and your customer's email waits in the same queue or lands in her spam folder.

## Why anyone would bother with your app

It is rarely about you. There are programs that look for sign-up forms all day and fill them in.

Some want whatever a new account gets for free. Some want a place to post links. Some use your form to send mail: they type in a stranger's address, and your app writes to that stranger on their behalf.

A person opens your page, types and presses the button. The button sends a small message to your **server**, the computer that does the work behind the page. A robot does not need the page. Many send that same message directly, as fast as your server will answer.

So a robot can walk past anything that lives only on the page, such as a greyed-out button or a rule that says "one try at a time". A defence counts when the server applies it.

Your AI built what you asked for, which was a form that lets people in. It lets everybody in, very efficiently.

## Three gates, and what each asks of a real person

Every gate stops some robots and costs some customers. Put the cheap gates first and the annoying one last.

### Gate 1: confirm the email

A new account can do nothing until the person opens a link sent to the address they gave. A robot that made up a thousand addresses never sees the links.

**What it costs.** Your customer has to leave your app at the moment they were most interested in it. Some do not come back, some mistyped, and some find the email in spam next week. Keep the message short, send it at once, and show a page that says which address you wrote to, with a way to correct it.

**The trap.** The gate works only as well as your email does. Supabase, a common home for AI-built apps, [limits its built-in sender to 2 emails per hour](https://supabase.com/docs/guides/auth/rate-limits) on every plan. Switch the gate on with that sender, and the third real customer in an hour gets no link. Connect a proper email service first.

### Gate 2: a limit on tries

The server counts how often the same visitor knocks, and after a certain number it says "try again in a few minutes". This is called a **rate limit**.

A person signs up once. A robot does it every few seconds, for hours. So you want two numbers: a generous one for any five minutes, and a ceiling for the whole day. The second is the one that ends the flood, because thirty tries every five minutes still make a thousand by morning.

You want one on every form that a stranger can reach: joining, signing in, "forgot password" and "send the email again". The same limit that stops a thousand sign-ups also stops somebody guessing passwords all night.

**What it costs.** The server recognises a visitor mostly by the address of their internet connection, and people share those. An office, a school or a café can look like one very busy person. If you run a workshop where thirty people join in the same five minutes, a tight limit will embarrass you in front of all thirty.

**The trap.** For sign-in, slow down after wrong guesses, and do not lock the account. If five wrong passwords lock an account for a day, anyone who knows your customer's email can lock them out.

### Gate 3: a question only people answer

You have met these: tick the box, pick out the traffic lights. The usual name is a **CAPTCHA**. Many now work without a puzzle. They look at how the browser behaves and only ask when they are unsure.

**What it costs.** This is the gate your customers notice. A puzzle is a chore for everybody and a wall for some, especially people who cannot see it well. You are also adding another company's code to your sign-up page, which belongs in your privacy text. So pick the kind that is invisible most of the time, and add it after the other two.

**The trap.** The check has two halves. The page collects a proof that a person was there, and your server asks the CAPTCHA service whether that proof is real. It is easy to build the first half, see the little box appear, and stop there.

| Gate | What it stops well | What it asks of a real customer |
|---|---|---|
| Confirm the email | Made-up addresses | A trip to their inbox |
| A limit on tries | Floods and password guessing | Nothing, unless many share one connection |
| A question for people | Robots with real inboxes and many connections | A pause, sometimes a puzzle |

None of the three stops a patient person who makes ten accounts by hand. For that, look at what you give away: let the free credits start after the email is confirmed, and put a ceiling on what one new account can spend.

## The path, in the right order

<!-- drawing: signup-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Count an ordinary day (You). 2. Confirm every email (You). 3. Limit the tries (Whoever writes the code). 4. Add the human check (Whoever writes the code). 5. Check who gets in (Your own tests). 6. Join as a stranger (You). 7. Goes live (Your release process). 8. Count again in a week (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Count an ordinary</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">day</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Confirm every email</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Limit the tries</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="183.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Add the human check</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check who gets in</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Join as a stranger</text><rect x="6" y="266" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">7</text><text x="42" y="313.44" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Goes live</text><rect x="260" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">8</text><text x="296" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Count again in a</text><text x="296" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">week</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><path d="M206 308L252.0 308.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 313.0L260 308L251.0 303.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="294" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="317" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="446" y="376" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="469" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<svg class="phone" viewBox="0 0 340 796" role="img" aria-label="The loop. 1. Count an ordinary day (You). 2. Confirm every email (You). 3. Limit the tries (Whoever writes the code). 4. Add the human check (Whoever writes the code). 5. Check who gets in (Your own tests). 6. Join as a stranger (You). 7. Goes live (Your release process). 8. Count again in a week (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Count an ordinary day</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Confirm every email</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Limit the tries</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Add the human check</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check who gets in</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Join as a stranger</text><rect x="6" y="544" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Goes live</text><rect x="6" y="634" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="670" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">8</text><text x="42" y="670.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Count again in a week</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><path d="M170 606L170.0 626.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 625.0L170 634L175.0 625.0Z" fill="#b5aea8"/><rect x="6" y="718" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="718" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="6" y="744" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="756" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="6" y="770" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="29" y="782" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<figcaption>Three gates, the cheapest first. You count before and after, so you see whom they turn away.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | You write down how many people join on an ordinary day | You |
| 2 | You connect a proper email service and switch on email confirmation | You, in the settings of your sign-in service |
| 3 | A limit on tries is added to every open form | Your AI, a developer or a factory |
| 4 | The question for people is added, with its check on the server | Your AI, a developer or a factory |
| 5 | Joining, signing in and being refused are checked | Your own automated tests |
| 6 | You join as a stranger on staging, the copy of your app that customers never see | You |
| 7 | The new version goes out | Your release process |
| 8 | A week later you compare the numbers with step 1 | You |

Step 1 is there for step 8. If sign-ups fall from twelve a day to seven after the gates go in, you are turning people away, and without the first number you would never know.

If the flood is over after step 3, gate 3 can wait until you need it.

## What you can check today

**Join your own app with an address that does not exist.** Use a private window. If you are inside and can use the product, gate 1 is open.

**Join again with your own address and time the email.** Look in the spam folder too. If it takes longer than you would wait yourself, mend that before anything else.

**Type a wrong password ten times on your own account.** If the tenth answer looks exactly like the first, nobody is counting.

## Three prompts to copy

### Prompt 1: find out

> **Copy this to your AI**
>
> Read this repository and change nothing. List every form or address in my app that a visitor can use without being signed in: joining, signing in, forgot password, sending an email again, contact forms, and anything that calls a paid service. For each one tell me in plain words: is there a limit on tries, where is it set and what is the number; must the email be confirmed before the account can do anything; is there a CAPTCHA, and does our server check the answer or only the page. Tell me which of these are settings in my sign-in service that you cannot see from here, and where I find them. Do not guess.

### Prompt 2: the limit on tries

> **Copy this to your AI**
>
> Add a limit on tries to every form in my app that a stranger can use. Use what our sign-in service or framework already offers before writing anything new, and tell me which you used. The limit must be applied on the server. Use two numbers: one that lets thirty people in one office join within five minutes, and a ceiling for the whole day. Explain both to me. For signing in, slow down after repeated wrong passwords and never lock an account completely. Limit how often we send email to the same address. A person who meets the limit sees a kind message that says when to try again. Keep all the numbers in one place. Add a test that goes over the limit and is refused, and one ordinary sign-up that is not. If the app runs in several copies and the count is not shared between them, stop and tell me. Propose this as a pull request.

### Prompt 3: the question for people

> **Copy this to your AI**
>
> Add a CAPTCHA to joining and to forgot password, using one our sign-in service supports, in the mode that shows a puzzle as seldom as possible. The server must check each answer with the CAPTCHA service and refuse the request when the answer is missing, wrong or used before. Add a test that sends the sign-up request directly, without the page, and is refused. Tell me how it works for somebody who uses a keyboard or a screen reader, what happens to sign-ups if the CAPTCHA service is down, and what I should add to my privacy text. Name each secret and tell me where to enter it in my host's settings; never ask me to paste one here. Propose this as a pull request.

## The thousand you already have

Do not delete them in one go. Among them is the customer who joined at 3 am because she lives somewhere else.

Ask your AI for a list of accounts that joined that night, never confirmed their email and never did anything, and ask it to change nothing. Read down it yourself. Then have those accounts switched off, wait two weeks, and delete them when nobody has written.

Take them out of your chart today, though.

## Your Wednesday, again

On Wednesday morning your app has 219 accounts, seven more than last night.

Between two and five something knocked on the sign-up form every few seconds. It soon met the ceiling for the day and was turned away until morning. The few accounts it made were never confirmed, so they are not in your count.

The customer who asked for a new password had her link in ten seconds. And when you look at the seven, you can see what each of them did next.

## If you would rather hand it over

A limit on tries and a check on the server are small, clear jobs. We build a software factory called Sindri that takes a job like that and brings back a finished change, tested by your own tests, for you to approve. [How the factory works](/blog/how-sindri-works/) says what stays with you.

**[Join the waiting list for early access](/sindri/)**, and tell us what your sign-up form let in.
