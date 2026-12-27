---
title: "Charged twice"
description: "Your payment company tells your app about every payment in a message, and sometimes it sends the same message twice. Here is how to check who a message is from, how to act on it only once, and how to try it yourself."
slug: "charged-twice"
date: "2027-02-13"
dateDisplay: "13 February 2027"
lastUpdated: "2027-02-13"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["AI-built apps", "payments", "prompts"]
---

It is Sunday evening, and a customer has written with the subject line "Charged twice?".

You run weekend workshops. People pay a deposit when they book, and your app takes the rest from the same card once the deposit has gone through. You open your payment page and look her up. There is one deposit. Under it, a few minutes apart, there are two payments for the rest.

You refund one of them and apologise. Then you ask your AI what happened, and it says the payment code is correct.

You try a booking yourself. One deposit, one payment. It works, as it did every time you tested it.

## The refund is the cheap part

She has her money back in a few days. Until then it is missing from her account, and she did nothing wrong.

She will look at every payment to you a little longer from now on. She may also tell the friend she was going to bring. If she had asked her bank before she asked you, you would be answering the bank.

And you have a question you cannot answer. Was it only her? You begin to scroll through last month's payments, looking for pairs.

## How your app hears about a payment

When a customer types a card number, they usually type it into a form that belongs to your payment company. The money moves there. Your app is not in the room, so somebody has to tell it.

The payment company does that by sending a message to an address in your app. The message says something like "deposit 1042 was paid". This kind of message, sent by one computer to another the moment something happens, is called a **webhook**. Your app has an address that does nothing but wait for them.

When one arrives, your app acts. It confirms the booking, sends the ticket, or takes the rest of the money.

So your app has to be sure of two things each time. Did this message really come from the payment company? And have I already acted on it?

## Is it really from the payment company?

The address in your app is open to the internet. It has to be, or the payment company could not reach it. That means anybody who finds the address can send a message there too, and "deposit 1042 was paid" is easy to write.

An app that believes every message will hand out a ticket to a person who paid nothing.

The usual answer is a **signature**. When you set up the address, the payment company gives you a secret that only the two of you know. It uses that secret to put a seal on each message, worked out from the exact words inside. Your app works out the seal again and compares. If one letter was changed, or the sender did not have the secret, the two do not match and the message is thrown away.

The check is a few lines of code, and the payment companies supply most of it. It is easy to leave out, because the app behaves the same with it and without it, until somebody sends a false message.

## Have I already acted on it?

Now the workshop. Every message in that story was real.

