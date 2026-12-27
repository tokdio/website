---
title: "The bill you did not expect"
description: "Every answer from an AI, every email and every text message your app sends costs you money, and a stranger can set them off. Here is where the limits go, how to choose the numbers, and four prompts that put them in."
slug: "the-bill-you-did-not-expect"
date: "2027-02-11"
dateDisplay: "11 February 2027"
lastUpdated: "2027-02-11"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["AI-built apps", "costs", "prompts"]
---

It is Monday, 7:40 am, and you are looking at an email from your bank. Your AI provider has charged your card again, for the third time since Saturday.

You open the usage page. The line is flat for two months, and on Saturday at about two in the morning it goes straight up.

You have forty customers. That night one visitor used the "write my description" button on your sign-up page eleven thousand times. They never made an account, because the button works without one. You had left it open so that people could try it.

Nothing broke. Every request got a well-written answer, and you paid for all of them.

## You pay before you find out

The money is gone before you hear about it. Then you have to decide what to do about the button. Switch it off, and your forty customers lose the feature they came for. Leave it on, and you will be looking at that usage page before breakfast every day this week.

And the plan you made for the year had a cost per customer in it. You no longer know whether that number is true.

## Your app spends money every time somebody presses something

Showing a page or saving a form costs you next to nothing. A few things are different, because your app buys them from another company each time. An answer from an AI model is bought by the word, both what goes in and what comes out. A text message is bought one by one, and some countries cost many times more than others. Emails are cheap one at a time and add up by the thousand.

Your app buys these with a **key**: a long password that tells the other company whose account to charge. Whoever can make your app use the key can spend your money. Pressing a button is enough.

There are three ways this goes wrong, and each has its own cure.

### 1. The key is in the page

Your app has two halves. One half runs in your visitor's browser, and everything in it can be read by that visitor, including parts that never show on the screen. The other half runs on a **server**, a computer that only you control.

If the key sits in the browser half, a stranger can copy it and use it from their own computer. No limit in your app will help, because they no longer need your app.

The cure is to keep the key on the server. The browser asks your server, your server asks the provider, and the key never leaves. A key that has already been in the page has to be replaced with a new one, since you cannot know who copied it.

### 2. The button has no count

A key on the server is safe, and the button in front of it is still open. This was the Monday scene.

The cure is a **limit per user**: your server counts how often each person has used the button today, and says no after a number you choose. For that it has to know who is asking, which is why anything that costs you money is best kept behind a sign-in.

