---
title: "Who Spent What: Reading AI Usage by Person, Team and Project"
description: "What a LiteLLM gateway records for each request, where to read it, the five traps that make the numbers lie, and a monthly usage report a team lead can produce."
slug: "litellm-who-spent-what"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "8 min read"
author: "Prakash Poudel"
tags: ["LiteLLM", "AI gateway", "AI spend", "usage reporting", "cost tracking"]
---

Once every consumer has its own key, the gateway can answer the question a team lead keeps getting asked: who spent what? The answer is only as good as your understanding of what the records leave out.

This is the third post in a series on the LiteLLM gateway we run for our own agents and tools. The [previous post](https://www.tokdio.com/blog/litellm-a-key-for-every-person/) covers issuing keys and budgets. This one covers reading the result, including the places where it misleads you.

> **Key Takeaways**
> - For each request the gateway records the model, the key, the team, the token counts and a computed cost.
> - Read it in the admin screens or over the API. Read it with five traps in mind.
> - Subscription and free routes have no real price, so their dollar figures are estimates.
> - Usage that never passes through the gateway never appears. The true total is the gateway's log plus another ledger.

## What does the gateway record for each request?

Our setup notes say the proxy logs "the model, virtual key, team, token counts, and computed cost." Those are the five columns of any usage report. A reference spend-log entry in the LiteLLM documentation also carries:

- the hashed key, and its alias if the key has one
- the team, and the internal user who owns the key
- the model group the caller asked for, and the provider endpoint that served it
- prompt, completion and total tokens
- `spend`, the computed cost in US dollars
- any request tags the caller sent, and an end-user name if the caller passed a `user` field

Cost is computed. LiteLLM multiplies the token counts by a price for the model. That price comes from its built-in model price list, or from a price you set yourself. It is not the amount on a provider's invoice. Keep that in mind for the rest of this post.

We use the key, the model and the tokens. Usage by person is real on our gateway but small: one engineer has a personal key, and it has spent about USD 0.0002 in total. Usage by team is not: we have not run LiteLLM teams, and we have not used request tags or the end-user field. Those are documented, and the dimensions below that depend on them come from the documentation. To get a per-project number, a caller sends a header such as `x-litellm-tags: project-example`, and the tag is stored with each request. Test that on a spare gateway before you lean on it.

## Where do you read it?

There are two ways in: the admin screens and the API.

**The admin screens.** Open the gateway's `/ui` page and sign in. Our notes point to **Usage**, with its **Model Activity** and **Key Activity** views, and to **Logs** for individual requests. These show spend, requests and tokens by model, key and team, and they are the quickest way to see a day's pattern.

**The API.** Two calls from our setup notes, with the host swapped for a placeholder:

```bash
export LLM_ADMIN_KEY=sk-REPLACE_ME      # the master key; admin shell only

xh GET http://litellm.home/spend/logs        "Authorization:Bearer $LLM_ADMIN_KEY"
xh GET http://litellm.home/global/spend/report "Authorization:Bearer $LLM_ADMIN_KEY"
```

Our notes show both calls with no parameters. The current documentation shows more. For dates and individual rows, `/spend/logs` takes `start_date`, `end_date` (both `YYYY-MM-DD`) and `summarize`. The default is summarised data, and `summarize=false` returns one row per request. `/global/spend/report` is documented with `start_date`, `end_date` and `group_by` all required, and the documented `group_by` values include `team` and `customer`. One documentation page also lists `api_key`, and a second says to use `/spend/tags` for per-tag spend.

```bash
xh GET "http://litellm.home/spend/logs?start_date=2026-11-01&end_date=2026-11-30&summarize=false" \
   "Authorization:Bearer $LLM_ADMIN_KEY"

xh GET "http://litellm.home/global/spend/report?start_date=2026-11-01&end_date=2026-11-30&group_by=team" \
   "Authorization:Bearer $LLM_ADMIN_KEY"
```

Other documented reads, which we have not run: `/key/info` (a key's spend this period, total spend, spend by model and the next reset date), `/spend/keys` (keys ordered by spend), `/spend/tags` and `/user/daily/activity` and `/team/daily/activity` (daily breakdowns). Check the field names on one real response before you build anything on them. Our gateway runs v1.110.3 and the documentation describes newer releases.

## Trap 1: a $0.00 may be rounding

A screen that shows `$0.00` does not mean nothing was spent. Our notes say the interface can round a small amount to zero. Before you decide a price is missing, read the stored `spend` field on a few successful requests. A request that costs a fraction of a cent is a real cost, and thousands of them add up. One personal key on our gateway has spent about USD 0.0002 in its lifetime, which any display rounded to cents shows as `$0.00`.

## Trap 2: a subscription or free route has no real price

This trap changes how you read every dollar figure. Three kinds of route on our gateway show it.

**A subscription plan.** Our `qwen-cloud/*` routes draw on a subscription of token credits. The plan has no dollar price per token, so the gateway needs a reference price to compute anything. We set the provider's published rates as reference prices for the two models we use most. These are the per-million-token figures from our notes:

| Route | Uncached input | Cached input | Output |
|---|---:|---:|---:|
| `qwen-cloud/qwen3.8-max` | USD 1.65 | USD 0.206 | USD 4.951 |
| `qwen-cloud/qwen3.8-flash` | USD 0.113 | USD 0.014 | USD 0.382 |

Every dollar figure on those routes is therefore an estimate of what the tokens would cost at list price. The provider's own console measures the actual credit deductions, so reconcile there. Other routes on the same plan have no price override at all.

**A free route.** Our Hetzner inference routes are free while the provider's experiment runs. Tokens are recorded, dollars are zero, and our notes record the consequence: "A dollar budget gives no usage ceiling at that price." You can read volume from the log, but you cannot cap it with a budget.

**Plans that report allowance separately.** Our notes say one provider reports subscription allowance apart from extra usage, and another route uses a coding-plan endpoint. For both, read plan usage from the provider when you reconcile.

The rule: label every dollar figure as priced, estimated or free, and never add the three columns and call the sum a bill.

## Trap 3: failed calls prove nothing about accounting

When we check that a route records spend, a failed request cannot confirm it. A failure may record no tokens at all. It tells you the route was broken, and nothing about whether successful calls get priced. Test accounting with a real successful request, then look for its row. Our notes make the same point about two of our routes: failed calls alone cannot verify their accounting.

A related warning from the same notes: the gateway's liveness check can pass while a route fails. An expired provider key shows up only when a call is made. Verify with an authenticated request that finishes, and then read its usage row.

Streaming has one extra detail. Our notes say a streaming caller can ask for token counts by sending `stream_options: {"include_usage": true}`. For any client that streams, make one streamed request and confirm its row shows token counts.

## Trap 4: prompt bodies are not stored by default

The usage log holds tokens and cost. It does not hold what anyone typed. That is on purpose. A setting named `store_prompts_in_spend_logs` adds the full request and response text to the spend table. We leave it off. Our reasoning, from our notes:

- Every prompt the team sends would sit in a database table that is not encrypted.
- Our gateway database lives on a 55 GB disk, and the table would grow with every request.
- Our notes say the open-source build has no managed retention policy to prune it.

That last point may be out of date. The current documentation lists general settings for pruning old spend logs, such as `maximum_spend_logs_retention_period`, and a way to switch prompt storage off for one key or team through its metadata. We have not tested either, and we cannot say from the documentation whether they are available in the open-source build. Check before you rely on a claim from us or from the documentation.

If you turn prompt storage on, do it deliberately, tell the people whose prompts will be kept, and watch the disk afterwards.

## Trap 5: usage that bypasses the gateway does not appear

This is the biggest one. The gateway records only what passes through it.

We deliberately keep our subscription command-line coding tools off the gateway. They run under a flat-rate subscription login. Pointing them at the gateway takes only two environment variables, and it would work. That is the trap. The override outranks the subscription login, so the tools would quietly leave the plan and start billing per token for work the plan already covers.

The consequence, in our notes' words: the runners' spend never appears in the gateway's log. Our real total is the gateway's spend log plus the cost ledger that our factory writes from the tool's own reported usage. The gap is chosen, not an oversight.

If you do the same, build the second ledger on purpose. Anything else that calls a provider directly with its own key is also invisible to the gateway. And a consumer configured with the master key is attributed but never capped, which is another reason to give each one a key.

## What does a monthly report look like?

A team lead can produce this in about an hour once the keys exist. Choose the month, then do the following.

1. **Pull the month.** Call `/spend/logs` with `start_date`, `end_date` and `summarize=false`. Group the rows by key alias and model, and sum `spend` and the token fields. Documentation field names differ between pages, so look at one real row first. One way to sum, with names as in the documentation's sample row (we have not run this on our gateway):

```bash
xh --print=b GET "http://litellm.home/spend/logs?start_date=2026-11-01&end_date=2026-11-30&summarize=false" \
   "Authorization:Bearer $LLM_ADMIN_KEY" \
 | jq 'group_by(.metadata.user_api_key_alias)
       | map({alias: .[0].metadata.user_api_key_alias,
              usd: (map(.spend) | add),
              tokens: (map(.total_tokens) | add)})'
```

2. **Label the basis.** Mark each line priced, estimated or free, using Trap 2.
3. **Add the other ledger.** Take the subscription tools' own usage report and add its lines under "off the gateway".
4. **Compare with the ceilings.** Call `/key/info` for each key and set spend beside its budget and its next reset date.
5. **Write the notes.** Record anything that failed, and anything that could not be priced.

The table a team lead sends round looks like this. The figures are blank by design.

| Consumer (key alias) | Model | Tokens | Gateway cost (USD) | Basis | Budget (USD) |
|---|---|---:|---:|---|---:|
| example-agent | `qwen-cloud/qwen3.8-flash` | | | estimate | 5 |
| example-agent | `shuri/qwen4` | | | local, no real price | 5 |
| example-factory | `qwen-cloud/qwen3.8-max` | | | estimate | 40 |
| **Gateway subtotal** | | | | | |
| Subscription tools | n/a | | | other ledger | n/a |
| **Total** | | | | | |

Under the table, state the three limits: gateway rows are computed costs, not invoices; free and subscription routes are estimates or zero; and any tool kept off the gateway is in the second ledger only. A reader who knows those three things will not be misled by the total.

## Where to start this week

1. Open the usage screens and find one key you recognise.
2. Run the two API calls with a date range and compare them with the screen.
3. Mark each route priced, estimated or free.
4. List what bypasses the gateway, and where its usage is recorded.
5. Produce one report and ask whether it answers "who spent what?"

Next in the series: [giving the token budget out fairly](https://www.tokdio.com/blog/litellm-sharing-the-token-budget/).

tokdio sets this up for teams: the keys, the reports, and the second ledger that completes the picture. [Tell us the work](https://www.tokdio.com/#tell-us) and we will tell you what it would take.

## Sources

Checked on 2026-12-09 against the LiteLLM documentation at docs.litellm.ai. Our gateway runs `litellm-database` v1.110.3, and the documentation reflects newer releases.

- LiteLLM, "Spend tracking", https://docs.litellm.ai/docs/proxy/cost_tracking
- LiteLLM, "Request tags", https://docs.litellm.ai/docs/proxy/request_tags
- LiteLLM, "Key budgets", https://docs.litellm.ai/docs/proxy/key_budgets
- LiteLLM, "Spend logs deletion", https://docs.litellm.ai/docs/proxy/spend_logs_deletion
- LiteLLM, "UI logs", https://docs.litellm.ai/docs/proxy/ui_logs
- LiteLLM, "Free model budgets", https://docs.litellm.ai/docs/proxy/free_model_budgets
- QwenCloud, "Qwen3.8 Flash pricing", https://docs.qwencloud.com/models/qwen3-8-flash
- QwenCloud, "Qwen3.8 Max pricing", https://docs.qwencloud.com/models/qwen3-8-max
