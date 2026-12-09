---
title: "When a Provider Is Down: Fallbacks and Honest Errors"
description: "What our AI gateway does when a model fails: retries, timeouts, the fallbacks we have not configured, three quiet failures, and how we watch the gateway."
slug: "litellm-when-a-provider-is-down"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "9 min read"
author: "Prakash Poudel"
tags: ["LiteLLM", "AI gateway", "reliability", "monitoring", "AI agents"]
---

Every model you depend on will fail some day. A gateway can soften that. It can also hide it, which is worse. This post covers the three reliability settings we run, what fallbacks are and why our gateway has none, three failures that look like success, and how we watch the whole thing.

We say "not run" where we have not run something. Where we say "the documentation says", we read the current LiteLLM documentation on 9 December 2026. We run v1.110.3, and the documentation is not pinned to that exact release.

> **Key Takeaways**
> - Our gateway sets `num_retries: 2`, `request_timeout: 600` and `drop_params: true`. It configures no fallbacks.
> - A fallback changes which model answers. Add one only where the caller can accept that.
> - A passing liveness check, an expired provider key and a provider's monthly cap all fail later or elsewhere than you expect. Test each end to end.
> - Our availability target is 99.5% over 28 days. It is provisional and it measures liveness only.

This is the seventh post in the series. The [last one](https://www.tokdio.com/blog/litellm-your-own-ai-machine/) put a local model behind the gateway. The [next one](https://www.tokdio.com/blog/litellm-what-we-got-wrong/) lists what we got wrong.

## What do our three settings do?

This is the whole reliability section of our `config.yaml`:

```yaml
litellm_settings:
  drop_params: true
  num_retries: 2
  request_timeout: 600
```

**`num_retries: 2`.** LiteLLM retries a failed call to the same model name twice before it gives up. The documentation's example describes the setting as retrying "on each model_name". So a call can be tried three times.

**`request_timeout: 600`.** A call that takes more than 600 seconds raises a timeout error. Ten minutes is long. The file does not say why we chose it. Our reading is that the local model is slow and reasons before it answers. Put the two settings together and one stuck call could hold a caller for around thirty minutes, by simple arithmetic. We have not timed that.

**`drop_params: true`.** Providers disagree about which OpenAI-style parameters they accept. With this on, LiteLLM drops a parameter the backend does not support instead of returning a 400 ([docs](https://docs.litellm.ai/docs/completion/drop_params)). It only drops unsupported OpenAI parameters. Others pass through to the provider.

The cost of that last setting is quiet. A caller asks for a structured response format, the backend cannot honour it, and the call still succeeds with plain text. If your callers check their own output, that is fine. If they trust it, you have traded a loud error for a silent one.

There are also retries outside the gateway. Our factory's record for 5 and 6 December shows agent runs that restarted three times and then stopped, on a "502 status code (no body)" from the gateway in one case and on a name, `litellm.home`, that would not resolve in others. The record gives no cause for the 502. The name lookup failed before any request reached the gateway. Both are a reminder that a failure can happen in more than one place, and each place may retry on its own.

## Does our gateway have fallbacks?

No. The `config.yaml` has no `fallbacks`, no `default_fallbacks` and no router settings. Our README's opening line says the gateway holds "failover" in one place. That is aspiration, not the file. We have not exported the routes stored in the database to check them for settings of their own.

A fallback tells the gateway: if this model name fails after its retries, try that one. The documentation shows the shape ([reliability docs](https://docs.litellm.ai/docs/proxy/reliability)):

```yaml
litellm_settings:
  fallbacks: [{"shuri/qwen4": ["qwen-cloud/qwen3.8-flash"]}]
```

We have not run this ourselves yet. Facts from the documentation:

- Fallbacks are tried in the order listed, after the retries on the first name are used up.
- `fallbacks` covers errors in general, such as a rate limit. Context-window overflows and content-policy refusals have their own settings, `context_window_fallbacks` and `content_policy_fallbacks`.
- `default_fallbacks` names a group to try when a model with no entry of its own fails.
- The hop limit is `max_fallbacks`, which defaults to 5.
- A caller can also send `fallbacks` in a single request's body.

Think before you add one, because a fallback changes the answer. It may change the model, the quality and the price. For us it could also change where a prompt goes: from a machine on our network to a hosted provider. A fallback is right for a caller that does not care which model answered. It is wrong for one that needs the local route for privacy.

A fallback can also hide an outage from you. The caller sees a success, so check the gateway's logs, where the public name and the upstream model are recorded separately.

### Where do our agents fail over?

In the agents, not the gateway. Two of our Hermes agent homes have their own provider order, written down in a runbook. The gateway is the second of four tiers:

| Tier | Provider |
|---|---|
| Primary | Claude, on a subscription login, outside the gateway |
| 1 | `qwen-cloud`, through the gateway, on a key with a budget |
| 2 | A free model on Nous |
| 3 | OpenAI Codex |

The runbook marks this plainly as not applied to any host yet. The live agents still run the order they had before.

An agent that fails over itself knows its task and can decide whether a weaker model is acceptable. The gateway cannot. The cost is that each agent carries its own list.

## Which failures look like success?

Three, all from our README.

**The liveness check passes while a route fails.** `/health/liveliness` returns 200 when the process is up. The documentation says it checks no dependencies. `/health/readiness` adds a database check, still not a model check. A route can be broken, or a provider can reject you, while both stay green ([health docs](https://docs.litellm.ai/docs/proxy/health)).

The model-level check is `GET /health`. It sends a real test request to each model, so it costs tokens each time unless you turn on background checks (`background_health_checks` and `health_check_interval` under `general_settings`). We have not turned them on. What we do is send one real request after any change:

```bash
curl -sS http://litellm.home/v1/chat/completions \
  -H "Authorization: Bearer $LITELLM_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"hetzner/qwen3.8-27b","messages":[{"role":"user","content":"ping"}]}'
```

**An expired provider key fails only at call time.** The key sits encrypted in the database. Nothing tests it until a request uses it. Then it comes back through the gateway as the provider's 401. Our README says so for Hetzner. A 401 can also be the gateway rejecting the caller's own key, so read the error text before you rotate anything. The documentation shows the gateway's own rejection as "Authentication Error, Invalid API key provided." A provider's 401 should read differently, though we have not captured one to show you.

**A provider's monthly cap arrives as a payment error.** Our shared OpenRouter key has a monthly cap and has already returned HTTP 402. The README's remedy is a matching gateway budget, so the gateway stops the caller before the provider does. Budget exceeded errors come from the gateway itself, before any provider call, and read as `budget_exceeded`.

Two cautions here. First, our README says the result is "a clean 429". The documentation for the version we run says the default status is 422, changed from 429 in v1.104.0 because SDKs retry a 429 on their own, and a retry cannot help once a budget is spent. You can set `budget_exceeded_status_code: 429` to get the old behaviour. We have not, so for us it is 422. Second, the README lists the budget as something to do. We cannot tell from the repository whether it exists. The sum of the keys' budgets must also stay under the provider's cap, or the gateway will not hit it first. That is our reasoning, not the README's.

## What do we watch, and what do we not?

**Availability target.** 99.5% over 28 days, which leaves 201.6 minutes of error budget per window. The measure is `probe_success` for `/health/liveliness` from a probe on a separate monitoring host, divided by all probes in the window. Three Uptime Kuma alerts read burn-rate rules from Prometheus: fast, slow and ticket. The SLO document marks the target as provisional.

It measures liveness only, so by the section above it cannot see a broken route.

Our error budget policy says what the budget changes:

| Budget remaining | Action |
|---|---|
| Over 50% | Normal change cadence |
| 25 to 50% | Change the host only for fixes and security updates |
| Under 25% | Freeze non-essential changes; reliability work next |
| Exhausted | Freeze until recovered or the owner records an exception; write a postmortem |

**Not done yet, as our sources mark it:**

- No measured history. The target stays provisional until one full 28-day window is recorded.
- All three alert levels go to one email channel. The SLO document says delivery through it was not test-fired.
- No plain Uptime Kuma monitor on the gateway itself. The README calls it a manual step in the Kuma screen. The inventory lists it as open.
- Nothing in our sources shows a per-route check running on a schedule. That is the gap the section above describes.

**Memory limit and restart policy.** The gateway container has `mem_limit: 1536m` and `restart: unless-stopped`. The reason is a public report that LiteLLM's memory climbs over days until a restart ([issue 12685](https://github.com/BerriAI/litellm/issues/12685)). We have not reproduced it. The host also runs our web app, its worker, a CI runner, two image builders and a proxy in about 6.1 GiB, so a leak would starve its neighbours. A limit turns "eats the host" into "restarts and shows up in Kuma". The database container is limited to 512 MB. If Kuma starts flapping, read `docker stats` first.

One Docker detail: `restart: unless-stopped` restarts a container that exits, as an out-of-memory kill does. It does not restart one that is only marked unhealthy.

**Nightly dump, and what it leaves out.** A timer runs `pg_dump` at 03:40 local time, compresses the result and writes it to a shared drive. It keeps 14 dumps. The dump does not contain `LITELLM_SALT_KEY`. That key encrypts every provider key stored through the admin screen, so a restore needs the dump and the key together. Without the key, every provider key has to be entered again. The key cannot be rotated. We keep it in our password manager. Our README records no restore test, and it warns that the shared drive is not host-isolated, so do not treat the dump as secret-free.

## What to do this week

1. Write down your retry and timeout settings and add the two together.
2. Decide per caller whether a different model answering is acceptable. If not, add no fallback.
3. Send one real request per route after every key change.
4. Set a gateway budget below each provider's cap, and know the status code your version returns.
5. Put the salt key where the dump is not.

tokdio sets this up for teams. [Tell us the work](https://www.tokdio.com/#tell-us) and we will say what we would watch in your gateway.

## Sources

All retrieved 2026-12-09. Our gateway configuration, README, SLO documents and agent runbook are our own records.

- LiteLLM, "Reliability: fallbacks, retries, timeouts, cooldowns", https://docs.litellm.ai/docs/proxy/reliability
- LiteLLM, "Drop unsupported params", https://docs.litellm.ai/docs/completion/drop_params
- LiteLLM, "Health checks", https://docs.litellm.ai/docs/proxy/health
- LiteLLM, "Budget exceeded errors", https://docs.litellm.ai/docs/proxy/budget_exceeded_errors
- BerriAI/litellm, issue 12685 (memory growth), https://github.com/BerriAI/litellm/issues/12685
