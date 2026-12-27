---
title: "The buyer asked five things"
description: "A bigger customer sends a security form, and five of its questions decide how the rest is read. What each one is really asking, where the answer is kept, and how to answer truthfully in a day."
slug: "the-buyer-asked-five-things"
date: "2027-02-23"
dateDisplay: "23 February 2027"
lastUpdated: "2027-02-23"
readingTime: "8 min read"
author: "Prakash Poudel"
tags: ["security questionnaire", "selling", "prompts"]
---

It is Tuesday, and the largest customer you have ever spoken to says yes. There is one formality. Their security team has a form, and they would like it back by Friday.

The form is a spreadsheet with 140 rows. You fill in the company name and the address, and then you scroll.

*List third-party components with known vulnerabilities. Describe your backup and restore procedure. In which countries is our data stored?*

You type "Yes, we take security very seriously" into row 31. You look at it for a while, and you delete it.

## The form is slower than the sale

Your contact has already said yes to their own boss. Every day the form is with you, they have to explain why nothing has started.

Guessing is the quick way through it, and the expensive one. The form is often attached to the contract, so a hopeful "yes" becomes something you promised. When their own check finds otherwise a few weeks later, the other 139 rows are read again.

Then the next large customer sends a form of their own, and you begin again at row 1.

## 140 rows, five questions

A person at the other end has to decide one thing: if we put our data into this product, what could go wrong, and would these people know? Most of the rows are the same few questions in different clothes.

