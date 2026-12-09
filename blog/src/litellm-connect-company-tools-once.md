---
title: "Connect Company Tools Once: MCP Servers Behind the Gateway"
description: "Put a shared tool behind your LiteLLM gateway as an MCP server: store its credential once, let each key list and call its tools, rotate the credential in one place, and limit who can reach it."
slug: "litellm-connect-company-tools-once"
date: "2026-12-09"
dateDisplay: "9 December 2026"
lastUpdated: "2026-12-09"
readingTime: "9 min read"
author: "Prakash Poudel"
tags: ["LiteLLM", "AI gateway", "MCP", "AI agents", "access control"]
---

Agents are more useful when they can reach your company's tools: analytics, tickets, documentation, the database of record. The usual way to connect one is to give every agent its own copy of the tool's credential. Ten agents, ten copies, and one day you need to change it.

This is the fifth post in our series on the LiteLLM gateway we run for our own agents and tools. The [previous post](https://www.tokdio.com/blog/litellm-sharing-the-token-budget/) covered sharing the model budget. This one covers tools. LiteLLM can sit in front of MCP servers, the Model Context Protocol servers that expose a tool to an AI client, the same way it sits in front of models. The credential is stored once in the gateway, and each caller uses the virtual key it already has.

> **Key Takeaways**
> - Store a tool's credential once, in the gateway. Callers use their own virtual key and never see it.
> - Start with a read-only tool and a read-only upstream account. The gateway does not make a tool safe; the upstream account does.
> - Rotating the credential is one update in the gateway, not a change on every machine.
> - Access is set per key, down to individual tools. Check what your keys can reach before you add a second server.

## Why put a tool behind the gateway?

Four reasons, in the order they mattered to us.

1. **One copy of the credential.** It is stored in the gateway's database, encrypted. No agent's configuration file holds it.
2. **One identity per caller.** An agent reaches the tool with the same virtual key it uses for models, so you already know who it is.
3. **One place to rotate.** When the credential changes, you update the gateway. Nothing else moves.
4. **One place to decide access.** Which keys may use which servers, and which tools on them, is set at the gateway.

The trade is that the gateway becomes the path to the tool. If the gateway is down, the tool is unreachable for every agent that depends on it.

## What we connect

Our gateway carries exactly one MCP server. From our gateway notes:

| Server | Upstream | Upstream login | Tools |
|---|---|---|---|
| `umami` | The native MCP endpoint of our Umami 3.5.1 web analytics | API key of a view-only Umami user | 23 read-only tools: traffic, sessions, events, funnels, retention, realtime |

Three choices here are worth copying.

**Read-only first.** Analytics is a good first tool. Agents ask useful questions of it, and the worst a confused agent can do is read too much.

**The upstream account carries the real limit.** The Umami user can only view. Whatever any caller does through the gateway, it cannot change a site, because the credential it borrows cannot. Gateway access rules are a second line, not the first.

**Stored in the database, not the config file.** The server is defined in the gateway's Postgres database rather than in `config.yaml`, so it survives a redeploy without a config change, and the credential never appears in a file we commit.

## How a server is added

LiteLLM offers three ways: the admin screen, the REST API, or a `mcp_servers` block in `config.yaml`. Database storage needs `store_model_in_db: true`, which our gateway already sets for model keys.

Through the API, a server with a static bearer credential looks like this. The field names match LiteLLM's MCP server request type and its authentication documentation; the token is a placeholder.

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

With `auth_type: bearer_token`, the gateway sends `Authorization: Bearer <auth_value>` to the upstream on every request. The documentation lists other types for upstreams that want an `X-API-Key` header, HTTP Basic, or OAuth.

The credential is encrypted at rest under `LITELLM_SALT_KEY`, the same key that protects stored model credentials. Our notes carry one warning about that key: it cannot be rotated. Change it and every stored credential becomes unreadable and has to be entered again. A database backup without the salt key restores servers with credentials nobody can read, so keep the two together in your restore plan.

## How a caller lists and uses the tools

There are two ways in. Both use the caller's own virtual key.

**Over REST, for scripts and checks.** This is the call we use to confirm the server is healthy after any change:

```bash
# Which servers can this key see?
curl -sS http://litellm.home/v1/mcp/server \
  -H "Authorization: Bearer $LITELLM_API_KEY"

# List one server's tools.
curl -sS 'http://litellm.home/mcp-rest/tools/list?server_id=SERVER_ID' \
  -H "Authorization: Bearer $LITELLM_API_KEY"
```

The documentation also describes `POST /mcp-rest/tools/call`, with a body of `server_id`, `name` and `arguments` (use `{}` for a tool that takes none, never `null`).

**As an MCP server, for AI clients.** The gateway serves the MCP protocol itself at `/mcp`. An MCP client points there and sends its virtual key in the `x-litellm-api-key` header:

```json
{
  "mcpServers": {
    "company-tools": {
      "url": "http://litellm.home/mcp",
      "headers": {
        "x-litellm-api-key": "Bearer sk-REPLACE_ME"
      }
    }
  }
}
```

The client then sees the tools of every server that key can reach, each name prefixed with its server's name. To expose one server only, the documentation gives a per-server path, `/<server_name>/mcp`. Its examples use a server defined in `config.yaml`; we have not confirmed the path for a server stored in the database. For Claude Code it shows:

```bash
claude mcp add --transport http company-analytics \
  http://litellm.home/umami/mcp \
  --header "x-litellm-api-key: Bearer $LITELLM_API_KEY"
```

We have checked our server with the REST tools list. Our notes do not record an AI client connected through `/mcp`, so treat the client setup above as taken from the documentation, not from our own use.

## How the credential is rotated

This is where the design pays off. Our notes describe the rotation in two steps:

1. **Make a new credential upstream.** In Umami, create a new API key as the view-only user (`POST /api/me/api-keys` in Umami's API).
2. **Update the server in the gateway.** Call `PUT /v1/mcp/server` with the master key, from inside the gateway's container.

```bash
curl -sS -X PUT http://litellm.home/v1/mcp/server \
  -H "Authorization: Bearer $LLM_ADMIN_KEY" \
  -H 'Content-Type: application/json' \
  -d '{
        "server_id": "SERVER_ID",
        "server_name": "umami",
        "alias": "umami",
        "url": "https://analytics.example.com/mcp",
        "transport": "http",
        "auth_type": "bearer_token",
        "credentials": {"auth_value": "REPLACE_ME"}
      }'
```

Send the server's whole definition, not just the new credential. Read it first with `GET /v1/mcp/server/{server_id}`. In an older LiteLLM release we read, fields left out of the update fell back to their defaults, and the default transport is not `http`. We have not confirmed whether our version still does this, so we send everything.

Then check it with the tools list above, using an ordinary virtual key, not the master key. A wrong credential fails at call time, not when you save it. Our notes make the same point about model routes: the gateway's health check can pass while a route behind it fails, so verify with a real call.

Last, delete the old key in Umami. Our notes do not record that step, so it is our advice rather than our record: until the old credential is revoked upstream, rotating it has changed nothing for whoever might hold a copy.

No agent was touched. That is the point.

## How access to a server is limited

We have not run this ourselves yet. Our gateway has no LiteLLM teams, and our notes record no MCP grant on any key. Everything in this section comes from the current LiteLLM documentation, which reflects releases newer than ours, so check each setting against your version.

**Per key.** A key's `object_permission` block lists the servers it may reach and, optionally, the tools on each:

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

Leave a server out of `mcp_tool_permissions` and the key may use all its tools. Set `mcp_servers` to `["no-mcp-servers"]` to block MCP access for a key entirely.

**Per team.** By default, a key with no MCP selection inherits its team's servers. The documentation calls that inheritance a risk: every key issued under a team silently reaches every server the team can reach, and the reach widens when the team's list grows. It recommends setting `require_key_mcp_access_defined: true` under `general_settings`, which makes the team a ceiling instead of a default, so a key reaches only what it was granted. Turn it on after your keys carry their own grants, or keys that relied on inheritance lose access.

**Per group, or for everyone.** A server can belong to `mcp_access_groups`, and a key or team granted the group gets every server in it. A server marked `allow_all_keys: true` is open to every key. The documentation suggests that only for shared, low-risk utilities.

**On the server itself.** `allowed_tools` limits which of the upstream's tools the gateway exposes at all, whatever the key.

Before you add a second server, list what each key can see with `GET /v1/mcp/server` under that key. That answers the access question for your version directly, and it is the check we would run first on our own gateway.

## What to do this week

1. Pick one read-only tool your agents ask about most often.
2. Create a dedicated, least-privileged account for it upstream.
3. Add it to the gateway as a server stored in the database, with the credential in the server, not in any agent's configuration.
4. Check it with the REST tools list under an ordinary key.
5. Write down the rotation steps, including revoking the old credential upstream, before you need them.
6. Decide which keys may reach it, and confirm with `GET /v1/mcp/server` under each key.

Next in the series: [putting your own AI machine behind the same door](https://www.tokdio.com/blog/litellm-your-own-ai-machine/). The previous post is [giving the token budget out fairly](https://www.tokdio.com/blog/litellm-sharing-the-token-budget/).

tokdio sets this up for teams: the tools, the credentials, and the access rules, with someone who answers for them. [Tell us the work](https://www.tokdio.com/#tell-us).

## Sources

Checked on 2026-12-09. Our gateway runs `litellm-database` v1.110.3; the documentation reflects newer releases, so confirm a field exists on your version.

- LiteLLM, "MCP overview and authentication", https://docs.litellm.ai/docs/mcp and https://docs.litellm.ai/docs/mcp_authentication
- LiteLLM, "MCP REST API", https://docs.litellm.ai/docs/mcp_rest_api
- LiteLLM, "Using the MCP gateway", https://docs.litellm.ai/docs/mcp_usage
- LiteLLM, "MCP access control", https://docs.litellm.ai/docs/mcp_control
- LiteLLM, "Grant MCP access", https://docs.litellm.ai/docs/mcp_grant_access
- LiteLLM, "Claude Code client setup", https://docs.litellm.ai/docs/proxy/client_setup/claude_code
- LiteLLM, "Rotating the master key" (what the salt key encrypts), https://docs.litellm.ai/docs/proxy/master_key_rotations
- Model Context Protocol, specification, https://modelcontextprotocol.io
