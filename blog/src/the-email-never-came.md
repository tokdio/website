---
title: "The email never came"
description: "People sign up, wait for the message that lets them in, and never get it. Yours always arrived. Here is why sign-up and password emails go missing, the three records that keep them out of spam, and the prompts to set it right."
slug: "the-email-never-came"
date: "2026-12-28"
dateDisplay: "28 December 2026"
lastUpdated: "2026-12-28"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["AI-built apps", "email", "going live"]
---

It is Monday, half past eight. You post your app in a group where people have been asking for exactly this. By ten, nineteen of them have signed up.

You open the list of users and look along the row. Every one of the nineteen says "waiting for confirmation".

At 10:20 somebody writes under your post: "Signed up, no email. Is this thing still running?"

You sign up again yourself, to be sure. The message is in your inbox within seconds. So you reply: "Works for me, please check your spam folder."

It was not in their spam folder. It was never sent.

## The keenest people are the ones you lose

Somebody who signs up in the first hour wanted what you made. They filled in the form, went to their inbox and waited, and your product's first act was silence.

Few of them will write to you. They will not come back tomorrow to see whether it works now, because they have no way of knowing that it does. And you cannot write to say sorry, because your messages do not leave.

The same silence waits for your existing customers. The one who forgot their password on the day of a deadline is shut out until somebody notices.

## Three places where a message can stop

An email from your app goes through several hands. Your app asks for a message to be sent. A sending service takes the request and sends it. The other person's mail provider, such as Gmail or Outlook, decides whether to accept it, and whether it goes to the inbox or to spam. Then the person opens it and presses the link.

"The email never came" can mean a stop at any of these, and each has a different repair. So the first question is always the same: **was it sent?**

### 1. It was never sent

When your app was built, it needed some way to send a message, so that sign-up could be tried. Most tools hand you a **test sender** for this: a small shared mail service with tight limits, made for you and your team.

