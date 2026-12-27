---
title: "A backup is a copy you have restored"
description: "A backup that lives beside the database goes when the database goes, and one nobody has restored may not come back. Here is where the copy should live, and how to rehearse getting it back in an afternoon."
slug: "a-backup-you-have-restored"
date: "2027-02-18"
dateDisplay: "18 February 2027"
lastUpdated: "2027-02-18"
readingTime: "8 min read"
author: "Prakash Poudel"
tags: ["backups", "AI-built apps", "prompts"]
---

It is Sunday morning and you are tidying up. Your hosting account has two projects in it, "app" and "app-new", and you pay for both every month. You delete the old one.

At twenty to ten a customer writes that they cannot sign in. The old one was the one they were using.

You stay calm, because you have backups. The host makes one every night, and you have seen the green tick beside it. You go to look for the page with the backups on it.

It was a page inside the project you deleted.

## One Sunday, and then a month of small apologies

The first cost is the day itself. Nobody can sign in, and you have nothing to tell them, because you do not know whether the answer is an hour or never.

The second cost comes later. Suppose you find a copy from last Tuesday. Everybody who signed up since then has to sign up again. Every order since Tuesday has to be found in emails and bank statements and typed in by hand. Each of those customers learns, from you, that you lost something of theirs.

Copying a database costs very little. The expensive part is finding out on the day what the copy was worth.

## Three words on a settings page

"Daily backups: on" tells you that a copy is made. It leaves out where the copy is kept, what is missing from it and whether anybody has turned one back into a working app.

### Where the copy lives

A **database** is the program that keeps your customers, orders and messages. It runs on a computer at your host, inside an account that belongs to you. A **backup** is a copy of what was in it at one moment.

The copy can sit at three distances from the original, and each distance survives different days.

| What happens | Copy on the same server | Copy in the same project at the host | Copy in a separate account |
|---|---|---|---|
| The server's disk fails | Lost | Usually fine | Fine |
| Somebody deletes the project | Lost | Often lost | Fine |
| You are locked out of the hosting account | Out of reach | Out of reach | Fine |
| A program with your hosting key deletes too much | Lost | Can be lost | Fine, if that key does not open it |

