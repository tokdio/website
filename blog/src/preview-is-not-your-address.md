---
title: "It worked in preview. On your own address nobody could sign in"
description: "Your app worked for weeks inside the builder. You connected your own domain, and not one of the people you invited could sign in. Here is what changes with the address, and how to check it before you invite anyone."
slug: "preview-is-not-your-address"
date: "2027-01-28"
dateDisplay: "28 January 2027"
lastUpdated: "2027-01-28"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["AI-built apps", "sign-in", "going live"]
---

It is Wednesday, nine in the evening. You have bought the domain, connected it, and seen your own front page come up under your own name. You send the link to twelve people who said they would try it.

The first reply comes at 9:10. "I press Continue with Google and I get an error page." The second person did get through Google, and landed on a page that says nothing exists there.

You open the app and press the same button. You are in at once, with all your test projects in front of you.

It takes you half an hour to notice the address bar. You are in the builder's preview, where you have been working for a month. On the address you sent out, nobody has ever signed in, and that includes you.

## Twelve people will try once

The people you invited did you a favour, on a weekday evening, and the first thing your product showed them was an error. Two will tell you. The rest will mean to try again and forget.

You also lose the evening to the wrong repair. You tell your AI that sign-in is broken, and it rewrites the sign-in page. The page was fine. Now it is a different page with the same error behind it.

## An address is part of your app

The preview and your own domain can run exactly the same code and still behave differently. The code is one half of a working app. The other half is a set of agreements with outside services, such as Google for sign-in or a payment company for cards. Many of those agreements name an address.

While you built, that address was the preview's. Here are the four places where it matters.

### 1. The list of addresses allowed to sign people in

When somebody presses "Continue with Google", they leave your app. Google asks who they are and then sends them back, carrying a short-lived pass that proves it.

Google will not send that pass just anywhere. If it did, a stranger could put your sign-in button on their own page and collect passes meant for you. So you give Google a list of the exact addresses it may send people back to. The address of return is called a **callback**, or a redirect address, and the list is usually called "redirect URLs".

If your new domain is missing from the list, sign-in stops.

The match is strict. Google's own guide says that [the http or https, the capital letters and the slash at the end "must all match"](https://developers.google.com/identity/protocols/oauth2/web-server). To a list like this, `yourapp.com` and `www.yourapp.com` are two different places.

There are often two lists, and this catches careful people. One is at Google. The other is at the service that keeps your users' accounts, such as Supabase, Firebase or Auth0. Google hands the person to that service, and the service hands them to your app. Each has to know the next address.

