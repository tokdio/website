---
title: "What We Got Wrong Setting Up Our AI Gateway"
description: "The mistakes and surprises from running a LiteLLM gateway: a firewall rule that did nothing, a key we can't rotate, green health checks over broken routes, and the items still open today."
slug: "litellm-what-we-got-wrong"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "9 min read"
author: "Prakash Poudel"
tags: ["AI gateway", "LiteLLM", "lessons learned", "AI cost control", "platform engineering"]
---

This is the last post in our series on running an AI gateway. The first seven taught what works. This one lists what we got wrong, what surprised us, and what is still not done. Every item comes from our own notes, commits and test records.

Some are fixed. Several are not. We say which.

> **Key Takeaways**
> - A firewall rule on the host did nothing for the gateway's port. Docker publishes ports ahead of it.
> - The salt key can't be rotated and isn't in the database dump. A restore needs both.
> - "Healthy" means the process is up. It says nothing about whether a model answers.
> - The gateway's spend log is not our whole AI bill, by choice. Write that down where people read the numbers.
> - Our written key list fell behind the live gateway within days, and the first person's key had no ceiling.
> - Issuing a key is not the same as migrating a consumer. Several of ours hold a key and still send their work elsewhere.

## 1. We gave every factory one shared key

Our three agent "factories" (engineering, product and growth) first reached the gateway with one shared key. That defeated the point. The commit that fixed it, on 26 November 2026, says it plainly: per-factory spend, revocation and attribution were impossible, and rotating one factory's access meant rotating it for every factory.

Each factory now has its own key: engineering at 40 US dollars per 30 days, product and growth at 5 each. The old shared key, with a 50-dollar budget, is kept for rollback.

**Still open:** that rollback key still exists, and a planned model chain in one of our runbooks still routes through it. A key kept "for rollback" tends to stay in use. Set a date to revoke it.

**The lesson:** one key per consumer from the first day. Splitting later means touching every consumer twice. Post 2 shows how to issue them.

## 2. Our key list fell behind, and the first person got no ceiling

On 5 December 2026 we set up a second engineer's machine and gave that engineer a personal key, bound to a LiteLLM user. It was made in the admin screen. Within days, the key table in our gateway notes no longer matched the live gateway: the written table lists only the agent keys, and the personal key is missing from it. Keys made in the admin screen are recorded in the gateway's database and nowhere else, so a document written by hand drifts the first time someone clicks "create".

The same key shows the second mistake. Every agent key has a dollar ceiling that resets. The first human key was issued with an unlimited budget and no reset. It has spent a fraction of a cent so far, but nothing would stop it if that changed. We treated a person as more trustworthy than an agent, when the reason for a ceiling is accidents, not trust.

**Still open:** the personal key has no budget, and the written key table does not list it.

**The lesson:** make the gateway the record. Read the key list from the gateway itself rather than keeping a copy by hand, and give every key a ceiling on the day it is made, people included. Post 2 shows how to set one; post 4 covers what to do when someone runs out.

## 3. Our firewall rule was a no-op

Our deploy playbook added a host firewall rule allowing the gateway's port 4000 only from our internal network. It restricted nothing.

Docker rewrites the destination of a published port before the host firewall's input rules are consulted. So an `allow 4000/tcp from ...` rule on the input chain has no effect on a container started with `ports: "4000:4000"`. We measured it both ways. The note now sits next to the port in our compose file:

```yaml
ports:
  # Published on ALL interfaces. What restricts it is the fleet's
  # `ufw route` policy (DOCKER-USER), not the INPUT rule. That is a
  # no-op for a published port, since Docker DNATs published ports
  # ahead of ufw's INPUT chain.
  - "4000:4000"
```

What actually restricts the port is a separate policy in Docker's own forwarding chain, installed on every Docker host we run.

**Still open:** we are widening one allowed source range. The new policy is written, but the live firewall has not been converged to it yet.

**The lesson:** if your gateway runs in Docker, test access from a network that should be blocked. Don't trust the rule list.

## 4. The salt key can't be rotated, and the dump doesn't include it

