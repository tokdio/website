---
title: "One Gateway for Every Model. One Ceiling for Every Key."
description: "How we run one LiteLLM gateway for our people and agents: a key and a budget for each, what the usage log misses, why a green health check proves little, and what we got wrong."
slug: "one-gateway-for-every-model"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "17 min read"
author: "Prakash Poudel"
tags: ["AI gateway", "LiteLLM", "AI cost control", "AI agents", "platform engineering"]
---

Before we ran a gateway, our model provider keys sat in four places. Our three agent factories then shared a single gateway key, and the commit that split it, on 26 November 2026, says plainly what that had cost: per-factory spend, revocation and attribution were impossible. One provider key with a monthly cap has already answered HTTP 402, payment required, in the middle of work. When it did, every consumer of that key stopped at once.

None of that needs a big company. Two people and a handful of agents are enough. If your team now uses several models and you can't say who spent what last month, this post is for you. It's our setup, with the real numbers, and the part most write-ups leave out: what we got wrong, and what is still open today.

> **Key Takeaways**
> - Put one gateway in front of every model. Give every person and every agent its own key, its own dollar ceiling and its own list of models.
> - The master key bypasses every budget. It mints keys. It never goes to a consumer.
> - The usage log is not your AI bill. Plan routes are estimates, free routes read $0, and anything that skips the gateway is invisible to it.
> - A green liveness check means the process is up, nothing more. Test with a real completion.
> - Back up the database and the salt key separately. A dump without the key can't decrypt your provider keys.

## Why can't most teams say who spent what?

Three problems turn up, usually in this order.

**Keys spread out.** Every provider issues its own API key, and every person or agent that uses the provider needs a copy. When a key leaks or expires, you hunt for every copy. When someone leaves, there is nothing single to switch off.

**Shared keys hide who spent it.** A provider's bill tells you what a key spent. If three agents share the key, the bill can't tell them apart. That was our three factories, engineering, product and growth, on one gateway key. Rotating one factory's access meant rotating it for all three.

**Shared keys share limits.** One runaway loop uses everyone's allowance. The error then arrives from the provider, mid-session, with no warning and no name attached.

Once you have several providers, several agents and a question about money nobody can answer, you want one place where every request is named, priced and capped.

## What does one gateway in front of every model look like?

A gateway is a small server between your people and agents on one side and the model providers on the other. Everyone sends requests to one address. The gateway holds the real provider keys, checks the caller's own key, applies its limits, forwards the request and records what it cost.

