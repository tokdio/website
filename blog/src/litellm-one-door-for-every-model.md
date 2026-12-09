---
title: "One Door for Every Model: Why a Team Needs an AI Gateway"
description: "Provider keys spread across people and agents, no idea who spent what, one runaway consumer. What an AI gateway changes, what ours costs to run, and when you don't need one."
slug: "litellm-one-door-for-every-model"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "8 min read"
author: "Prakash Poudel"
tags: ["AI gateway", "LiteLLM", "AI agents", "AI cost control", "platform engineering"]
---

Most small teams don't decide to use several AI models. It happens. One person signs up for a provider, an agent needs another, someone adds a cheap model for bulk work, and a local machine joins later. Six months on, nobody can say how many keys exist, who holds them, or what last month cost.

This post opens an eight-part series on fixing that with an AI gateway. We run one ourselves, on a shared server in our own lab, and every example in the series comes from it. This first post covers the problem, what a gateway changes, what ours costs to run, and when you should not bother.

> **Key Takeaways**
> - The problem is not the number of models. It is keys you can't count, spend you can't attribute, and one consumer able to use everyone's allowance.
> - A gateway gives every person or agent one address and its own key, with its own budget and its own list of allowed models.
> - Ours is one container plus a Postgres database on a server that already runs other work. No Redis, because there is one instance.
> - Some tools should stay off the gateway. Ours is the subscription command-line tool our coding agents use.

## What problem does a small team actually have?

Three problems, and they arrive in this order.

**Keys spread out.** Each provider issues its own API key. Each person or agent that uses the provider needs that key in its environment. Before our gateway, provider keys sat in four places across our lab. When a key leaked or expired, we had to find every copy. When someone left a project, there was no single thing to switch off.

**Nobody knows who spent what.** A provider's bill tells you what the key spent. If three agents share one key, the bill can't tell them apart. We had exactly this inside the gateway, too: our three agent "factories" (engineering, product and growth) first shared one gateway key. As the commit that split it put it, per-factory spend, revocation and attribution were impossible. Rotating one factory's access meant rotating it for every factory.

**One consumer uses everyone's allowance.** Shared keys share limits. One of our provider keys has a monthly cap on the provider's side, and it has already returned HTTP 402 (payment required) in the middle of work. When that happens, every consumer of the key stops at once, and the error arrives from the provider, mid-session, with no warning.

None of this needs a large company to hurt. Two people and four agents are enough.

## What does a gateway change?

A gateway is a small server that sits between your people and agents on one side and the model providers on the other. Everyone sends requests to one address. The gateway holds the real provider keys and forwards each request to the right model.