After sending a message, the payment company waits for your app to answer "received". If the answer does not come in time, the company cannot tell whether the message was lost or only the answer. A lost message would mean a customer who paid and got nothing. So it sends the message again, which is the right thing to do. Stripe, for one, keeps trying [for up to three days](https://docs.stripe.com/webhooks) and tells its customers plainly that the same message may arrive more than once.

On that Sunday your app was slow. It got the message and took the rest of the money, and then it needed a moment too long to send the ticket. No answer went back. A few minutes later the same message came again, and your app did what it does with every message. It took the rest of the money.

Your own test never showed this, because on a quiet afternoon the app answers in time.

The cure is a memory. Every message carries its own number. Your app writes that number down in the same step in which it accepts the work, and before it acts on any message it looks for the number in its list. If it is there, the app answers "received" and does nothing else.

One more memory helps. Sometimes two different messages tell you about the same payment. So the booking itself should remember that the rest has been paid, and refuse to be paid again.

## The same press, twice

There is a second way to charge twice. A customer presses Pay, nothing seems to happen, and they press it again. Or your app asks the payment company for the money, loses the connection, and asks again.

Payment companies have an answer for this as well. Your app can put its own number on each request, such as "the rest of booking 1042". If the same number arrives again soon after, the company treats it as the same request and takes no second payment. Developers call that number an [idempotency key](https://docs.stripe.com/api/idempotent_requests). You do not need the word, except to recognise it when your AI uses it.

## Making it safe, in order

<!-- drawing: charged-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. List the payment messages (Whoever writes the code). 2. Check the seal first (Whoever writes the code). 3. Remember each message (Whoever writes the code). 4. Send a fake, then a repeat (Your own tests). 5. Press Resend in test mode (You). 6. Merge (You). 7. Match money and orders (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">List the payment</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">messages</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Check the seal</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">first</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Remember each</text><text x="550" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">message</text><rect x="514" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Send a fake, then a</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">repeat</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="296" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Press Resend in</text><text x="296" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">test mode</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Merge</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Match money and</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">orders</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="253" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="382" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="405" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text></svg>
<svg class="phone" viewBox="0 0 340 680" role="img" aria-label="The loop. 1. List the payment messages (Whoever writes the code). 2. Check the seal first (Whoever writes the code). 3. Remember each message (Whoever writes the code). 4. Send a fake, then a repeat (Your own tests). 5. Press Resend in test mode (You). 6. Merge (You). 7. Match money and orders (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">List the payment messages</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Check the seal first</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Remember each message</text><rect x="6" y="274" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Send a fake, then a repeat</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Press Resend in test mode</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Merge</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Match money and orders</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="6" y="654" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="158" y="654" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="181" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text></svg>
<figcaption>From not knowing to knowing. The last step is yours every week.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Every payment message the app listens to is listed, with what the app does about it | Your AI or a developer |
| 2 | The seal on each message is checked before anything else happens | Your AI or a developer |
| 3 | The number of each message is remembered, and each booking remembers that it is paid | Your AI or a developer |
| 4 | A test sends a false message, and a real one twice | Your own automated tests |
| 5 | You send yourself the same message again in test mode | You |
| 6 | The change is merged, which makes it part of your product | You |
| 7 | Payments and bookings are compared, one against the other | You, once a week |

Step 7 stays with you after the rest is done. A payment with no booking beside it, or a booking with two payments, is something you want to find before your customer writes.

## Try it yourself in ten minutes

You can see how your app behaves today, and you do not need to read code for it. Use your payment company's test mode, where no real money moves, with a copy of your app that is connected to it.

1. Make a booking with one of the test cards from the company's help pages.
2. Find the list of messages it sent to your app. In Stripe this is under Webhooks, in the tab called Event deliveries.
3. Open the message about the payment and press Resend.
4. Look at your app and at the payments. There should still be one booking, one ticket and one payment of each kind.

If a second anything appears, you have found your Sunday evening on a quiet day.

## Three prompts

Send them one at a time. The first changes nothing, and its answer tells you whether you need the others.

> **Copy this to your AI**
>
> Read this repository and change nothing. Find every place where the app receives messages (webhooks) from a payment company, and every place where it asks for a payment or a refund. For each message tell me in plain words: what the app does when it arrives; whether the signature is checked before anything else, on the message exactly as it was received; what happens if the same message arrives twice, also if both arrive at the same moment; and what happens if the app stops halfway. For each request for money tell me whether it would be made twice if the customer pressed the button twice. Never print a key or a secret, only its name. Look only in this project's folder and connect to nothing. List what you could not find out, and do not guess.

> **Copy this to your AI**
>
> Make the payment messages in this app safe to receive. First, check the signature of every message with the payment company's official library, on the unchanged body, and refuse a message that fails. Read the signing secret from a server setting, tell me its name and where to enter it, and never ask me to paste it here. If the setting is missing, refuse all messages and record an error. Second, keep the number of every accepted message in the database with a rule that the same number cannot be stored twice. Store the number and the work to be done in one step, answer the payment company quickly, and do the slow work afterwards in a way that is tried again if it fails. Third, make each order remember what has been paid, so that two different messages about one payment cannot act twice. Add tests: a false message changes nothing, the same message twice acts once, and two copies at the same moment act once. Use test mode only. If this app has no database or no way to do work afterwards, stop and tell me what is missing. Propose this as a pull request.

> **Copy this to your AI**
>
> Make sure no customer of this app can be charged twice for one thing. Give every request for a payment or a refund an idempotency key made from the order and its purpose, so that a second try carries the same key. Before asking for money, check in our own database whether this order is already paid for that purpose. Make the Pay button inactive after the first press, and do not rely on that alone. Add a test that presses twice and expects one payment. Then write me a small report I can run each week that lists payments without an order, orders with more than one payment for the same purpose, and paid orders where the customer got nothing. The report only reads and corrects nothing. Use test mode only, and never ask me for a key. Propose this as a pull request.

When a pull request comes back, ask to see the test for the repeated message fail once with the new memory switched off.

## What our own check looks for

"Check that a payment is real" is on the list of what Kata checks today. Kata is our product. It reads a copy of your code, runs nothing, and tells you what it finds in ordinary words, with what could happen and what to do.

## Your Sunday, again

A customer books a workshop on a busy evening. Your app takes the deposit, then the rest, and is slow to answer. A few minutes later the payment company sends the same message again.

Your app looks for the number in its list and finds it. It answers "received" and does nothing.

She gets one ticket and pays once. When she writes that evening, it is to ask whether she can bring a friend.

## See what your own app says

Looking is free. It runs on your own Mac or Linux computer, with no account, and it never runs your code.

**[Check your app with Kata](/kata/)**, and press Resend once in test mode this week.