Many hosts keep their backups in the middle column, and they say so. Supabase, which runs databases for many apps built with AI, [writes on its backup page](https://supabase.com/docs/guides/platform/backups): "When you delete a project, we permanently remove all associated data, including any backups stored in S3." That is a fair rule, since a customer who deletes a project usually wants it gone. It also means the backup and the database share one delete button.

Keep the host's backup. It is the quickest one to use on an ordinary bad day. Then add a second copy that no single button, password or key can remove together with the first.

### What is missing from the copy

A backup of the database holds what is in the database, and an app is more than that.

The photos and invoices your customers upload are usually kept somewhere else, in **file storage**, and the database only remembers their names. The same Supabase page says its database backups leave those files out. Restore only the database and every customer is back, with a broken picture where each invoice should be.

Your **settings** are missing too. These are the values the app reads when it starts, such as the key for your payment company. They live on a page at your host, and if the project goes, that page goes with it. Keep them in your password manager.

### How far back it reaches

Two numbers describe any backup, and you should know both by heart.

The first is how much you can lose. A copy made at three every morning, and a fault at six in the evening, means fifteen hours of orders. For some products that is a nuisance. For a shop on a Saturday it is the best day of the week.

The second is how late you can notice. If the host keeps seven days of copies and a mistake has been quietly emptying one column for ten, every copy you have contains the mistake. A few older ones, say one for each month, cost little and cover that case.

## The rehearsal

Restoring means turning the copy back into a database that an app can use. A first attempt tends to turn something up: a password nobody has, a copy that is empty, a step that only works on one laptop. In a rehearsal each of those costs you ten minutes and a line in a document.

A rehearsal never touches the live database. You restore into a new, empty one beside it.

<!-- drawing: restore-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Note three things (You). 2. Make an empty database (Whoever writes the code). 3. Restore last night's copy (Whoever writes the code). 4. Start a test app on it (Whoever writes the code). 5. Look for your three things (You). 6. Write down the minutes (You). 7. Delete the test copy (Whoever writes the code)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Note three things</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Make an empty</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">database</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Restore last</text><text x="550" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">night's copy</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Start a test app on</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#171411" text-anchor="start">it</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="296" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Look for your three</text><text x="296" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">things</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Write down the</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">minutes</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#171411" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Delete the test</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">copy</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text></svg>
<svg class="phone" viewBox="0 0 340 654" role="img" aria-label="The loop. 1. Note three things (You). 2. Make an empty database (Whoever writes the code). 3. Restore last night's copy (Whoever writes the code). 4. Start a test app on it (Whoever writes the code). 5. Look for your three things (You). 6. Write down the minutes (You). 7. Delete the test copy (Whoever writes the code)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Note three things</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#171411" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Make an empty database</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Restore last night's copy</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Start a test app on it</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Look for your three things</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Write down the minutes</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#171411" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Delete the test copy</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><rect x="6" y="628" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="29" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="70" y="628" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="93" y="640" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text></svg>
<figcaption>A rehearsal, from the copy to an app you can sign in to. The live database is never touched.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Open the live app and note three things you can look for later, such as yesterday's last order | You |
| 2 | A new, empty database is made, away from the live one | Your AI or your developer |
| 3 | Last night's copy is restored into it | Your AI or your developer |
| 4 | A test copy of the app is started on that database, with email and payments switched off | Your AI or your developer |
| 5 | Sign in to the test copy and look for your three things | You |
| 6 | Write down the date, how long it took and what was missing | You |
| 7 | The test copy and its database are deleted | Your AI or your developer |

Do not skip the second half of step 4. The restored database is full of real customers, and an app that wakes up on it may start sending them reminders.

Step 5 is yours because you know the business. A program can report that the restore ended without an error. You can see that yesterday's last order is not there.

The time you write down in step 6 is worth having for its own sake. It is what you will tell customers on the day: "we will be back by noon", from somebody who has done it before.

## Prompts to copy

Send them one at a time and read each answer before the next. They work with any coding AI that can read your repository, which is the folder that holds your code and its history.

### Prompt 1: find out what you have

> **Copy this to your AI**
>
> Read this repository and change nothing. Do not connect to any database or server. Tell me in plain words: which database this app uses and where it is hosted; where files uploaded by users are kept; which other places hold data I could not replace; and whether anything here makes a backup, how often, and where it puts the copy. Then give me a list of what I must look up myself on my host's pages, including how many days of backups my plan keeps and what happens to them if the project is deleted. Say clearly what you could not find out, and do not guess.

### Prompt 2: a second copy, somewhere else

Before this one, open an account for file storage at a company that is not your host, with its own password.

> **Copy this to your AI**
>
> Set up a daily copy of this app's database, and of the files users upload, to a storage account that is separate from my host. Encrypt each copy before it leaves, and tell me how to keep the key that opens it outside both accounts. The key this job uses may add copies and must not be able to delete or overwrite old ones. Have the storage account's own expiry rule remove old copies: daily ones after 30 days, monthly ones after a year. If a copy fails, is empty or is much smaller than the last one, the job must fail and I must get a message. Never store a copy in this repository. Name every secret you need and tell me where to enter it, and never ask me to paste one here. If my host or my plan does not allow part of this, stop and say so. Propose it as a pull request.

### Prompt 3: write down the way back

> **Copy this to your AI**
>
> Write a file called RESTORING.md for a reader who does not code. It explains, as numbered steps, how to restore the newest copy into a new, empty database, how to start a test copy of the app on it with email and payments switched off, how to check that it worked, and how to delete the test copy afterwards. Add a separate section for the real case, when the live database is gone. No step may touch the live database unless it says so in capital letters. Name every password a person will need and where it is kept, without its value. End with an empty table: date, who did it, minutes, what was missing. Propose this as a pull request. If a step cannot be done with what this repository has, say so instead of inventing one.

Then follow that file yourself, with your AI or your developer beside you. Wherever you have to ask a question, the file is missing a line. Add it.

### When to do it again

Put it in your calendar every three months, and after any change of host or database. The next time goes faster, because the file already holds the answers from the last one.

A copy of your customers' data is still your customers' data. Give the storage account to as few people as the live database, and delete old copies when you said you would.

## Your Sunday, again

You are tidying up, and you delete the wrong project. The customer writes at twenty to ten.

You open RESTORING.md. The table at the end has your own name in it, from January, and the word "minutes" with a number beside it. You make a new project and fetch last night's copy from the other account. The settings come out of your password manager.

While it runs you write one message: the app is down, it will be back before lunch, and anything entered since three this morning will need to be entered again. All of it is true, and you know that because you have watched it happen.

Before lunch the customer signs in. Their invoices are there, and they open.

## Look at the other key to your data

Whoever holds the key to your database can empty it, and such a key is sometimes left lying in the code. Kata looks for leaked keys, along with packages that have known holes and unsafe server settings. It reads your code, so whether your backup comes back is still for your rehearsal to show.

Looking is free. It runs on your own Mac or Linux computer, with no account, and it never runs your code. Fixing opens from the waiting list and starts with GitHub.

**[Check your app with Kata](/kata/)**, and put the rehearsal in your calendar while the scan runs.
