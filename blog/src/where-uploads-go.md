---
title: "Where do your customers' uploads go?"
description: "You publish a small change, and the photos your customers uploaded last week are gone. Here is why a server's own disk is a bad place to keep anything, where files, sign-ins and the database should live, and how to ask your AI where yours are."
slug: "where-uploads-go"
date: "2027-02-02"
dateDisplay: "2 February 2027"
lastUpdated: "2027-02-02"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["AI-built apps", "hosting", "customer data"]
---

It is Sunday evening. There is a spelling mistake on your pricing page, so you ask your AI to mend it, and you publish. It takes four minutes.

On Monday at eleven a customer writes. She runs a small lettings agency and uses your app to keep photos of each flat. "The photos from last week are only grey boxes. Did I do something wrong?"

You open her account. The flats are all there, with their names, dates and notes. Every photo she added before Sunday evening is a grey box. The two she added this morning are fine.

You look at what changed on Sunday. It was one word on the pricing page.

## You have to ask her for them again

Some of those photos can be taken again. The ones that show how a flat looked on the day a tenant moved in cannot.

You will have to write to her and ask whether she still has the originals. Then you will have to write to everybody else who uploaded something, because this did not happen to her alone. From then on they will keep their own copies, and wonder what they are paying you for.

## A server is a hotel room

Your app runs on a **server**, a computer that belongs to your host. It has a disk of its own, and your app can save a file there as easily as your laptop can.

But your app is a guest on that computer. When you publish, many hosts do not tidy up the old server and put the new version on it. They start a fresh one from your code, send visitors there and throw the old one away. Anything left on the old disk goes with it, the way anything left in a hotel room is gone when the next guest checks in.

It is done on purpose: a fresh server is the same every time, with nothing old lying about to cause trouble. Hosts say so openly. Render's guide, for example, says that without a disk you add yourself, changes to local files [are lost every time the service redeploys or restarts](https://render.com/docs/disks).

A restart can happen without you, for example when the app stops and is started again. The photos were at risk from the moment they were uploaded.

### Why nobody noticed before

On your own computer the same code works perfectly, because your computer is never replaced. Online, the photo appears right after the upload, so your test passes.

The fault shows only after an upload and then a new server. Hardly anybody tests in that order.

## Three things that must not live on the server

Files are what people notice. Two other things are often kept in the same wrong place.

### 1. Files that people upload

Photos and invoices, and also the files your app makes itself, such as reports. They belong in **file storage**, a separate service that does nothing except keep files. You may hear it called a bucket. Your app hands a file over and keeps a note of where it is. The server can be replaced ten times a day and the files do not move.

The note is kept in your database, which explains the grey boxes. The note was still there and the photo was gone.

### 2. The list of who is signed in

When somebody signs in, your app has to remember that. This memory is called a **session**. If it is kept in the server's own files or its short-term memory, it goes when the server goes.

You can recognise this one without help: after every release all your customers are signed out at once. Sessions belong in the database, in a small shared store made for them, or with a service that handles accounts for you.

### 3. The database itself

Most apps use a database that runs as a service of its own, and theirs is not at risk from a release. Some start with a small one, such as SQLite, that is a single file beside the code. It is a good tool, but on a disk that is thrown away, every customer and order goes with it.

If your app starts again as if it were new after a release, look here first.

## The path out