We use [LiteLLM](https://docs.litellm.ai/docs/simple_proxy), an open-source gateway that speaks the OpenAI API format. Any tool that can talk to OpenAI can talk to it by changing the base address. Ours answers on `/v1/chat/completions` and `/v1/models`, the paths an OpenAI client already calls.

<figure>
<div class="chart">
<svg viewBox="0 0 640 420" role="img" aria-label="Architecture diagram: agent keys and one personal key pass through the LiteLLM gateway to Qwen Cloud, Hetzner, an analytics tool server and the local machine shuri. A chat page calls shuri directly, and the coding agents' subscription tool goes straight to Anthropic, both bypassing the gateway." xmlns="http://www.w3.org/2000/svg">
  <title>One door, and the two paths that skip it</title>
  <defs>
    <marker id="gw-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="currentColor" fill-opacity="0.7"/>
    </marker>
    <marker id="gw-arrow-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0,0 L10,5 L0,10 z" fill="#e88d79"/>
    </marker>
  </defs>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">One door, and the two paths that skip it</text>
  <g fill="none" stroke="currentColor" stroke-opacity="0.5">
    <rect x="20" y="50" width="150" height="54" rx="6"/>
    <rect x="20" y="118" width="150" height="54" rx="6"/>
  </g>
  <rect x="20" y="186" width="150" height="54" rx="6" fill="none" stroke="#e88d79" stroke-dasharray="5 4"/>
  <rect x="20" y="290" width="150" height="54" rx="6" fill="none" stroke="#e88d79" stroke-dasharray="5 4"/>
  <g fill="currentColor">
    <text x="30" y="72" font-size="13" font-weight="600">8 agent keys</text>
    <text x="30" y="90" font-size="11" fill-opacity="0.8">factories, agents, ops</text>
    <text x="30" y="140" font-size="13" font-weight="600">1 personal key</text>
    <text x="30" y="158" font-size="11" fill-opacity="0.8">a second engineer</text>
    <text x="30" y="208" font-size="13" font-weight="600">Chat page</text>
    <text x="30" y="226" font-size="11" fill-opacity="0.8">calls shuri directly</text>
    <text x="30" y="312" font-size="13" font-weight="600">Coding agents</text>
    <text x="30" y="330" font-size="11" fill-opacity="0.8">claude CLI on a plan</text>
  </g>
  <rect x="230" y="50" width="180" height="190" rx="8" fill="#ffbb68" fill-opacity="0.12" stroke="#ffbb68"/>
  <g fill="currentColor" text-anchor="middle">
    <text x="320" y="76" font-size="14" font-weight="600">LiteLLM gateway</text>
    <text x="320" y="96" font-size="12" fill-opacity="0.8">on cosmo, one instance</text>
    <text x="320" y="124" font-size="12">virtual keys and budgets</text>
    <text x="320" y="146" font-size="12">spend log in Postgres</text>
    <text x="320" y="168" font-size="12">no Redis</text>
    <text x="320" y="190" font-size="12">retries 2, timeout 600 s</text>
    <text x="320" y="212" font-size="12">one MCP tool server</text>
  </g>
  <g fill="#8f7a66" fill-opacity="0.18" stroke="#8f7a66">
    <rect x="470" y="50" width="150" height="40" rx="6"/>
    <rect x="470" y="100" width="150" height="40" rx="6"/>
    <rect x="470" y="150" width="150" height="40" rx="6"/>
    <rect x="470" y="200" width="150" height="40" rx="6"/>
  </g>
  <g fill="currentColor">
    <text x="480" y="66" font-size="12" font-weight="600">Qwen Cloud</text>
    <text x="480" y="82" font-size="11" fill-opacity="0.8">22 routes, plan credits</text>
    <text x="480" y="116" font-size="12" font-weight="600">Hetzner</text>
    <text x="480" y="132" font-size="11" fill-opacity="0.8">2 routes, free trial</text>
    <text x="480" y="166" font-size="12" font-weight="600">Umami analytics</text>
    <text x="480" y="182" font-size="11" fill-opacity="0.8">MCP, 23 read-only tools</text>
    <text x="480" y="216" font-size="12" font-weight="600">shuri/qwen4</text>
    <text x="480" y="232" font-size="11" fill-opacity="0.8">local machine, no price</text>
  </g>
  <g stroke="currentColor" stroke-opacity="0.7" marker-end="url(#gw-arrow)">
    <line x1="170" y1="77" x2="228" y2="77"/>
    <line x1="170" y1="145" x2="228" y2="145"/>
    <line x1="410" y1="70" x2="468" y2="70"/>
    <line x1="410" y1="120" x2="468" y2="120"/>
    <line x1="410" y1="170" x2="468" y2="170"/>
    <line x1="410" y1="220" x2="468" y2="220"/>
  </g>
  <path d="M170,213 L200,213 L200,262 L545,262 L545,243" fill="none" stroke="#e88d79" stroke-dasharray="5 4" marker-end="url(#gw-arrow-red)"/>
  <rect x="470" y="290" width="150" height="54" rx="6" fill="none" stroke="#e88d79"/>
  <g fill="currentColor">
    <text x="480" y="312" font-size="13" font-weight="600">Anthropic</text>
    <text x="480" y="330" font-size="11" fill-opacity="0.8">flat plan, not per token</text>
  </g>
  <line x1="170" y1="317" x2="467" y2="317" stroke="#e88d79" stroke-dasharray="5 4" marker-end="url(#gw-arrow-red)"/>
  <text x="320" y="308" font-size="12" text-anchor="middle" fill="currentColor">kept off the gateway on purpose</text>
  <text x="330" y="256" font-size="11" text-anchor="middle" fill="currentColor" fill-opacity="0.8">not in the gateway's log</text>
  <text x="20" y="372" font-size="12" fill="currentColor">The coding agents' usage goes to our factory's own cost ledger instead.</text>
  <line x1="20" y1="398" x2="50" y2="398" stroke="currentColor" stroke-opacity="0.7"/>
  <text x="58" y="402" font-size="11" fill="currentColor">through the gateway: named, priced, capped</text>
  <line x1="330" y1="398" x2="360" y2="398" stroke="#e88d79" stroke-dasharray="5 4"/>
  <text x="368" y="402" font-size="11" fill="currentColor">bypasses it: invisible to the gateway</text>
</svg>
</div>
<figcaption>Source: our gateway's README, config.yaml and docker-compose.yml, and the shuri stack README, as of 9 December 2026. Route counts are the routes the README lists; other hosted providers are candidates, not yet added. The personal key is described in the next section.</figcaption>
</figure>

### What does it cost to run?

Less than most teams expect. Ours runs on `cosmo`, a virtual machine with 3 virtual CPUs and about 6.1 GiB of memory, which also runs a web application and its worker, a CI runner, two image builders and a reverse proxy. The gateway is a tenant on a busy host.

It is two containers, trimmed here. The real file pins both images by digest and sets health checks and log rotation.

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

Three choices in there are deliberate.

- **The database image.** Without a database, LiteLLM's [virtual keys documentation](https://docs.litellm.ai/docs/proxy/virtual_keys) is clear that you can't generate virtual keys. No keys means no budgets and no spend history, only the master key. Budgets and attribution are the reason we run a gateway at all, so Postgres is not optional for us.
- **No Redis.** LiteLLM's [rate limit documentation](https://docs.litellm.ai/docs/proxy/rate_limits) shares rate-limit counters between instances through Redis. We have one instance, so we left it out. Plan for Redis from the start if you want two gateways for availability.
- **Memory limits.** A public [LiteLLM issue](https://github.com/BerriAI/litellm/issues/12685) reports memory climbing over days until a restart. We have not seen it. The limit plus `restart: unless-stopped` means that if it happens, the gateway restarts instead of starving its neighbours.

One warning belongs here, not later. Our deploy playbook added a host firewall rule meant to restrict the gateway's port. It restricted nothing. Docker rewrites the destination of a published port before the host's input rules are consulted, so an input rule has no effect on `ports: "4000:4000"`. We measured it both ways. What restricts the port now is a policy in Docker's own forwarding chain. If your gateway runs in Docker, test access from a network that should be blocked. Don't trust the rule list.

### When you don't need one

Be honest about this before you build. If you use one provider and a few people, its console may already answer "who spent what". If nobody will own the gateway, read its logs and renew its keys, you have added a single point of failure in front of every model. And some tools should stay off it, as the next sections show.

## How do you give every person and agent its own ceiling?

The gateway has a master key, set as an environment variable when it starts. Our setup notes put it in one line: it bypasses every budget. A consumer configured with the master key is logged but never capped. So the master key stays in an admin shell, and every consumer gets a virtual key.

A virtual key is created with one call. The fields are from LiteLLM's [key budget documentation](https://docs.litellm.ai/docs/proxy/key_budgets); the alias is a placeholder.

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

| Field | What it does |
|---|---|
| `key_alias` | The name in every usage report. Name the consumer, not whoever made the key. |
| `max_budget` | The ceiling in US dollars. When spend reaches it, the gateway refuses the key. |
| `budget_duration` | How often spend returns to zero. Without it, the budget never resets. |
| `models` | The models this key may call. |

### Our real allocation

These are the agent and tool keys our gateway notes list, each with a budget per 30 days and an explicit model list.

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

The live gateway has one more key, and our notes had not caught up with it. On 5 December 2026 we set up a second engineer's machine and gave that engineer a personal key. It is bound to a LiteLLM user, sits in no team, may call about 23 models, including the local route and the Qwen routes, and has spent USD 0.0002 in its lifetime. It was issued with no budget at all.

<figure>
<div class="chart">
<svg viewBox="0 0 640 410" role="img" aria-label="Horizontal bar chart of dollar ceilings per key over 30 days: hermes-fleet 50, factory-engineering 40, six keys at 5 each, and one personal key with no ceiling" xmlns="http://www.w3.org/2000/svg">
  <title>Dollar ceiling per key, per 30 days</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">Dollar ceiling per key, per 30 days (USD)</text>
  <g font-size="12" text-anchor="end" fill="currentColor">
    <text x="170" y="66">hermes-fleet</text>
    <text x="170" y="96">factory-engineering</text>
    <text x="170" y="126">factory-product</text>
    <text x="170" y="156">factory-growth</text>
    <text x="170" y="186">potts</text>
    <text x="170" y="216">friday</text>
    <text x="170" y="246">friday-pi</text>
    <text x="170" y="276">hermes-ops</text>
    <text x="170" y="306">personal key</text>
  </g>
  <rect x="180" y="53" width="300" height="18" fill="#d69b63"/>
  <g fill="#8f7a66">
    <rect x="180" y="83" width="240" height="18"/>
    <rect x="180" y="113" width="30" height="18"/>
    <rect x="180" y="143" width="30" height="18"/>
    <rect x="180" y="173" width="30" height="18"/>
    <rect x="180" y="203" width="30" height="18"/>
    <rect x="180" y="233" width="30" height="18"/>
    <rect x="180" y="263" width="30" height="18"/>
  </g>
  <rect x="180" y="293" width="420" height="18" fill="#e88d79" fill-opacity="0.15" stroke="#e88d79" stroke-dasharray="5 4"/>
  <path d="M604,302 L596,296 L596,308 z" fill="#e88d79"/>
  <g font-size="12" fill="currentColor">
    <text x="488" y="66">50</text>
    <text x="428" y="96">40</text>
    <text x="218" y="126">5</text>
    <text x="218" y="156">5</text>
    <text x="218" y="186">5</text>
    <text x="218" y="216">5</text>
    <text x="218" y="246">5</text>
    <text x="218" y="276">5</text>
    <text x="190" y="306">no ceiling, no reset</text>
  </g>
  <line x1="180" y1="322" x2="480" y2="322" stroke="currentColor" stroke-opacity="0.4"/>
  <g font-size="11" text-anchor="middle" fill="currentColor" fill-opacity="0.8">
    <text x="180" y="338">0</text>
    <text x="240" y="338">10</text>
    <text x="300" y="338">20</text>
    <text x="360" y="338">30</text>
    <text x="420" y="338">40</text>
    <text x="480" y="338">50</text>
  </g>
  <text x="20" y="366" font-size="13" fill="currentColor">The eight agent ceilings add up to 120 USD. The personal key has no upper bound.</text>
  <rect x="20" y="384" width="12" height="12" fill="#8f7a66"/>
  <text x="38" y="394" font-size="11" fill="currentColor">dedicated agent key</text>
  <rect x="170" y="384" width="12" height="12" fill="#d69b63"/>
  <text x="188" y="394" font-size="11" fill="currentColor">shared key kept for rollback</text>
  <rect x="360" y="384" width="12" height="12" fill="#e88d79" fill-opacity="0.15" stroke="#e88d79" stroke-dasharray="3 2"/>
  <text x="378" y="394" font-size="11" fill="currentColor">key for a person</text>
</svg>
</div>
<figcaption>Source: the key table in our gateway README (agent keys) and the live gateway's key list as of 9 December 2026 (personal key, created 5 December 2026, lifetime spend USD 0.0002). Budgets are in US dollars per 30-day period as configured; see the note on reset dates below.</figcaption>
</figure>

Four things in that chart are worth copying, and one is worth avoiding.

**A small default, one exception.** Six of eight agent keys get 5 USD. Start every new consumer there and raise it from usage, not from a guess.

**The worst case is a number you chose.** If every agent key hit its ceiling in the same period, the gateway would cost 120 USD: 70 on dedicated keys, 50 on the shared one. If that number makes you uncomfortable, lower the ceilings now.

**One consumer, one key, even on one machine.** The coding tool on one agent's machine has its own `friday-pi` key, so a loop in one doesn't stop the other.

**Keys can be issued before they are used.** Two agent homes already hold a key with a budget, so switching them later is a configuration change, not a key-minting session mid-cutover.

**What to avoid is our own personal key.** Every agent has a ceiling; the first person got none. We treated a person as more trustworthy than an agent, when ceilings exist for accidents, not trust. A script on a laptop can loop too.

### Three things that catch people out

**An empty model list is not a locked door.** LiteLLM's documentation says an empty list adds no restriction. List the models you mean.

**A dollar budget needs a price.** The budget counts computed cost. Our Hetzner routes are free while that provider's experiment runs, and our notes record the consequence: "access is scoped; spend is not." Our local route has no price either. For routes like these, cap volume instead with the per-key fields LiteLLM documents: `rpm_limit`, `tpm_limit` and `max_parallel_requests`, or `model_rpm_limit` and `model_tpm_limit` for one model on a mixed key. We have not set any rate limit on any key yet.

**"30d" may not mean thirty days.** The [budget reset documentation](https://docs.litellm.ai/docs/proxy/budget_reset_and_tz) says resets land on calendar boundaries, so `30d` and `1mo` reset on the 1st of the month, at midnight UTC unless you set `timezone` in `litellm_settings`. Our notes describe our budgets as dollars per 30 days. We have not checked which behaviour our version shows. Read `budget_reset_at` on one of your own keys before you promise anyone a date.

### What happens to the one who runs out?

The gateway refuses before it calls the provider, so the refusal costs nothing. The current [budget-exceeded documentation](https://docs.litellm.ai/docs/proxy/budget_exceeded_errors) gives the error type `budget_exceeded` and a default status of 422, changed from 429 in v1.104.0 because SDKs retry a 429 on their own. Our own notes still say 429. Confirm on your version, and set `budget_exceeded_status_code` if you need something else. A rate-limit refusal is different: the documentation gives 429 with a `retry-after` header, and waiting does help.

When a key runs out, look before you raise: a sudden jump usually means a loop or a wrong model. If the work is real, raise `max_budget` with `/key/update`. LiteLLM also documents a temporary increase, `temp_budget_increase` with `temp_budget_expiry`; we have not run it. Never hand over the master key or a colleague's key. That removes the ceiling and the attribution at once.

LiteLLM can also group keys into teams with budgets that stack: a person with money left is still refused when their team runs out. We have not run teams ourselves.

## What does the usage log tell you, and what does it miss?

Our notes say the gateway logs "the model, virtual key, team, token counts, and computed cost". Read them in the admin screen under **Usage** and **Logs**, or over the API with the master key:

```bash
curl -sS "http://litellm.home/spend/logs?start_date=2026-11-01&end_date=2026-11-30&summarize=false" \
  -H "Authorization: Bearer $LLM_ADMIN_KEY"
```

The [spend tracking documentation](https://docs.litellm.ai/docs/proxy/cost_tracking) gives `summarize=false` for one row per request; the default is a summary. Group the rows by key alias and model, then sum spend and tokens. Look at one real row before you script anything, since field names vary between documentation pages and our gateway runs v1.110.3, older than the documentation.

The word to watch in that sentence from our notes is "computed". The gateway multiplies tokens by a price. That isn't an invoice.

<figure>
<div class="chart">
<svg viewBox="0 0 640 400" role="img" aria-label="Two-column comparison: what the gateway's spend log records for each request, and what it misses or shows misleadingly" xmlns="http://www.w3.org/2000/svg">
  <title>What the spend log sees, and what it misses</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">What the spend log sees, and what it misses</text>
  <rect x="20" y="42" width="290" height="290" rx="8" fill="#ffbb68" fill-opacity="0.08" stroke="#ffbb68" stroke-opacity="0.6"/>
  <rect x="330" y="42" width="290" height="290" rx="8" fill="#e88d79" fill-opacity="0.08" stroke="#e88d79" stroke-opacity="0.6"/>
  <text x="36" y="70" font-size="13" font-weight="600" fill="#ffbb68">Recorded for each request</text>
  <text x="346" y="70" font-size="13" font-weight="600" fill="#e88d79">Missing, or not what it seems</text>
  <g fill="#ffbb68">
    <circle cx="40" cy="100" r="3"/>
    <circle cx="40" cy="132" r="3"/>
    <circle cx="40" cy="164" r="3"/>
    <circle cx="40" cy="196" r="3"/>
    <circle cx="40" cy="228" r="3"/>
    <circle cx="40" cy="260" r="3"/>
    <circle cx="40" cy="292" r="3"/>
  </g>
  <g font-size="12" fill="currentColor">
    <text x="52" y="104">Model asked for, and model that served it</text>
    <text x="52" y="136">Virtual key and its alias</text>
    <text x="52" y="168">Owning user and team, where set</text>
    <text x="52" y="200">Prompt, completion and total tokens</text>
    <text x="52" y="232">Computed cost in US dollars</text>
    <text x="52" y="264">Request tags, if the caller sends them</text>
    <text x="52" y="296">How long the request took</text>
  </g>
  <g fill="#e88d79">
    <circle cx="350" cy="100" r="3"/>
    <circle cx="350" cy="132" r="3"/>
    <circle cx="350" cy="164" r="3"/>
    <circle cx="350" cy="196" r="3"/>
    <circle cx="350" cy="228" r="3"/>
    <circle cx="350" cy="260" r="3"/>
    <circle cx="350" cy="292" r="3"/>
  </g>
  <g font-size="12" fill="currentColor">
    <text x="362" y="104">Prompt and reply text: off by default</text>
    <text x="362" y="136">The coding agents' plan usage</text>
    <text x="362" y="168">Calls that go straight to shuri</text>
    <text x="362" y="200">Plan routes: a list-price estimate</text>
    <text x="362" y="232">Free routes: tokens, but $0</text>
    <text x="362" y="264">Local route: no price, so $0</text>
    <text x="362" y="296">Sub-cent spend shown as $0.00</text>
  </g>
  <text x="20" y="362" font-size="13" fill="currentColor">Our real total: the gateway's spend log plus the factory's own cost ledger.</text>
  <text x="20" y="384" font-size="12" fill="currentColor" fill-opacity="0.8">Label every dollar figure priced, estimated or free. Never add the three and call it a bill.</text>
</svg>
</div>
<figcaption>Sources: our gateway README (logged fields, request duration, prompt storage, pricing notes, the coding tool kept off the gateway), the shuri stack README (the chat page's direct connection) and LiteLLM's spend tracking and request tag documentation. We have not used request tags or teams.</figcaption>
</figure>

Each item on the right has a story.

**Plan routes are estimates.** Our Qwen Cloud routes draw on a subscription's token credits, not a per-token bill. We set the provider's published rates as reference prices: per million tokens, `qwen-cloud/qwen3.8-max` at USD 1.65 uncached input and USD 4.951 output, and `qwen-cloud/qwen3.8-flash` at USD 0.113 and USD 0.382. The real deduction shows in the provider's console. Other Qwen routes have no price override at all.

**Free and unpriced routes read $0.** Tokens are recorded; dollars aren't. You can read volume from the log, but a budget can't stop it.

**$0.00 may be rounding.** Our notes warn the screen can round a small amount to zero. The personal key's lifetime spend of USD 0.0002 shows as $0.00 on any display rounded to cents. Read the stored `spend` field before you decide a price is missing. And test accounting with a request that succeeds; a failed call may record nothing and proves nothing.

**Prompts are not stored, on purpose.** `store_prompts_in_spend_logs` would put every prompt the team sends into an unencrypted table on a 55 GB disk. Our notes say the open-source build has no retention policy to prune it. That has gone out of date: the current [spend log retention page](https://docs.litellm.ai/docs/proxy/spend_logs_deletion) documents `maximum_spend_logs_retention_period` and says retention is open source. We haven't tested it, so confirm on your version.

**The biggest gap is chosen.** Our coding agents run the `claude` command-line tool under a flat subscription login. Pointing it at the gateway takes two environment variables, `ANTHROPIC_BASE_URL` and `ANTHROPIC_AUTH_TOKEN`, and our notes record that the gateway serves the API it needs. That is the trap. The token outranks the subscription login, so the agents would silently leave the plan and start paying per token for work the plan already covers. Nothing would break. The bill would just change. So they stay off, and our factory writes a cost row per run from the tool's own reported usage, with daily and per-attempt budgets set there.

A monthly report, then, has two halves: the gateway's rows, each labelled priced, estimated or free, and the second ledger, under a line that says "off the gateway". Put the limits of the numbers under the table, where the reader will see them.

## Can company tools go behind the same gateway?

Yes, and the gain is the same as for models: one copy of a credential. LiteLLM can sit in front of [MCP servers](https://docs.litellm.ai/docs/mcp), the Model Context Protocol servers that expose a tool to an AI client. The tool's credential is stored once in the gateway's database, encrypted, and each caller uses the virtual key it already has.

Our gateway carries one server: `umami`, the native MCP endpoint of our Umami 3.5.1 web analytics, with 23 read-only tools covering traffic, sessions, events, funnels, retention and realtime. It logs in upstream with the API key of a view-only Umami user. That last detail carries the real limit. Whatever any caller does through the gateway, it can't change a site, because the credential it borrows can't.

Rotation shows the payoff. Our notes describe two steps: create a new API key as the view-only user in Umami, then update the server in the gateway with `PUT /v1/mcp/server`. We check it with `GET /mcp-rest/tools/list?server_id=<id>` under an ordinary key. No agent is touched. Then revoke the old key upstream. Our notes don't record that last step, but until you do it, the rotation has changed nothing for whoever holds a copy.

A client connects to the gateway's `/mcp` endpoint with its virtual key, which the [MCP configuration reference](https://docs.litellm.ai/docs/mcp_config_reference) prefers in the `x-litellm-api-key` header:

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

We have checked our server over the REST tools list. Our notes do not record an AI client connected through `/mcp`, so treat the block above as documentation, not our record. The same goes for access control: LiteLLM documents a key's `object_permission`, with `mcp_servers` and per-server `mcp_tool_permissions`, but we have granted no MCP permission on any key. Check what each key can see before you add a second server.

## Where does your own AI machine fit?

As one more route. We run Qwen4-35B-A3B on `shuri`, a small Ubuntu machine with a Radeon 780M, served by llama.cpp. The README for that stack, measured on 4 December 2026, gives the shape of it: 24.7 GB of weights plus an 11.5 GB table kept in system memory, two request slots sharing 262,144 tokens of context, and generation at 20.3 tokens a second on an empty context, 19.4 at a 16K context. A 600-token reply ran at 20.5.

In the gateway it is four lines of `config.yaml`. The address here uses the host name in place of the real one.

```yaml
model_list:
  - model_name: shuri/qwen4
    litellm_params:
      model: openai/qwen4-35b-a3b
      api_base: http://shuri:8082/v1
      api_key: os.environ/SHURI_LLM_API_KEY
```

The `openai/` prefix tells LiteLLM to speak the OpenAI format, and `os.environ/` reads the machine's key from the environment, so the file can be committed. Callers choose local or hosted by the model name alone.

The machine requires one shared key and admits only listed hosts. The gateway checks each caller's own key and records who spent what. Adding a person means issuing a key at the gateway, not editing the machine.

Three cautions from our own setup:

- **The gateway is not yet the only door.** Our chat page talks to the machine directly, and the machine's list of allowed sources is wider than the gateway alone. Those calls never appear in the gateway's log.
- **A dollar budget can't stop it.** The route has no price, and our factory's run records show $0.00 for runs on it. The natural cap is `max_parallel_requests` at 2, matching the two slots. We haven't set it.
- **Check streamed token counts.** LiteLLM's documentation warns that a self-hosted server must return usage when asked, or tokens and cost read as zero. Send one streamed request with `"stream_options": {"include_usage": true}` and match it to the log. Our README tells us to make this check and records no result.

At about 20 tokens a second, a local model suits work nobody waits on: batch jobs, overnight summaries, an agent working down a list. The README also lists what nobody has verified: image input, behaviour after a reboot, and quality at 128K per slot.

## What happens when a provider fails?

This is the whole reliability section of our `config.yaml`:

```yaml
litellm_settings:
  drop_params: true
  num_retries: 2
  request_timeout: 600
```

`num_retries: 2` retries a failed call twice on the same model name, so a call can be tried three times. `request_timeout: 600` raises a timeout after 600 seconds. `drop_params: true` drops an OpenAI parameter a backend doesn't support instead of returning a 400. That last one trades a loud error for a quiet one: a caller that asked for a structured response may get plain text back, with a success code.

There are no fallbacks. The file has no `fallbacks`, no `default_fallbacks` and no router settings. Our README's first line says the gateway holds "failover" in one place; that is the aim, not the file.

<figure>
<div class="chart">
<svg viewBox="0 0 640 300" role="img" aria-label="Timeline of a hung request: three attempts of 600 seconds each, ending in a timeout error at 30 minutes, while the liveness check answers 200 throughout" xmlns="http://www.w3.org/2000/svg">
  <title>Worst case for one hung request, from our settings</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">Worst case for one hung request, from our settings</text>
  <rect x="60" y="70" width="180" height="34" fill="#8f7a66"/>
  <rect x="240" y="70" width="180" height="34" fill="#d69b63"/>
  <rect x="420" y="70" width="180" height="34" fill="#e88d79"/>
  <g font-size="12" text-anchor="middle" fill="#171411" font-weight="600">
    <text x="150" y="92">First try: 600 s</text>
    <text x="330" y="92">Retry 1: 600 s</text>
    <text x="510" y="92">Retry 2: 600 s</text>
  </g>
  <line x1="600" y1="58" x2="600" y2="114" stroke="currentColor" stroke-width="2"/>
  <text x="596" y="52" font-size="12" text-anchor="end" fill="currentColor">timeout error reaches the caller</text>
  <line x1="60" y1="126" x2="600" y2="126" stroke="currentColor" stroke-opacity="0.4"/>
  <g stroke="currentColor" stroke-opacity="0.4">
    <line x1="60" y1="122" x2="60" y2="130"/>
    <line x1="240" y1="122" x2="240" y2="130"/>
    <line x1="420" y1="122" x2="420" y2="130"/>
    <line x1="600" y1="122" x2="600" y2="130"/>
  </g>
  <g font-size="12" text-anchor="middle" fill="currentColor">
    <text x="60" y="146">0</text>
    <text x="240" y="146">10 min</text>
    <text x="420" y="146">20 min</text>
    <text x="600" y="146">30 min</text>
  </g>
  <text x="60" y="176" font-size="12" fill="currentColor">Liveness check: 200 the whole time</text>
  <rect x="60" y="184" width="540" height="12" fill="#ffbb68" fill-opacity="0.5"/>
  <text x="60" y="226" font-size="12" fill="currentColor">On the local route at 20.3 tokens a second, one 600 s attempt is about 12,000 tokens of reply.</text>
  <text x="60" y="250" font-size="12" fill="currentColor">Settings: num_retries 2, request_timeout 600, no fallbacks configured.</text>
  <text x="60" y="274" font-size="12" fill="currentColor" fill-opacity="0.8">Arithmetic from the config, not a measurement. Any retries in the client add to it.</text>
</svg>
</div>
<figcaption>Sources: our gateway's config.yaml (num_retries, request_timeout), LiteLLM's routing documentation (ordinary errors are retried at once, rate-limit errors with backoff) and health documentation (liveness checks no dependencies), and the shuri stack README (20.3 tokens a second). 3 × 600 s = 1,800 s. We have not timed a real hung request.</figcaption>
</figure>

Thirty minutes is a long time for an agent to sit on one call. The 600 seconds suits a slow local model that reasons before it answers, not a hosted route that has stopped responding. Failures also happen in more than one place, each retrying on its own. Our factory's record for 5 and 6 December shows agent runs that restarted three times and then stopped: once on a "502 status code (no body)" from the gateway, with no recorded cause, and other times because the name `litellm.home` would not resolve, before any request reached the gateway.

Before you add a fallback, know what it changes. The [reliability documentation](https://docs.litellm.ai/docs/proxy/reliability) shows the shape, `fallbacks: [{"shuri/qwen4": ["qwen-cloud/qwen3.8-flash"]}]`, tried after the retries run out. For us, that one line would also move a prompt from a machine on our network to a hosted provider. A fallback suits a caller that doesn't care which model answers. It's wrong for one that chose the local route for privacy. We have not configured one. Our agents carry their own provider order instead; the runbook for it is written and not yet applied to any host.

### Why a green health check proves little

LiteLLM's [health documentation](https://docs.litellm.ai/docs/proxy/health) is exact. `/health/liveliness` means the process is up and checks no dependencies. `/health/readiness` adds the database. Neither makes a model request. `GET /health` does, by sending a real test request to each model, which costs tokens each time unless you turn on background checks.

We built our availability target on the first one anyway. It is 99.5% over 28 days, which leaves 201.6 minutes of error budget per window, measured by a probe of `/health/liveliness` from a separate monitoring host, with fast, slow and ticket burn-rate alerts. Our error budget policy says what the remaining budget changes: normal changes above 50%, fixes and security updates only from 25 to 50%, a freeze on non-essential changes below 25%, and a postmortem when it runs out. The target is provisional until a full 28-day window is recorded.

It cannot see a broken route. We have watched the difference. An expired or rotated provider key fails only when someone calls it, as a 401 from the provider passed back through the gateway, while liveness stays green. In a test of our chat page, prompts never rendered an answer while the health endpoints returned 200. The check that would have caught both is one real completion with an ordinary key:

```bash
curl -sS http://litellm.home/v1/chat/completions \
  -H "Authorization: Bearer sk-REPLACE_ME" \
  -H 'Content-Type: application/json' \
  -d '{"model":"hetzner/qwen3.8-27b","messages":[{"role":"user","content":"ping"}]}'
```

We run it by hand after every change. We don't yet run it on a schedule.

## What is in the backup, and what is not?

A timer dumps the gateway's database every night at 03:40, compresses it and writes it to a shared network drive, keeping 14 copies. The dump holds every key, budget and spend row, and the provider keys stored through the admin screen, encrypted.

It does not hold the key that decrypts them.

<figure>
<div class="chart">
<svg viewBox="0 0 640 270" role="img" aria-label="Diagram: a restore needs the nightly database dump and the salt key together; the salt key is not in the dump" xmlns="http://www.w3.org/2000/svg">
  <title>A restore needs two things, kept in two places</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">A restore needs two things, kept in two places</text>
  <rect x="20" y="44" width="270" height="124" rx="8" fill="#8f7a66" fill-opacity="0.18" stroke="#8f7a66"/>
  <rect x="350" y="44" width="270" height="124" rx="8" fill="#ffbb68" fill-opacity="0.1" stroke="#ffbb68"/>
  <g fill="currentColor">
    <text x="36" y="70" font-size="14" font-weight="600">Nightly database dump</text>
    <text x="36" y="94" font-size="12">pg_dump at 03:40, compressed</text>
    <text x="36" y="114" font-size="12">14 copies on a shared drive</text>
    <text x="36" y="134" font-size="12">virtual keys, budgets, spend history</text>
    <text x="36" y="154" font-size="12">provider keys, encrypted</text>
    <text x="366" y="70" font-size="14" font-weight="600">Salt key</text>
    <text x="366" y="94" font-size="12">LITELLM_SALT_KEY, in the environment</text>
    <text x="366" y="114" font-size="12">not in the dump</text>
    <text x="366" y="134" font-size="12">kept in our password manager</text>
    <text x="366" y="154" font-size="12">can't be rotated once in use</text>
  </g>
  <text x="320" y="116" font-size="28" text-anchor="middle" fill="currentColor">+</text>
  <g stroke="currentColor" stroke-opacity="0.6">
    <line x1="155" y1="168" x2="250" y2="200"/>
    <line x1="485" y1="168" x2="390" y2="200"/>
  </g>
  <rect x="120" y="200" width="400" height="40" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.6"/>
  <text x="320" y="225" font-size="13" font-weight="600" text-anchor="middle" fill="currentColor">A restore that can still read every provider key</text>
  <text x="20" y="262" font-size="12" fill="currentColor" fill-opacity="0.8">Dump without the key: every stored provider key must be entered again.</text>
</svg>
</div>
<figcaption>Sources: our gateway README (backup timer, retention, the salt key and where it is kept) and LiteLLM's production and master key rotation pages (do not change the salt key after adding a model; no in-place migration). Our README records no restore test.</figcaption>
</figure>

LiteLLM's [production guide](https://docs.litellm.ai/docs/proxy/prod) says not to change `LITELLM_SALT_KEY` after a model is added, and the [master key rotation page](https://docs.litellm.ai/docs/proxy/master_key_rotations) adds that there is no in-place migration for a salt key change. The tool server's credential is encrypted under the same key. A database restored without it brings back provider keys and a tool login that nobody can read.

Two more points. The dump files are readable by one user only, but they sit on a shared network export, and file permissions don't isolate one host from another there. An export only the gateway's host can reach would be a stronger boundary; we haven't built it, so we treat the dump as sensitive. And our notes record no restore test. Until you have restored once, you don't know that you can.

## What did we get wrong, and what is still open?

Every item comes from our own notes, commits and test records.

1. **One shared key for three factories.** Fixed on 26 November 2026. The old shared key is still alive, with a 50 USD budget, and a planned model chain in one runbook still routes through it. A key kept "for rollback" tends to stay in use. Set a date to revoke it.
2. **A written key list that fell behind.** The personal key was made in the admin screen on 5 December, and within days our documented key table no longer matched the gateway. Keys made in a screen live in the database and nowhere else. Read the list from the gateway instead of keeping one by hand.
3. **A person with no ceiling.** The first human key has no budget. Still open.
4. **A firewall rule that did nothing.** Fixed, as described above, by a policy in Docker's forwarding chain. The lesson stands for any Docker host.
5. **A salt key we nearly left out of the restore.** It now has its own entry in our password manager. Still open: a host-only export for the dumps, and a restore test.
6. **Monitoring the process, not the work.** Still open: a scheduled real completion, the simple liveness monitor our notes list as not yet created, and a test-fire of the alert emails, whose delivery has never been tested.
7. **Issuing a key is not a migration.** Our notes' honest summary: the gateway is deployed, and consumers still hold their own keys. Two agent homes have gateway keys and still send their work elsewhere, and our notes disagree with themselves about the factories' agent homes. A consumer has moved when its requests show up under its own key in the spend log, not before.
8. **Two settings that contradict each other.** The compose file sets `STORE_MODEL_IN_DB` to `False`; `config.yaml` sets `store_model_in_db: true`. The routes and tool server added through the admin screen work, so the database store is in effect. The contradiction is still there.
9. **A capped provider key with no gateway budget.** The shared key that returned 402 needs a matching gateway budget, so the gateway refuses first, and the sum of the budgets on it must stay under the provider's cap. That provider isn't on the gateway yet, so this is still to do.

## A checklist to finish

1. Keep the master key in an admin shell. No consumer gets it.
2. List every consumer, people included. Give each a key with an alias, a small budget, a period and an explicit model list.
3. Add up the ceilings. Find any key with no ceiling and give it one.
4. Mark each route priced, estimated or free. Add rate limits where a dollar budget can't bite.
5. Know the status code your version returns for an exhausted budget, and make agents stop on it rather than retry.
6. List everything that bypasses the gateway, and where its usage is recorded. Put that list next to every report.
7. Put tools behind the gateway with a least-privileged upstream account, and write the rotation steps, including revoking the old credential.
8. Add your retry count and timeout together, and decide per caller whether a different model answering is acceptable.
9. Monitor a real completion, not only liveness. Test-fire the alerts.
10. Back up the database, keep the salt key somewhere else, and restore once.

## Conclusion

A gateway won't make AI cheap. It makes AI spend legible. Every request carries a name, every name has a ceiling, and the gaps are written down instead of discovered on an invoice. Ours took two containers on a busy host. What took longer was being honest about what the numbers leave out.

tokdio sets this up for teams: the keys, the budgets, the reports and the checks, with a person who answers for them. If your people and agents use several models and nobody can say who spent what, [Tell us the work](https://www.tokdio.com/#tell-us). For the step-by-step detail behind each section, a longer series by the author goes deeper.

## Sources

Checked on 2026-12-09. Our gateway runs `litellm-database` v1.110.3; the LiteLLM documentation describes newer releases, so confirm a field or default on your version. Our gateway README, `config.yaml`, `docker-compose.yml`, SLO documents and the shuri stack README are our own records.

- LiteLLM, "LiteLLM Proxy", https://docs.litellm.ai/docs/simple_proxy
- LiteLLM, "Virtual keys", https://docs.litellm.ai/docs/proxy/virtual_keys
- LiteLLM, "Key budgets", https://docs.litellm.ai/docs/proxy/key_budgets
- LiteLLM, "Budget reset times and timezones", https://docs.litellm.ai/docs/proxy/budget_reset_and_tz
- LiteLLM, "Budget exceeded errors", https://docs.litellm.ai/docs/proxy/budget_exceeded_errors
- LiteLLM, "Free models and budgets", https://docs.litellm.ai/docs/proxy/free_model_budgets
- LiteLLM, "Rate limits", https://docs.litellm.ai/docs/proxy/rate_limits
- LiteLLM, "Temporary budget increase", https://docs.litellm.ai/docs/proxy/temporary_budget_increase
- LiteLLM, "Team budgets", https://docs.litellm.ai/docs/proxy/team_budgets
- LiteLLM, "Spend tracking", https://docs.litellm.ai/docs/proxy/cost_tracking
- LiteLLM, "Spend logs retention", https://docs.litellm.ai/docs/proxy/spend_logs_deletion
- LiteLLM, "MCP overview", https://docs.litellm.ai/docs/mcp
- LiteLLM, "MCP configuration reference", https://docs.litellm.ai/docs/mcp_config_reference
- LiteLLM, "MCP access control", https://docs.litellm.ai/docs/mcp_control
- LiteLLM, "OpenAI-compatible endpoints", https://docs.litellm.ai/docs/providers/openai_compatible
- LiteLLM, "Usage and streaming usage", https://docs.litellm.ai/docs/completion/usage
- LiteLLM, "Reliability: fallbacks, retries, timeouts, cooldowns", https://docs.litellm.ai/docs/proxy/reliability
- LiteLLM, "Routing: retries", https://docs.litellm.ai/docs/routing
- LiteLLM, "Drop unsupported params", https://docs.litellm.ai/docs/completion/drop_params
- LiteLLM, "Health checks", https://docs.litellm.ai/docs/proxy/health
- LiteLLM, "Production best practices", https://docs.litellm.ai/docs/proxy/prod
- LiteLLM, "Rotating the master key", https://docs.litellm.ai/docs/proxy/master_key_rotations
- BerriAI/litellm, issue 12685 (memory growth), https://github.com/BerriAI/litellm/issues/12685
- QwenCloud, Qwen3.8 Max pricing, https://docs.qwencloud.com/models/qwen3-8-max
- QwenCloud, Qwen3.8 Flash pricing, https://docs.qwencloud.com/models/qwen3-8-flash
- Hetzner, Inference API (experiment), https://docs.hetzner.com/general/company-and-policy/experiments/inference/
