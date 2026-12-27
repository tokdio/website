---
title: "How does your app keep passwords?"
description: "If your app can tell a customer their password, so can anybody who sees your database. What “hashed” means without the mathematics, two checks you can make yourself, and three prompts for your AI."
slug: "how-your-app-keeps-passwords"
date: "2026-12-28"
dateDisplay: "28 December 2026"
lastUpdated: "2026-12-28"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["AI-built apps", "passwords", "prompts"]
---

It is Monday, twenty to ten. A customer pressed "Forgot password" on your sign-in page, and your app did what you asked it to do in the spring. It sent them an email.

They forward you that email with one line on top: "Why do you know my password?"

You scroll down. There it is, in the middle of a friendly sentence: the password they chose, spelled out, capital letter and all.

You had tested that button yourself. The email arrived, you signed in, and you ticked it off the list.

## The question behind the question

Your customer is not asking about an email. They have just worked out that the password is written down somewhere, and that you can read it.

They probably use the same one elsewhere. So they now have an evening of changing passwords ahead of them, and your name is attached to it. If they work for a company, they may have to tell somebody.

You have a harder problem. You cannot write back "nobody can see it", because you have just seen it.

## A readable password works perfectly

This is why you were never told. When you asked for a sign-in page, your AI needed to compare what a visitor types with what was stored on the day they joined. The shortest way is to store the password as it is and compare the two.

That works. Customers get in, wrong passwords are refused, and every test passes. No error will ever appear, because nothing is broken. You find out from a forwarded email, or from the person who opens your customer table and sees a column of words.

That can be more people than you think. Anyone who helps you with the database can read it. So can anyone who gets hold of a backup, or of the export you once saved to your laptop to count sign-ups.

## What "hashed" means

There is a way to check a password without keeping it.

A **hash** is what is left when a password has been put through a kind of mincer. The same password always gives the same mince, and nobody can turn mince back into the joint. The result looks like a long line of random letters and digits.

When a customer joins, your app minces the password, keeps the result and forgets the original. When they come back, it minces what they type and compares the two results. If they match, the password was right. At no point does the app need to know what the password was.

Two details separate a good hash from a poor one, and you can ask about both by name.

**Salt.** This is a random pinch of extra letters, different for each customer, added before the mincing. Without it, two customers with the same password have the same result, and one guess opens both accounts. With it, their results look nothing alike.

**Slow on purpose.** Nobody can run the mincer backwards, but a thief with a copy of your table can mince millions of likely passwords and look for matches. Good password hashes are built to take a noticeable moment each. Your customer never feels it. The thief does.

The names to listen for are Argon2id, bcrypt and PBKDF2. You will find them in [the password advice of OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), a non-profit that writes down good practice for web software. The same page says that fast hashes such as SHA-256 are not suitable for passwords, and that is the mistake to watch for when somebody tells you "it is hashed, do not worry".

One more word causes confusion. **Encrypted** means locked with a key, and whoever has the key can unlock it. That is right for a bank account number you need to read again. You never need to read a password again, so a hash is the better fit.

## Why a ready-made sign-in is the calm choice

You can have your AI write all this. You can also use a sign-in service: a ready-made part, run by a company that does little else, which keeps the passwords and tells your app who has signed in.

We would take the service, for a plain reason. A sign-in is much more than a password box. It is also the reset email whose link stops working after an hour, the limit on wrong guesses, the second step with a phone, and the change of email address. Each is a small piece of work, and each has a way of going wrong that you will not notice while trying it yourself.

