---
title: "A Key for Every Person, a Budget for Every Team"
description: "How to give each AI consumer its own LiteLLM virtual key with a dollar budget and a model allowlist, why the master key never leaves your hands, and how to swap a key safely."
slug: "litellm-a-key-for-every-person"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "8 min read"
author: "Prakash Poudel"
tags: ["LiteLLM", "AI gateway", "virtual keys", "AI budgets", "access control"]
---

An AI gateway only helps with cost if each consumer has its own key. Share one key and a single runaway agent spends everyone's money, and you cannot tell who did it.

This is the second post in a series on the LiteLLM gateway we run for our own agents and tools. The [first post](https://www.tokdio.com/blog/litellm-one-door-for-every-model/) explains why a team wants one door in front of its models. This one covers the mechanics: how to issue a key that has a name, a dollar limit, a reset period and a list of models it may call.

> **Key Takeaways**
> - The master key skips every budget. Use it to mint other keys, and never hand it to a consumer.
> - A virtual key carries an alias, a dollar budget, a budget period and a model allowlist, set in one request.
> - We issue one key per agent or tool, and have started per-person keys: one engineer so far, with no budget on that key yet. We have not run LiteLLM teams.
> - A key is replaced by minting a new one, installing it, checking it, then revoking the old one.

## What is the difference between the master key and a virtual key?

The master key is the root credential of the gateway. You set it as an environment variable when you start LiteLLM. Our own setup notes say it plainly: it "bypasses every budget" and is for admin and minting use only.

A virtual key is a credential the gateway creates and stores in its database. Each one has its own limits and shows up under its own name in the usage records. LiteLLM needs a database for this. Without one it falls back to master-key-only authentication: no virtual keys, no budgets, no spend history. We run the `litellm-database` image with Postgres for that reason, and the key and budget features below depend on it.

Here is the rule that matters. If a consumer is configured with the master key, its spend is still recorded, but it is never capped. So the master key stays with the person who administers the gateway. Everything else gets a virtual key.

## How do you create a key with a budget?

One call to the gateway's `/key/generate` endpoint, authenticated with the master key. This is the shape we use, from our setup notes, with the address swapped for a placeholder host and a placeholder alias:

```bash
export LLM_ADMIN_KEY=sk-REPLACE_ME      # the master key; admin shell only

xh POST http://litellm.home/key/generate \
   "Authorization:Bearer $LLM_ADMIN_KEY" \
   key_alias=example-agent  max_budget:=5  budget_duration=30d \
   models:='["shuri/qwen4","qwen-cloud/qwen3.8-flash"]'
```

`xh` is a command-line HTTP client. With curl, send the same four fields as a JSON body to the same URL, with the same `Authorization` header.

The response contains the new key, beginning `sk-`. Copy it straight into the consumer's secret store.

Each field earns its place:

| Field | What it does |
|---|---|
| `key_alias` | The name that appears in every usage report. Name the consumer, not the person who happened to create the key. |
| `max_budget` | The ceiling in US dollars. Once the key's spend reaches it, the gateway blocks the key. |
| `budget_duration` | How often spend returns to zero. Durations take seconds, minutes, hours, days, weeks or months (`30s`, `30m`, `1h`, `30d`, `1w`, `1mo`). Without it the budget never resets. |
| `models` | The allowlist of model names this key may call. |

All four are documented on the [LiteLLM virtual keys and key budgets pages](https://docs.litellm.ai/docs/proxy/key_budgets).

### Three things that catch people out

**An empty allowlist is not a locked door.** The documentation says an empty model list adds no restriction on the key. If you want a key limited to two models, list the two models.

**A dollar budget needs a price.** The budget counts computed cost. If a route has no price, the key's spend stays at zero and the limit never trips. One of our routes is a free hosted inference service, and our notes say that a dollar budget gives no usage ceiling on it. The allowlist limits what the key can reach. It does not limit how much. The next post, [who spent what](https://www.tokdio.com/blog/litellm-who-spent-what/), goes into this.

**"30d" may not mean thirty days.** Our notes describe our budgets as dollars per 30 days. The current LiteLLM documentation says resets land on calendar boundaries, so `30d` and `1mo` reset on the first of the month, at midnight UTC unless you set a timezone in `litellm_settings`. We have not checked which behaviour our gateway shows. Check `budget_reset_at` on one of your own keys before you promise a team that its budget refreshes on a given day.

## What happens when a key runs out?

The gateway refuses the request before it reaches the provider. The error type is `budget_exceeded`, and the documentation gives the default HTTP status as 422 (older versions used 429, so confirm on yours). The setting `budget_exceeded_status_code` in `litellm_settings` changes it. Make your consumers handle that response in a readable way, for example by stopping and reporting rather than retrying in a loop.

The refusal has one exception. A model priced explicitly at zero, with both `input_cost_per_token` and `output_cost_per_token` set to `0`, skips budget checks. That lets a key that has spent its budget keep using a free or self-hosted model. A model with no price set is treated as paid.

To change a limit later, call `/key/update` with the key and the new `max_budget` or `budget_duration`. Lower the cap below what the key has already spent and its next request is blocked.

## What does one key per consumer look like in practice?

Here is part of our real table. Every key has an alias, a ceiling, a 30-day period and a list of models.

| Alias | Budget | Consumed by |
|---|---|---|
| `factory-engineering` | 40 USD / 30d | Our engineering software factory |
| `factory-product` | 5 USD / 30d | The product factory |
| `factory-growth` | 5 USD / 30d | The growth factory |
| `hermes-ops` | 5 USD / 30d | Hermes Ops, the default and its maintenance jobs |
| `hermes-fleet` | 50 USD / 30d | A shared credential kept only for rollback |

Our notes list eight agent keys, and the table shows five. The point of the table is the shape: a runaway factory hits its own ceiling instead of everyone's, and the usage report names it.

We chose per-consumer keys because our consumers are agents. An agent loops and retries without anyone watching, so it is the most likely thing to spend money by accident. A budget is its seatbelt.

## What about a key for every person and a budget for every team?

We have started on the first half. On 5 December 2026 we set up a second engineer's machine and gave that engineer a personal key. It is tied to a LiteLLM user for that person, has no team, and allows about 23 models, including our local model route and the Qwen routes. It was issued without a budget: unlimited, with no reset, while every agent key has one. Of the keys we run, it is the only one with no ceiling. So far its lifetime spend is about USD 0.0002. That is one person, not a policy. Our own setup notes still list only the agent keys, so the notes trail the live gateway.

We have not run teams ourselves. Everything below about teams comes from the LiteLLM documentation, and the endpoints and fields are checked against it. Test them on a spare gateway before you rely on them.

LiteLLM models three levels above the key:

- A **team** has its own budget. Create one with `/team/new`, using `team_alias`, `max_budget`, `budget_duration` and optionally `team_member_budget`, a default allowance for each member.
- A **user** is a person. Create one with `/user/new`, which accepts a `user_id`, a model list, `max_budget` and `budget_duration`.
- A **key** can belong to both. Add `user_id` and `team_id` to the `/key/generate` request and the key is that person's key inside that team.

```bash
# Create a team with a monthly budget and a default allowance per member.
curl -sS -X POST http://litellm.home/team/new \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
        "team_alias": "example-team",
        "max_budget": 100,
        "budget_duration": "1mo",
        "team_member_budget": 20
      }'

# Mint a key for one person in that team (team_id comes from the reply above).
curl -sS -X POST http://litellm.home/key/generate \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"user_id": "alice", "team_id": "TEAM_ID_FROM_THE_REPLY"}'
```

The documentation is clear that budgets stack. Spend on a key also counts toward its team and the team member who owns it, and in some cases toward the owner's personal budget. LiteLLM checks every budget that applies and rejects the request when any one is over its cap. So a person with money left is still blocked when the team runs out. That is the behaviour a team lead wants, and it is also the answer when someone asks why their key stopped working with room to spare.

## Where does the key live on the consuming side?

A key is only as safe as the place it is stored. Ours are kept like this, from our setup notes and automation:

- The master list of consumer keys sits in an encrypted secrets file in our infrastructure repository, not in plain text. Each host has its own entry.
- An automation play writes the key into the one place that host's agent reads it, a file readable only by its owner (mode `0600`). The Hermes agent homes use an environment file for this.
- One coding tool reads its key from a dedicated key file first, then from environment variables, then from the agent's environment file.
- Nothing is written into the gateway's `config.yaml`. Provider keys, the credentials for the models behind the gateway, are stored through the admin screen and encrypted in the database. That is a different set of secrets from the virtual keys in this post.

The rule behind all of it: one place per consumer, readable by that consumer only, and written by a script instead of pasted by hand.

## How do you replace a key?

Replace a key when someone who held it leaves, when it may have been exposed, or when you move a consumer to a new host. Here is the order we use. Steps 2 to 4 come from how our deployment automation works. Step 1 is the call shown earlier.

1. **Mint the new key** with the same alias, budget and model list, using the master key.
2. **Install it** by running the automation that writes it to the consumer's environment file. Before it writes anything, the play that installs two of our agents' keys calls `/key/info` with the new key and refuses to continue unless the key's alias matches the consumer it is meant for. That catches a pasted key for the wrong host.
3. **Restart the consumer.** Our notes warn that Hermes sessions already in flight keep their old provider until they are reset with `/new` or `/reset`. Restarting the gateway does not move them.
4. **Check one real request** under the new alias in the admin screen's usage view or logs.
5. **Revoke the old key** with `/key/delete`, sending `{"keys": ["<old key>"]}`, or block it with `/key/block` if you want it recoverable.

Our notes do not describe step 5, so that part comes from the documentation, and we have not tested it. The new key keeps its own spend count, so expect a replacement to start from zero and confirm that with `/key/info`.

LiteLLM also has `/key/{key}/regenerate`, which rotates a key in place and can keep the old one valid for a grace period. The documentation marks it as an Enterprise feature that needs a licence, and we run the open-source build, so we mint and swap by hand.

## Where to start this week

1. Keep the master key out of every consumer. Put it in a password manager and use it only in an admin shell.
2. List your consumers: every agent, tool and script that calls a model.
3. Mint one key each, with an alias, a small budget, a period and an allowlist of the models it needs.
4. Move each consumer to its key, then check the usage view for that alias.

The next posts cover what to do with the numbers: [how to read the usage records](https://www.tokdio.com/blog/litellm-who-spent-what/), then [how to share the token budget fairly](https://www.tokdio.com/blog/litellm-sharing-the-token-budget/).

tokdio sets this up for teams: the keys, the budgets and the reports that show who used what. [Tell us the work](https://www.tokdio.com/#tell-us) and we will tell you what it would take.

## Sources

Checked on 2026-12-09 against the LiteLLM documentation at docs.litellm.ai. Our gateway runs `litellm-database` v1.110.3, and the documentation reflects newer releases, so confirm a field exists on your version.

- LiteLLM, "Virtual keys", https://docs.litellm.ai/docs/proxy/virtual_keys
- LiteLLM, "Key budgets", https://docs.litellm.ai/docs/proxy/key_budgets
- LiteLLM, "Budget reset times and timezones", https://docs.litellm.ai/docs/proxy/budget_reset_and_tz
- LiteLLM, "Budget exceeded errors", https://docs.litellm.ai/docs/proxy/budget_exceeded_errors
- LiteLLM, "Free model budgets", https://docs.litellm.ai/docs/proxy/free_model_budgets
- LiteLLM, "Team budgets", https://docs.litellm.ai/docs/proxy/team_budgets
- LiteLLM, "Team member budgets", https://docs.litellm.ai/docs/proxy/team_member_budgets
- LiteLLM, "Internal user budgets", https://docs.litellm.ai/docs/proxy/internal_user_budgets
