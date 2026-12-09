---
title: "Giving the Token Budget Out Fairly"
description: "How to decide who gets how much AI spend: a budget per consumer, model allowlists as a second control, rate limits where dollars mean nothing, and what to do when someone runs out."
slug: "litellm-sharing-the-token-budget"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "9 min read"
author: "Prakash Poudel"
tags: ["LiteLLM", "AI gateway", "AI budgets", "rate limits", "AI cost control"]
---

Creating a key with a budget takes one request. Deciding the figure is harder. Give too little and an agent stops halfway through useful work. Give too much and one runaway loop spends money that should have lasted the month.

This is the fourth post in our series on the LiteLLM gateway we run for our own agents and tools. [Post 2](https://www.tokdio.com/blog/litellm-a-key-for-every-person/) covers the mechanics of creating keys, and [post 3](https://www.tokdio.com/blog/litellm-who-spent-what/) covers reading the usage they record. This one is about judgment: how to split the budget, and what happens to the consumer who runs out.

> **Key Takeaways**
> - Give each consumer its own ceiling, people as well as agents. The sum of all ceilings is the most you can lose in a period, so add them up.
> - A model allowlist limits what a key can reach. It does not limit how much. Use both.
> - On a free route a dollar budget never trips. Use request and token rate limits there instead.
> - Decide in advance who may raise a limit, and keep the shared fallback key under a budget too.

## What does "fair" mean for a token budget?

Fair does not mean equal. It means three things:

1. **No consumer can spend another's share.** A loop in one agent should stop that agent, not every agent.
2. **Each consumer has enough for its normal work.** A limit that trips every week teaches people to ask for the master key.
3. **The total is a number you chose.** If every ceiling were hit in the same period, you should already know what the bill would be.

The first is the reason to have a gateway at all. The second you learn from usage data. The third is arithmetic.

## Our allocation, as a worked example

Here are the agent and tool keys from our gateway's documentation. Every budget is in US dollars over a 30-day period.

| Alias | Budget per 30 days | Models it may call | Consumed by |
|---|---|---|---|
| `factory-engineering` | 40 USD | QwenCloud models | Our engineering software factory |
| `factory-product` | 5 USD | QwenCloud models | The product factory |
| `factory-growth` | 5 USD | QwenCloud models | The growth factory |
| `potts` | 5 USD | 22 Qwen Cloud routes | An agent home; key installed, inference still on its existing route |
| `friday` | 5 USD | 22 Qwen Cloud routes | An agent home; key installed, inference still on its existing route |
| `friday-pi` | 5 USD | 22 Qwen Cloud routes | A dedicated coding-tool profile on that same machine |
| `hermes-ops` | 5 USD | 22 Qwen Cloud routes | The operations agent and its maintenance jobs |
| `hermes-fleet` | 50 USD | QwenCloud models | Shared credential kept for rollback |

Four things here are worth copying.

**A small default, and one exception.** Six of the eight keys get 5 USD. One, the engineering factory, gets 40 USD. Start every new consumer on the small default and raise it from evidence, not from a guess about how busy it will be.

**The total is known, for these keys.** Add the column: 120 USD per 30 days if every key hit its ceiling, 70 USD on the dedicated keys and 50 USD on the shared one. If that number makes you uncomfortable, lower the ceilings now, not after the bill.

**Keys can be issued before they are used.** Two agent homes already have their key installed while their inference still uses its old route. Switching them is a configuration change, not a key-minting session mid-cutover.

**One consumer, one key, even on the same machine.** The coding tool on one machine has its own `friday-pi` key instead of sharing the agent's. A loop in one does not stop the other.

## The one person on the gateway

The table is not the whole gateway. The live key list has one more key, and our documentation had not caught up with it. It belongs to a person, not an agent: an engineer whose machine we set up on 5 December 2026. The key is bound to a LiteLLM user, sits in no team, and may call about 23 models, including our local machine's route and the Qwen routes. Its lifetime spend so far is USD 0.0002.

Its budget is unlimited, with no reset. Every agent has a ceiling, and the one human key was issued without one. So the total above is not our real worst case: through that one key, spend has no upper bound.

A fair first limit for a person comes from the same evidence as an agent's, not from a guess:

- **What the person's work needs.** Read their usage after a few weeks, as [post 3](https://www.tokdio.com/blog/litellm-who-spent-what/) describes, and set the ceiling above their normal month.
- **What the models they may call cost.** A person allowed only cheap or local routes needs less room than one allowed the most expensive model.
- **What you would accept losing** if their key leaked or a script on their machine looped. That figure, not their likely use, is the upper bound.

Until there is usage to read, the small default the agents start on is a reasonable floor. We have not set this limit yet, and LiteLLM teams are still unused on our gateway.

The rule that makes any of this work: no consumer gets the master key. Our notes put it plainly. The master key bypasses every budget, so a consumer configured with it is attributed but never capped.

## Allowlists are the second control

A budget limits how much. An allowlist limits what. Every key above has an explicit list of models.

The allowlist stops a consumer reaching a model it has no business calling, such as an expensive model on a key meant for routine work. Our factory keys can call QwenCloud models and nothing else, so a mistake in a factory's configuration fails at the gateway instead of quietly using another provider.

The allowlist does not limit volume. When we added two free Hetzner models to one key, our notes recorded: "access is scoped; spend is not."

## Where a dollar budget means nothing

A dollar budget counts computed cost. It only works when the route has a price that reflects what you actually pay. We have two kinds of route where it does not.

**A free route.** Hetzner's experimental inference API is free while the experiment runs. The gateway records the tokens on successful calls, but the dollar spend does not grow, so the budget never trips. [Post 2](https://www.tokdio.com/blog/litellm-a-key-for-every-person/) explains the related LiteLLM rule that a model priced explicitly at zero skips budget checks.

**A subscription route.** Our QwenCloud routes draw on a subscription plan's credits, not a per-token bill. The gateway uses QwenCloud's published per-token rates as reference prices, so the dollar budget is an estimate of credit use. For example, our notes record USD 1.65 per million uncached input tokens and USD 4.951 per million output tokens for `qwen-cloud/qwen3.8-max`, taken from QwenCloud's pricing page. The real deduction shows in QwenCloud's console, so the ceiling is our estimate, reconciled against the provider.

For a free route, limit volume instead of money. LiteLLM documents three per-key limits:

| Field | What it limits |
|---|---|
| `rpm_limit` | Requests per minute for the key |
| `tpm_limit` | Tokens per minute for the key |
| `max_parallel_requests` | Requests in flight at the same time |

The per-model versions, `model_rpm_limit` and `model_tpm_limit`, suit a key that calls both paid and free models: rate-limit the free one and let the dollar budget cover the rest.

We have not run this ourselves yet. Our notes record no rate limits on any key. The request below follows the LiteLLM rate-limit documentation, and the figures are placeholders, not a recommendation.

```bash
curl -sS -X POST http://litellm.home/key/update \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
        "key": "sk-REPLACE_ME",
        "max_parallel_requests": 2,
        "model_rpm_limit": {"hetzner/qwen3.8-27b": 10},
        "model_tpm_limit": {"hetzner/qwen3.8-27b": 20000}
      }'
```

To choose the numbers, read the consumer's real token use per minute first and set the limit above its normal peak.

The documentation says several proxy instances share these counters through Redis. We run one instance and no Redis; add a second and you need Redis for the limits to hold.

## What happens to the one who runs out?

The two kinds of limit fail differently, and your consumers should treat them differently.

- **Over budget:** the gateway refuses with an error of type `budget_exceeded`, HTTP 422 by default according to the documentation (confirm on your version), until the period resets or someone raises the limit. Retrying will not help, so an agent should stop and report.
- **Over a rate limit:** the documentation says the gateway returns HTTP 429 with a `retry-after` header. Waiting helps, so an agent should back off and retry.

When a consumer runs out, decide in this order:

1. **Look before you raise.** A sudden jump in usage usually means a loop or a wrong model, and the fix is in the consumer, not the budget.
2. **If the work is real and will continue, raise the ceiling** with a new `max_budget` on `/key/update`. The key keeps its current spend.
3. **If the work is a one-off, raise it for a while.** LiteLLM documents a temporary increase: send `temp_budget_increase` and `temp_budget_expiry` together to `/key/update`, and the base budget returns at the expiry. We have not run this ourselves yet.

```bash
curl -sS -X POST http://litellm.home/key/update \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"key": "sk-REPLACE_ME", "temp_budget_increase": 10, "temp_budget_expiry": "2027-01-01T00:00:00Z"}'
```

4. **Never solve it by handing over another key.** Giving the stuck consumer the master key, or a colleague's key, removes the ceiling and the attribution at once.

Write down who may make these changes. On our gateway it is whoever holds the master key.

## The shared key kept for rollback

`hermes-fleet`, the largest budget in our table, is the credential every agent shared before each got its own. We keep it at 50 USD per 30 days so a cutover can be undone.

Our automation has two switches for it: `hermes_litellm_require_instance_key=true` refuses to proceed unless a dedicated key exists for the host, and `hermes_litellm_restore_shared=true` puts the shared key back. After a cutover we check that requests appear under the new alias.

The shared key is also the weak point in a fair split: every consumer on it shares one ceiling again. So it keeps a budget of its own, and any usage under its alias after a cutover is a question to answer.

## What to do this week

1. List every consumer, people included, and give each a key with the same small default budget. Look for any key with no ceiling.
2. Add up the ceilings, and check that the total is a number you accept.
3. Give every key an explicit model allowlist.
4. For each free or subscription route, decide what actually limits it. Add rate limits where a dollar figure cannot.
5. Write down who may raise a limit, and how a consumer should report that it is stuck.

Next in the series: [connect company tools once](https://www.tokdio.com/blog/litellm-connect-company-tools-once/), putting a shared tool behind the same gateway without handing out its credential. The previous post is [who spent what](https://www.tokdio.com/blog/litellm-who-spent-what/).

tokdio sets this up for teams: the keys, the budgets, the limits and the rules for raising them, with someone who answers for it. [Tell us the work](https://www.tokdio.com/#tell-us).

## Sources

Checked on 2026-12-09. Our gateway runs `litellm-database` v1.110.3; the documentation reflects newer releases, so confirm a field exists on your version.

- LiteLLM, "Key budgets", https://docs.litellm.ai/docs/proxy/key_budgets
- LiteLLM, "Rate limits", https://docs.litellm.ai/docs/proxy/rate_limits
- LiteLLM, "Temporary budget increase", https://docs.litellm.ai/docs/proxy/temporary_budget_increase
- LiteLLM, "Free models and budgets", https://docs.litellm.ai/docs/proxy/free_model_budgets
- LiteLLM, "Budget exceeded errors", https://docs.litellm.ai/docs/proxy/budget_exceeded_errors
- QwenCloud, Qwen3.8 Max pricing, https://docs.qwencloud.com/models/qwen3-8-max
- Hetzner, Inference API (experiment), https://docs.hetzner.com/general/company-and-policy/experiments/inference/