You may already have one. Many app builders and database hosts include a sign-in, and the only question is whether your app uses it. Supabase, for example, [says in its guide](https://supabase.com/docs/guides/auth/password-security): "Only hashed passwords are stored."

It has a price. There may be a monthly bill, and your list of customers now depends on somebody else. So before you choose, ask how you would take that list with you if you left, and whether the hashes come along. If they do, nobody has to choose a new password on the day you move.

## The path from readable to hashed

Your customers need not notice this repair. A readable password can be hashed where it lies, and the person signs in tomorrow with the one they already know.

<!-- drawing: password-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. See how they are kept (You). 2. Propose the change (Whoever writes the code). 3. Check the sign-in (Your own tests). 4. Try it on staging (You). 5. Merge (You). 6. Goes live, all hashed (Your release process). 7. Clear the old copies (You). 8. Look once more (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">See how they are</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">kept</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="296" y="53.44" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Propose the change</text><rect x="514" y="6" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check the sign-in</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">4</text><text x="550" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Try it on staging</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Merge</text><rect x="6" y="136" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Goes live, all</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">hashed</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Clear the old</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">copies</text><rect x="260" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">8</text><text x="296" y="313.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Look once more</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><path d="M206 308L252.0 308.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 313.0L260 308L251.0 303.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="294" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="317" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="446" y="376" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="469" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<svg class="phone" viewBox="0 0 340 796" role="img" aria-label="The loop. 1. See how they are kept (You). 2. Propose the change (Whoever writes the code). 3. Check the sign-in (Your own tests). 4. Try it on staging (You). 5. Merge (You). 6. Goes live, all hashed (Your release process). 7. Clear the old copies (You). 8. Look once more (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">See how they are kept</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Propose the change</text><rect x="6" y="184" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check the sign-in</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Try it on staging</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Merge</text><rect x="6" y="454" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Goes live, all hashed</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Clear the old copies</text><rect x="6" y="634" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="670" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">8</text><text x="42" y="670.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Look once more</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><path d="M170 606L170.0 626.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 625.0L170 634L175.0 625.0Z" fill="#b5aea8"/><rect x="6" y="718" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="718" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="6" y="744" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="756" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="6" y="770" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="29" y="782" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<figcaption>From readable to hashed. Your customers keep the password they have.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | You find out how passwords are kept today | You, with prompt 1 |
| 2 | The change is written and proposed as a pull request | Your AI, a developer or a factory |
| 3 | Sign-up, sign-in and reset are checked | Your own automated tests |
| 4 | You sign in on staging, the copy of your app with made-up data, with an old account and a new one | You |
| 5 | You merge the change, which makes it part of your product | You |
| 6 | The new version goes out, and the stored passwords are hashed | Your release process |
| 7 | The old copies are cleared: the readable column, exports, log files, old backups | You, with prompt 3 |
| 8 | You make the two checks below once more | You |

Step 7 is the one that gets forgotten. The app is mended at step 6, and the readable list is still sitting in last month's backup and in a file called `users-final.csv`.

## Two checks you can make today

**Press your own "Forgot password".** Use an account of yours. A link to choose a new password is what you want to see. If the email contains your password, the app keeps it in a form it can read. If it contains a new password that the app made up, that is a weaker sign: it proves nothing about storage, and a link is still better.

**Join twice with one password.** Do this on staging if you have it, and otherwise look only at the two rows you make. Create two test accounts with the same invented password, such as `purple-ladder-42`. Then open the table of users in your database's own viewer and look at the two rows.

- You can read `purple-ladder-42`: the passwords are readable.
- You see two long lines that are exactly the same: they are hashed without a salt.
- You see two long lines that differ, starting with something like `$2b$` or `$argon2id$`: this is what you want.
- There is no password column at all: a sign-in service probably keeps them. Ask which one.

## Three prompts to copy

Send them one at a time and read each answer before the next. None of them needs a real password, so refuse if your AI asks for one.

### Prompt 1: find out

> **Copy this to your AI**
>
> Read this repository and change nothing. Tell me in plain words how customers' passwords are kept. Is there a sign-in service, and which one? If the app keeps passwords itself, name the file and the line where a password is stored, and say whether it is readable, encrypted, or hashed, with which method, and whether each has its own salt. Then list every other place a password could end up: log files, emails the app sends, error reports, exports, test data. Do not open the live database and do not print any password you come across, only the file and line. List what you could not find out, and do not guess.

### Prompt 2: mend it

Use this one if prompt 1 says that your app keeps passwords in a readable form or with a fast hash.

> **Copy this to your AI**
>
> Our app must stop keeping passwords in a form anybody can read. First compare two ways for this project, in ten lines: moving to the sign-in service our host already offers, and hashing them ourselves with a maintained library that uses Argon2id or bcrypt. Say what each means for customers who already have an account. Then stop and wait for my choice. After I choose, propose it as a pull request. Existing customers must be able to sign in with the password they have; if that is not possible, stop and tell me why. The reset email must contain a link that works once and expires, never a password. Add tests for joining, signing in, a wrong password and a reset. Explain how the stored passwords are changed on the live database, how we go back if it fails halfway, and when the readable column is removed. Do not touch the live database yourself.

### Prompt 3: clear the old copies

> **Copy this to your AI**
>
> Our passwords are now hashed. Read this repository and make me a checklist, without changing anything yet, of every place where an old, readable password may still lie: old columns and tables, log files, the error tool, sent emails, exports, seed and test files, the history of this repository, and backups. For each one say who can look, how to remove it, and what I lose if I do. Mark the ones you cannot see from here, so that I can check them by hand. Then propose a pull request only for what stops the app writing a password to a log or an email.

If readable passwords were seen by somebody who should not have seen them, a hash does not undo that. Those customers need to be told and to choose a new one, and it is worth asking a lawyer what else you owe them.

## What we see in other people's code

We tried draft rules for new checks on 96 repositories, nearly all of them other people's public code. We ran none of it.

The rule for readable passwords spoke up three times, and it was right three times.

## Your Monday, again

At twenty to ten a customer presses "Forgot password". An email arrives with a link. They choose a new password and they are in, and they do not write to you.

In the afternoon a prospect sends a form with the question "How are passwords stored?" You know the answer, and it fits on one line: hashed with bcrypt, each with its own salt, and nobody here can read them.

## See what else your app is keeping

Passwords are one thing an app can keep in the wrong place. Keys are another, and Kata looks for those, along with packages that have known holes and unsafe server settings. Looking is free. It runs on your own Mac or Linux computer, with no account, and it never runs your code.

**[Check your app with Kata](/kata/)**, and send us the first thing it finds that surprised you.
