---
title: "“Please delete my data”"
description: "A customer asks you to delete everything you hold about them. How to find every place where one person lives in your app, a first written procedure, and three prompts that turn it into a button."
slug: "delete-my-data"
date: "2027-02-09"
dateDisplay: "9 February 2027"
lastUpdated: "2027-02-09"
readingTime: "7 min read"
author: "Prakash Poudel"
tags: ["AI-built apps", "customer data", "prompts"]
---

It is Thursday, just after lunch. A customer who left in the autumn writes three lines. Please delete all my data. Please confirm when it is done.

You open the admin page, find their name and press Delete. The name disappears. You write back: "All done, everything is gone."

On the first of the month your app sends its newsletter. It greets them by their first name.

They reply within the hour, and this time it is one line.

## What the second email costs

You told them that everything was gone, and you believed it. Now your word is in question, and you have to look again with somebody waiting. You ask your AI, and it finds their name in four more places. You wonder whether there is a fifth.

Sooner or later a larger customer asks the same question on a form, before they buy: how do you delete a person's data on request? "I press Delete and hope" does not fit in the box.

## Where one person lives in an app

When a customer joins, you see one thing: an account. Your app sees many. Every part that has a job to do keeps its own note of that person.

Think of moving out of a flat. You can hand back the key in a minute. Your name is still on the letterbox, at the bank and with the dentist.

There are five kinds of place to look.

**Tables.** Your database is a set of tables, like sheets in a workbook. One holds accounts. Others hold orders, messages, bookings and comments, and each row carries a number that points back to the account. Removing the account does not remove those rows unless somebody arranged that it should.

**Files.** Profile pictures, uploaded documents and generated invoices usually lie outside the database, in a file store. The database holds only the address of each file. Delete the row and the file stays, and now nothing points to it, so nobody will find it by accident.

**Emails and other services.** Your newsletter tool has its own list. So have your payment provider, your help desk, your visitor statistics and the company behind your AI feature. Your app sent the data there, and your Delete button does not reach them.

**Logs.** A log is the diary your app keeps so that faults can be traced. It often holds email addresses, and sometimes whole messages.

**Backups.** A backup is a copy of everything on a certain day. Your customer is in every one made while they were with you.

## Hidden is not deleted

Many apps never delete anything. The Delete button writes "deleted" beside the row, and every page is told to skip rows with that mark. Developers call it a **soft delete**. It is a sensible habit, because it lets you undo a mistake.

It also means that the person is still there in full, and whatever forgets to look at the mark will find them. A newsletter job, for instance.

Soft delete is a fine first step if a second one follows: after a set number of days, the marked rows are really removed. Ask whether yours has the second step.

## Some things you should keep

"Delete everything" is seldom exactly right. You may have to keep invoices for the tax office for some years. An order that is still being delivered needs an address. A comment in a shared project belongs partly to the people who answered it.

So there are three answers for each place, and you choose one per kind of data, once, in advance.

- **Delete it.** Profile, picture, messages, preferences.
- **Keep it, and say why.** Invoices, with the reason and the date they go.
- **Keep it without the person.** A comment by "former member", an order that still counts in your sales total. The name, email and address are gone, and nothing left in the row leads back to them.

The customer should hear about the second group from you. "We deleted your account and your messages. We keep two invoices until 2033 because tax law asks us to" is a good answer.