We use [LiteLLM](https://docs.litellm.ai/docs/simple_proxy), an open-source gateway that speaks the OpenAI API format. Any tool that can talk to OpenAI can talk to it by changing the base address. Ours answers on `/v1/chat/completions` and `/v1/models`, the same paths an OpenAI client already calls.

What changes:

- **Provider keys live in one place.** Consumers never see them. Our gateway stores provider keys in its database, encrypted. They are not in any configuration file in our repository.
- **Every consumer gets its own key.** LiteLLM calls these virtual keys. Each one can carry a budget in US dollars, a period after which that budget resets, and a list of models it may use.
- **Every request is logged with its cost.** The gateway records the model, the key, the token counts and the computed cost. That is how you answer "who spent what".
- **A runaway consumer hits its own ceiling.** When a key runs out, that consumer gets a clean refusal from your gateway. Everyone else keeps working.

Issuing a key looks like this. The fields are from LiteLLM's [budget documentation](https://docs.litellm.ai/docs/proxy/key_budgets):

```bash
curl -X POST 'http://litellm.home/key/generate' \
  -H "Authorization: Bearer $LITELLM_MASTER_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
    "key_alias": "factory-product",
    "max_budget": 5,
    "budget_duration": "30d",
    "models": ["qwen-cloud/qwen3.8-flash"]
  }'
```

That alias and budget are real; the model list is shortened for the example. Our product factory runs on a key with 5 US dollars per 30 days. Our engineering factory has 40. Keys are not only for agents: since 5 December 2026 one of our engineers has a personal key too, issued when a second engineer's machine was set up. LiteLLM documents a `30d` period as resetting on the 1st of the month rather than 30 days after the key was made, so confirm that on your version before you promise anyone a date. Post 2 covers issuing and scoping keys in detail.

The consumer then points its OpenAI client at the gateway and uses its own key:

```bash
curl -sS http://litellm.home/v1/chat/completions \
  -H "Authorization: Bearer sk-REPLACE_ME" \
  -H 'Content-Type: application/json' \
  -d '{"model":"qwen-cloud/qwen3.8-flash","messages":[{"role":"user","content":"ping"}]}'
```

One warning belongs here, not later. The gateway has a master key, used to create the other keys. In our setup's notes, the master key bypasses every budget: a consumer configured with it is logged but never capped. Keep it for administration and give every consumer a virtual key.

## What does it cost to run?

Less than most teams expect. Our gateway runs on `cosmo`, a virtual machine with 3 virtual CPUs and about 6.1 GiB of memory. Cosmo is not idle: it also runs a web application and its worker, a CI runner, two image builders and a reverse proxy. The gateway is a tenant on a busy host.

It is two containers:

```yaml
services:
  postgres:
    image: postgres:18.6-alpine
    mem_limit: 512m

  litellm:
    image: ghcr.io/berriai/litellm-database:v1.110.3
    mem_limit: 1536m
    restart: unless-stopped
    command: ["--config", "/app/config.yaml", "--port", "4000"]
    ports:
      - "4000:4000"
```

(Trimmed. The full file pins both images by digest and sets health checks and log rotation.)

The memory limits are deliberate. A [LiteLLM issue](https://github.com/BerriAI/litellm/issues/12685) reports memory climbing over days until a restart. We have not seen it ourselves, but the limit plus `restart: unless-stopped` means that if it happens, the gateway restarts instead of starving its neighbours.

**Why the database image.** LiteLLM ships a `litellm-database` image that includes the database tooling and runs the schema migration at start-up. Without a database, LiteLLM's [virtual keys documentation](https://docs.litellm.ai/docs/proxy/virtual_keys) is clear that you can't generate virtual keys at all, and our notes record what follows from that: no budgets, no spend history, only the master key. Budgets and spend attribution are the whole reason we run a gateway, so the database is not optional for us.

**Why no Redis.** LiteLLM's documentation says to run Redis when you have more than one gateway instance or more than one worker, so that rate-limit counters and budgets are shared between them. Without it, each instance enforces limits on its own. We have one instance, so we left Redis out. If you plan to run two gateways for availability, plan for Redis from the start.

**The running costs that are easy to forget:**

- A nightly database dump. Ours runs at 03:40 and keeps 14 copies on shared storage.
- A secret called the salt key, which encrypts the stored provider keys. LiteLLM's [production guide](https://docs.litellm.ai/docs/proxy/prod) says not to change it once a model is added. It is not in the database dump, so it needs its own safe place.
- Monitoring that tests more than "the process is up". Post 7 covers this, and post 8 covers where ours still falls short.
- Someone who owns it. A gateway that every agent depends on is now on your critical path.

## When does a team not need a gateway?

Be honest about this before you build one.

**You use one provider and a handful of people.** Most providers let you create several keys and set limits on their own console. If that answers "who spent what" for you, a gateway adds a server to look after and little else.

**Your work runs on subscription tools.** Many coding tools bill a flat monthly plan, not per token. Ours is the `claude` command-line tool, which our coding agents run under a subscription login. We deliberately keep it off the gateway. Pointing it at the gateway takes two environment variables, and that is the trap: the gateway credential takes priority over the subscription login, so the agents would silently start paying per token for work the plan already covers. The cost of that choice is that those agents' spend never appears in the gateway's log. Our real total is the gateway's spend log plus a separate cost ledger that records each agent run. Post 8 returns to this.

**You can't give it an owner.** A gateway that nobody watches fails quietly. If no one will read its logs or renew its keys, you have added a single point of failure in front of every model.

**You need it highly available tomorrow.** One instance is simple. Several instances need Redis, a shared database and a load balancer. Start with one and decide later.

If you have several providers, several people or agents, and a question about money you can't answer today, a gateway is likely worth it.

## Where does this series go next?

Each post teaches one thing you can do this week, from the same setup:

1. **One door for every model** (this post): the problem, and whether you need a gateway.
2. [A key for every person, a budget for every team](https://www.tokdio.com/blog/litellm-a-key-for-every-person/): issue per-person or per-agent keys and set limits.
3. [Who spent what](https://www.tokdio.com/blog/litellm-who-spent-what/): produce a usage report and know what it misses.
4. [Giving the token budget out fairly](https://www.tokdio.com/blog/litellm-sharing-the-token-budget/): allocate budget, and handle the one who runs out.
5. [Connect company tools once](https://www.tokdio.com/blog/litellm-connect-company-tools-once/): offer a shared tool through the gateway without sharing its credential.
6. [Putting your own AI machine behind the same door](https://www.tokdio.com/blog/litellm-your-own-ai-machine/): route chosen work to a local model.
7. [When a provider is down](https://www.tokdio.com/blog/litellm-when-a-provider-is-down/): retries, fallbacks and honest errors.
8. [What we got wrong](https://www.tokdio.com/blog/litellm-what-we-got-wrong/): the mistakes, so you can skip them.

Next: [A key for every person, a budget for every team](https://www.tokdio.com/blog/litellm-a-key-for-every-person/).

tokdio sets up gateways like this for teams, with keys, budgets and monitoring that someone answers for. If your people and agents use several models and you want one door, [Tell us the work](https://www.tokdio.com/#tell-us).
