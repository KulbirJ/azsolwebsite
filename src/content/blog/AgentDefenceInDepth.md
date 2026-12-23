---
title: "Defence in Depth, Written in Code"
date: "2026-12-23T12:00:00.000Z"
excerpt: "Everyone embraces defence in depth, then builds it from separate tools, teams and vendors. Teams building AI agents can write the layers side by side in code. Here are eleven of them, with a small snippet for each."
topic: "AI security"
---

Defence in depth is one of the oldest ideas in cybersecurity, and nobody argues with it. The arguments start when you try to build it. One layer belongs to the network team, another to identity, a third to a vendor whose contract is up in March. Each has its own console, its own owner and its own backlog, and the gaps sit in the handoffs between them.

Teams building AI agents have a chance to do this differently. When you write the agent, you also write the room it works in, the tools it can touch and the checks on everything it says. **The layers can live in the same codebase**, reviewed and tested together from the first commit.

I've been testing that idea on Cortex SOC, a prototype security operations centre I'm building, where AI agents triage alerts, investigate and recommend a response. It runs in a lab on synthetic data. It has eleven layers of defence, and the design starts from one assumption: the model can be fooled.

## Can't you just tell the agent to behave?

You can, and you should. You just can't count it as a control. The UK's NCSC [puts it plainly](https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection): large language models "simply do not enforce a security boundary between instructions and data inside a prompt." A security agent reads host names, command lines and email text all day, and attackers write some of it.

So the model gets no authority of its own. It does the thinking, ordinary code decides what it's allowed to do, and a person approves anything that matters.

## What do eleven layers look like?

I gave each one a name, because people remember names better than control IDs. Here's how they fit together.

![Eleven rings of code stand between the model and a real action. An onion diagram. The model is at the core and has no authority. The rings around it, from the inside out, are: 1 The Empty Room, 2 The Sealed Orders, 3 The Vault, 4 The Evidence Bag, 5 The Reading Room, 6 The Gatekeeper, 7 The Safety Catch, 8 The Strict Form, 9 The Fact Checker, 10 The Expiring Licence, 11 The Front Desk.](/diagrams/agent-defence-layers.svg)

The model sits at the core with no authority of its own. Each ring is a separate check, so when one fails, the others are still there. It's a simplified view, because not every action touches every ring. The numbers match the table below.

| Layer | Name | What it stops | File |
|---|---|---|---|
| 1 | The Empty Room | Misuse of tools the agent never needed | `session.py` |
| 2 | The Sealed Orders | Tampered instructions | `instructions.py` |
| 3 | The Vault | Leaked or unapproved credentials | `startup.py` |
| 4 | The Evidence Bag | Planted text posing as instructions | `wrap_input.py` |
| 5 | The Reading Room | Destructive or runaway queries | `query_guard.py` |
| 6 | The Gatekeeper | Any tool call outside the rules | `tool_gate.py` |
| 7 | The Safety Catch | Containment aimed at the wrong target | `containment.py` |
| 8 | The Strict Form | Vague or contradictory findings | `findings.py` |
| 9 | The Fact Checker | Made-up numbers | `fact_check.py` |
| 10 | The Expiring Licence | Trust that outlives its evidence | `trust.py` |
| 11 | The Front Desk | Attacks on the analyst's own screen | `console.py` |

The file names are generic and the snippets are simplified to show the idea. They aren't production code, and helpers such as `is_read_only` are yours to write. The first one uses the Claude Agent SDK. The rest is plain Python, and the pattern carries to any framework.

### Layer 1: The Empty Room

The agent wakes up with no shell, no file access and no web browser. A fooled agent can't misuse a tool that isn't there.

**File:** `session.py`

```python
options = ClaudeAgentOptions(
    tools=[],                     # no shell, no files, no web
    mcp_servers=APPROVED_SERVERS,
    strict_mcp_config=True,       # ignore anything else on this machine
    allowed_tools=APPROVED_TOOLS,
    permission_mode="dontAsk",    # not pre-approved means refused
    setting_sources=[],           # inherit no settings
)
```

### Layer 2: The Sealed Orders

The agent's instructions are fingerprinted. If the text differs from the approved version, the agent doesn't start.

**File:** `instructions.py`

```python
def load_instructions(path):
    text = path.read_text(encoding="utf-8")
    if sha256(text.encode()).hexdigest() != APPROVED_SHA256:
        raise RuntimeError("Instructions changed since approval.")
    return text
```

### Layer 3: The Vault

Credentials are masked in code, and the program refuses to run if it finds one that shouldn't be there.

**File:** `startup.py`

```python
class Secret:
    def __init__(self, value):
        self._value = value
    def __repr__(self):
        return "****"             # safe to print or log by accident

if "UNAPPROVED_API_KEY" in os.environ:
    raise SystemExit("Unapproved credential found. Not starting.")
```

### Layer 4: The Evidence Bag

Everything from an incident arrives sealed and labelled as untrusted data, inside a random marker that planted text can't forge. The label helps the model. The other layers are there for the day it doesn't.

**File:** `wrap_input.py`

```python
def wrap(data):
    marker = secrets.token_hex(8)  # new and unguessable every time
    body = json.dumps(data).replace("<", "\\u003c").replace(">", "\\u003e")
    return f"<<<UNTRUSTED {marker}>>>\n{body}\n<<<END {marker}>>>"
```

### Layer 5: The Reading Room

The agent can query the logs, but only to read. Rows, time range and run time are capped, and the query engine enforces limits of its own.