The law has a say as well. Where European data protection law applies, [you have, as a rule, one month](https://gdpr-info.eu/art-12-gdpr/) from the request to tell the person what you did about it. Other countries have rules of their own. This post teaches where the data lives and is not legal advice, so have a lawyer check your list of what to keep.

## The path, once for you and once for each request

The first four steps you do one time. The last four you repeat whenever somebody asks.

<!-- drawing: delete-loop -->
<figure class="drawing">
<svg class="wide" viewBox="0 0 720 402" role="img" aria-label="The loop. 1. Map where data lives (Whoever writes the code). 2. Choose what must stay (You). 3. Build copy and delete (Whoever writes the code). 4. Try a made-up person (Your own tests). 5. Check who is asking (You). 6. Send a copy, or delete (You). 7. Clear outside services (You). 8. Search again, then answer (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Map where data</text><text x="42" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">lives</text><rect x="260" y="6" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="53" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="296" y="43.839999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Choose what must</text><text x="296" y="63.03999999999999" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">stay</text><rect x="514" y="6" width="200" height="84" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="528" y="53" font-size="14" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="550" y="43.839999999999996" font-size="16" font-weight="600" fill="#171411" text-anchor="start">Build copy and</text><text x="550" y="63.03999999999999" font-size="16" font-weight="600" fill="#171411" text-anchor="start">delete</text><rect x="514" y="136" width="200" height="84" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="528" y="183" font-size="14" font-weight="600" fill="#ffffff" text-anchor="start">4</text><text x="550" y="173.84" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">Try a made-up</text><text x="550" y="193.04" font-size="16" font-weight="600" fill="#ffffff" text-anchor="start">person</text><rect x="260" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="296" y="183.44" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Check who is asking</text><rect x="6" y="136" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="183" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="173.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Send a copy, or</text><text x="42" y="193.04" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">delete</text><rect x="6" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Clear outside</text><text x="42" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">services</text><rect x="260" y="266" width="200" height="84" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="274" y="313" font-size="14" font-weight="600" fill="#251b14" text-anchor="start">8</text><text x="296" y="303.84" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">Search again, then</text><text x="296" y="323.03999999999996" font-size="16" font-weight="600" fill="#251b14" text-anchor="start">answer</text><path d="M206 48L252.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 53.0L260 48L251.0 43.0Z" fill="#b5aea8"/><path d="M460 48L506.0 48.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M505.0 53.0L514 48L505.0 43.0Z" fill="#b5aea8"/><path d="M614 90L614.0 128.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M609.0 127.0L614 136L619.0 127.0Z" fill="#b5aea8"/><path d="M514 178L468.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M469.0 173.0L460 178L469.0 183.0Z" fill="#b5aea8"/><path d="M260 178L214.0 178.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M215.0 173.0L206 178L215.0 183.0Z" fill="#b5aea8"/><path d="M106 220L106.0 258.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M101.0 257.0L106 266L111.0 257.0Z" fill="#b5aea8"/><path d="M206 308L252.0 308.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M251.0 313.0L260 308L251.0 303.0Z" fill="#b5aea8"/><rect x="6" y="376" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="376" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="294" y="376" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="317" y="388" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<svg class="phone" viewBox="0 0 340 770" role="img" aria-label="The loop. 1. Map where data lives (Whoever writes the code). 2. Choose what must stay (You). 3. Build copy and delete (Whoever writes the code). 4. Try a made-up person (Your own tests). 5. Check who is asking (You). 6. Send a copy, or delete (You). 7. Clear outside services (You). 8. Search again, then answer (You)." xmlns="http://www.w3.org/2000/svg"><rect x="6" y="4" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="40" font-size="15" font-weight="600" fill="#171411" text-anchor="start">1</text><text x="42" y="40.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Map where data lives</text><rect x="6" y="94" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="130" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">2</text><text x="42" y="130.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Choose what must stay</text><rect x="6" y="184" width="328" height="62" rx="10" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="20" y="220" font-size="15" font-weight="600" fill="#171411" text-anchor="start">3</text><text x="42" y="220.78" font-size="17" font-weight="600" fill="#171411" text-anchor="start">Build copy and delete</text><rect x="6" y="274" width="328" height="62" rx="10" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="20" y="310" font-size="15" font-weight="600" fill="#ffffff" text-anchor="start">4</text><text x="42" y="310.78" font-size="17" font-weight="600" fill="#ffffff" text-anchor="start">Try a made-up person</text><rect x="6" y="364" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="400" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">5</text><text x="42" y="400.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Check who is asking</text><rect x="6" y="454" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="490" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">6</text><text x="42" y="490.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Send a copy, or delete</text><rect x="6" y="544" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="580" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">7</text><text x="42" y="580.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Clear outside services</text><rect x="6" y="634" width="328" height="62" rx="10" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="20" y="670" font-size="15" font-weight="600" fill="#251b14" text-anchor="start">8</text><text x="42" y="670.78" font-size="17" font-weight="600" fill="#251b14" text-anchor="start">Search again, then answer</text><path d="M170 66L170.0 86.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 85.0L170 94L175.0 85.0Z" fill="#b5aea8"/><path d="M170 156L170.0 176.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 175.0L170 184L175.0 175.0Z" fill="#b5aea8"/><path d="M170 246L170.0 266.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 265.0L170 274L175.0 265.0Z" fill="#b5aea8"/><path d="M170 336L170.0 356.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 355.0L170 364L175.0 355.0Z" fill="#b5aea8"/><path d="M170 426L170.0 446.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 445.0L170 454L175.0 445.0Z" fill="#b5aea8"/><path d="M170 516L170.0 536.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 535.0L170 544L175.0 535.0Z" fill="#b5aea8"/><path d="M170 606L170.0 626.0" stroke="#b5aea8" stroke-width="2" fill="none"/><path d="M165.0 625.0L170 634L175.0 625.0Z" fill="#b5aea8"/><rect x="6" y="718" width="15" height="15" rx="4" fill="#ffbb68" stroke="#ffbb68" stroke-width="1.5"/><text x="29" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Whoever writes the code</text><rect x="230" y="718" width="15" height="15" rx="4" fill="#f6f0e5" stroke="#f6f0e5" stroke-width="1.5"/><text x="253" y="730" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">You</text><rect x="6" y="744" width="15" height="15" rx="4" fill="none" stroke="#ffffff" stroke-width="1.5"/><text x="29" y="756" font-size="15" font-weight="400" fill="#b5aea8" text-anchor="start">Your own tests</text></svg>
<figcaption>The first four steps you do once. The last four you repeat for each request.</figcaption>
</figure>
<!-- /drawing -->

| Step | What happens | Who does it |
|---|---|---|
| 1 | Every place that holds a person is written on one page | Your AI, a developer or a factory, with prompt 1 |
| 2 | You choose for each place: delete, keep, or keep without the person | You |
| 3 | One action is built that hands over a person's data, and one that deletes it | Your AI, a developer or a factory |
| 4 | Both are tried on a made-up person | Your own automated tests |
| 5 | A request comes in. You note the date and make sure it comes from the account's owner | You |
| 6 | You send them their copy, or you delete | You |
| 7 | You remove them from the outside services on your page | You |
| 8 | You search for them again, and then you answer | You |

Step 5 matters more than it looks. A stranger who can get an account deleted, or can have its data sent to them, by writing a polite email has found a way in. Ask the person to make the request while signed in, or to press a link you send to the address on the account. The sender's name on an email is easy to fake.

Step 8 is the one that was missing on Thursday. Search for the email address, the name and the account number, in the app and in each service. Then write "it is done".

## What to do about backups

You cannot easily take one person out of a backup, and a backup you have edited is one you can no longer trust.

The usual answer has two parts. Backups are thrown away after a fixed time, say 30 days, so that the person leaves with the last of them. And you keep a short list of deleted account numbers, with no names, outside the backups. If you ever have to restore one, you run that list again before customers come back in. Otherwise the restore brings everybody back.

Tell the customer this too, in one sentence with the number of days.

## A first procedure to write down

Copy this, change the parts in brackets, and keep it where your team can find it.

1. Requests go to [address]. Whoever reads one writes down the date and what was asked: a copy, a deletion, or both.
2. We answer the same day: we have your request, and you will hear from us by [date].
3. We check that it comes from the account's owner by [asking them to sign in and confirm].
4. If they asked for a copy, we send it first, as a link that needs their sign-in and stops working after [7 days].
5. We press Delete in [place], and remove them from [newsletter tool, help desk, statistics, others on our page].
6. We search for the email address, the name and the account number in every place on our page.
7. We tell them what is gone, what we keep, why and until when, and when the last backup goes.
8. We note the date it was finished. The note holds the account number and no name.

[Name] owns this list. When we add a new service, it goes on the page the same day.

## Three prompts to copy

### Prompt 1: the map

> **Copy this to your AI**
>
> Read this repository and change nothing. Make me a map of every place where this app stores or sends something about one customer: database tables, uploaded and generated files, log files, error reports, emails, caches, search indexes, and every outside service. Make a table: the place, what it holds about a person, how it is linked to their account, what happens to it today when an account is deleted, and how long it is kept. Say whether our delete button removes the data or only hides it. Do not open the live database and do not print any customer's data. Mark every place you suspect and cannot see from here, so that I can check it by hand.

Read the table with your bank statement beside you. Every service you pay for is a place to ask about.

### Prompt 2: a copy of their data

> **Copy this to your AI**
>
> Using the map we made, build an action that collects everything we hold about one customer into one download that a person can read, with their files included. Only the signed-in customer, or an administrator acting for them, may start it, and every use is recorded. The link works only for that customer and expires after seven days. It must not contain anything about another person, any password, or any internal key; where a shared item names somebody else, leave the other person out and tell me. Add a test with two made-up customers that proves neither can get the other's data. Propose this as a pull request.

### Prompt 3: the deletion

> **Copy this to your AI**
>
> Using the map we made and the choices I give you for each place (delete, keep, or keep without the person), build an action that deletes one customer. If I have not given a choice for a place, stop and ask me. First it shows what will be deleted and what will stay, as counts, and waits for a confirmation. It must never remove another customer's data; tell me about every place where deleting one row would take others with it. If it fails halfway, it can be run again safely. It records the account number and the date, and no name. List the outside services it cannot reach, so that I can do those by hand. Add a test that creates a made-up customer with something in every place, deletes them, and then searches every place and finds nothing except what we chose to keep. Do not run it on the live database. Propose this as a pull request.

Try it on staging first, the copy of your app with made-up data, and read the counts before you confirm. A deletion that works too well is worse than one that misses a row.

## Your Thursday, again

The same three lines arrive after lunch. You open the page with the procedure on it.

You answer at once that you have the request. They sign in and confirm. You press the button and read the counts: one profile, one picture, 41 messages to go, two invoices to stay. You confirm, take them off the newsletter list and close their help desk record. Then you search for their address, and only the two invoices come back.

You write: your account, your picture and your messages are gone. We keep two invoices, and here is why and until when. The last backup that has you in it goes in 30 days.

They write back "thank you, that was easy", and on the first of the month they hear nothing at all.

## If you would rather hand over the building

The map and the choices are yours. The two actions are a clear, bounded job, and that is what our software factory is for. You describe it, and it brings back a finished change, tested by your own tests. You can put anything that touches customer records on the list of areas where [the change always waits for a person](/blog/how-sindri-works/).

**[Join the waiting list for early access](/sindri/)**, and tell us how many places your first map found.
