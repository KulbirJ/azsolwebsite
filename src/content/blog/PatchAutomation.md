---
title: "You Can't Overtime Your Way Out of the Patch Wave"
date: "2026-12-22T12:00:00.000Z"
excerpt: "Two months of critical remote code execution patches, teams on calls around the clock, and an infrastructure manager who finally said what everyone was thinking. Exploits now arrive faster than a manual process can move. Here is what to automate, what to keep in human hands, and where to start."
topic: "Infrastructure"
stats:
  - value: "3 days"
    label: "CISA deadline on December's Cisco RCE"
  - value: "43 days"
    label: "Median time to fully resolve a known exploited flaw"
  - value: "24 hours"
    label: "Target for internet-facing critical patches"
---

After two months of back-to-back critical patches, an infrastructure manager told the security team what nobody had wanted to put in writing:

> "This can't keep going. Even if you pay my team overtime to patch, we still have to rest."

The team had been living on ten-hour patching calls. Remote code execution, critical impact, patch now, repeat. These are people with families, sleep debt, and a life outside the terminal. The manager was not pushing back on security. **The manager was reporting a capacity limit**, and it is the most important risk finding of the quarter.

My position is simple. If your answer to the next critical vulnerability is another all-hands call, you do not have a patching process. You have an endurance test.

## Why does this wave feel different?

Because it is. The window between "patch released" and "exploit in use" has collapsed, and the volume has gone up at the same time.

Look at eight days in December. These are entries in CISA's Known Exploited Vulnerabilities catalog, which means attackers were already using them:

| Flaw | Added to KEV | Federal due date |
|---|---|---|
| Microsoft .NET Framework, CVE-2026-142748 | December 9 | December 12 |
| F5 BIG-IP APM, CVE-2026-145717 | December 9 | December 12 |
| Microsoft IIS, CVE-2026-105519 | December 10 | December 13 |
| Cisco Secure Firewall ASA and FTD, CVE-2026-131524 | December 16 | December 19 |

Three days, including weekends. Those deadlines bind US federal civilian agencies, not you. Attackers don't check your jurisdiction.

The wider numbers tell the same story:

- **Exploitation is now the most common way in.** Verizon's 2026 DBIR puts exploited vulnerabilities at 31% of breaches, up from 20% a year earlier.
- **Remediation is going backwards.** The same report found organizations fully remediated only 26% of KEV vulnerabilities, down from 38%, and the median time to full resolution rose from 32 to 43 days.
- **Many exploits arrive first.** VulnCheck found nearly 29% of vulnerabilities first known to be exploited in 2025 were under attack on or before the day the CVE was published.
- **AI writes exploits from patches.** In tests Anthropic published in June, Claude Mythos Preview built working exploits for 8 of 18 security patches to Firefox's JavaScript engine, tested without the full browser's defences. The first took just under an hour.
- **It already happens in the field.** A Drupal flaw found by Anthropic's scanning was patched on November 18 and exploited on live sites about a day later.

![Two bars on one scale of 43 days. A Drupal flaw patched on November 18, 2026 was exploited on live sites about one day later. The median time for organizations to fully resolve a known exploited vulnerability is 43 days. The two bars measure different things, and the distance between them is the exposure.](/diagrams/patch-wave-exposure-gap.svg)

In December, Anthropic's cybersecurity lead, Michael Moore, published two pieces for defenders. One line should be read aloud at your next steering committee: "Few organizations can get there by asking people to work faster." Anthropic sells AI tools, so weigh the product suggestions accordingly. The operational advice holds with any vendor.

## Is AI helping the attacker or the defender?

Both, at the same time. Moore's first article says it plainly: "AI is proving to be an accelerant for attackers and defenders alike." The same skill that reads a patch and builds an exploit can read your code and propose the fix.

| Where AI shows up | For the attacker | For the defender |
|---|---|---|
| Vulnerabilities | Turns a published patch into a working exploit | Finds flaws in your code first and drafts the fix |
| Reconnaissance | Agents hunt for machines without endpoint protection | Agents reconcile your inventory and find exposed systems |
| Speed of an incident | Some intrusions reached privileged cloud access in under three hours | eSentire reports agent investigations averaging six minutes, with analysts reviewing critical findings |

Your advantage is **home ground**. You know which systems matter, who owns them and what normal looks like. An attacker has to discover that. The advantage counts only if your agents can reach that knowledge and your process can act on what they find.

It is not automatic. Anthropic reports that defenders are finding vulnerabilities faster than they can verify and fix them. Adding AI to discovery without automating remediation hands your tired team a longer queue.

## Isn't burnout an HR problem?

No. It is a control failure waiting to happen.

A tired engineer skips the verification step. A rushed change goes out without a tested rollback. The person who knows the legacy cluster takes leave, or quits. Every one of those lands in your risk register eventually, and overtime pay fixes none of them.