Text messages need one more step. Any form that sends a code to a phone number can be misused by people who earn a share of what each message costs. Twilio, which sells such messages, [explains how that works](https://www.twilio.com/docs/verify/preventing-toll-fraud) and advises switching off every country you do not plan to send to.

### 3. The provider was never told when to stop

A mistake in your own code can make the app ask the same question in a circle all night, with no stranger anywhere near it.

The cure is a ceiling at the provider, on the account itself. It works when everything in your app has failed, because it does not depend on your app.

Read that setting slowly, because two different things carry similar names. An **alert** sends you an email when you pass an amount, and the spending goes on. A **hard limit** refuses further requests. OpenAI's guide says that a spend limit there [can monitor spending without stopping requests](https://help.openai.com/en/articles/9186755-managing-your-work-in-the-api-platform-with-projects), and that you turn on "Enforce a hard limit" if you want them to stop. Anthropic lets you [set your own monthly limit](https://platform.claude.com/docs/en/api/rate-limits), and refuses requests once you reach it. Some providers only send alerts. For those, the count in your own app is your ceiling.

## The order to put the limits in

<!-- drawing: bill-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. List what costs money (Whoever writes the code). 2. Set a ceiling at each one (You). 3. Move keys to the server (Whoever writes the code). 4. Count uses per person (Whoever writes the code). 5. Go one past the limit (Your own tests). 6. Try it as a stranger (You). 7. Check the usage page (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">List what costs</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">money</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Set a ceiling at</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">each one</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Move keys to the</text><text x="550" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">server</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Count uses per</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#171411" text-anchor="start">person</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="296" y="173.84" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Go one past the</text><text x="296" y="193.04" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">limit</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Try it as a</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">stranger</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Check the usage</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">page</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="294" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="317" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<svg class="phone" viewBox="0 0 340 680" role="img" aria-label="The loop. 1. List what costs money (Whoever writes the code). 2. Set a ceiling at each one (You). 3. Move keys to the server (Whoever writes the code). 4. Count uses per person (Whoever writes the code). 5. Go one past the limit (Your own tests). 6. Try it as a stranger (You). 7. Check the usage page (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">List what costs money</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Set a ceiling at each one</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Move keys to the server</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Count uses per person</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Go one past the limit</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Try it as a stranger</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Check the usage page</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="628" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="6" y="654" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<figcaption>Seven steps, and the second needs no code. The ceiling holds while the rest is being built.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Everything in the app that costs money per use is written in one list | Your AI or a developer |
| 2 | Each provider on the list gets a ceiling, and an alert below it | You |
| 3 | Any key found in the browser half moves to the server, and you replace it | Your AI writes the change, you make the new key |
| 4 | Each person's uses are counted, and refused after your number | Your AI or a developer |
| 5 | A test goes one past the limit and expects a refusal | Your own automated tests |
| 6 | You try the live button signed out, in a private window | You |
| 7 | You compare the usage page with your number of customers | You, once a month |

## Choosing the numbers

Your AI can build the limits. These four numbers are yours to choose.

**The ceiling at the provider.** Look at your most expensive normal month and allow about three times that. A ceiling too close to normal will shut the feature on a good day.

**The alert.** Put it a little above a normal month, so that you hear of trouble while there is still room under the ceiling.

**The limit per person.** Ask what a keen customer does in a day, and double it. Say an answer costs you two cents and you allow twenty a day. Then one account can cost you at most forty cents a day, whatever it does. That is a cost per customer you can plan with.

**The limit for everybody together.** One person can open many accounts. A total for the whole app per day catches that, and your own mistakes too.

Decide too what a person sees when they reach a limit. "You have used your twenty descriptions for today. You get twenty more tomorrow" is enough.

## Four prompts

These work with any coding AI that can read your repository. Send one at a time, and read the answer before you send the next. The first one only looks.

> **Copy this to your AI**
>
> Read this repository and change nothing. List every place where the app uses a service that charges per use: AI models, email, text messages, maps, file processing. For each one tell me in plain words what sets it off, whether somebody who is not signed in can set it off, whether anything limits how often, and whether its key is used on the server or reaches the browser. Never print a key, only its name and its file. Look only in this project's folder and connect to none of my servers. List what you could not find out, and do not guess. End with the one place where a stranger could cost me the most.

If the list names a key that reaches the browser, send this one next. If not, skip it.

> **Copy this to your AI**
>
> The list you made names a key that reaches the browser. Move every call that uses it to the server, so that the browser asks our server and our server asks the provider. Read the key from a server setting. Tell me the setting's name and where to enter it at my host, and never ask me to paste the key here. If the provider says this kind of key is meant to be public, stop and tell me how to restrict it instead. Afterwards build the app, check whether the key is still in the files sent to the browser, and answer only yes or no, without printing it. Propose this as a pull request, and remind me to make a new key and switch the old one off once it is live.

Then the count.

> **Copy this to your AI**
>
> Add limits to every action in this app that costs me money per use. Before you write anything, ask me three numbers for each: how many a day for one signed-in person, how many a day for the whole app, and the longest input we accept. Require a sign-in for these actions, and if one has to stay open to visitors, stop and tell me the risk first. Count on the server and keep the count in the database, so that a restart or a second server does not reset it. Check and add to the count in one step, before the paid call is made, so that many requests at the same moment cannot slip past. If the count cannot be read, refuse. Set a maximum length for each AI answer. When a limit is reached, show a friendly sentence that says when the person can go on. Add a test that goes one past each limit and expects a refusal with no paid call made. Propose this as a pull request.

The last one makes the setting at the provider easy to find.

> **Copy this to your AI**
>
> Change nothing. For each paid service this app uses, find the provider's current official help page on spending limits and give me the link. Tell me in plain words: is there a limit that refuses further requests, or only an alert by email; where in the account I set it, click by click; and what my customers would see when it is reached. If a provider offers only an alert, say so clearly. If you cannot open the page, stop and say so. Never ask me to paste a key.

## How to see that it works

- **Signed out.** Open your app in a private window and press the button. You should be asked to sign in.
- **Over the limit.** Ask for a test account with a limit of two. Press the button three times. The third should give you your friendly sentence.
- **At the provider.** Open the limits page and read the word beside your number. You want one that says requests are refused or fail.

## What we look for, and what our people do

We build Kata, which reads a copy of your code, runs nothing, and tells you in plain words what it finds. A key left in the code is the first thing on its list. It tells you where the key is and does not show it.

A ceiling at the provider lives in your account, where no reading of code can see it. Capping what an app can spend is work our people do. [The Kata page](/kata/) says how to reach them.

## Your Monday, again

The same visitor finds the same button at two on Saturday morning. It asks them to sign in.

They make an account, and after twenty descriptions the page tells them to come back tomorrow. They use up four more accounts and go to look for an easier button.

On Monday you open the usage page out of habit. Saturday is a little higher than Friday, by about two dollars. Your forty customers noticed nothing, and you have breakfast.

## See what your own app says

Looking is free. It runs on your own Mac or Linux computer, with no account, and it never runs your code.

**[Check your app with Kata](/kata/)**, and set one ceiling at one provider before you close the tab.
