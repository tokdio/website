---
title: "Stop Sharing AI Keys. Give Every Person and Machine Its Own."
description: "Shared API keys and tool logins spread across people, laptops, servers and agents. How we gave each one its own key to models and company tools, with limits, issued and revoked in one place."
slug: "stop-sharing-ai-keys"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "16 min read"
author: "Prakash Poudel"
tags: ["access control", "API keys", "AI agents", "MCP", "LiteLLM"]
---

Before we fixed it, our model provider keys sat in four places. Three of our agent factories, for engineering, product and growth, reached the models through one shared key. When the commit that split it landed on 26 November 2026, its message said what sharing had cost: per-factory spend, revocation and attribution were impossible, and rotating one factory's access meant rotating it for all of them.

That is the ordinary state of a small team using AI. A provider key goes into a laptop, a server, an agent's environment and a colleague's chat message. A login for the analytics tool gets pasted into three agent configurations. Nobody can say who holds what, and nobody can switch off one person without breaking everyone.

This post is how we stopped. Every person and every machine now gets its own key to the models and to the company's tools, with its own limits, issued and revoked in one place. We'll show the real keys, the one tool we connected, what we have only read about in the documentation, and what we got wrong.

> **Key Takeaways**
> - Keep the real provider keys and tool logins in one place. Give everyone else a key of their own.
> - Every key gets a name, a dollar ceiling, a reset period and a list of what it may reach. People included.
> - The master key mints keys. It never goes to a consumer, because it skips every limit.
> - Put company tools behind the same door, with a read-only upstream account, so a tool login is stored once and rotated once.
> - Onboarding is "mint, install, check". Offboarding is "block, move, delete, confirm". Write both down before you need them.

## What goes wrong when a team shares keys?

Four things, and each gets worse as you add people and agents.

**Copies multiply.** Every place that calls a model needs the provider's key. People copy it to laptops, scripts copy it to servers, agents keep it in environment files. When the key leaks or expires, you hunt for every copy, and you never know you found them all.

**Nobody can tell who spent it.** The provider's bill shows what a key spent. If five consumers share it, the bill can't tell them apart. A runaway agent and a careful engineer look the same.

**One consumer uses everyone's limit.** One of our provider keys has a monthly cap on the provider's side, and it has already returned HTTP 402, payment required, in the middle of work. Every consumer of that key stopped at the same moment.

**You can't remove one person.** When someone leaves, or a laptop is lost, the only fix for a shared key is to rotate it for everyone, then redistribute it to everyone who should still have it.

Company tools have the same problem with a different credential. An agent that reads analytics or tickets needs a login for that tool. The easy path is one service login, copied to every agent. Ten agents, ten copies, and one day you need to change it.

<figure>
<div class="chart">
<svg viewBox="0 0 640 300" role="img" aria-label="Before and after diagram. Before: one provider key and one tool login are both copied to a person, a laptop, a server and an agent. After: each of the four has its own key, and only the gateway holds the provider keys and the tool login." xmlns="http://www.w3.org/2000/svg">
  <title>Shared credentials before, one key each after</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">Shared credentials before, one key each after</text>
  <rect x="20" y="38" width="290" height="230" rx="8" fill="#e88d79" fill-opacity="0.06" stroke="#e88d79" stroke-opacity="0.5"/>
  <rect x="330" y="38" width="290" height="230" rx="8" fill="#ffbb68" fill-opacity="0.06" stroke="#ffbb68" stroke-opacity="0.5"/>
  <text x="34" y="60" font-size="13" font-weight="600" fill="#e88d79">Before: copies everywhere</text>
  <text x="344" y="60" font-size="13" font-weight="600" fill="#ffbb68">After: one key each</text>
  <g stroke="#e88d79" stroke-opacity="0.6">
    <line x1="95" y1="102" x2="59" y2="160"/>
    <line x1="95" y1="102" x2="129" y2="160"/>
    <line x1="95" y1="102" x2="199" y2="160"/>
    <line x1="95" y1="102" x2="269" y2="160"/>
    <line x1="235" y1="102" x2="59" y2="160"/>
    <line x1="235" y1="102" x2="129" y2="160"/>
    <line x1="235" y1="102" x2="199" y2="160"/>
    <line x1="235" y1="102" x2="269" y2="160"/>
  </g>
  <rect x="40" y="74" width="110" height="28" rx="5" fill="#e88d79" fill-opacity="0.25" stroke="#e88d79"/>
  <rect x="180" y="74" width="110" height="28" rx="5" fill="#e88d79" fill-opacity="0.25" stroke="#e88d79"/>
  <g font-size="12" text-anchor="middle" fill="currentColor">
    <text x="95" y="92">provider key</text>
    <text x="235" y="92">tool login</text>
  </g>
  <g fill="none" stroke="currentColor" stroke-opacity="0.5">
    <rect x="30" y="160" width="58" height="30" rx="5"/>
    <rect x="100" y="160" width="58" height="30" rx="5"/>
    <rect x="170" y="160" width="58" height="30" rx="5"/>
    <rect x="240" y="160" width="58" height="30" rx="5"/>
  </g>
  <g font-size="11" text-anchor="middle" fill="currentColor">
    <text x="59" y="179">person</text>
    <text x="129" y="179">laptop</text>
    <text x="199" y="179">server</text>
    <text x="269" y="179">agent</text>
  </g>
  <g font-size="12" fill="currentColor">
    <text x="34" y="220">Remove one person: rotate for all.</text>
    <text x="34" y="242">The bill shows keys, not people.</text>
  </g>
  <g fill="none" stroke="currentColor" stroke-opacity="0.5">
    <rect x="345" y="74" width="58" height="40" rx="5"/>
    <rect x="415" y="74" width="58" height="40" rx="5"/>
    <rect x="485" y="74" width="58" height="40" rx="5"/>
    <rect x="555" y="74" width="58" height="40" rx="5"/>
  </g>
  <g font-size="11" text-anchor="middle" fill="currentColor">
    <text x="374" y="90">person</text>
    <text x="444" y="90">laptop</text>
    <text x="514" y="90">server</text>
    <text x="584" y="90">agent</text>
  </g>
  <g font-size="10" text-anchor="middle" fill="#ffbb68">
    <text x="374" y="106">own key</text>
    <text x="444" y="106">own key</text>
    <text x="514" y="106">own key</text>
    <text x="584" y="106">own key</text>
  </g>
  <g stroke="#ffbb68" stroke-opacity="0.7">
    <line x1="374" y1="114" x2="440" y2="160"/>
    <line x1="444" y1="114" x2="460" y2="160"/>
    <line x1="514" y1="114" x2="500" y2="160"/>
    <line x1="584" y1="114" x2="520" y2="160"/>
  </g>
  <rect x="380" y="160" width="190" height="40" rx="6" fill="#ffbb68" fill-opacity="0.15" stroke="#ffbb68"/>
  <g text-anchor="middle" fill="currentColor">
    <text x="475" y="176" font-size="12" font-weight="600">Gateway</text>
    <text x="475" y="192" font-size="11">holds provider keys, tool login</text>
  </g>
  <g font-size="12" fill="currentColor">
    <text x="344" y="226">Remove one: delete one key.</text>
    <text x="344" y="248">Every request named and capped.</text>
  </g>
  <text x="20" y="290" font-size="12" fill="currentColor" fill-opacity="0.8">Our before: provider keys in four places, and three factories on one shared gateway key.</text>