State it that way to your executives: our remediation capacity is **people's waking hours**, and demand has passed it. The risk has a name, an owner, and a treatment. The treatment is automation.

## What does "automate patching" actually mean?

It does not mean pushing every update to production the minute it ships. That swaps a security incident for an outage.

It means machines do the repeatable work, and people make the decisions that need judgement. Ideally they make most of those decisions once, in advance.

| Stage | Automate | Keep with people |
|---|---|---|
| Inventory | Reconcile cloud, identity, EDR, scanner and repository data | Assigning ownership |
| Triage | Rank by exploitation, exposure and reachability (KEV, EPSS, SSVC) | Setting the ranking rules |
| Fix | Generate the patch or update pull request | Approving code changes |
| Test | Run test suites and health checks | Deciding what "healthy" means |
| Deploy | Ring-based rollout with automatic halt | Approving exceptions |
| Verify | Confirm the fix on the running system | Accepting residual risk |

![A patching loop with seven steps: detect, map to owner, prioritize, fix, test, deploy in rings and verify, then back to detect. A failed health check during deployment rolls back to the fix step. People hold three gates: approving code changes, approving exceptions and accepting residual risk.](/diagrams/patch-automation-loop.svg)

Moore ends his patching checklist with this: "A closed ticket is not evidence that the vulnerability is gone." November's Drupal flaw proves it. The first patch left some sites open to takeover, and a second fix followed a week later. If your dashboard counts closed tickets, it is measuring **effort, not exposure**.

## Can AI agents patch vulnerabilities for us?

Some of them, today. The market is moving quickly, and there is a Canadian angle.

Toronto-based Cohere closed its purchase of AISLE on November 10, less than a month after announcing it. AISLE finds vulnerabilities and writes the fixes, and it now serves customers as Cohere Cyber. It reports more than 650 CVEs discovered in 14 months.

Read the product page before you read the headlines. The tool writes the patch, runs it against your test suite, and opens a pull request. **A person on your team** still merges it. That is the right design, and it is a large saving: the slow part of code remediation is getting from a finding to a tested fix.

Know the boundary too. This class of tool works on code and dependencies. It does not upgrade your firewall firmware or reboot your domain controllers. Those need the second kind of automation: patch orchestration.

## Where does infrastructure patching fit?

In rings, on a schedule, with the approvals already signed.

If you run Microsoft, you own much of the plumbing: **Windows Autopatch and Intune** for endpoints, and **Azure Update Manager** for Azure VMs and Azure Arc-enabled servers. Check the licensing on that last group: Arc-enabled servers carry a monthly charge unless something like Defender for Servers Plan 2 or Software Assurance covers them.

Start by asking what is waiting. This Azure Resource Graph query lists machines with pending critical or security updates, based on their latest assessment:

```kusto
patchassessmentresources
| where type has "softwarepatches"
| where tostring(properties.classifications) has_any ("Critical", "Security")
| extend machine = tostring(split(tolower(id), "/patchassessmentresults/")[0])
| summarize pendingUpdates = count() by machine
| order by pendingUpdates desc
```

Resource Graph keeps assessment results for seven days. A machine that hasn't been assessed in that window does not appear, and neither does a fully patched one. **Silence is not health**, so turn on periodic assessment and compare the result with your inventory.

Then write the ring policy once:

| Ring | Scope | Promotes when |
|---|---|---|
| 0 | IT-owned and non-production systems | Health checks pass for a few hours |
| 1 | A representative slice of production | No rollback triggers overnight |
| 2 | Everything else that rebuilds or fails over cleanly | Ring 1 stays healthy |
| Manual | Legacy and single-instance systems | A named owner schedules it |

Rings 0 and 1 fit inside the target that matters: critical patches on internet-facing systems within **24 hours of release**. That is Anthropic's current recommendation, and it comes with two conditions, a staged rollout and a tested way back.

The manual ring is your modernization backlog. Every system in it costs someone a night. Count them, price them, and set replacement dates.

Network appliances such as VPNs, firewalls and load balancers need their own playbook: high-availability upgrades where you have pairs, and a pre-approved mitigation where you don't. December's list shows why.

## What should you pre-approve now?

This is the cheapest change in the article, and it needs no new tooling. A 2 a.m. call is often a decision nobody made in daylight.

- **Automatic:** OS security updates, dependency security fixes and base image rebuilds that pass tests. No change board. A code owner still reviews the pull request.
- **On-call alone:** isolating a host, revoking a session, disabling a vulnerable feature, applying a vendor mitigation.
- **Escalate:** taking a revenue or public-facing service offline, with thresholds written down ahead of time.

Moore puts the containment version bluntly: "Teams that have to meet to decide whether to isolate a system will often act too late."