Some builders fill in their own list for you when you connect a domain through them. [Lovable's guide](https://docs.lovable.dev/features/authentication-redirect-urls.md) says it does this for apps on its built-in backend. If your accounts live in a service you set up yourself, the list is probably yours to fill.

### 2. The one address used when nothing else fits

The same service usually holds one more setting, the "site URL". It is the address people are sent to when the app did not name one, or named one that is not allowed.

It is also behind many of the links in your emails. If it still holds the preview address, a new customer presses "Confirm my account" and arrives in your workshop, or on a page that opens only on the computer the app was built on. Supabase's guide calls this setting [critical for email confirmations and password resets](https://supabase.com/docs/guides/auth/redirect-urls).

### 3. The settings that belong to each place

Your app reads some of its settings from outside the code: which database to use, which payment account, which key for which service. They are called **environment variables**, and each place where the app runs has its own set.

The preview has had its set for weeks. Your live address may have been given a copy, half a copy or nothing. A missing setting seldom says so on the screen. You see a button that does nothing, or a page that never finishes loading.

A copy is a risk too. If the live app uses the preview's database, your first customers arrive among your test projects. If it uses the payment company's test keys, the checkout smiles and no money moves.

### 4. The lock in the address bar

The "s" in **https** means that what travels between the visitor and your app is sealed. Sign-in services such as Google insist on it for a real address.

A new domain can need a little time before its certificate, the document behind that lock, is ready. Until then the same page may work with "https" and fail with "http", or work without "www" and fail with it. Pick one form as the real one, and have all the others lead to it.

## Why you were the last to know

You were signed in already. Your browser remembered you in the preview, and your account was made there weeks ago. You never walk the path that a new person walks, because you are never new.

So the test that counts is a stranger's: an empty browser, an email address the app has never seen, and the address you are going to send out.

## The path to your own address

<!-- drawing: address-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. List traces of the preview (Whoever writes the code). 2. Allow your own address (You). 3. Fill in the live settings (You). 4. Publish to your address (Your release process). 5. Open a private window (You). 6. Sign up as a stranger (You). 7. Reset the password (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">List traces of the</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">preview</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Allow your own</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">address</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="550" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Fill in the live</text><text x="550" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">settings</text><rect x="514" y="136" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Publish to your</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">address</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="296" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Open a private</text><text x="296" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">window</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Sign up as a</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">stranger</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="313.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Reset the password</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="294" y="376" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="317" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<svg class="phone" viewBox="0 0 340 680" role="img" aria-label="The loop. 1. List traces of the preview (Whoever writes the code). 2. Allow your own address (You). 3. Fill in the live settings (You). 4. Publish to your address (Your release process). 5. Open a private window (You). 6. Sign up as a stranger (You). 7. Reset the password (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">List traces of the preview</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Allow your own address</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Fill in the live settings</text><rect x="6" y="274" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Publish to your address</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Open a private window</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Sign up as a stranger</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Reset the password</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="628" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="6" y="654" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="29" y="666" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<figcaption>From the preview to an address that strangers can use. The last three boxes find what the first four missed.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Every place where the preview's address or settings are used is listed | Your AI, or whoever writes the code |
| 2 | Your own address is added to the sign-in lists, and made the site URL | You, in each service's own settings page |
| 3 | The live app gets its own full set of settings | You, in your host's settings page |
| 4 | The app is published to your own address | Your release process |
| 5 | The address is opened in a private window, where nobody is signed in | You |
| 6 | A new account is made with an email address the app has never seen | You |
| 7 | You sign out, ask for a new password, and follow the link in the email | You |

Steps 2 and 3 are yours because they are done behind your own passwords. They are also why more prompting did not help on Wednesday: your AI cannot see those pages.

## Ten minutes in a private window

A private window is a browser window in which nobody is signed in yet. Open one, type your own address by hand, and go through this list. Watch the address bar the whole way.

- **Sign up with an email address you have not used here.** Does the message come, and does its link open on your own domain?
- **Sign out, then sign in with every button you offer.** Each one is a separate agreement. Google working tells you nothing about Apple.
- **Try the other spellings.** With "www" and without, and with "http" typed in front. All of them should end at the same address with the lock.
- **Ask for a new password.** Your customers will need this in the first week.
- **Do the one thing your app is for**, then close the window, sign in again and see whether it was kept.
- **Repeat the sign-in on a phone.**

If the address bar shows the preview's address at any moment, you have found the fault. Write down which step you were on. Your AI can do far more with that line than with "sign-in is broken".

## Prompt 1: find every trace of the preview

This one only looks. Put your real address where it says so.

> **Copy this to your AI**
>
> My app is moving from its preview address to my own address, yourapp.com. Read this project and change nothing. Look only in this project's folder and connect to none of my servers. Give me three lists in plain words. First, every place in the code that contains a preview address, a localhost address or any other fixed address of the app itself, with the file and what a visitor would notice if it stayed. Second, every setting the app reads from outside the code, by name only, with what stops working if it is missing on the live app; never show me its value. Third, every outside service that has to know the app's address, such as sign-in, payments and email, with the exact address I must enter there. If you cannot tell something from the code, say so and do not guess.

The second list is your work for step 3, and the third is your work for step 2. Copy the addresses letter by letter.

## Prompt 2: let the app ask where it lives

If the first list was not empty, the preview's address is written into the code itself. It belongs in a setting, so that each place has its own.

> **Copy this to your AI**
>
> Some places in this project have the app's own address written into the code. Change them so that the address comes from one setting, which can be different in the preview and on the live app. If the setting is missing, the app must stop at the start with a clear message that names it, and must not fall back to a preview address. Change nothing else: leave the sign-in page and its texts as they are. Do not ask me for a password or a key. Propose this as a pull request, and in its description tell me the name of the setting, the value to enter for each place, and which settings page of my host to enter it on. If you do not know which host I use, stop and ask.

Enter the setting before you publish the change. Then go through the private window once more, from the top.

## Keep the preview for what it is good at

The preview is still the quickest place to see whether a page does what you meant. Whether a stranger can use it on your address is a separate question, and only that address can answer it. Teams keep a third place between the two, a private copy called staging, and [where your code waits](/blog/where-your-code-waits/) explains how to set one up. Staging has an address of its own, so it goes on the same lists.

The check is also worth repeating later. A new sign-in button, a move to another host or a change from "yourapp.com" to "app.yourapp.com" each touches the same agreements.

## Your Wednesday evening, again

The domain is connected at seven. You do not send the link yet. You run the first prompt, and it names two services that need the new address and one setting the live app does not have.

You enter all three. You open a private window and sign up as somebody new. The confirmation link opens the preview, so you correct the site URL, and the second try goes through to the end.

At nine you send the link to twelve people. The first reply comes at 9:10, and it is a question about what your app does.

## Look at the code as well

The lists and settings above are kept outside the code, so they are yours to check. For what is inside it, we make Kata. It reads a copy of your code and shows you what it finds in plain words, such as leaked keys and packages with known holes.

Looking is free. It runs on your own Mac or Linux computer, with no account, and it never runs your code.

**[Check your app with Kata](/kata/)**, before you send the link to the next twelve people.
