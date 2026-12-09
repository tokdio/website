---
title: "Putting Your Own AI Machine Behind the Same Door"
description: "How a local model on a small machine becomes one route in an AI gateway: the config entry, who may call it, how callers pick it, and how to check token counts."
slug: "litellm-your-own-ai-machine"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "8 min read"
author: "Prakash Poudel"
tags: ["LiteLLM", "AI gateway", "local models", "llama.cpp", "AI agents"]
---

We run a language model on a small Ubuntu machine called shuri. Our agents, our chat page and our software factory all use it. Some of them reach it through our LiteLLM gateway, as one more model name next to the hosted ones.

This post shows how that is wired, where the wiring is weaker than we would like, and how we check that the token counts are real. If you have a spare machine and a model that fits, you can copy the pattern this week.

> **Key Takeaways**
> - A local OpenAI-compatible server is one entry in the gateway's configuration: a name callers use, the server's address, and a key read from the environment.
> - Give the local machine its own key and a firewall list. Let the gateway decide which callers get through.
> - Callers choose local or hosted by the model name they send. A virtual key can list the names it may use.
> - A dollar budget does not limit a route that costs nothing. Limit parallel requests instead.
> - On streamed responses, ask for usage and compare it with what the gateway logged.

We use "gateway" and "route" in the sense of the [first post in this series](https://www.tokdio.com/blog/litellm-one-door-for-every-model/). Keys and budgets are covered in [a key for every person](https://www.tokdio.com/blog/litellm-a-key-for-every-person/). Tools behind the gateway are in the [previous post](https://www.tokdio.com/blog/litellm-connect-company-tools-once/).

## What is on the other side of the door?

shuri also streams games and hosts a virtual machine for our continuous integration jobs. The model shares the machine with those.

From the stack's README, as measured on 4 December 2026:

- Model: Qwen4-35B-A3B, a 4-bit quantised build, served by llama.cpp (release `b12973`) on the machine's Radeon 780M through Vulkan.
- Size: 24.7 GB of weights, plus an 11.5 GB table that stays in system RAM.
- Context: two request slots sharing 262,144 tokens, which is 131,072 per slot.
- Speed: prompts at 379 tokens a second and generation at 20.3 on an empty context. At a 16K context it was 276 and 19.4. A 600-token reply ran at 20.5 tokens a second.
- Headroom: about 8 GB of host memory left over, because the CI virtual machine takes about 14 GB.

Twenty tokens a second is slow next to a hosted model. Hold on to that when we get to what suits the machine.

The README also lists what nobody has checked: image input, behaviour after a reboot, and quality at 128K per slot.

## How does a local server become a route?

LiteLLM treats any server that speaks the OpenAI chat format as a provider. You put an `openai/` prefix on the model name and give it an address ([LiteLLM docs, OpenAI-compatible endpoints](https://docs.litellm.ai/docs/providers/openai_compatible)). This is our entry, as it stands in `config.yaml`:

```yaml
model_list:
  - model_name: shuri/qwen4
    litellm_params:
      model: openai/qwen4-35b-a3b
      api_base: http://192.168.10.15:8082/v1
      api_key: os.environ/SHURI_LLM_API_KEY
```

Four lines do the work.

- `model_name` is what callers type. We put the machine's name in front so nobody has to guess where a request goes.
- `model` tells LiteLLM to speak the OpenAI format. The name after the prefix is passed to the server. Ours serves whatever model it has loaded, whatever name a request carries, so the name is a label.
- `api_base` is the server's address, ending in `/v1`.
- `api_key: os.environ/SHURI_LLM_API_KEY` tells LiteLLM to take the key from the environment variable of that name ([docs](https://docs.litellm.ai/docs/proxy_server)). The key is never in the file.

The compose file loads that variable from a file that sits beside it on the gateway host and is not in git:

```yaml
    env_file:
      - ./shuri.env
```

```dotenv
SHURI_LLM_API_KEY=REPLACE_ME
```

Only models that need no secret belong in our `config.yaml`, so the file can be committed. Hosted models with their own provider keys are kept out of it. Our README adds those through the admin screen, where the keys are stored encrypted in the database.

Editing the file in git does not change the running gateway. A guarded playbook copies it over:

```bash
ansible-playbook deploy_cosmo_litellm.yml \
  -e apply_litellm=true -e litellm_confirmation=DEPLOY-LITELLM
```

Then test the route end to end, not by reading the file:

```bash
curl -sS http://litellm.home/v1/chat/completions \
  -H "Authorization: Bearer $LITELLM_API_KEY" \
  -H 'Content-Type: application/json' \
  -d '{"model":"shuri/qwen4","messages":[{"role":"user","content":"ping"}]}'
```

When we moved to this model on 4 December, the README says the route was checked with a live completion through the gateway.

## Who is allowed to call the machine?

Two different checks run, and they answer two different questions.

On shuri, the llama.cpp server starts with an API key file, so a request without the key is refused. A small firewall rule in front of port 8082 also drops everything except a list of source addresses:

```text
iifname "lo" tcp dport 8082 accept
ip saddr { 192.168.10.7, ...  } tcp dport 8082 accept
tcp dport 8082 drop
```

That tells the machine who may knock. It cannot tell one person from another, because the key is a single shared key.

The gateway answers the second question. It checks each caller's virtual key, applies that key's budget and records who spent what. Our README says it plainly: LiteLLM authenticates callers at the gateway. So the machine never learns who is asking, and we do not want it to. Adding a person means issuing a key at the gateway, not editing the machine.

Our own setup is weaker than the neat version of this story. The firewall list is not just the gateway. It holds the union of the lists of two models that came before, so six source addresses are allowed, including the gateway host, Heimdall, the factory host and the operator's Mac. Our Open WebUI chat page also points at the machine directly. Those callers skip the gateway, so the gateway's logs do not show their use.

If you want the gateway to be the only door, shrink the list to the gateway's address and point every other consumer at the gateway. We have not done that yet.

## How do callers choose the local model or a hosted one?

By the name in the request. Same address, same format, different `model`:

```bash
# local, on shuri
curl -sS http://litellm.home/v1/chat/completions \
  -H "Authorization: Bearer $LITELLM_API_KEY" -H 'Content-Type: application/json' \
  -d '{"model":"shuri/qwen4","messages":[{"role":"user","content":"Summarise this diff."}]}'

# hosted, one of our Qwen Cloud routes
curl -sS http://litellm.home/v1/chat/completions \
  -H "Authorization: Bearer $LITELLM_API_KEY" -H 'Content-Type: application/json' \
  -d '{"model":"qwen-cloud/qwen3.8-flash","messages":[{"role":"user","content":"Summarise this diff."}]}'
```

A virtual key can carry a list of the names it may call, so you decide which consumers can reach the local route at all. On our gateway the route is open to a key issued to a person, a second engineer, as well as to the keys our agents use. This is the issuing command from our README, with a placeholder alias and the local route added. The admin key is the gateway's master key, kept for minting only:

```bash
curl -sS -X POST http://litellm.home/key/generate \
  -H "Authorization: Bearer $LITELLM_ADMIN_KEY" -H 'Content-Type: application/json' \
  -d '{"key_alias":"example-agent","max_budget":5,"budget_duration":"30d",
       "models":["shuri/qwen4","qwen-cloud/qwen3.8-flash"]}'
```

The fields are those in the [LiteLLM key documentation](https://docs.litellm.ai/docs/proxy/key_budgets). Our own README example for this command lists older model names, so check yours against the live list before copying it.

One catch matters here. Our config gives the local route no price. A dollar budget counts spend, and the local route adds none. Our factory's run records show $0.00 for runs on this route. So `max_budget` will not stop a runaway agent from using the machine all day.

Cap the use instead. LiteLLM keys take `max_parallel_requests`, `rpm_limit` and `tpm_limit`, and a route can take `max_parallel_requests` in its own `litellm_params` ([docs](https://docs.litellm.ai/docs/proxy/rate_limits)). Our machine has two slots, so two parallel requests is the natural ceiling. We have not set a limit yet; our `config.yaml` has none.

## What work suits a local model?

This part is our judgement, from the numbers above. The README does not say.

**It suits work where nobody waits.** At about 20 tokens a second, a long answer takes minutes. A batch job, an overnight summary or an agent working through a task list does not care. A person watching a screen does.

**It suits work you would rather not send out.** The prompt goes from the gateway to a machine on our own network. The gateway stores token counts and cost by default, not prompt text, according to the README.

**It suits repeat work that would otherwise be billed.** Our software factory has run engineering tasks on this route, and its scoreboard names the model on each run. It costs electricity, not tokens.

**It does not suit what has not been checked.** Image input, very long contexts and the first minutes after a reboot are all on the README's "not verified" list.

**It does not suit anything that must not fail.** One machine, shared with games and a CI virtual machine, is one machine. The [next post](https://www.tokdio.com/blog/litellm-when-a-provider-is-down/) covers what happens when a route fails.

## How do you confirm token counts on streamed responses?

A streamed reply arrives in pieces, and the token total comes in a last chunk only if the caller asks for it and the server provides it. LiteLLM's own documentation warns about the case that applies to us: for a self-hosted route, check that the server returns usage when asked, or tokens and cost for that route read as zero ([docs](https://docs.litellm.ai/docs/harness/opencode)).

Ask for it with `stream_options`:

```bash
curl -sSN http://litellm.home/v1/chat/completions \
  -H "Authorization: Bearer $LITELLM_API_KEY" -H 'Content-Type: application/json' \
  -d '{"model":"shuri/qwen4","stream":true,
       "stream_options":{"include_usage":true},
       "messages":[{"role":"user","content":"Count to ten."}]}'
```

The last data line before `[DONE]` should have an empty `choices` list and a `usage` object ([docs](https://docs.litellm.ai/docs/completion/usage)). If it does not, the server or the gateway is dropping it.

Then open the admin screen's Logs or Usage page and find the same request. The recorded prompt and completion tokens should match the chunk. Our README tells us to make this check. It does not record a result, so we have no comparison to publish.

LiteLLM can also add usage to every stream without the caller asking, with `always_include_stream_usage: true` under `general_settings`. We have not run that setting.

One warning from our own README, for a different reason: a displayed `$0.00` can be rounding. On the local route it is also just the missing price. For this route, read tokens, not dollars.

## What to do this week

1. Start the model server with an API key and a source-address firewall rule.
2. Add one `model_list` entry with `openai/`, the address and `os.environ/` for the key.
3. Put the key in an untracked file, load it in compose, deploy, and test with `ping`.
4. Cap parallel requests so the machine's slots are the limit.
5. Stream one request with usage turned on, and match it to the log.

tokdio sets this up for teams. [Tell us the work](https://www.tokdio.com/#tell-us) and we will say what we would put behind your gateway.

## Sources

All retrieved 2026-12-09. The gateway's configuration and README, and the shuri stack README, are our own records.

- LiteLLM, "OpenAI-Compatible Endpoints", https://docs.litellm.ai/docs/providers/openai_compatible
- LiteLLM, "Proxy server: reference API keys from the environment", https://docs.litellm.ai/docs/proxy_server
- LiteLLM, "Rate limits", https://docs.litellm.ai/docs/proxy/rate_limits
- LiteLLM, "API key budgets", https://docs.litellm.ai/docs/proxy/key_budgets
- LiteLLM, "Usage and streaming usage", https://docs.litellm.ai/docs/completion/usage
- LiteLLM, "Use with OpenCode" (note on self-hosted usage), https://docs.litellm.ai/docs/harness/opencode
