---
title: "AI Made Attackers Faster. Patch Vulnerabilities Faster."
description: "CVE volume passed 72,000 in nine months of 2026 and mean time to exploit has gone negative. A plan: automate signals, let AI prepare fixes, keep rollback."
slug: "ai-made-attackers-faster"
date: "2026-12-02"
dateDisplay: "2 December 2026"
updatedDisplay: "24 December 2026"
lastUpdated: "2026-12-24"
readingTime: "13 min read"
author: "Prakash Poudel"
tags: ["vulnerability management", "software supply chain", "AI agents", "software factory", "DevSecOps"]
---

In the first nine months of 2026, the CVE Program published 72,812 vulnerability records. The whole of 2025 produced 48,244. In 2005 the annual figure was 6,708. Meanwhile, the median time to fully resolve a known-exploited flaw is 43 days. Attackers don't wait 43 days. Some don't wait for the patch.

This post is the plan we built for our own products, and a record of what broke when we tested it. You'll get the numbers, the architecture, the guardrails, and the part most teams skip: rollback.

It is written for technical readers. If you run the company rather than the servers, start with [Security updates should not wait for a quiet week](/blog/security-updates-that-do-not-wait/).

> **Key Takeaways**
> - Vulnerability exploitation now starts 31% of breaches, the top entry point (Verizon, 2026 DBIR).
> - Let existing software find problems. Spend AI on preparing and checking fixes.
> - Give AI merge rights through CI, never server access.
> - No tested rollback, no automation. The database is the hard part.

## How much worse has security got in the AI era?

The CVE Program's [published-records data](https://www.cve.org/About/Metrics) for 2026 shows 72,812 new CVEs for January to September alone, against 48,244 for all of 2025 and 6,708 for 2005. Volume has grown roughly tenfold in two decades, and the steepest part of the curve is the last three years.

<figure>
<div class="chart">
<svg viewBox="0 0 640 370" role="img" aria-label="Bar chart of CVE records published per year from 2005 to 2026" xmlns="http://www.w3.org/2000/svg">
  <title>CVE records published per year</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">CVE records published per year</text>
  <line x1="40" y1="300" x2="620" y2="300" stroke="currentColor" stroke-opacity="0.4"/>
  <g fill="#8f7a66">
    <rect x="50" y="277.9" width="50" height="22.1"/>
    <rect x="122" y="284.7" width="50" height="15.3"/>
    <rect x="194" y="278.6" width="50" height="21.4"/>
    <rect x="266" y="239.4" width="50" height="60.6"/>
    <rect x="338" y="204.5" width="50" height="95.5"/>
    <rect x="410" y="167.9" width="50" height="132.1"/>
    <rect x="482" y="141" width="50" height="159"/>
  </g>
  <rect x="554" y="60" width="50" height="240" fill="#ffbb68"/>
  <g font-size="12" text-anchor="middle" fill="currentColor">
    <text x="75" y="271">6,708</text>
    <text x="147" y="278">4,639</text>
    <text x="219" y="272">6,494</text>
    <text x="291" y="233">18,375</text>
    <text x="363" y="198">28,961</text>
    <text x="435" y="161">40,077</text>
    <text x="507" y="135">48,244</text>
    <text x="579" y="54">72,812</text>
    <text x="75" y="320">2005</text>
    <text x="147" y="320">2010</text>
    <text x="219" y="320">2015</text>
    <text x="291" y="320">2020</text>
    <text x="363" y="320">2023</text>
    <text x="435" y="320">2024</text>
    <text x="507" y="320">2025</text>
    <text x="579" y="320">2026</text>
    <text x="579" y="336">Q1–Q3 only</text>
  </g>
</svg>
</div>
<figcaption>Source: CVE Program, Published CVE Records metrics. The 2026 bar covers January to September only. Years are not evenly spaced: the first four bars are five years apart, the last four are consecutive.</figcaption>
</figure>

Is all of that AI? No. A CVE count measures reporting, not risk. Trend Micro's 2026 analysis, ["Making Sense of the Vulnpocalypse"](https://www.trendmicro.com/en_us/research/26/g/making-sense-of-the-vulnpocalypse.html), notes that under 1% of CVEs are actively exploited, and that the share rated critical fell between 2024 and 2025. Part of the surge is reporting practice.