Supabase, which many AI-built apps use for accounts, says plainly what its own is for. Its guide says that the built-in sender [is not meant for production use](https://supabase.com/docs/guides/auth/auth-smtp). It refuses addresses that are not part of the project's team, and it is currently set to 2 messages per hour. The same guide says that a larger plan does not raise that limit.

Now read Monday morning again. You are on the team, so your message came. Nineteen strangers are not on it, so theirs did not. Nothing was broken, and testing by yourself could never have shown it.

### 2. It was sent, and nobody trusted it

Anybody can write any name on the back of an envelope. Email began the same way: a message could claim to come from any address at all. So mail providers now look for proof that the sender is who they claim to be.

The proof is three short lines of text that you publish beside your domain's other settings, at the company where you bought or manage the domain. That list of settings is called **DNS**. Anybody may read it, and only you can change it.

- **SPF** lists the services that are allowed to send mail for your domain.
- **DKIM** lets the receiver check a seal on each message, which shows that your domain stands behind it and that nobody altered it on the way.
- **DMARC** tells the receiver what to do with a message in your name that fails those two checks, and where to send you reports about it.

Google's guide for senders asks everybody who writes to Gmail accounts to [set up SPF or DKIM](https://support.google.com/a/answer/81126?hl=en), and asks for all three from those who send in bulk. Set up all three from the start.

These records are about a domain, so you need a **sender address of your own**, such as `hello@yourapp.com`. An app that sends as somebody's personal Gmail address is claiming a domain that belongs to Google, and the same guide warns against exactly that.

A domain that is a week old also has no history. Some of your first messages may land in spam with everything set correctly. Send only what people asked for, and let the numbers grow slowly.

### 3. It arrived, and the link led nowhere

The message came and the person pressed the button. The page that opened was your builder's preview, or an error. That is a fault in an address rather than in the mail: the service that keeps your accounts still holds the preview's address. Look for a setting called "site URL" and put your own address there.

## The path to an email that arrives

<!-- drawing: email-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. List every email it sends (Whoever writes the code). 2. Open a sending account (You). 3. Add the three records (You). 4. Switch to the new sender (Whoever writes the code). 5. Send the change live (Your release process). 6. Sign up as a stranger (You). 7. Read the sending log (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">List every email it</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">sends</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Open a sending</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">account</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="550" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Add the three</text><text x="550" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">records</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Switch to the new</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#171411" text-anchor="start">sender</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">5</text><text x="296" y="173.84" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Send the change</text><text x="296" y="193.04" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">live</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Sign up as a</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">stranger</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Read the sending</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">log</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="294" y="376" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="317" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<svg class="phone" viewBox="0 0 340 680" role="img" aria-label="The loop. 1. List every email it sends (Whoever writes the code). 2. Open a sending account (You). 3. Add the three records (You). 4. Switch to the new sender (Whoever writes the code). 5. Send the change live (Your release process). 6. Sign up as a stranger (You). 7. Read the sending log (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">List every email it sends</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Open a sending account</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Add the three records</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Switch to the new sender</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Send the change live</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Sign up as a stranger</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Read the sending log</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="628" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="6" y="654" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="29" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<figcaption>From a test sender to one of your own. The last two boxes are the proof.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Every message the app sends is listed, with the sender it uses today | Your AI, or whoever writes the code |
| 2 | An account is opened at a sending service, with your own domain in it | You |
| 3 | The records it gives you are added to your domain's settings | You |
| 4 | The app is switched to the new sender and your own address | Your AI, or whoever writes the code |
| 5 | The change goes live | Your release process |
| 6 | An account is made with an address that has nothing to do with you | You |
| 7 | The service's log is opened, to see what became of that message | You |

A sending service is a company whose whole job is to deliver messages for other people's apps. Your AI can name several that suit what you built. Choose one that shows you a log of every message, because step 7 depends on it.

When you add your domain there, the service gives you the text for its records and usually a page that says whether they are in place. DMARC may be left to you, and the first prompt below asks for it. If you already get mail at your domain, take care with SPF. A domain has one SPF record, so a new service is added to the line that is there. A second line breaks both.

## Prompt 1: which emails do I send, and how?

This one looks and changes nothing.

> **Copy this to your AI**
>
> Read this project and change nothing. Look only in this project's folder, connect to none of my servers and send no email. List every email this app sends or asks another service to send: sign-up confirmation, password reset, invitations, receipts and anything else. For each one tell me in plain words what sets it off, which service sends it, which sender address it uses, and what the person sees on the screen if sending fails. Tell me whether any of them goes through a test or built-in sender, and what that sender's published limits are, with a link to the page that says so. Then list the SPF, DKIM and DMARC records my domain will need, and mark the ones only my sending service can give me. If something is set in a dashboard you cannot see, say which page I should open. Do not guess.

The last lines matter most here. Sign-up emails are often set in a dashboard, and an AI that reads only the code can tell you with confidence about a sender that is not in use.

## Prompt 2: switch to a sender of my own

Do steps 2 and 3 first. Then send this.

> **Copy this to your AI**
>
> I have an account at a sending service and my domain is confirmed there. Change this project so that every email it sends goes through that service, from one sender address that is kept in a setting. Read the service's key from a setting too. Tell me the name of each setting and where in my host I enter it, and never ask me to paste a key here. If sign-up and password emails are set in the dashboard of my accounts service and not in this code, do not build a second way of sending them: give me the exact steps for that dashboard. The staging copy must send no email to real people. If sending fails, record the error without the person's password or link, and do not tell the person that a message is on its way. Send no test emails yourself. Propose this as a pull request. If you do not know which service I chose, stop and ask me.

## Prompt 3: help the person who is waiting

Even a good setup loses a message now and then. This is about what the person sees while they wait.

> **Copy this to your AI**
>
> Improve what a person sees after they sign up or ask for a new password. The page must show the address we wrote to, name the sender so that they can search for it, mention the spam folder, let them correct a mistyped address, and offer to send the message again after a short wait. Limit how often one address and one visitor can ask, so that nobody can use the button to flood a stranger. On the password page, show the same text whether or not the address has an account. Add a test for sending again and one for the limit. Change nothing else, and propose this as a pull request. If the service that handles my accounts already limits this, tell me and use its limit.

## Test it with somebody else's inbox

Your own address is the worst one to test with. It is on the team, and your mail provider has seen this sender many times.

- **Use three addresses at three providers.** One Gmail, one Outlook and one at a company. Borrow them from friends who have never used the app.
- **Look at where it landed**, and not only whether it came. Spam counts as a failure.
- **Ask for the original.** In Gmail on a computer, open the message, press the three dots and choose "Show original". Look for SPF, DKIM and DMARC. You want the word "pass" beside each.
- **Ask for a new password as well.** It can be a different message with a different sender.
- **Find the message in the log.** The service should say that it was delivered. If the message is not in the log at all, your app never asked for it.

Before a day when you expect a crowd, look at the limits once more. There can be one at the sending service and another at the service that keeps your accounts. Supabase, for example, starts you at [30 messages per hour](https://supabase.com/docs/guides/auth/auth-smtp) after you connect a sender of your own in its dashboard, until you change the setting.

And open the log once a week. When an email fails, the person it was meant for may be the only one who knows.

## Your Monday morning, again

You post in the group at half past eight. The sender is your own, the three records say "pass", and on Friday you raised the hourly limit.

By ten, nineteen people have signed up and seventeen are in. You open the log for the other two. One mistyped the address, and the page has already offered to correct it. The other message was delivered to a company inbox and has not been opened yet.

At 10:20 somebody writes under your post. They want to know whether they can invite a colleague.

## If you would rather hand over the change

The account and the records are yours to set up, because they are tied to your name and your domain. The changes in the code are work you can give away. We build a software factory called Sindri: you describe the job, and it brings back a finished change that has passed your own tests, ready for you to approve.

**[Join the waiting list for early access](/sindri/)**, and tell us which problem you want solved first.