The people who buy whole companies ask much the same. saas.group, which buys software businesses, [writes about code made with AI](https://saas.group/blog/you-vibe-coded-your-saas-heres-what-an-acquirer-will-actually-ask-you/): "we're not looking for perfection, we're looking for clarity."

So an answer has three parts: what is true today, how you know, and what is still open with a date beside it. The second part is the one that gets you believed.

### 1. Do you use anything with known holes?

Your app is built from **packages**, which are parts other people wrote and gave away. A small app can contain hundreds, because packages bring packages of their own. When somebody finds a hole in one it is published with a number, so that everyone can update.

The question is whether you look, how often, and how long you take. A program can compare your list of packages with the published holes in a few minutes.

Nobody at the other end expects the list to be empty for ever, since new holes are published all the time. They want to see a date on your last look, and a reason beside anything you left.

### 2. Are you allowed to use everything in it?

Every package comes with a **licence**, the text that says what you may do with it. Most of the common ones ask only that you keep the author's name in place. A few ask that if you pass on a product containing the package, you publish your own code as well. Some of those also count a product people use over the internet. A buyer who wants your code to stay private cares a great deal about these.

A package with no licence is a question of its own. GitHub's guide to licences [says](https://choosealicense.com/no-permission/) this "generally means you have no permission from the creators of the software to use, modify, or share the software". It is easy to read a missing licence as "free for all".

The answer they want is a list: each licence, and how many packages use it. If one of the strict ones is on it, ask a lawyer what it means for your product before you write anything in the box.

### 3. Who can get in?

This is about people, and no scan can answer it. They want to know who can open the live database, the hosting account and the code, and what happens on the day somebody leaves.

Go through the accounts one at a time and write down the names. You will probably find the freelancer from last spring. Remove what is no longer needed, switch on the second step at sign-in, the code from a phone, and then write the list as it now stands.

"Two people, by name, each with their own sign-in, reviewed on this date" is a strong answer from a small company.

### 4. If you lost it all, could you get it back?

They ask for a backup procedure. What reassures them is a date on which somebody restored one, and how long it took.

If you have never done it, the rehearsal fits in an afternoon. [This post walks you through it](/blog/a-backup-you-have-restored/).

### 5. Where does our data live?

You know your host. Now follow one of their customers through your app. The name goes into the database. The receipt goes through an email service. The error tool may record who was signed in when something broke, and the AI feature sends text to the company that runs the model.

Each of those is a **subprocessor**, the form's word for another company that handles their data on your behalf. The answer is a table with the company, what it receives, and the country. The countries are on each service's own settings page, and a guess here is the one most easily caught.

## The path from form to answer

<!-- drawing: form-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Sort rows by question (You). 2. List packages, licences (Whoever writes the code). 3. List who gets the data (Whoever writes the code). 4. Add the names and dates (You). 5. Mend what cannot wait (Whoever writes the code). 6. Check each change (Your own tests). 7. Answer, date it, send it (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Sort rows by</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">question</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">List packages,</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">licences</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">List who gets the</text><text x="550" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">data</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Add the names and</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">dates</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">5</text><text x="296" y="173.84" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Mend what cannot</text><text x="296" y="193.04" font-size="16" font-weight="600" fill="#171411" text-anchor="start">wait</text><rect x="6" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">6</text><text x="42" y="183.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check each change</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Answer, date it,</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">send it</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="294" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="317" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<svg class="phone" viewBox="0 0 340 680" role="img" aria-label="The loop. 1. Sort rows by question (You). 2. List packages, licences (Whoever writes the code). 3. List who gets the data (Whoever writes the code). 4. Add the names and dates (You). 5. Mend what cannot wait (Whoever writes the code). 6. Check each change (Your own tests). 7. Answer, date it, send it (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Sort rows by question</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">List packages, licences</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">List who gets the data</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Add the names and dates</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#171411" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Mend what cannot wait</text><rect x="6" y="454" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check each change</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Answer, date it, send it</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="6" y="654" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<figcaption>From a form to answers you can show. The first four boxes fit in one day.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Read every row once and mark which of the five questions it belongs to | You |
| 2 | The packages, their holes and their licences are listed from the code | Your AI, or a scanner |
| 3 | The services that receive customer data are listed from the code | Your AI |
| 4 | Names, countries and the restore date are filled in from your accounts | You |
| 5 | What cannot wait is mended, one proposed change at a time | Your AI or your developer |
| 6 | Each change is checked before you merge it | Your own automated tests |
| 7 | The answers are written with a date and what is open, and sent | You |

Do steps 1 to 4 on the first day. You will know by the evening whether Friday is possible, and if it is not, a message on Wednesday with a new date reads far better than one on Friday night.

## Four boxes, answered both ways

| The tempting answer | The answer you can stand behind |
|---|---|
| "No known vulnerabilities." | "Checked on [date] with [tool]. Two found. One is updated. The other is used only when we build the product, and it will be updated by [date]." |
| "Yes, daily backups." | "Daily, in a separate account, kept for 30 days. Last restored on [date] by [name], in [minutes]." |
| "Access is strictly controlled." | "[Number] people can open the live data. Each has their own sign-in with a second step. List reviewed on [date]." |
| "We are working on certification." | "We hold no certificate today. Here is what we do instead, and who to ask about it." |

The right-hand answers are longer, and some admit something. They also leave the reader with nothing to ask, which is what gets a form closed.

Leave a box at "No" when it is no. Add what you do instead, or the day it will change. A few honest gaps make the rest of the page easier to believe.

## Prompts to copy

Send them one at a time. The first two change nothing.

### Prompt 1: packages and licences

> **Copy this to your AI**
>
> Read this repository and change nothing. Use the audit command of the package manager this project already has. Give me two lists. First, every package with a published hole: its name, our version, how serious it is, the version that repairs it, and whether it runs in the live app or only while the app is built. Second, every licence among our packages, how many packages use it, and by name every package whose licence may oblige us to publish our own code, and every package with no licence. Write the date and the exact commands you used, so that somebody else can repeat this. If a command is missing or fails, say so and stop. Do not fill gaps from memory.

### Prompt 2: where their data goes

> **Copy this to your AI**
>
> Read this repository and change nothing. Connect to nothing. List every outside service this app sends data to, with the file where it happens: database, file storage, email, payments, error reporting, visitor statistics, AI models and anything else you find. For each one, say which personal details of a customer can reach it, including through logs and error messages. Leave a column called "Country" empty and tell me on which page of that service I can look it up. Never print the value of a key. Say what you could not tell from the code.

### Prompt 3: a page you can send next time

Give it the results of the first two, and the names, dates and countries you looked up yourself.

> **Copy this to your AI**
>
> Write a file called SECURITY-ANSWERS.md with five sections: packages, licences, access, backups, where data lives. Use only the facts I give you below. In each section write what is true today, how we know it and on what date, and what is still open and by when. Where I gave you no fact, write "OPEN" and do not write a sentence that sounds like an answer. Use no words like "robust" or "industry standard". Keep people's names out of the file and refer to roles. Propose this as a pull request to our private repository. My facts are:

Read it as the person at the other end would, and take out anything you could not show them if they asked. The next form starts from this file, and most of its rows will be answered before you open it.

## What our own checks show

For the first question we use Kata, our own product, on our own documentation site. On 26 and 27 December 2026 it found old packages with published holes. We pressed Fix, our factory wrote the updates and we merged them. Seven packages ended Verified, and the changes are public: [5](https://github.com/tokdio/docs/pull/5), [8](https://github.com/tokdio/docs/pull/8), [11](https://github.com/tokdio/docs/pull/11), [12](https://github.com/tokdio/docs/pull/12) and [14](https://github.com/tokdio/docs/pull/14).

Verified means that our own tests passed on what was merged and that a new scan no longer finds the problem. That is a sentence you can put in a box, because somebody else can repeat it.

For the second, we tried a draft check for licences that forbid closed code. It found nothing in 67 repositories. Your list may well turn out to be dull, and a dull list with a date on it is a very good answer.

## Your Tuesday, again

The yes arrives, and the form behind it.

You open your own page of answers. The packages were checked last week and the restore has a date from January. One service is new since then, so you look up its country and add a line.

You copy, you adjust, and in four places you write what is open and when it will be closed. The form goes back on Wednesday afternoon.

On Thursday their security team replies with one question. It is about something you had marked as open, and they would like to know if the date still holds. It does.

## Answer the first question today

Looking is free. Kata finds packages with known holes, leaked keys and unsafe server settings, and it tells you in plain words, the worst first. It runs on your own Mac or Linux computer, with no account, and it never runs your code. Fixing opens from the waiting list and starts with GitHub.

**[Check your app with Kata](/kata/)**, and send us the row of the form you could not answer.