![Three approval lanes. Automatic covers OS security updates, dependency security fixes and base image rebuilds that pass tests. On-call alone covers isolating a host, revoking a session, disabling a vulnerable feature and applying a vendor mitigation. Escalate covers taking a revenue or public-facing service offline against written thresholds.](/diagrams/patch-approval-lanes.svg)

## What is the longer program?

Anthropic lays out seven defender projects. Here they are, rewritten for a team that is already tired, with the measure that proves progress.

| Project | First step | Measure |
|---|---|---|
| Logs that people and agents can query | Time your answers to 10 first-hour incident questions | Time to answer |
| A living estate map | Check 10 hosts from last week's alerts against inventory | Assets with a verified owner |
| Rebuildable infrastructure | Time a from-scratch rebuild of one critical service | Rebuild time |
| Shorter patch timelines | Trace your last 20 critical vulnerabilities end to end | Median time, disclosure to verified fix |
| AI security review on every change | Replay the pull requests behind your last 10 code flaws | Repositories with required review |
| Faster incident response | List every step that waits for a person | Time from alert to containment |
| Post-quantum migration | Name an owner and start a crypto inventory | Systems covered |

Start with the fourth. When you trace those 20 vulnerabilities, separate **hours of work from days of waiting** for an owner, an approval, a test environment or a window. The waiting is where your automation business case lives.

## What should you do in the next 90 days?

| When | Action | Owner |
|---|---|---|
| This week | Protect rest: set on-call rotation limits and a hand-off rule for long calls | Infrastructure Manager |
| This week | Remove or restrict internet-exposed admin interfaces | Network and Cloud Operations |
| 30 days | Sign the three-lane pre-approval policy | CISO and Change Advisory Board chair |
| 30 days | Baseline time from disclosure to verified fix | Vulnerability Management |
| 60 days | Run ring-based patching on one server and one endpoint population | Platform Operations |
| 90 days | Pilot agent-proposed fixes on two repositories, advisory only | Application Security |
| 90 days | Publish the manual-ring list with replacement dates | Enterprise Architecture |

Reducing exposure comes early for a reason. Every system you take off the internet is an emergency call you don't have to hold.

**Framework alignment**, for the conversation with your auditor:

- **NIST CSF 2.0:** ID.AM, ID.RA-01, PR.PS-02, RS.MI
- **NIST SP 800-53:** SI-2 flaw remediation, RA-5 vulnerability monitoring, CM-3 change control
- **NIST SP 800-40 Rev. 4:** enterprise patch management planning
- **ISO/IEC 27001:2022 Annex A:** 8.8 management of technical vulnerabilities, 8.32 change management
- **CIS Controls v8.1:** Control 7, continuous vulnerability management

## Three questions for your next leadership meeting

The patch wave is not a bad month to get through. **Manual patching cannot keep pace**, and the people doing it are paying the difference. Automate the repeatable work, pre-approve the predictable decisions, and save your engineers for the problems that need an engineer.

Take these into the room:

1. How long does a critical fix take today, and how much of that is waiting?
2. Which changes are safe to ship without a meeting, and who will sign that list?
3. What happens if the next critical flaw lands while half the patching team is on leave?

If the honest answer to the third one is "we call them back," start the 90-day plan this week.

If your team is working through this, or you have automated a part of it that others are still doing by hand, reach out. I'm always glad to compare notes, and to share a starting version of the pre-approval policy.

## Sources

- Anthropic: [Giving defenders the advantage in the AI transition](https://claude.com/resources/articles/giving-defenders-the-advantage-in-the-ai-transition) (December 11, 2026). Source for the Verizon DBIR breach share, the Firefox exploit test and the Drupal example
- Anthropic: [Seven security projects for defenders to start now](https://claude.com/resources/articles/seven-security-projects-defenders-start-now) (December 18, 2026). Source for the Verizon DBIR remediation figures and the VulnCheck figure
- CISA: [Known Exploited Vulnerabilities Catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (version 2026.12.18)
- CISA: [BOD 26-04, Prioritizing Security Updates Based on Risk](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk)
- Drupal: [SA-CORE-2026-017](https://www.drupal.org/sa-core-2026-017) and [SA-CORE-2026-019](https://www.drupal.org/sa-core-2026-019), the November 18 patch and its follow-up
- AISLE: [Goodbye AISLE, Hello Cohere Cyber](https://aisle.com/blog/goodbye-aisle-hello-cohere-cyber) (November 10, 2026) and [Autonomous remediation](https://aisle.com/platform/autonomous-remediation)
- Microsoft Learn: [Azure Update Manager query logs](https://learn.microsoft.com/azure/update-manager/query-logs) and [pricing FAQ](https://learn.microsoft.com/azure/update-manager/update-manager-faq#pricing)