But AI is clearly in the discovery loop now. In May 2026, Anthropic's ["Project Glasswing: initial update"](https://www.anthropic.com/research/glasswing-initial-update) reported more than ten thousand high- or critical-severity findings with its partners. Only 75 of 530 disclosed high- or critical-severity bugs had been patched at the time. The bottleneck has moved from finding to fixing.

Attackers use the same tools. In November 2025, Anthropic's report ["Disrupting the first reported AI-orchestrated cyber espionage campaign"](https://www.anthropic.com/news/disrupting-AI-espionage) described an operation where the model did an estimated 80 to 90% of the work. That figure is self-reported, and the campaign succeeded in only a few cases. Mandiant's M-Trends 2026 is careful too: it says 2025 was not the year breaches became a direct result of AI.

To sum up: more flaws are being found than ever. Finding them is getting cheaper for both sides. And the people who must fix them haven't sped up.

## Speed matters more than volume

Mandiant's [M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026) put the mean time to exploit at an estimated minus seven days for 2025, a mean pulled below zero by flaws exploited before any patch existed. Its earlier series ran 63 days in 2018–19, then 44, 32, and 5 in 2023 (excluding outliers). Defenders went the other way.

<figure>
<div class="chart">
<svg viewBox="0 0 640 230" role="img" aria-label="Chart showing two separate measures: mean time to exploit from Mandiant and median time to full resolution from Verizon" xmlns="http://www.w3.org/2000/svg">
  <title>Two clocks, not one timeline: mean time to exploit (Mandiant) and median time to full resolution (Verizon)</title>
  <text x="20" y="24" font-size="16" font-weight="600" fill="currentColor">Two clocks, not one timeline (days)</text>
  <line x1="140" y1="50" x2="140" y2="190" stroke="currentColor" stroke-opacity="0.6" stroke-dasharray="4 3"/>
  <text x="140" y="208" font-size="12" text-anchor="middle" fill="currentColor">Day 0 of each measure</text>
  <rect x="77" y="70" width="63" height="34" fill="#e88d79"/>
  <text x="150" y="92" font-size="13" fill="currentColor">Mandiant: exploitation about 7 days before a patch (mean, 2025)</text>
  <rect x="140" y="130" width="387" height="34" fill="#d69b63"/>
  <text x="150" y="124" font-size="13" fill="currentColor">Verizon: 43 days to full resolution (median, 2026 report)</text>
</svg>
</div>
<figcaption>Sources: Mandiant, M-Trends 2026 (mean time to exploit, an estimate across exploited vulnerabilities it tracked); Verizon, 2026 Data Breach Investigations Report (median time to full resolution of known-exploited vulnerabilities). These are different populations with different starting points, drawn side by side for scale only.</figcaption>
</figure>