<!-- drawing: uploads-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. List what is on the disk (Whoever writes the code). 2. Copy it before a release (You). 3. Open a file storage (You). 4. Save new files there (Whoever writes the code). 5. Check the change (Your own tests). 6. Send the change live (Your release process). 7. Bring the old files over (Whoever writes the code). 8. Upload, release, look again (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">List what is on the</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">disk</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Copy it before a</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">release</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="550" y="53.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Open a file storage</text><rect x="514" y="136" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Save new files</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#171411" text-anchor="start">there</text><rect x="260" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Check the change</text><rect x="6" y="136" width="200" height="84" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#b5aea8" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">Send the change</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#b5aea8" text-anchor="start">live</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#171411" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Bring the old files</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">over</text><rect x="260" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">8</text><text x="296" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Upload, release,</text><text x="296" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">look again</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><path d="M206 308L252.0 308.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 313.0L260 308L251.0 303.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="294" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="317" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="446" y="376" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="469" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<svg class="phone" viewBox="0 0 340 796" role="img" aria-label="The loop. 1. List what is on the disk (Whoever writes the code). 2. Copy it before a release (You). 3. Open a file storage (You). 4. Save new files there (Whoever writes the code). 5. Check the change (Your own tests). 6. Send the change live (Your release process). 7. Bring the old files over (Whoever writes the code). 8. Upload, release, look again (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">List what is on the disk</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Copy it before a release</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Open a file storage</text><rect x="6" y="274" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#171411" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Save new files there</text><rect x="6" y="364" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Check the change</text><rect x="6" y="454" width="328" height="62" rx="10" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#b5aea8" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#b5aea8" text-anchor="start">Send the change live</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#171411" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Bring the old files over</text><rect x="6" y="634" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="670" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">8</text><text x="42" y="670.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Upload, release, look again</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><path d="M170 606L170.0 626.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 625.0L170 634L175.0 625.0Z" fill="#b5aea8"/><rect x="6" y="718" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="718" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="6" y="744" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="756" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text><rect x="6" y="770" width="15" height="15" rx="4" fill="none" stroke="#57504a" stroke-width="1.5"/><text x="29" y="782" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your release process</text></svg>
<figcaption>From the server's own disk to a place that stays. The copy comes before any release.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Everything the app saves on the server's disk is listed | Your AI, or whoever writes the code |
| 2 | What is on the live disk now is copied to a safe place, before anything is released | You, with your host's help |
| 3 | A file storage is opened, closed to the public | You |
| 4 | The app is changed to save new files there, and to read them from there | Your AI, or whoever writes the code |
| 5 | The change is checked | Your own automated tests |
| 6 | It goes live | Your release process |
| 7 | The copied files are put into the storage, under the names the app expects | Your AI, or whoever writes the code |
| 8 | A file is uploaded, the app is released again, and the file is opened | You |

**Step 2 comes before every release, including the one that brings the repair.** That release also starts a fresh server, and it would throw away the files that are still there. Until you have the copy, publish nothing and do not restart the app. Make the copy once now and once more just before step 6, for the files that were added in between.

How to make the copy depends on the host. Some let you open a window onto the running server, and some do not. If you cannot find it, ask their support: "How do I copy files from the disk of my running service, before I deploy again?"

## Prompt 1: where does everything live?

This one looks and changes nothing.

> **Copy this to your AI**
>
> Read this project and change nothing. Look only in this project's folder and connect to none of my servers. Make a table of everything this app keeps: files that people upload, files the app makes itself, who is signed in, the database, and anything that waits to be done later, such as emails in a queue. For each one tell me in plain words where it is saved, the file and line that decides it, and what happens to it when the server is replaced by a fresh one. Say which host the project is set up for and what that host's own guide says about files saved on its disk, with a link. If the place depends on a setting you cannot see, name the setting and tell me where I can read it. Do not guess. End with the things I would lose if I published now.

If the last line of the answer names something, go to step 2 before you do anything else.

## Prompt 2: move the uploads

Send this when the copy is made and the storage is open.

> **Copy this to your AI**
>
> This app saves uploaded files on the server's own disk, and they are lost when the server is replaced. Change it so that new files go to a file storage service, and so that the app reads them from there. I have opened a storage and it is closed to the public. Keep it closed: a file may be opened only by a signed-in person who is allowed to see it, through a link that stops working after a short time. Read the storage's name and key from settings, tell me the name of each setting and where in my host I enter it, and never ask me to paste a key here. If a setting is missing, the app must refuse the upload with a clear message and must not save to the disk instead. Add a test for an upload, one for opening the file, and one that shows that another customer cannot open it. Propose this as a pull request. Do not deploy, do not restart anything and do not delete any file. If you do not know which storage I use, stop and ask me.

"Closed to the public" deserves its own check. Storage can be set so that anybody with a file's address can open it, which suits a logo and does not suit a tenancy photo. When the change is live, copy the address of a photo and open it the next day in a private window, where you are not signed in. It should be refused.

## Prompt 3: bring the old files over

> **Copy this to your AI**
>
> I have a copy of the files that customers uploaded before we moved to file storage. Write a script that puts them into the storage under the names this app expects. It must first run in a mode that changes nothing and prints how many files it found, how many match a record in the database, which records have no file, and which files have no record. It must never overwrite a file that is already in the storage, never delete anything, and be safe to run twice. Read keys from settings and never ask me to paste one here. Propose it as a pull request with the exact steps for me to run it, first on staging. Do not run it on the live data yourself.

The list of records without a file is the list of customers to write to. Write to them before they write to you.

## When a disk is the right answer

Many hosts let you attach a disk that stays when the server is replaced. For a small app it can be enough, and it may need very little change to your code.

Two things come with it, and Render's guide states both for its own disks. Only the folder you name is kept, so a file saved beside it is still lost. And the disk belongs to one running copy of your app, so you cannot add a second copy when you grow.

## A safe place still needs a second copy

File storage protects your customers' photos from your releases. It does not protect them from a wrong click, or from a script that deletes too much.

Your database probably has backups, but the database holds only the note that says where each file is. Supabase's guide says that its [database backups do not include stored files](https://supabase.com/docs/guides/platform/backups). Ask your storage service whether there is a second copy of the files, and ask your team when somebody last brought one back from it.

## The two-minute test

You can check your own app this afternoon, on staging if you have it.

1. Sign in as an ordinary customer and upload a file.
2. Publish again, without changing anything.
3. Go back to the same window. Are you still signed in?
4. Open the file.

If you have only the live app, get the answer to prompt 1 first, since publishing is what does the damage. Repeat the test whenever you change hosts.

## Your Sunday evening, again

There is a spelling mistake on the pricing page. You ask your AI to mend it, and you publish. It takes four minutes.

The old server is thrown away, as it should be. The photos are in the storage, the sign-ins are in the database, and neither has noticed.

On Monday at eleven the lettings agent adds photos of a new flat. She does not write to you.

## If you would rather hand over the move

Opening the storage and making the copy are yours, because they are behind your own passwords. The changes in the code are work you can give away. We build a software factory called Sindri: it works on a fresh copy of your code and brings back a finished change that has passed your own tests, ready for you to approve.

**[Join the waiting list for early access](/sindri/)**, and tell us what your app would lose if you published now.