LiteLLM encrypts the provider keys it stores using a value called `LITELLM_SALT_KEY`. Its [production guide](https://docs.litellm.ai/docs/proxy/prod) says not to change it after adding a model, because the stored credentials become unreadable. The [master key rotation page](https://docs.litellm.ai/docs/proxy/master_key_rotations) adds that there is no in-place migration for a salt-key change: every stored credential would have to be registered again.

What we nearly missed was the backup. Our nightly job dumps the gateway's database at 03:40 and keeps 14 copies. The dump does not contain the salt key, because the key lives in the environment, not the database. A restore from the dump alone would bring back every stored provider key as something we can't decrypt. The salt key now has its own entry in our password manager, and our notes say a restore needs both.

A smaller surprise: the dump files are readable by one user only, but they sit on a shared network export, and file permissions don't isolate one host from another there. The dump holds encrypted provider keys and every key's spend history.

**Still open:** a network export that only the gateway's host can reach would be a stronger boundary. We have not built it. Until then we treat the dump as sensitive.

**The lesson:** write your restore steps, then check that every item they need is somewhere other than the server you are restoring.

## 5. Green health checks, broken routes

LiteLLM's [health documentation](https://docs.litellm.ai/docs/proxy/health) is exact about this: `/health/liveliness` means the process is up, and checks no dependencies. `/health/readiness` adds the database. Neither sends a request to a model.

We built on the first one anyway. Our availability target for the gateway is 99.5% over 28 days, and it is measured by a probe of `/health/liveliness`. That tells us the gateway is running. It does not tell us that any model answers through it.

We have seen the difference twice:

- A provider key that expires or is rotated fails only when someone calls it, as a 401 from the provider passed back through the gateway. Liveness stays green.
- During a test of our chat front end, test prompts never rendered an answer, while the same checks returned 200 for the front end and for the gateway's liveness endpoint. Our own test record says it directly: those health responses establish endpoint health only, not a completed model answer.

The check that would have caught both is a real completion with a real virtual key:

```bash
curl -sS http://litellm.home/v1/chat/completions \
  -H "Authorization: Bearer sk-REPLACE_ME" \
  -H 'Content-Type: application/json' \
  -d '{"model":"hetzner/qwen3.8-27b","messages":[{"role":"user","content":"ping"}]}'
```

**Still open:** we have no scheduled check that sends a real completion. Our gateway notes also list a simple Uptime Kuma monitor on the liveness endpoint as not yet created. Separately, our availability alerts do exist and reported up when they were created in September, but their email delivery has never been test-fired, and the target is provisional until a full 28-day window is recorded.

**The lesson:** monitor the thing your users do. For a gateway, that is a completion. Post 7 covers this in full.

## 6. We kept the coding tool off the gateway, and the total shows it

Our coding agents run the `claude` command-line tool under a subscription login. Moving them onto the gateway would take two environment variables, and the gateway serves the API they need. We decided not to, and we'd make the same call again.

The reason is a trap. The gateway credential takes priority over the subscription login, so the agents would silently stop using the plan and start paying per token for work the plan already covers. Nothing would break. The bill would just change.

The cost of that choice is visibility. Those agents' spend will never appear in the gateway's spend log. They report their own usage into a separate cost ledger, per run, with daily and per-attempt budgets set elsewhere. So our real AI total is the gateway's spend log **plus** that ledger.

**The lesson:** list every AI cost that does not pass through the gateway, and put that list next to the report. Post 3 covers what a usage report misses.

## 7. A key is not a migration

Our notes list the consumers we planned to move, cheapest first. Their honest summary today: the gateway is deployed, and consumers still hold their own keys.

- A music service calls a local model through its own native API, not the OpenAI-style one. Moving it means switching API, not just changing an address.
- Agent sessions already open keep their old provider until reset. Restarting the gateway does not move them.
- Two of our assistant agents have gateway keys installed, with budgets, and still send their work through another provider.

A key with zero spend looks like a quiet consumer. It may be a consumer that never moved. Our notes also disagree with themselves here: the key table says the factories use their keys, while the migration list still marks the factories' agent homes as not migrated. We have not reconciled the two.

**The lesson:** a consumer is migrated when its requests show up under its own key in the spend log. Check there, not in the configuration.

## 8. Smaller surprises

**A free model has no dollar ceiling.** Our Hetzner models are free while that provider's experiment runs. The gateway records their tokens, but a budget in dollars can't stop a consumer that spends nothing. A model allowlist limits who can use them; nothing limits how much.

**A provider cap belongs in the gateway too.** One shared provider key has a monthly cap on the provider's side and has already returned HTTP 402 in the middle of work. Our notes say to give it a matching gateway budget, so the limit arrives as a clean refusal from the gateway instead. That provider is not on the gateway yet, so this is still to do.

**Two settings disagree.** Our compose file sets `STORE_MODEL_IN_DB` to `False`, with a comment about keeping the model list declarative. Our `config.yaml` sets `store_model_in_db: true`, and our notes tell you to add keyed providers through the admin screen. The models and the tool server we added that way still work, so the database store is in effect. We have not yet removed the contradiction.

## What is still open today

As of 9 December 2026:

- A scheduled check that sends a real completion through the gateway.
- The simple liveness monitor in our gateway notes, and a test-fire of the availability alerts' email.
- Revoking the shared rollback key.
- A budget on the first personal key, and a key list generated from the gateway instead of written by hand.
- Converging the widened firewall source range.
- A host-only export for the database dumps.
- Moving the consumers that hold a key but don't use it.
- A gateway budget matching the capped provider key, once that provider is added.
- One clear answer on where the model list is stored.

## Where this series ends

Previous: [When a provider is down: fallbacks and honest errors](https://www.tokdio.com/blog/litellm-when-a-provider-is-down/). Start of the series: [One door for every model](https://www.tokdio.com/blog/litellm-one-door-for-every-model/).

tokdio sets up gateways like this for teams, including the checks and restore steps we learned the hard way. If you want one that someone answers for, [Tell us the work](https://www.tokdio.com/#tell-us).