[Verizon's 2026 Data Breach Investigations Report](https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf) found exploitation of vulnerabilities is now the most common way in, at 31% of breaches. Organisations fully remediated only 26% of known-exploited vulnerabilities, down from 38% a year earlier. The median time to full resolution rose from 32 days to 43.

On Mandiant's mean, exploitation starts before the patch. On Verizon's median, full remediation takes six weeks. Different populations, same direction. You can't hire your way out of that gap.

## Why should you automate signals before you automate fixes?

Sonatype's [2026 State of the Software Supply Chain report](https://www.sonatype.com/state-of-the-software-supply-chain/2026/vulnerability-management) restated that roughly 95% of vulnerable components downloaded already had a fixed version available. Most teams don't lack a fix. They lack a fast, reliable signal that a fix applies to them.

A signal is only useful if it's specific. "A Rails vulnerability was announced" is news. "Your lockfile pins a version inside the affected range, and version X fixes it" is a signal. The difference is matching by exact package version, not by technology name.

That matching is a solved problem, and it's free:

- **OSV.dev** aggregates advisories for most language ecosystems in one schema, with exact affected and fixed versions.
- **osv-scanner** matches a lockfile against that data, online or fully offline.
- **CISA's Known Exploited Vulnerabilities catalogue** lists flaws known to have been exploited. It held 1,810 entries at the end of November 2026.
- **Renovate** reads the same advisory data and opens the upgrade as a pull request.

We started this project planning to publish our own advisory feed for our stacks. We dropped the idea within an hour. We'd have been re-publishing open data, later and worse. The right amount of feed to build is none.

Get the signal layer boring and trustworthy first. Everything after it depends on one property: a scan that didn't really happen must never look clean. We'll come back to why that's harder than it sounds.

## Spend AI tokens on fixes, not lookups

DARPA's [AI Cyber Challenge final results](https://darpa.mil/news/2025/aixcc-results), published in August 2025, showed AI systems finding 54 of 63 synthetic vulnerabilities and patching 43, with an average patch submitted in 45 minutes at about $152 per task. AI is good at fixes. It's a poor and costly replacement for a version-range lookup.

So split the work by what each side does well.

| Job | Who does it | Why |
|---|---|---|
| Know which advisories exist | Open data | Already aggregated, already free |
| Match advisories to your code | A scanner | Deterministic, repeatable, auditable |
| Open the version bump | A dependency bot | Most fixes are a one-line upgrade |
| Fix what the bump broke | AI | Needs reading code and tests |
| Judge whether a change is safe to merge | Rules first, then AI | Rules can't be talked out of it |
| Decide policy and exceptions | A human | Accountability doesn't delegate |

### Turning signals into pull requests

The common case needs no AI at all. The bot opens a pull request that moves one package to its fixed version. Tests run. If they pass, you're most of the way there.

AI earns its place on the rest. The upgrade breaks a test. The only fix is a major version with a changed API. The vulnerable package is a transitive dependency the bot won't touch. No fixed release exists yet and you need a mitigation. Each of these becomes a task for an AI engineer working on a branch, with the failing check as its definition of done.

### Automated merges, with rules in front of the AI

Here's the pattern we designed for dependency updates. It isn't live on our application repositories yet. The AI doesn't merge. It casts a vote, as a commit status on one exact commit. Branch protection requires that vote plus green CI. The platform does the merge.

Before any model is asked, deterministic rules run:

- The pull request must come from the bot, and so must every commit on it.
- Only the dependency manifest and lockfile may change.
- The targeted package must land on a version the advisory itself lists as fixed.
- No other package may jump a major version or appear from nowhere.
- Every package must come from the expected registry, at the expected URL.
- A fresh scan of the result must show the advisory gone and nothing new.

Only then does a reviewing model look at the change. It can veto. It can't approve something the rules rejected.

### Guardrails: when to merge, when to notify

An automated reviewer needs more than two answers. Our design has five.

| Outcome | Meaning | What happens |
|---|---|---|
| Approved | Every rule and check passed | The platform merges |
| Needs engineer | Tests fail, or the fix is a major version | An AI engineer takes the branch |
| Escalate to owner | The change touches CI, deploy or secrets config | A human decides, always |
| Cannot evaluate | Scanner, data or evidence is missing or stale | No vote; the gap is reported |
| Pending | Checks still running | Wait |

"Cannot evaluate" is the one that matters most. Automation that turns missing evidence into a pass is worse than none.

We learned that the direct way. Before trusting any of this, we had independent reviewers attack it. They got our first version to approve pull requests it should have refused. One had a second package quietly jumping a major version beside the real fix. Another had a lockfile entry with a trusted package's name that pointed at a different download. A third carried text in a package's licence field telling the reviewing model to pass it, and that text reached the prompt. None of it was live, and all of it would have shipped that way.

We also found the scanner we rely on prints a valid, empty-looking result when its database is missing. The only clue is the exit code. And our own refresh job could re-stamp an old database as fresh. A two-month-old dataset reported "no matches" on a lockfile with 82 real findings.

We have since closed the wrong-approval paths in the reviewer's source. The idea survived the review. What changed is our order of work: test the guardrails as hard as an attacker would, then switch on the merge.

## Merge permission is not production access

Google's 2025 DORA report, ["State of AI-assisted Software Development"](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), found that AI adoption still has a negative relationship with software delivery stability, even as it improves throughput. That's a reason to keep AI away from servers. It isn't a reason to keep humans in every loop.

Humans are slow at exactly the wrong steps. Noticing an advisory, working out whether it applies, finding the fixed version, checking the changelog: each step waits on someone's attention, and the queue keeps growing. Give that work to machines. Hand people a finished analysis and a tested fix to review.

And be precise about what "merge" grants. In the design we've built and reviewed as source, which isn't live on our application repositories yet:

- The reviewing agent would hold no server credentials.
- It couldn't approve a change to CI, deploy or secrets configuration. Those go to a human.
- A merge would trigger the same pipeline any human merge triggers.
- That pipeline must build, test, deploy, check health, and roll back on failure before a repository qualifies.

The agent's authority ends at a commit status. Production is changed by CI, under rules a person wrote and can read.

## None of this works without rollback

The [2024 DORA report](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report) estimated a 7.2% reduction in delivery stability as AI adoption increased. More changes, shipped faster, means more bad changes. If you can't undo a release in minutes, automating merges only automates outages.

The minimum bar before any unattended merge:

1. Every deploy records the version it replaced.
2. A health check runs after deploy, against the real application.
3. Failure triggers rollback automatically, without a person awake.
4. You've rehearsed it. An untested rollback is a guess.

### The database: the rollback monster

Code rolls back. Data doesn't. If a release drops a column and you redeploy yesterday's code, yesterday's code crashes. This is where most rollback plans quietly stop being true.

What makes it survivable:

- **Expand, then contract.** Add the new column or table first. Ship code that works with both shapes. Remove the old shape in a later release, once nothing reads it. Every single deploy stays reversible.
- **Never mix schema and behaviour in one step.** A migration that both changes structure and requires new code can't be rolled back in halves.
- **Classify migrations automatically.** Additive ones can ship unattended. Destructive ones go to a human. Tools like strong_migrations for Rails catch the dangerous patterns in CI.
- **Back up before you migrate, and verify the backup.** Restore it at least once, or you don't know that you can.
- **Know your real undo.** For destructive changes, the undo is point-in-time recovery, not a down migration. Know how long it takes and how much data it loses.
- **Prefer rolling forward for data fixes.** Sometimes the safe move is a new fix, not a reversal.

A dependency bump rarely changes your schema. That's exactly why it's the right first thing to automate.

## Is a regularly updated repo really less prone to attack?

Datadog's [State of DevSecOps report](https://www.datadoghq.com/state-of-devsecops/), using January 2026 data, found the median dependency sits 278 days behind its latest major version. Services deployed less than monthly lagged 295 days, against 172 for teams deploying daily. Stale code piles up known flaws, and makes each urgent fix harder.

Think about what a critical advisory demands of a neglected app. The fix is three major versions ahead. Upgrading means rewriting code under pressure, during an incident. A team that updates weekly applies a one-line patch.

A 2025 study of 10,000 Maven artifacts, ["Faster Releases, Fewer Risks"](https://arxiv.org/abs/2503.24349), found faster release cycles associated with fewer CVEs in the dependency chain. It's a correlation, not proof.

There's a real tension here, though. Sonatype's 2026 report counted more than 454,600 new malicious packages in 2025. CISA's [September 2025 alert on the Shai-Hulud worm](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem) covered over 500 compromised npm packages. Update too eagerly and you install the attack. Datadog found half of organisations pull new versions within a day of release, and that a one-week cooldown could prevent a majority of malicious dependencies from taking root.

Our rule for resolving the conflict: our floor for routine updates is seven days. In the reviewer we're building, a security fix may skip the wait only when the advisory itself names that version as the fix. Every other package that moves in the same change must still be a week old.

## Other areas that still need looking after

Veracode's ["Spring 2026 GenAI Code Security Update"](https://www.veracode.com/blog/spring-2026-genai-code-security) found 45% of AI code-generation tasks introduced a known flaw in its benchmark. Dependency patching is one front. Several others stay open, and the same loop of signal, fix and guarded merge applies to most.

- **Your own code.** Static analysis already finds injection and unsafe patterns. Route findings to a fix, not just a comment.
- **Container images and operating system packages.** A lockfile scanner can't see your base image. Image scanners can.
- **The pipeline itself.** In March 2025 a compromised GitHub Action leaked secrets from 218 repositories, per Endor Labs' analysis [reported by SecurityWeek](https://www.securityweek.com/impact-root-cause-of-github-actions-supply-chain-hack-revealed/). Datadog found 71% of organisations never pin actions to a hash.
- **Transitive dependencies.** Many bots only raise fixes for direct ones. Scan the whole lockfile.
- **Secrets.** Detection can be automated. Rotation is a human job.
- **Authorisation logic.** A tool can find the missing check. The right policy is a product decision.
- **Production errors.** An exception tracker is a signal source too. A failing test plus a fix is a natural AI task.
- **The agents' own tools.** Your AI engineers have dependencies, plugins and credentials. Scan those as well.

## Is this foolproof?

No. VulnCheck's ["State of Exploitation 2026"](https://www.vulncheck.com/blog/state-of-exploitation-2026) reported that 28.96% of the known-exploited vulnerabilities in its own catalogue for 2025 were exploited on or before the day their CVE was published. Nothing that waits for an advisory can stop those. This approach targets the 43-day remediation lag, not exploitation that starts before day zero.

Other limits are worth saying out loud. Open data lags. Scanners miss ecosystems. A model can be fooled, which is why rules sit in front of it. And our own review found real holes in a design we thought was careful.

But compare the alternative. Today the median full fix for a known-exploited flaw takes 43 days. Cutting that, with a tested rollback behind it, is the gain we're aiming for. We haven't measured it yet. Your line of defence won't be perfect, but it should be better than waiting six weeks.

## The software factory, Tokdio and Aegis

A software factory is a simple idea. Treat engineering work as a production line with named stations, clear hand-offs and inspection at each step. AI crews do the bounded work. People set intent, authority, budgets and approvals.

The value of the factory framing is inspection. A crew that writes code quickly is common now. A line where every hand-off carries evidence, every station has one owner, and a failed check stops the work is rarer, and it's what makes unattended fixes defensible.

That's how Tokdio is organised. Each mission moves through institutions that own outcomes. **Aegis** owns Build, Verify and Release. The vulnerability pipeline in this post is designed as Aegis work: a signal arrives, a fix is prepared, evidence is attached, and the decision is meant to be recorded where the operator can see it, in Olympus.

Where are we today? As of 24 December 2026:

- **In use:** our software factory prepares security updates when we ask for them, and brings them back tested. One was [ready for review in 5 minutes and 51 seconds](/blog/security-updates-that-do-not-wait/). On codebases where we allow it, the factory also merges its own changes once every required check has passed on that exact commit.
- **Built:** the offline advisory database, the multi-project scanner intake, and the pull-request reviewer with the five outcomes above. The reviewer is set up for two infrastructure repositories, for routine version updates only.
- **Not yet switched on:** advisory-driven dependency updates that merge unattended on application repositories. Each repository will start in report-only mode, where the reviewer records what it would have decided and a human still merges.

If the reviewer and the human agree for long enough, it earns the vote.

You can see how a mission moves through each institution on the [Tokdio home page](https://www.tokdio.com/).

**Want this for your product?** [Join the waiting list for early access](/sindri/), and tell us which problem you want solved first.

## Frequently Asked Questions

### Do I need AI to patch vulnerabilities faster?

Not for most of them. Sonatype's 2026 report found about 95% of vulnerable components downloaded already had a fixed version available. A dependency bot and a scanner handle that without a model. AI helps with the remainder: broken tests, major upgrades and fixes with no clean release.

### Is it safe to let AI merge code?

Only behind deterministic rules and required CI. Google's 2025 DORA report still links AI adoption with lower delivery stability, so treat the model as an extra veto, not the decision-maker. Let it post a vote on one exact commit. Let branch protection and your pipeline do the merge and the deploy.

### How quickly are vulnerabilities exploited now?

Sometimes before a patch exists. Mandiant's M-Trends 2026 estimates the mean time to exploit at minus seven days for 2025, down from 63 days in 2018–19. It's a mean across exploited flaws, so it doesn't mean every flaw is exploited instantly. It does mean weeks-long patch cycles are too slow.

### Should I update dependencies the day they're released?

Usually not. Sonatype counted more than 454,600 new malicious packages in 2025, and Datadog's 2026 research suggests a one-week cooldown could prevent a majority of malicious dependencies. Wait a week for routine updates. Make a narrow exception for a version that a published advisory names as the fix.

### What should I automate first?

Start with dependency security updates. Verizon's 2026 DBIR puts vulnerability exploitation at 31% of breaches, the most common entry point, and these fixes rarely touch your database, so rollback is simple. Run the automation in report-only mode until its decisions match yours.

## Conclusion

The numbers aren't subtle. More flaws are found each quarter than in entire earlier years, exploitation can precede the patch, and the median full resolution of a known-exploited flaw takes 43 days.

- Automate the signal with open data and existing tools. Build nothing you can download.
- Use AI for fixes and review, with rules in front of it.
- Grant merge rights through CI. Keep servers out of reach.
- Prove rollback first, and design your migrations to be reversible.
- Stay current, with a short cooldown, so urgent fixes are small.
- Test your own guardrails like an attacker would.

It won't stop everything. It will make you far harder to catch standing still.

## Watch

- [DEF CON 33: Winners of DARPA's AI Cyber Challenge](https://www.youtube.com/watch?v=touJ5uLlXjQ), DEFCONConference
- [Team Atlanta's Takeaways from DARPA's AIxCC](https://www.youtube.com/watch?v=TWIyZo1b6a8), DARPAtv

## Sources

All retrieved 2026-12-02.

- CVE Program, Published CVE Records metrics, https://www.cve.org/About/Metrics
- Trend Micro, "Making Sense of the Vulnpocalypse", 2026-07-21, https://www.trendmicro.com/en_us/research/26/g/making-sense-of-the-vulnpocalypse.html
- Anthropic, "Project Glasswing: initial update", 2026-05-22, https://www.anthropic.com/research/glasswing-initial-update
- Anthropic, "Disrupting the first reported AI-orchestrated cyber espionage campaign", 2025-11-13, https://www.anthropic.com/news/disrupting-AI-espionage
- Google Cloud / Mandiant, "M-Trends 2026", 2026-03-24, https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026
- Google Cloud / Mandiant, "How Low Can You Go? An Analysis of 2023 Time-to-Exploit Trends", 2024-10-16, https://cloud.google.com/blog/topics/threat-intelligence/time-to-exploit-trends-2023
- Verizon, "2026 Data Breach Investigations Report", Executive Summary, https://www.verizon.com/business/resources/executivebriefs/2026-dbir-executive-summary.pdf
- Sonatype, "2026 State of the Software Supply Chain", https://www.sonatype.com/state-of-the-software-supply-chain/2026/vulnerability-management and https://www.sonatype.com/state-of-the-software-supply-chain/2026/open-source-malware
- CISA, Known Exploited Vulnerabilities catalogue (catalogVersion 2026.11.30), https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json
- DARPA, "AI Cyber Challenge final results", 2025-08-08, https://darpa.mil/news/2025/aixcc-results
- Google Cloud, "Announcing the 2025 DORA report", 2025-09-24, https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report
- Google Cloud, "Announcing the 2024 DORA report", 2024-10-23, https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report
- Datadog, "State of DevSecOps" (data from January 2026), https://www.datadoghq.com/state-of-devsecops/
- Shafin et al., "Faster Releases, Fewer Risks: A Study on Maven Artifact Vulnerabilities and Lifecycle Management", arXiv:2503.24349, 2025-03-31, https://arxiv.org/abs/2503.24349
- CISA, "Widespread Supply Chain Compromise Impacting npm Ecosystem", 2025-09-23, https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem
- CISA, "Supply Chain Compromise of Third-Party tj-actions/changed-files", 2025-03-18, https://www.cisa.gov/news-events/alerts/2025/03/18/supply-chain-compromise-third-party-tj-actionschanged-files-cve-2025-30066-and-reviewdogaction
- SecurityWeek, "Impact, Root Cause of GitHub Actions Supply Chain Hack Revealed", 2025-03-21, https://www.securityweek.com/impact-root-cause-of-github-actions-supply-chain-hack-revealed/
- Veracode, "Spring 2026 GenAI Code Security Update", 2026-03-24, https://www.veracode.com/blog/spring-2026-genai-code-security
- VulnCheck, "State of Exploitation 2026", 2026-01-21, https://www.vulncheck.com/blog/state-of-exploitation-2026