**File:** `query_guard.py`

```python
def run_query(text, start, end):
    if not is_read_only(text):
        raise QueryRefused("Read-only queries only.")
    if end - start > MAX_WINDOW:
        raise QueryRefused("Time range too wide.")
    return engine.query(text, start, end, read_only=True,
                        max_rows=MAX_ROWS, timeout=TIMEOUT)
```

### Layer 6: The Gatekeeper

Every tool call passes one checkpoint. Any check can refuse, and no check can wave a call past the others. If the Gatekeeper hits an error, the answer is no.

**File:** `tool_gate.py`

```python
def decide(call):
    try:
        facts = read_facts()      # fresh every call, kill switch included
        for check in (kill_switch, allowlist, scope, budget):
            if objection := check(call, facts):
                return deny(objection)
        return NO_OBJECTION
    except Exception:
        return deny("A check failed, so the call is refused.")
```

### Layer 7: The Safety Catch

A containment step can only target something the investigation found and the logs show. Blocks on our own networks are withheld. Even then it's only a plan, and a person decides.

**File:** `containment.py`

```python
def review_step(step, found, seen_in_logs):
    if step.target not in found or step.target not in seen_in_logs:
        return refuse(step, "Target isn't in the evidence.")
    if is_our_network(step.target):
        return withhold(step, "That's one of our own networks.")
    return propose(step)          # a person decides, nothing runs
```

### Layer 8: The Strict Form

Findings go into fixed fields with fixed values and length limits. A record that contradicts itself is refused. An agent can't call an incident harmless while the attack is still a live possibility.

**File:** `findings.py`

```python
class Assessment(Enum):
    MALICIOUS = "malicious"
    NOT_MALICIOUS = "not_malicious"
    UNDETERMINED = "undetermined"

def check_record(assessment, attack_ruled_out, summary):
    assessment = Assessment(assessment)   # any other value is an error
    if len(summary) > MAX_SUMMARY:
        raise ValueError("Summary is too long.")
    if assessment is Assessment.NOT_MALICIOUS and not attack_ruled_out:
        raise ValueError("The record contradicts itself.")
```

### Layer 9: The Fact Checker

Code compares the counts and names the agent states with what it saw in the logs, and flags what it can't confirm.

**File:** `fact_check.py`

```python
def flag_claims(stated_counts, log_counts):
    flags = []
    for item, stated in stated_counts.items():
        actual = log_counts.get(item, 0)
        if stated != actual:
            flags.append(f"{item}: agent said {stated}, logs show {actual}")
    return flags                  # shown to the person reviewing
```

### Layer 10: The Expiring Licence

Autonomy is earned one detection rule at a time, and it belongs to the exact model and instructions that earned it. Change either one and it lapses.

**File:** `trust.py`

```python
def mode_for(rule, model, instructions_hash):
    grant = grants.get(rule)
    if grant is None or grant.earned_by != (model, instructions_hash):
        return "look_only"
    return grant.mode
```

### Layer 11: The Front Desk

The analyst's console is locked down too. It's reachable only from the local machine, and it shows agent output as plain text, so nothing planted in an alert can run in the analyst's browser.

**File:** `console.py`

```python
HOST = "127.0.0.1"                # this machine only
HEADERS = {"Content-Security-Policy": "default-src 'self'"}

def show(agent_text):
    return f"<pre>{html.escape(agent_text)}</pre>"
```

## Is this overkill?

The Fact Checker exists because of a real failure. In lab runs, two of my agents each reported 11 earlier sign-ins where the logs held 4. I told them to count with a query. They still got it wrong. **A better prompt didn't fix it**, so I put the check in code.

That's a small error with a real cost. An analyst who trusts the wrong number closes the wrong incident, or wakes up the wrong system owner at 2 a.m.

No single layer here is clever. The value is in what happens when one fails. If planted text gets past the Evidence Bag, the Gatekeeper still refuses the tool. If a bad recommendation gets through, the Safety Catch limits where it can point, and a person still has to say yes.

## Isn't one codebase a single point of failure?

It's the strongest objection, and it's partly right. Layers written by one team can share one team's blind spots. Someone with enough access to the code can change several at once.

Three things keep it honest:

- **Break it on purpose.** My build has a routine that plants more than 500 deliberate faults, one safety feature at a time, and checks that the tests notice.
- **Separate the duties.** The person who changes a control shouldn't be the only one who approves it.
- **Keep the outer layers.** Identity, network controls and independent logging still matter. In-code layers add depth inside the agent. They don't replace what surrounds it.

There's a limit on what I'm claiming, too. This is a prototype. It handled all four prompt injection attacks I seeded in a scored run, and four known attacks aren't every attack. A fooled agent can still write a persuasive, wrong summary, which is why a person reads it.

## Where should you start?

You don't need eleven layers on day one. If you're building an agent this quarter, start with five questions:

1. What can the agent reach that it doesn't need? Remove it.
2. Which code, outside the model, approves each tool call?
3. What happens when that code fails? The answer should be "nothing runs".
4. Who can stop the agent, and does the stop take effect mid-task?
5. When the model changes, who decides that the old approval still counts?

Give each question a named owner. If the only answer is "it's in the prompt", you've found your first gap.

For decades, defence in depth meant buying layers and then working hard to join them up. Agent builders get to write them side by side. I'd like to see that become the normal way to build.

If you're putting guardrails around an agent of your own, tell me which layer you'd add or drop. I'm happy to compare notes.