</svg>
</div>
<figcaption>Sources: our gateway README ("in one place instead of four") and the commit of 26 November 2026 that gave each factory its own key. The four holders are illustrative; our real consumers are listed below.</figcaption>
</figure>

## What does "one key each" look like?

The model is simple. One server holds every real credential: the provider keys for the models and the logins for company tools. That server is a gateway. Everyone else, person or machine, gets a key of their own that works only at the gateway. The gateway checks that key, applies its limits, uses the real credential on the caller's behalf and records the request under the caller's name.

We use [LiteLLM](https://docs.litellm.ai/docs/simple_proxy) for this, an open-source gateway that speaks the OpenAI API format, so any tool that talks to OpenAI can talk to it by changing its base address. LiteLLM calls the per-consumer keys virtual keys. They need a database: without one, its [virtual keys documentation](https://docs.litellm.ai/docs/proxy/virtual_keys) says you can't generate them, and you are left with one master key. We run the `litellm-database` image, v1.110.3, with Postgres, on one virtual machine called `cosmo`. A companion post covers the gateway itself: what it costs to run, how it fails, and how it is backed up.

Two secrets sit above all the others, and they are not the same thing.

- **The master key** is the gateway's root credential. It mints, changes and deletes keys. Our setup notes put its danger in one line: it bypasses every budget. A consumer configured with it is logged but never capped.
- **The salt key**, `LITELLM_SALT_KEY`, encrypts the provider keys and tool logins stored in the database. LiteLLM's [production guide](https://docs.litellm.ai/docs/proxy/prod) says not to change it once a model is added. It is not in the database dump, so it lives in our password manager as well.

<figure>
<div class="chart">
<svg viewBox="0 0 640 360" role="img" aria-label="Table diagram of who holds each credential: provider keys, the tool login, the salt key, the master key and the local model's key stay with the gateway; each virtual key goes only to its own consumer" xmlns="http://www.w3.org/2000/svg">
  <title>Who holds which credential</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">Who holds which credential</text>
  <g font-size="11" font-weight="600" fill="currentColor" fill-opacity="0.8">
    <text x="40" y="54">CREDENTIAL</text>
    <text x="236" y="54">HELD BY</text>
    <text x="456" y="54">NEVER SEEN BY</text>
  </g>
  <line x1="20" y1="62" x2="620" y2="62" stroke="currentColor" stroke-opacity="0.4"/>
  <g fill="#ffbb68">
    <circle cx="28" cy="84" r="4"/>
    <circle cx="28" cy="128" r="4"/>
    <circle cx="28" cy="172" r="4"/>
    <circle cx="28" cy="216" r="4"/>
    <circle cx="28" cy="260" r="4"/>
  </g>
  <circle cx="28" cy="304" r="4" fill="#8f7a66"/>
  <g font-size="12" fill="currentColor">
    <text x="40" y="88" font-weight="600">Provider keys</text>
    <text x="236" y="88">gateway database, encrypted</text>
    <text x="456" y="88">people, agents, machines</text>
    <text x="40" y="132" font-weight="600">Tool login (analytics)</text>
    <text x="236" y="132">gateway database, encrypted</text>
    <text x="456" y="132">every caller of the tool</text>
    <text x="40" y="176" font-weight="600">Salt key</text>
    <text x="236" y="176">gateway environment</text>
    <text x="236" y="192" font-size="11" fill-opacity="0.8">and the password manager</text>
    <text x="456" y="176">everyone else</text>
    <text x="40" y="220" font-weight="600">Master key</text>
    <text x="236" y="220">gateway host, admin shell</text>
    <text x="456" y="220">every consumer</text>
    <text x="40" y="264" font-weight="600">Local model's key</text>
    <text x="236" y="264">gateway host's env file</text>
    <text x="456" y="264">callers use their own key</text>
    <text x="40" y="308" font-weight="600">Virtual key, one each</text>
    <text x="236" y="308">encrypted secrets file, then</text>
    <text x="236" y="324" font-size="11" fill-opacity="0.8">a mode 0600 file on that machine</text>
    <text x="456" y="308">every other consumer</text>
  </g>
  <g stroke="currentColor" stroke-opacity="0.15">
    <line x1="20" y1="106" x2="620" y2="106"/>
    <line x1="20" y1="150" x2="620" y2="150"/>
    <line x1="20" y1="200" x2="620" y2="200"/>
    <line x1="20" y1="238" x2="620" y2="238"/>
    <line x1="20" y1="282" x2="620" y2="282"/>
  </g>
  <circle cx="28" cy="348" r="4" fill="#ffbb68"/>
  <text x="38" y="352" font-size="11" fill="currentColor">stays with the gateway</text>
  <circle cx="200" cy="348" r="4" fill="#8f7a66"/>
  <text x="210" y="352" font-size="11" fill="currentColor">goes to one consumer only</text>
</svg>
</div>
<figcaption>Sources: our gateway README and docker-compose.yml (master key, salt key, keys stored through the admin screen, the local model's key read from an env file), and our key-install automation (encrypted secrets file, mode 0600 target file). No value of any of these appears in this post.</figcaption>
</figure>

## How do you issue a key to an agent or a machine?

One call to `/key/generate`, made with the master key. The fields are from LiteLLM's [key budget documentation](https://docs.litellm.ai/docs/proxy/key_budgets); the alias is a placeholder.

```bash
export LLM_ADMIN_KEY=sk-REPLACE_ME   # the master key; admin shell only

curl -sS -X POST http://litellm.home/key/generate \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
        "key_alias": "example-agent",
        "max_budget": 5,
        "budget_duration": "30d",
        "models": ["shuri/qwen4", "qwen-cloud/qwen3.8-flash"]
      }'
```

The reply contains the new key, starting `sk-`. It goes straight into that consumer's secret store, never into a chat message.

| Field | What it does |
|---|---|
| `key_alias` | The name in every usage record. Name the consumer, not whoever made the key. |
| `max_budget` | A ceiling in US dollars. When the key's spend reaches it, the gateway refuses it. |
| `budget_duration` | How often spend returns to zero. Without it, the budget never resets. |
| `models` | The models this key may call. |

We issue one key per agent and per tool, and these are the keys our gateway notes list:

| Alias | Budget per 30 days | Models | Used by |
|---|---|---|---|
| `factory-engineering` | 40 USD | Qwen Cloud | Our engineering software factory |
| `factory-product` | 5 USD | Qwen Cloud | The product factory |
| `factory-growth` | 5 USD | Qwen Cloud | The growth factory |
| `potts` | 5 USD | 22 Qwen Cloud routes | An agent home; key installed, work still on its old route |
| `friday` | 5 USD | 22 Qwen Cloud routes | An agent home; key installed, work still on its old route |
| `friday-pi` | 5 USD | 22 Qwen Cloud routes | A coding-tool profile on that same machine |
| `hermes-ops` | 5 USD | 22 Qwen Cloud routes | The operations agent and its maintenance jobs |
| `hermes-fleet` | 50 USD | Qwen Cloud | The old shared key, kept for rollback |

Notice `friday-pi`. The coding tool on one agent's machine has its own key rather than sharing the agent's, so a loop in one can't stop the other. A machine with two consumers gets two keys.

<figure>
<div class="chart">
<svg viewBox="0 0 640 400" role="img" aria-label="Horizontal bar chart of each key's dollar ceiling per 30 days and the models it may call: hermes-fleet 50, factory-engineering 40, six keys at 5, and one personal key with no ceiling and about 23 models" xmlns="http://www.w3.org/2000/svg">
  <title>One key each: ceiling per 30 days and models allowed</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">One key each: ceiling per 30 days (USD) and models</text>
  <text x="476" y="50" font-size="11" font-weight="600" fill="currentColor" fill-opacity="0.8">MODELS ALLOWED</text>
  <g font-size="12" text-anchor="end" fill="currentColor">
    <text x="160" y="76">hermes-fleet</text>
    <text x="160" y="106">factory-engineering</text>
    <text x="160" y="136">factory-product</text>
    <text x="160" y="166">factory-growth</text>
    <text x="160" y="196">potts</text>
    <text x="160" y="226">friday</text>
    <text x="160" y="256">friday-pi</text>
    <text x="160" y="286">hermes-ops</text>
    <text x="160" y="316">personal key</text>
  </g>
  <rect x="170" y="63" width="250" height="18" fill="#d69b63"/>
  <g fill="#8f7a66">
    <rect x="170" y="93" width="200" height="18"/>
    <rect x="170" y="123" width="25" height="18"/>
    <rect x="170" y="153" width="25" height="18"/>
    <rect x="170" y="183" width="25" height="18"/>
    <rect x="170" y="213" width="25" height="18"/>
    <rect x="170" y="243" width="25" height="18"/>
    <rect x="170" y="273" width="25" height="18"/>
  </g>
  <rect x="170" y="303" width="280" height="18" fill="#e88d79" fill-opacity="0.15" stroke="#e88d79" stroke-dasharray="5 4"/>
  <path d="M456,312 L448,306 L448,318 z" fill="#e88d79"/>
  <g font-size="12" fill="currentColor">
    <text x="428" y="76">50</text>
    <text x="378" y="106">40</text>
    <text x="203" y="136">5</text>
    <text x="203" y="166">5</text>
    <text x="203" y="196">5</text>
    <text x="203" y="226">5</text>
    <text x="203" y="256">5</text>
    <text x="203" y="286">5</text>
    <text x="180" y="316">no ceiling, no reset</text>
  </g>
  <g font-size="11" fill="currentColor" fill-opacity="0.85">
    <text x="476" y="76">Qwen Cloud</text>
    <text x="476" y="106">Qwen Cloud</text>
    <text x="476" y="136">Qwen Cloud</text>
    <text x="476" y="166">Qwen Cloud</text>
    <text x="476" y="196">22 Qwen routes</text>
    <text x="476" y="226">22 Qwen routes</text>
    <text x="476" y="256">22 Qwen routes</text>
    <text x="476" y="286">22 Qwen routes</text>
    <text x="476" y="316">about 23, incl. local</text>
  </g>
  <line x1="170" y1="332" x2="420" y2="332" stroke="currentColor" stroke-opacity="0.4"/>
  <g font-size="11" text-anchor="middle" fill="currentColor" fill-opacity="0.8">
    <text x="170" y="348">0</text>
    <text x="220" y="348">10</text>
    <text x="270" y="348">20</text>
    <text x="320" y="348">30</text>
    <text x="370" y="348">40</text>
    <text x="420" y="348">50</text>
  </g>
  <rect x="20" y="372" width="12" height="12" fill="#8f7a66"/>
  <text x="38" y="382" font-size="11" fill="currentColor">dedicated agent key</text>
  <rect x="170" y="372" width="12" height="12" fill="#d69b63"/>
  <text x="188" y="382" font-size="11" fill="currentColor">shared key kept for rollback</text>
  <rect x="360" y="372" width="12" height="12" fill="#e88d79" fill-opacity="0.15" stroke="#e88d79" stroke-dasharray="3 2"/>
  <text x="378" y="382" font-size="11" fill="currentColor">key for a person</text>
</svg>
</div>
<figcaption>Sources: the key table in our gateway README (agent keys) and the live gateway's key list as of 9 December 2026 (the personal key, created 5 December 2026). The eight agent ceilings add up to 120 USD per period; the personal key has no upper bound.</figcaption>
</figure>

### Three things that catch people out

**An empty model list is not a locked door.** LiteLLM's documentation says an empty `models` list adds no restriction. List the models you mean.

**A dollar ceiling needs a price.** The budget counts computed cost. Our Hetzner routes are free while that provider's experiment runs, and our local model route has no price at all, so a dollar ceiling never trips on them. When we added two free models to one key, our notes recorded the result: "access is scoped; spend is not." For routes like that, LiteLLM's [rate limit documentation](https://docs.litellm.ai/docs/proxy/rate_limits) gives per-key `rpm_limit`, `tpm_limit` and `max_parallel_requests`. We have not set a rate limit on any key yet.

**"30d" may not mean thirty days.** The [budget reset documentation](https://docs.litellm.ai/docs/proxy/budget_reset_and_tz) says `30d` resets on the 1st of the month, at midnight UTC unless you set a timezone. We have not checked which behaviour our version shows. Read `budget_reset_at` from `/key/info` before you tell anyone when their allowance refreshes.

When a key does run out, the gateway refuses before calling the provider, with an error of type `budget_exceeded`. The current [documentation](https://docs.litellm.ai/docs/proxy/budget_exceeded_errors) gives HTTP 422 as the default since v1.104.0; our own notes say 429. Confirm on your version, and make agents stop on it rather than retry.

## How do you issue a key to a person?

The same way, plus one link: the key belongs to a user, so everything that person does across keys adds up under their name.

We have done this once. On 5 December 2026 we set up a second engineer's machine and gave that engineer a personal key, made in the admin screen. It is bound to a LiteLLM user, sits in no team, may call about 23 models, including our local model and the Qwen routes, and has spent USD 0.0002 in its lifetime.

It was issued with no budget at all: unlimited, with no reset. Every agent key has a ceiling, and the first human key got none. We treated a person as more trustworthy than an agent. But a ceiling isn't about trust. It's about accidents, and a script on a laptop can loop as easily as an agent can. It is still open.

Here is how we should have done it, from LiteLLM's [internal user budget documentation](https://docs.litellm.ai/docs/proxy/internal_user_budgets). Create the user with a ceiling of their own, then mint a key for them:

```bash
# A person, with a personal ceiling that resets
curl -sS -X POST http://litellm.home/user/new \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"user_id": "example-engineer", "models": ["qwen-cloud/qwen3.8-flash"],
       "max_budget": 10, "budget_duration": "30d"}'

# A key for that person's laptop, with its own ceiling too
curl -sS -X POST http://litellm.home/key/generate \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"user_id": "example-engineer", "key_alias": "example-engineer-laptop",
       "max_budget": 5, "budget_duration": "30d"}'
```

The documentation says `/user/new` also returns a key, and that without `max_budget` a user has no personal cap. The figures above are placeholders, not advice. Pick a first ceiling from what the person's work needs and from what you'd accept losing if their laptop key leaked, then adjust from real usage.

One key per device is worth the small extra effort. When a laptop is lost, you delete that laptop's key, and the person keeps working from their desktop.

## Users and teams

We have not run LiteLLM teams. Everything in this section is from the documentation, checked on 9 December 2026 against releases newer than ours, so test it on a spare gateway first.

LiteLLM models three levels above a key. A **user** is a person. A **team** has its own budget, created with `/team/new` and fields such as `team_alias`, `max_budget`, `budget_duration` and `team_member_budget`, a default allowance per member. A **key** can belong to both: add `user_id` and `team_id` to `/key/generate`. A member can also get a ceiling inside one team through `/team/member_add` with `max_budget_in_team`.

The rule to understand is that [budgets stack](https://docs.litellm.ai/docs/proxy/team_budgets). Spend on a key counts toward the key, its team and the member who owns it, and the gateway refuses when any of them is over. A person with money left is still refused when their team runs out. That's what a team lead wants, and also the answer when someone asks why their key stopped with room to spare.

Teams matter most for tools, as the MCP section below shows: they can be the ceiling on which servers their members' keys may reach.

## How does a key reach a machine?

A key is only as safe as the place it is stored. Ours travel like this, from our notes and our install automation:

1. **One encrypted list.** Agent keys live in an encrypted secrets file in our infrastructure repository, keyed by host. Nothing is in plain text, and nothing goes in the gateway's own config file.
2. **Check before writing.** The automation that installs two of our agents' keys first calls `/key/info` with the new key and refuses to continue unless the key's alias matches the machine it is meant for. A pasted key for the wrong host stops there.
3. **One file, readable by its owner.** It then writes the key into the one place that agent reads it, an environment file with mode `0600`. One coding tool reads a dedicated key file first, then its environment.
4. **Restart, then check a real call.** Our notes warn that agent sessions already in flight keep their old provider until they are reset; restarting the gateway does not move them. We confirm the change by finding a request under the new alias in the admin screen's usage view.

The principle: one place per consumer, readable by that consumer only, and written by a script instead of pasted by hand.

## How do you replace or revoke a key?

Replace a key when someone who held it leaves, when it may have been exposed, or when a consumer moves to a new host. The order we use:

1. Mint the new key with the same alias, budget and model list.
2. Install it with the automation, which checks the alias first.
3. Restart the consumer.
4. Check one real request under the alias.
5. Revoke the old key.

We have run steps 1 to 4. Step 5 is from the documentation, and we have not run it yet. LiteLLM's [virtual keys page](https://docs.litellm.ai/docs/proxy/virtual_keys) gives two ways:

```bash
# Block: the key stops working, and can be unblocked later
curl -sS -X POST http://litellm.home/key/block \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"key": "sk-REPLACE_ME"}'

# Delete: the key is gone
curl -sS -X POST http://litellm.home/key/delete \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"keys": ["sk-REPLACE_ME"]}'
```

Block first when you aren't sure what still uses a key; you can undo it. Delete when you are. The delete body differs between documentation pages, `keys` as a list on one and `key` on another, so check yours. LiteLLM also has `/key/{key}/regenerate`, which rotates a key in place and can keep the old one valid for a grace period. The documentation marks it as an Enterprise feature that needs a licence. We run the open-source build, so we mint and swap.

For short-term access, such as a contractor's laptop, `/key/generate` also accepts a `duration` after which the key expires. We haven't used it.

## How do company tools fit behind the same door?

The same way as models. LiteLLM can sit in front of [MCP servers](https://docs.litellm.ai/docs/mcp), the Model Context Protocol servers that expose a tool to an AI client. The tool's login is stored once in the gateway, encrypted under the salt key, and each caller reaches the tool with the virtual key it already has. No agent configuration holds the tool's credential.

Our gateway carries one server, and it is a deliberately safe first choice:

| Server | Upstream | Upstream login | Tools |
|---|---|---|---|
| `umami` | The native MCP endpoint of our Umami 3.5.1 web analytics | API key of a view-only Umami user | 23 read-only tools: traffic, sessions, events, funnels, retention, realtime |

The upstream account carries the real limit. Whatever any caller does through the gateway, it can't change a site, because the login it borrows can't. Gateway access rules are a second line, not the first. The server is stored in the gateway's database rather than its config file, so it survives a redeploy, and its credential never appears in a file we commit.

A server with a fixed bearer token is added like this. The fields match LiteLLM's [MCP authentication documentation](https://docs.litellm.ai/docs/mcp_authentication); the address and token are placeholders.

```bash
curl -sS -X POST http://litellm.home/v1/mcp/server \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
        "server_name": "umami",
        "alias": "umami",
        "url": "https://analytics.example.com/mcp",
        "transport": "http",
        "auth_type": "bearer_token",
        "credentials": {"auth_value": "REPLACE_ME"}
      }'
```

<figure>
<div class="chart">
<svg viewBox="0 0 640 310" role="img" aria-label="Diagram of one tool call: a person or agent sends its own virtual key to the gateway, which checks the key and its tool permissions, decrypts the stored analytics login and forwards the call to the Umami MCP server as a view-only user" xmlns="http://www.w3.org/2000/svg">
  <title>The path of one tool call</title>
  <defs>
    <marker id="tc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" fill-opacity="0.7"/>
    </marker>
  </defs>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">The path of one tool call</text>
  <rect x="20" y="60" width="150" height="64" rx="6" fill="none" stroke="currentColor" stroke-opacity="0.5"/>
  <g fill="currentColor">
    <text x="32" y="86" font-size="13" font-weight="600">Person or agent</text>
    <text x="32" y="106" font-size="11" fill-opacity="0.8">holds its own key only</text>
  </g>
  <rect x="230" y="46" width="180" height="172" rx="8" fill="#ffbb68" fill-opacity="0.12" stroke="#ffbb68"/>
  <g fill="currentColor">
    <text x="320" y="70" font-size="14" font-weight="600" text-anchor="middle">Gateway</text>
    <text x="244" y="98" font-size="12">1  Check the virtual key</text>
    <text x="244" y="124" font-size="12">2  Check which servers</text>
    <text x="260" y="140" font-size="12">and tools it may use</text>
    <text x="244" y="166" font-size="12">3  Decrypt stored login</text>
    <text x="244" y="192" font-size="12">4  Forward the call</text>
  </g>
  <rect x="470" y="60" width="150" height="64" rx="6" fill="#8f7a66" fill-opacity="0.18" stroke="#8f7a66"/>
  <g fill="currentColor">
    <text x="482" y="86" font-size="13" font-weight="600">Umami MCP</text>
    <text x="482" y="106" font-size="11" fill-opacity="0.8">view-only user</text>
  </g>
  <g stroke="currentColor" stroke-opacity="0.7" marker-end="url(#tc-arrow)">
    <line x1="170" y1="92" x2="228" y2="92"/>
    <line x1="410" y1="92" x2="468" y2="92"/>
  </g>
  <g font-size="11" fill="currentColor">
    <text x="20" y="146" font-weight="600">Sends</text>
    <text x="20" y="162">x-litellm-api-key:</text>
    <text x="20" y="178">Bearer + its own key</text>
    <text x="470" y="146" font-weight="600">Receives</text>
    <text x="470" y="162">Authorization:</text>
    <text x="470" y="178">Bearer + the stored login</text>
  </g>
  <text x="20" y="250" font-size="12" fill="currentColor">The caller never sees the analytics login. Rotating it is one update in the gateway.</text>
  <text x="20" y="274" font-size="12" fill="currentColor">Step 2 is documented. On our gateway, no key or team has an MCP grant recorded yet.</text>
  <text x="20" y="298" font-size="12" fill="currentColor" fill-opacity="0.8">We have checked the server over the REST tools list, not through an AI client.</text>
</svg>
</div>
<figcaption>Sources: our gateway README (the umami server, view-only login, encrypted storage, rotation and check) and LiteLLM's MCP authentication and configuration reference pages (the bearer_token type and the x-litellm-api-key header).</figcaption>
</figure>

### Rotating a tool login

This is where storing it once pays off. Our notes describe two steps: create a new API key as the view-only user in Umami, then update the server through `PUT /v1/mcp/server` with the master key. We then check it with the tools list under an ordinary key:

```bash
curl -sS 'http://litellm.home/mcp-rest/tools/list?server_id=SERVER_ID' \
  -H "Authorization: Bearer sk-REPLACE_ME"
```

To be safe, send the whole server definition on update, not only the new credential; read it first with `GET /v1/mcp/server/{server_id}`. A wrong credential fails when the tool is called, not when you save it, so the check matters. Last, delete the old key in Umami. Our notes don't record that step, but until the old login is revoked upstream, rotating it has changed nothing for whoever holds a copy. No agent was touched.

### How a client connects

An AI client points at the gateway's `/mcp` endpoint and sends its virtual key. The [MCP configuration reference](https://docs.litellm.ai/docs/mcp_config_reference) prefers the `x-litellm-api-key` header for this, which keeps `Authorization` free for an upstream's own token:

```json
{
  "mcpServers": {
    "company-tools": {
      "url": "http://litellm.home/mcp",
      "headers": { "x-litellm-api-key": "Bearer sk-REPLACE_ME" }
    }
  }
}
```

Our notes don't record an AI client connected this way. We have used the REST tools list only.

## How do you limit which key may use which tool?

We have not run this. Our notes record no MCP grant on any key or team. Everything below is from LiteLLM's [MCP access control](https://docs.litellm.ai/docs/mcp_control) and [grant access](https://docs.litellm.ai/docs/mcp_grant_access) pages, checked on 9 December 2026.

**Per key.** A key's `object_permission` lists the servers it may reach, and optionally the tools on each:

```bash
curl -sS -X POST http://litellm.home/key/generate \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
        "key_alias": "reporting-agent",
        "object_permission": {
          "mcp_servers": ["umami"],
          "mcp_tool_permissions": {"umami": ["TOOL_NAME_1", "TOOL_NAME_2"]}
        }
      }'
```

**Per team.** `/team/new` and `/team/update` take the same `object_permission` block. By default a key with no MCP list of its own inherits its team's list, so every key in the team reaches every server the team does, and the reach widens when the team's list grows. The documentation's fix is `require_key_mcp_access_defined: true` under `general_settings`, which makes the team a ceiling instead of a default. Turn it on only after your keys carry their own grants, or keys that relied on inheritance lose access.

**Tool lists intersect.** Where both a team and a key name tools for a server, the documentation says the key gets the intersection: the most restrictive wins.

**Saying no explicitly.** An empty list inherits; it doesn't deny. To deny a key every server, put `no-mcp-servers` in its `mcp_servers`.

**Groups and the server itself.** `mcp_access_groups` grants a set of servers at once. A server can also be opened to every key, which the documentation suggests only for shared, low-risk utilities, and `allowed_tools` on the server limits what it exposes to anyone.

The first check we would run on our own gateway is the simplest: call `GET /v1/mcp/server` under each key and see what it lists. That answers "who can reach the analytics tool?" for your version directly. We have not done it yet, and with no grants recorded, we can't tell you the answer from our notes.

## Onboarding and offboarding, as a checklist

<figure>
<div class="chart">
<svg viewBox="0 0 640 300" role="img" aria-label="Two five-step flows. Joining: create the user or name the machine, mint a key, check its alias, install it by automation, see a real call. Leaving: block the key, move its work, delete the key, check tool logins held directly, confirm no new spend." xmlns="http://www.w3.org/2000/svg">
  <title>Joining and leaving, in five steps each</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">Joining and leaving, in five steps each</text>
  <text x="20" y="50" font-size="12" font-weight="600" fill="#ffbb68">Joining: a person or a machine</text>
  <g fill="#ffbb68" fill-opacity="0.12" stroke="#ffbb68" stroke-opacity="0.7">
    <rect x="20" y="58" width="112" height="76" rx="6"/>
    <rect x="142" y="58" width="112" height="76" rx="6"/>
    <rect x="264" y="58" width="112" height="76" rx="6"/>
    <rect x="386" y="58" width="112" height="76" rx="6"/>
    <rect x="508" y="58" width="112" height="76" rx="6"/>
  </g>
  <g font-size="11" fill="currentColor">
    <text x="30" y="78" font-weight="600">1 Create the user</text>
    <text x="30" y="96">or name the</text>
    <text x="30" y="112">machine</text>
    <text x="152" y="78" font-weight="600">2 Mint a key</text>
    <text x="152" y="96">alias, ceiling,</text>
    <text x="152" y="112">models, tools</text>
    <text x="274" y="78" font-weight="600">3 Check alias</text>
    <text x="274" y="96">with /key/info</text>
    <text x="274" y="112">before writing</text>
    <text x="396" y="78" font-weight="600">4 Install it</text>
    <text x="396" y="96">by automation,</text>
    <text x="396" y="112">file mode 0600</text>
    <text x="518" y="78" font-weight="600">5 See a real call</text>
    <text x="518" y="96">under that alias</text>
    <text x="518" y="112">in the usage log</text>
  </g>
  <text x="20" y="168" font-size="12" font-weight="600" fill="#e88d79">Leaving: a person, a lost laptop, a retired server</text>
  <g fill="#e88d79" fill-opacity="0.1" stroke="#e88d79" stroke-opacity="0.7">
    <rect x="20" y="176" width="112" height="76" rx="6"/>
    <rect x="142" y="176" width="112" height="76" rx="6"/>
    <rect x="264" y="176" width="112" height="76" rx="6"/>
    <rect x="386" y="176" width="112" height="76" rx="6"/>
    <rect x="508" y="176" width="112" height="76" rx="6"/>
  </g>
  <g font-size="11" fill="currentColor">
    <text x="30" y="196" font-weight="600">1 Block the key</text>
    <text x="30" y="214">/key/block,</text>
    <text x="30" y="230">reversible</text>
    <text x="152" y="196" font-weight="600">2 Move its work</text>
    <text x="152" y="214">to another</text>
    <text x="152" y="230">key or person</text>
    <text x="274" y="196" font-weight="600">3 Delete the key</text>
    <text x="274" y="214">/key/delete</text>
    <text x="396" y="196" font-weight="600">4 Tool logins</text>
    <text x="396" y="214">rotate any they</text>
    <text x="396" y="230">held directly</text>
    <text x="518" y="196" font-weight="600">5 Confirm silence</text>
    <text x="518" y="214">no new spend</text>
    <text x="518" y="230">under the alias</text>
  </g>
  <text x="20" y="282" font-size="12" fill="currentColor" fill-opacity="0.8">For agents we run joining steps 2 to 5, without tool grants. Blocking and deleting: documentation only.</text>
</svg>
</div>
<figcaption>Sources: our key-install automation (alias check with /key/info, mode 0600 file), our gateway README (checking a request under the new alias) and LiteLLM's virtual keys documentation (/key/block, /key/delete).</figcaption>
</figure>

**When a person joins:**

1. Create a LiteLLM user for them, with a personal ceiling and reset period.
2. Mint one key per device, bound to that user, with an alias that names the person and the device, a ceiling and an explicit model list.
3. Decide which company tools they need, and grant only those servers and tools on the key or their team.
4. Install the key where their tools read it, readable only by them. Never send it in chat.
5. Ask them to make one real request, and find it under their alias.

**When a machine or agent joins:** the same, minus the user. One key per consumer on the machine, installed by automation that checks the alias first.

**When a person leaves, or a laptop is lost:**

1. Block their keys, so nothing breaks irreversibly while you check what used them.
2. Move any automated work that ran on their key to its own key.
3. Delete the keys.
4. If they ever held a tool login or provider key directly, outside the gateway, rotate it upstream. This is the step a gateway saves you most of the time, because they never saw the real credentials.
5. Look at their aliases in the usage log a day later. No new spend means the door is shut.

**Every month:** read the key list from the gateway itself and compare it with who should have access. Any key with no ceiling, no spend for weeks, or no owner you can name is a question to answer.

## What else one key each gives you

Briefly, because a companion post covers each in depth.

**Cost reporting.** Once every consumer has its own key, the gateway's spend log can answer who spent what, by alias and model. Its dollar figures are computed, not invoiced: plan routes are estimates, free routes read $0, and anything that bypasses the gateway is missing, including the coding tool our agents run on a flat subscription, which we keep off the gateway on purpose so it doesn't start billing per token.

**The local model.** Our own AI machine is one more route, `shuri/qwen4`, and callers reach it with the same personal or machine key. The machine trusts the gateway; the gateway knows the caller. Adding a person means a key at the gateway, not a change on the machine.

**Failure and monitoring.** A key that works is the best health check. The gateway's liveness endpoint can answer 200 while a provider key behind it has expired, so after any credential change we send one real request with an ordinary key.

**Backups.** The nightly database dump holds every key, user and stored tool login, encrypted. It does not hold the salt key that decrypts them. Keep that key somewhere else, and restore once to prove it.

## What we got wrong

**Three factories on one key.** Fixed on 26 November 2026. The old shared key is still alive with a 50 USD ceiling, kept for rollback, and a key kept "for rollback" tends to stay in use. It needs a revocation date.

**The written key list drifted within days.** The personal key was made in the admin screen on 5 December. Within days, the key table in our gateway notes no longer matched the live gateway: it lists only the agent keys. A key made in a screen lives in the database and nowhere else, so a list kept by hand drifts the first time someone clicks "create". Read the list from the gateway, not from a document.

**The first human key had no ceiling.** Covered above. Every key gets a ceiling on the day it is made, people included.

**The master key must never reach a consumer.** Our notes say consumers get virtual keys, and none holds the master key. The temptation is real, though. It turns up whenever a key runs out at a bad moment and someone wants the work finished. The master key fixes that by removing the ceiling and the attribution at once. Raise the stuck key's budget instead, and write down who may do that. On our gateway, it is whoever holds the master key.

**A key is not a migration.** Two of our agent homes hold gateway keys with budgets and still send their work elsewhere. A key with no spend may be a consumer that never moved. Our notes even disagree with themselves about whether the factories' agent homes have moved. A consumer has moved when its requests show up under its own key in the spend log.

## What is still open

As of 9 December 2026:

- A ceiling on the personal key, and a key list generated from the gateway instead of written by hand.
- A revocation date for the shared rollback key.
- Per-key or per-team MCP grants, and a check of what each key can reach today.
- Rate limits on keys that reach free or unpriced routes.
- A first real run of blocking and deleting a key, and of an AI client connected through `/mcp`.
- Moving the consumers that hold a key but don't use it.
- Teams, if a second team ever needs its own budget.

## Conclusion

Shared keys feel cheaper until the day you need to remove one person. Give every person and every machine its own key, to the models and to the company's tools, each with a name, a ceiling and a list of what it may reach. Keep the real credentials in one place. Then joining is one key minted, and leaving is one key deleted.

tokdio sets this up for teams: the keys, the limits, the tool access and the joining and leaving steps, with a person who answers for them. If your people, laptops, servers and agents still share logins, [Tell us the work](https://www.tokdio.com/#tell-us). For the step-by-step detail behind each section, a longer series by the author goes deeper.

## Sources

Checked on 2026-12-09. Our gateway runs `litellm-database` v1.110.3; the LiteLLM documentation describes newer releases, so confirm a field or default on your version. Our gateway README, `config.yaml`, `docker-compose.yml` and key-install automation are our own records.

- LiteLLM, "LiteLLM Proxy", https://docs.litellm.ai/docs/simple_proxy
- LiteLLM, "Virtual keys", https://docs.litellm.ai/docs/proxy/virtual_keys
- LiteLLM, "Key budgets", https://docs.litellm.ai/docs/proxy/key_budgets
- LiteLLM, "Budget reset times and timezones", https://docs.litellm.ai/docs/proxy/budget_reset_and_tz
- LiteLLM, "Budget exceeded errors", https://docs.litellm.ai/docs/proxy/budget_exceeded_errors
- LiteLLM, "Rate limits", https://docs.litellm.ai/docs/proxy/rate_limits
- LiteLLM, "Internal user budgets", https://docs.litellm.ai/docs/proxy/internal_user_budgets
- LiteLLM, "Team budgets", https://docs.litellm.ai/docs/proxy/team_budgets
- LiteLLM, "Team member budgets", https://docs.litellm.ai/docs/proxy/team_member_budgets
- LiteLLM, "Production best practices", https://docs.litellm.ai/docs/proxy/prod
- LiteLLM, "MCP overview", https://docs.litellm.ai/docs/mcp
- LiteLLM, "MCP authentication", https://docs.litellm.ai/docs/mcp_authentication
- LiteLLM, "MCP configuration reference", https://docs.litellm.ai/docs/mcp_config_reference
- LiteLLM, "MCP REST API", https://docs.litellm.ai/docs/mcp_rest_api
- LiteLLM, "MCP access control", https://docs.litellm.ai/docs/mcp_control
- LiteLLM, "Grant MCP access", https://docs.litellm.ai/docs/mcp_grant_access
- Model Context Protocol, specification, https://modelcontextprotocol.io
