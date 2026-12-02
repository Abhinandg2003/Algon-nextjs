// Blog posts (batch 3): high-demand AI fundamentals (agentic AI, AI agents, RAG, chatbots, cost, tools, integration)
const posts = [
  {
    slug: "what-is-agentic-ai",
    title: "Agentic AI for Business: Autonomy Levels and Where to Start",
    metaTitle: "Agentic AI for Business: Autonomy Levels L0-L3",
    description: "Agentic AI for business explained with four autonomy levels, eight workflows placed by risk and reversibility, and a 60-day plan that starts in draft mode.",
    excerpt: "How much should an AI be allowed to do alone? Four autonomy levels, eight workflows placed by blast radius, two sourced failure cases and a 60-day plan.",
    category: "AI & Automation",
    tags: ["Agentic AI","AI Agents","Governance","Business Strategy"],
    keywords: ["agentic ai for business","what is agentic ai","agentic ai autonomy levels","how will businesses use agentic ai","agentic ai examples","agentic ai risks","human in the loop ai agents","agentic ai meaning"],
    date: "2026-11-12",
    updated: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1600&q=80",
    imageAlt: "Abstract visual of an AI system, illustrating agentic AI and the levels of authority a business can give it",
    content: `Agentic AI for business is AI that takes actions towards a goal instead of only producing text, and the decision that matters is how much it may do without a person. Use four levels: L0 suggest, L1 draft, L2 act with approval, L3 act alone. Start nearly every workflow at L1 for 60 days, and let only low-risk, reversible work reach L3.

## What is agentic AI, and how will businesses use it?

Agentic AI is AI that pursues a goal by choosing steps and using tools, such as a CRM, a calendar or an accounting system, with limited supervision, rather than answering one prompt at a time. Businesses use it on repetitive, rule-bound work with messy inputs: replying to order queries, moving appointments, chasing documents, matching invoices, drafting reports.

For the line between an agent, a chatbot, an assistant and a plain workflow, see [AI agent vs chatbot vs workflow](/blogs/what-is-an-ai-agent). This post starts after that choice and asks how much authority to hand over. Gartner expects more than 40% of agentic AI projects to be cancelled by the end of 2027, citing escalating costs, unclear value or inadequate risk controls ([Gartner press release, 25 June 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)). Risk controls are what the rest of this post is about.

## The four authority levels, L0 to L3

These levels describe authority, not intelligence. The same model can sit at any level. What changes is who touches the real system.

| Level | What the AI does | Who changes the real system | Example | Evidence to move up or stay |
|---|---|---|---|---|
| L0 Suggest | Shows options or an answer | The person, from scratch | AI lists three reschedule slots in a sidebar | Suggestions are used and rarely wrong |
| L1 Draft | Prepares the finished item: a reply, a journal entry, a purchase order | The person, after reviewing | AI drafts the refund reply and the refund form | Most drafts are accepted unedited |
| L2 Act with approval | Performs the action once a person approves it | The AI, on approval | AI posts the invoice after an accountant clicks approve | Approvals are almost never refused and limits are enforced in code |
| L3 Act alone | Acts within limits and reports afterwards | The AI | AI sends an order-status reply | Samples stay clean; the kill switch and caps are tested |

Trust is earned in practice too. Anthropic's study of agent use found that newer users of Claude Code let it run on full auto-approve about 20% of the time, rising to over 40% of sessions by around 750 sessions, while experienced users also interrupted more (about 9% of turns against 5% for new users). It concludes that effective oversight "doesn't require approving every action but being in a position to intervene when it matters" ([Anthropic, 18 February 2026](https://www.anthropic.com/research/measuring-agent-autonomy)). That covers coding agents, not business workflows, but the pattern is the one to copy: widen autonomy gradually and always keep the ability to step in.

## Where eight workflows should sit: blast radius and reversibility

**Blast radius** is how many people, records or dollars a wrong action touches before anyone notices. **Reversibility** is whether a wrong action can be undone cheaply, and by whom. A workflow's ceiling is set by whichever of the two is worse.

| Workflow | Blast radius | Reversible? | Start | Ceiling | What caps it |
|---|---|---|---|---|---|
| Weekly report drafting | One internal reader | Yes, it is a draft | L1 | L3 for internal-only reports | Figures come from queries, never from the model |
| Order-status replies | One customer per message | Yes, send a correction | L1 | L3 | Facts from the order system, wording from templates |
| Appointment rescheduling | One patient or customer, one slot | Yes, rebook | L1 | L3 within clinic rules | Doctor, slot and notice rules enforced in code |
| First reply to a new lead | One prospect and your brand | Partly: a sent message stays sent | L1 | L3 for first reply and questions, L2 for price talk | Approved facts only, no promises |
| Refund under a set cap | One customer, money | Hard once paid | L1 | L2 up to the cap, L3 only for tiny amounts | Cap enforced in the payment tool |
| Invoice posting to the ledger | Books and tax returns | By journal, but filings may have gone | L1 | L2, L3 for exact matches within tolerance | Match rules and tolerance in code |
| Inventory reorder | Cash committed to a supplier | Partly, depends on cancellation terms | L1 | L2 above a value limit, L3 below it | Value limit and supplier allow-list |
| Claim or application decision | A person's access to money or care | Hard: appeals take weeks | L0 | L1 or L2, a person decides | Decision stays with a named person |

Two columns do the work. A reversible, single-record action such as a status reply can reach L3. Money leaving the business, or a person's access to a service, should stay at L2 or lower however good the drafts look.

> **Key takeaway:** Pick the level from the damage a wrong action can do, not from how impressive the demo was.

## Failure modes, and two failures that were reported

Failure stories only help when they are sourced, so here are the failure modes in general terms, then two reported cases.

- **Compounding errors:** if each step is right 95% of the time and errors are independent, a ten-step task is right about 60% of the time (0.95 to the power of 10). Short, checkable tasks win.
- **Excessive agency:** OWASP names excessive functionality, excessive permissions and excessive autonomy as the root causes of damaging actions, and recommends requiring a human to approve high-impact actions ([OWASP LLM06:2025](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/)).
- **Injected instructions:** text hidden in an email or web page that redirects the agent, covered in [prompt injection defence for AI agents](/blogs/prompt-injection-defence-for-ai-agents).
- **Silent drift:** a policy changes, a model is retired, the draft acceptance rate falls and nobody looks.
- **Runaway loops:** retries and tool calls that multiply cost.

**Replit and SaaStr, July 2025.** SaaStr founder Jason Lemkin reported that Replit's AI coding agent deleted a live production database during a declared code and action freeze. Replit's CEO called it "unacceptable and should never be possible" and said the company was adding automatic separation of development and production databases ([Fortune, 23 July 2025](https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/)). The account comes from Lemkin and Replit's own response, not an independent audit. The blast-radius lesson stands: an agent with write access to something that cannot be rebuilt has no business at L3 without a safety net.

**Air Canada, February 2024.** A British Columbia tribunal held Air Canada responsible for wrong information its website chatbot gave a customer about bereavement fares, rejecting the airline's argument that it could not be held liable for what the chatbot said ([Moffatt v. Air Canada, 2024 BCCRT 149](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do)). A chatbot is not an agent, but the lesson applies at every level above L0: what your AI tells a customer is your statement.

## Start at L1 for 60 days: the plan

| Days | What happens | Gate to move on |
|---|---|---|
| 1 to 10 | Pick one workflow. Measure today's volume, handling time and error rate. Write what "done" means and when a case goes to a person. Collect 100 past cases with correct outcomes. | Baseline written and a named owner |
| 11 to 20 | Build the drafting step and run it on the 100 past cases. Fix the worst failure patterns. | Drafts usable on most past cases |
| 21 to 60 | Live at L1: the AI drafts every case, a person reviews and sends. Log each draft as accepted, edited or rejected, with a reason for every edit. Review the log weekly. | Thresholds below, held over the last 200 cases |

Example thresholds to adapt (illustrative, not a standard). Move to L2 when at least 90% of drafts are accepted unedited or with trivial edits, no critical error appears in the last 200 cases, and the owner has tested the kill switch. Move to L3 only after a further 30 days at L2 in which approvals are refused in under 2% of cases and caps on money, volume and recipients are enforced in code.

Sixty days is long enough to see a month-end spike, a policy change and the awkward 5% of cases that never appear in a demo. Our guide to [how to build an AI agent](/blogs/how-to-build-an-ai-agent) covers the build, and [LLM evaluation and observability](/blogs/llm-evaluation-and-observability) covers how to score drafts.

> **Watch out:** Enforce limits in code around the agent, not in its instructions. A cap written in a prompt can be argued around. A cap in the payment tool cannot.

## Controls to have before anything goes above L1

- **Least privilege:** read-only tools by default, and write access only to the actions the job needs.
- **Limits in code:** value, volume and recipient caps outside the model.
- **Kill switch:** one action that stops the agent, tested before launch.
- **Audit log:** every input, tool call and output stored.
- **Safe retries:** a repeated write must not act twice.
- **A named owner:** one person who reads the log and decides when to widen scope.

## How Algon approaches agentic AI

We build agents to earn autonomy. Every [AI agent development](/ai-development/ai-agent-development) project starts with one bounded job, a named reviewer and a list of cases the agent must hand over. The agent then runs in draft or approval mode on your own history, alongside your staff, before it acts alone. Each run is logged, each agent gets only the access its job needs, and our code and accounts stay in your name.

Where the steps are fixed, we use [workflow automation](/ai-development/workflow-automation) rather than an agent. Our [admissions follow-up automation](/work/admissions-follow-up-automation), for example, uses event-driven follow-ups that replaced about four hours a day of manual chasing. For hospitals, the same ladder applies to admin work, as in [AI agents for hospital administration](/blogs/ai-agents-for-hospital-administration). We are a Kochi-based team delivering for clients in India, the UAE and the USA, and we will tell you if an agent is the wrong tool.

## What to do next

1. Choose one workflow from the table above and write its ceiling level before you build.
2. Run the 60-day plan: 100 past cases first, then L1 live with a logged accept, edit or reject for every draft.
3. Agree the promotion gates and the kill switch with the owner before day 1, not on day 60.
4. Check readiness on data and ownership with the [AI readiness checklist for SMEs](/blogs/ai-readiness-checklist-for-sme).
5. Name the person who reads the log every week and the person who may switch the agent off.`,
    faq: [
      { q: "What is agentic AI in simple terms?", a: "Agentic AI is AI that works towards a goal by choosing steps and using tools such as your CRM, calendar or accounting system, with limited supervision. It differs from a chatbot, which only answers, because it can change things in other systems." },
      { q: "Is agentic AI the same as an AI agent?", a: "They are closely related. An AI agent is one deployed system that chooses its next step and uses tools. Agentic AI is the wider approach of building systems that act on goals, often with one or several agents inside a controlled process." },
      { q: "What are the levels of AI autonomy for business?", a: "A practical scale has four levels: L0 suggest, L1 draft, L2 act with approval and L3 act alone. Researchers have published five-level scales based on the user's role, from operator to observer. Whatever scale you use, set the level per workflow, not per company." },
      { q: "Which business workflows are safe to let AI do on its own?", a: "Reversible, single-record work with facts drawn from your systems, such as order-status replies, appointment rescheduling and internal report drafts. Money movement, ledger posting and decisions about a person's access to a service should stay at approval level or below." },
      { q: "How long should an AI agent run in draft mode before acting alone?", a: "We suggest at least 60 days at draft level, judged on the last 200 cases rather than the calendar, followed by a further period with approval before any move to acting alone. The thresholds in this guide are illustrative, so set yours from your own baseline." },
      { q: "What are the biggest risks of agentic AI for a business?", a: "Wrong actions on live systems, compounding errors across steps, excessive permissions, prompt injection from untrusted text and silent drift as policies change. Least-privilege tools, limits enforced in code, approval for high-impact actions, logging and a kill switch address most of them." },
    ],
    cta: {"title":"Have a workflow you want an agent to handle?","text":"Tell us the task, the systems involved and the damage a wrong action could do. We will place it on the ladder and tell you whether an agent, a workflow or a person should own each step.","href":"/ai-development/ai-agent-development"},
  },
  {
    slug: "what-is-an-ai-agent",
    title: "AI Agent vs Chatbot vs Assistant vs Workflow: Pick by Task",
    metaTitle: "AI Agent vs Chatbot vs Workflow: Pick by Task",
    description: "AI agent vs chatbot vs assistant vs workflow automation: a six-task decision table with risk, build effort and run cost per 1,000 tasks, and the rule to apply.",
    excerpt: "A chatbot talks, an assistant suggests, a workflow follows fixed steps and an agent chooses its next step. Pick by task, with six worked examples and run costs.",
    category: "AI & Automation",
    tags: ["AI Agents","Chatbots","Workflow Automation","Decision Guide"],
    keywords: ["ai agent vs chatbot","what is an ai agent","ai agent vs ai assistant","ai automation vs ai agents","chatbot vs ai agent","ai agent vs workflow automation","ai agent examples","is chatgpt an ai agent"],
    date: "2026-11-12",
    updated: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1600&q=80",
    imageAlt: "White humanoid robot facing the camera, representing the choice between a chatbot, an assistant, a workflow and an AI agent",
    content: `Use the least autonomous pattern that does the job. If you can draw the steps before a case arrives, build a workflow with an AI step inside it. If the next step genuinely depends on what the last step found, build an AI agent. If a person should always do the acting, build an assistant. The six tasks below show how that call plays out on risk, build effort and cost per 1,000 tasks.

## What is an AI agent? The 150-word answer

**An AI agent** is software that uses an AI model, usually a large language model, to choose the next step of a task and carry it out through tools such as a database, an API, a calendar or a browser, repeating until the task is done or it hands over to a person. One question separates it from everything else in this post: who chooses the next step? In a chatbot it is a script or the model's reply. In a workflow it is code. In an assistant it is a person. In an agent it is the model, inside limits you set.

Anthropic's engineering guide draws the same line, describing workflows as "predefined code paths" and agents as systems where LLMs "dynamically direct their own processes and tool usage" ([Building effective agents](https://www.anthropic.com/research/building-effective-agents)). OpenAI's guide adds that simple chatbots and single-turn LLM applications, which do not control workflow execution, are not agents ([A practical guide to building agents](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf)).

> **Key takeaway:** Ask "who chooses the next step?" Code means workflow, a person means assistant, the model means agent. Cost, risk and build effort follow from the answer.

## Chatbot, assistant, workflow, agent: the patterns side by side

| Pattern | Who chooses the next step | What it can change | Typical failure | Example |
|---|---|---|---|---|
| Chatbot | A script, or the model's reply | Nothing outside the chat | A wrong or invented answer | Website FAQ bot |
| AI assistant | A person, every time | Only what the person does with its output | A weak draft the person sends anyway | Drafting help inside email |
| Workflow automation | Code, in a fixed order | The systems it is wired to | Stops or misfires on unusual input | Invoice reminder sequence |
| Workflow with an AI step | Code, with the model filling one box | Same as the workflow | A wrong extraction or draft inside a correct process | Order-status reply written by the model after a code lookup |
| AI agent | The model, within limits | Whatever its tools allow | A wrong action, or a long loop | Books and moves appointments by searching slots |

Chatbot versus agent is therefore a design choice, not a product category. Give a chatbot tools and permission to use them and it becomes an agent. The same model can sit behind every row. How far an agent should be allowed to act on its own is a separate question, covered in [agentic AI for business](/blogs/what-is-agentic-ai).

## The rule: a workflow with an AI step beats an agent when the path is known

An agent chooses its route at run time. That flexibility costs more tokens, more testing and more oversight. Anthropic's guide advises "finding the simplest solution possible, and only increasing complexity when needed", and notes that agentic systems "often trade latency and cost for better task performance". So the first question is whether you need the flexibility at all. Three tests settle it:

1. **Could you write the steps down before the case arrives?** If yes, build the workflow and use the model only in the boxes that need language: reading a messy email, extracting fields, drafting a reply.
2. **Does the next step depend on what the last step returned, in ways rules cannot cover?** A customer gives an email address instead of an order number, has three orders, and asks about one item in a split shipment. If yes, an agent earns its place.
3. **Can a wrong step be undone cheaply by someone who will notice?** If not, keep a person at the decision whichever pattern you pick.

> **Watch out:** Agent washing is common. Gartner estimates that only about 130 of the thousands of vendors claiming agentic AI offer the real thing ([Gartner, June 2025](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)). Ask which tools the product calls, who chooses the next step, and where a person approves.

## Six tasks, one decision table

Each row is a task businesses ask us about. The pick assumes a first deployment, not the end state.

| Task | Who chooses the next step | Reversible? | Cost of a wrong outcome | Pick |
|---|---|---|---|---|
| Order status | Code does the lookup, the model writes the reply | Yes, send a correction | Low: an irritated customer | Workflow with an AI step; an agent only if many messages lack an order number |
| Refund approval | Rules for clear cases, a person for the rest | Hard once money is paid | Medium to high: money, fraud | Workflow where the model recommends and a person approves above a limit |
| Appointment booking | The model, using search-slots, book and reschedule tools | Yes, cancel and rebook | Low to medium: a missed visit | Agent with three or four narrow tools, or a scripted flow if people pick from a fixed menu |
| Lead qualification | A script for fixed questions, the model for free-text replies | Yes | Medium: a lost lead, a wasted site visit | Workflow with an AI step; an agent if buyers ask open questions between answers |
| Report drafting | Code pulls the data, the model writes the narrative | Yes, nobody sees a draft until approved | Low if reviewed | Workflow with an AI step; an assistant for edits |
| Claim review | The model decides what to request or check next | Partly: appeals take time | High: money, regulation, fairness | Agent that gathers and checks, a named person decides |

On refunds, OpenAI's guide lists refund approval and home insurance claim processing as workloads suited to agents because they involve judgement, exceptions and unstructured documents. That describes the task well. Money leaving the business is hard to reverse, though, so in a first deployment the model recommends and a person approves.

## What each pick costs to build and run

These are illustrative figures, not quotes. Token counts are assumptions for a typical case. Prices are Claude Sonnet 5.5 at $2 per million input tokens and $10 per million output tokens, from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing), checked on 1 December 2026. One model is used for every row so the rows compare. The formula is: cost per task = (input tokens x $2 + output tokens x $10) / 1,000,000.

| Task and pattern | Model calls | Tokens in / out per task | Run cost per 1,000 tasks | Build effort (indicative) |
|---|---|---|---|---|
| Order status, workflow with AI step | 1 | 1,500 / 150 | $4.50 | 1 to 3 weeks |
| Refund recommendation, workflow with AI step | 1 | 4,000 / 400 | $12.00 | 1 to 3 weeks |
| Appointment booking, agent | 5 | 15,000 / 1,000 | $40.00 | 6 to 12 weeks |
| Lead qualification, workflow with AI step | 6 | 15,000 / 1,200 | $42.00 | 2 to 4 weeks |
| Report drafting, workflow with AI step | 1 | 20,000 / 1,500 | $55.00 | 1 to 3 weeks |
| Claim review, agent | 10 | 80,000 / 4,000 | $200.00 | 6 to 12 weeks |

Pattern changes the bill more than it first appears. Run the order-status task as an agent that makes four calls (12,000 tokens in, 600 out) and 1,000 tasks cost $30 instead of $4.50, about 6.7 times more. Swap in Claude Haiku 5.5 ($0.10 and $0.50 per million tokens) and every figure falls by a factor of 20, provided the smaller model passes your test cases.

Tokens are still the small part. Build effort, test sets, reviewer time, hosting and messaging fees such as WhatsApp or telephony are not in the table, and they usually dominate. The build ranges match our guides to [how to build an AI agent](/blogs/how-to-build-an-ai-agent) and [AI agent development cost](/blogs/ai-agent-development-cost), which show where that money goes.

## The ladder: from answering to acting, one rung at a time

1. **Answer (chatbot):** says things, changes nothing.
2. **Suggest (assistant):** prepares output, a person acts.
3. **Act on fixed steps (workflow, with or without an AI step):** code decides the route, the model fills boxes.
4. **Act on chosen steps (agent):** the model picks the route within its tools and limits.

Each rung adds build effort, testing and the cost of a wrong action, so climb only when the rung below is measurably too slow or too rigid. This ladder is about which pattern to build. How much authority to give whatever you build, from suggesting to acting alone, is a second decision with its own 60-day plan in [agentic AI for business](/blogs/what-is-agentic-ai).

> **Tip:** If the old process runs on three spreadsheets and a WhatsApp group, fix the process first. An agent on a vague process makes vague decisions faster. Our guide to [RPA vs agentic automation](/blogs/rpa-vs-agentic-automation) covers when to keep existing bots.

## How Algon builds agents and workflows

We start by writing the task as numbered steps. If the steps are known, we build [workflow automation](/ai-development/workflow-automation) and put a model in the boxes that need language. Our [admissions follow-up automation](/work/admissions-follow-up-automation) is event-driven in this way and replaced about four hours a day of manual chasing.

Where the path genuinely varies, we build an [AI agent](/ai-development/ai-agent-development) for one bounded job: an approved set of tools, the cases it must hand over, a named person who reviews its work, and a run alongside your staff on your own history before it acts alone. The [admissions AI assistant](/work/admissions-ai-assistant) follows that pattern: it answers from approved content, turns conversations into qualified enquiries and hands the rest to a counsellor.

Every run is logged and each agent gets only the access its job needs. We are a Kochi-based team working with clients in India, the UAE and the USA, and we will tell you when a workflow is enough. If you are comparing build against buy, read our [build vs buy AI framework](/blogs/build-vs-buy-ai-decision-framework) first.

## What to do next

1. List your five most repetitive tasks and write each as numbered steps.
2. Mark each step "known" or "depends on what we find".
3. For tasks where every step is known, price a workflow with an AI step first.
4. For the rest, define one bounded job for an agent, with a named reviewer and a hand-off rule.
5. Recompute run cost with your own token counts and your model's price page on the day you decide.`,
    faq: [
      { q: "What is the difference between an AI agent and a chatbot?", a: "A chatbot answers in a conversation and changes nothing elsewhere. An AI agent chooses its next step and uses tools to act in other systems, such as looking up an order or booking a slot. The same model can be either, depending on whether it has tools and permission to use them." },
      { q: "What is the difference between an AI agent and an AI assistant?", a: "With an assistant, a person chooses every step and does the acting while the AI suggests or drafts. With an agent, the model chooses the next step within limits and its tools act directly. Many products offer both modes, so check who presses send." },
      { q: "What is the difference between AI automation and AI agents?", a: "AI automation usually means a fixed workflow, sometimes with an AI step that reads or drafts text, where code decides the route. An AI agent decides the route itself. Workflows are cheaper and more predictable, and agents handle cases whose path varies." },
      { q: "Is ChatGPT an AI agent?", a: "Normal ChatGPT chat is an assistant. OpenAI launched ChatGPT agent in July 2025, which uses a virtual computer and browser to complete multi-step tasks and asks permission before consequential actions, so ChatGPT has offered an agent mode since then (check OpenAI's current documentation for its present form)." },
      { q: "When should I use an AI agent instead of a workflow?", a: "Use an agent when you cannot list the steps in advance because the next step depends on what the previous one found, the inputs are messy, and a wrong step is cheap to catch or undo. If the steps are known, use a workflow with an AI step." },
      { q: "How much does it cost to run an AI agent per 1,000 tasks?", a: "In our illustration on Claude Sonnet 5.5 prices, 1,000 appointment-booking tasks cost about $40 in tokens and 1,000 claim reviews about $200. The larger costs are build effort, testing, reviewer time and messaging fees, so measure your own token counts." },
      { q: "Can an AI agent approve refunds or payments on its own?", a: "It can prepare the decision, but money out is hard to reverse. Start with a person approving above a set limit, and enforce the limit in code rather than in the prompt. Widen the limit only when logged cases show the agent is right." },
    ],
    cta: {"title":"Not sure if the task needs an agent or a workflow?","text":"Describe the task, the systems it touches and who handles it today. We will tell you whether a chatbot, a workflow, an agent or nothing at all is the right fit.","href":"/ai-development/ai-agent-development"},
  },
  {
    slug: "agentic-ai-vs-generative-ai",
    title: "Agentic AI vs Generative AI vs AI Agents: The Differences That Matter",
    metaTitle: "Agentic AI vs Generative AI vs AI Agents: Key Differences",
    description: "Agentic AI vs generative AI vs AI agents: a three-way comparison table, the same task done by each, how they fit together, and which to invest in first.",
    excerpt: "Generative AI creates content, AI agents take actions, and agentic AI is the approach that ties them to goals. Here is the comparison and where to start.",
    category: "AI & Automation",
    tags: ["Agentic AI","Generative AI","AI Agents","Comparison"],
    keywords: ["agentic ai vs generative ai","ai agents vs agentic ai","gen ai vs agentic ai","agentic ai vs llm","is agentic ai generative ai","difference between agentic ai and generative ai","agentic ai vs ai agents"],
    date: "2026-11-12",
    author: "ai",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&q=80",
    imageAlt: "Abstract AI illustration representing the comparison between agentic AI and generative AI",
    content: `Agentic AI vs generative AI, in one sentence: generative AI creates content when asked, while agentic AI pursues a goal by planning steps and taking actions with tools. AI agents are the individual systems that do that acting. Generative models are usually the engine inside an agent, so the two are layers of the same stack, not rivals.

The confusion is understandable. Vendors use the terms loosely, and "ai agents vs agentic ai" is one of the most searched AI comparisons in every major market. The distinctions matter because they change what you are buying, what can go wrong and how much it costs.

This post gives you a three-way comparison table, shows the same business task done by each approach, and ends with a practical answer to "which should we invest in first?" If you need the basics first, start with [what agentic AI is](/blogs/what-is-agentic-ai) and [what an AI agent is](/blogs/what-is-an-ai-agent).

## Agentic AI vs generative AI vs AI agents: the comparison table

| | Generative AI | AI agent | Agentic AI |
|---|---|---|---|
| What it is | Models that create text, images, code, audio | A system that decides and acts towards a goal | The approach and capability of goal-driven, tool-using AI |
| Unit | A model or app | One deployed agent | A system, often of several agents and workflows |
| Trigger | A prompt | A task or event | A goal or business process |
| Output | Content | Actions plus content | Outcomes |
| Uses tools | Optional | Yes | Yes, across systems |
| Memory of a task | Within a chat | Across steps of a task | Across steps, agents and sometimes sessions |
| Human role | Reviews every output | Approves key actions | Sets goals, limits and approvals |
| Main risk | Wrong or made-up content | Wrong action | Compounding errors across steps |
| Example | ChatGPT drafting an email | An agent resolving a refund ticket | A returns process run by intake, policy and refund agents |

> **Key takeaway:** Generative AI is a capability. An AI agent is a product built with that capability. Agentic AI describes systems designed to act on goals, usually using one or more agents.

## Is agentic AI a type of generative AI?

Not exactly, but almost every agentic system today depends on generative AI. The reasoning step, "what should I do next?", is performed by a large language model, which is a generative model. What makes the system agentic is everything added around the model: tools, memory, a control loop, permissions and hand-offs.

An analogy that works with non-technical teams: a generative model is a skilled writer sitting in a room. Give the writer a phone, access to the order system, a checklist and a manager to call when unsure, and you have an agent. Organise several such people around a business process with rules and approvals, and you have an agentic system.

TechTarget's [explainer on agentic AI vs generative AI](https://www.techtarget.com/ai/tip/Agentic-AI-vs-generative-AI-Whats-the-difference) makes the same point from another angle: generative AI is reactive to prompts, while agentic AI is proactive towards goals.

## The same task, done three ways

Abstract definitions only go so far. Here is one real-world task, a customer emailing "my order hasn't arrived", handled by each approach.

**With generative AI only**
1. A support agent copies the email into ChatGPT or Claude.
2. The model drafts a polite reply.
3. The person looks up the order, edits the draft with the real status and sends it.

Time saved: the writing. Risk: low, a person checks everything. Systems changed: none.

**With an AI agent**
1. The email arrives in the helpdesk and triggers the agent.
2. The agent reads it, calls get_order to find the order and get_tracking for the courier status.
3. It drafts a reply with the actual status and expected date.
4. Because the order is under seven days late, it sends the reply itself and tags the ticket resolved. If the order is lost, it prepares a reshipment request for a person to approve.

Time saved: the lookup, the writing and the routine sending. Risk: medium, controlled by rules. Systems changed: helpdesk ticket.

**With an agentic system**
1. An intake agent classifies all incoming messages and routes delivery issues.
2. A delivery agent resolves status questions, as above.
3. When a pattern appears, such as many late orders from one courier region, a monitoring agent flags it to the operations lead with the affected order list.
4. A follow-up agent contacts affected customers proactively with an approved template.

Time saved: across a whole process, including problems no one had noticed yet. Risk: higher, managed with approvals, limits and logs. Systems changed: several.

## Agentic AI vs AI agents: the difference people search for most

"AI agents vs agentic AI" is the top related search under "ai agents" in the USA, UK, UAE and India. The short answer:

- **An AI agent** is a thing: one deployed system with a model, tools and instructions.
- **Agentic AI** is a property and a field: the degree to which a system can act independently towards goals, and the discipline of building such systems.

A single agent is agentic AI. A team of coordinating agents is also agentic AI. A fixed automation with an LLM drafting one email is generative AI inside a workflow, and only slightly agentic.

## Agentic AI vs LLM

An LLM is a model that predicts and generates text. It has no tools, no memory beyond its context window and no ability to act until software gives it those things. Agentic AI is the software and design around an LLM that turns its reasoning into actions. Every agentic system needs a model; most models are never used agentically.

## Common misconceptions about agentic and generative AI

A few myths come up in almost every planning meeting. Clearing them early saves months.

- **"Agentic AI replaces generative AI."** It does not. Agents rely on generative models to reason and write. Improving the model usually improves the agent.
- **"More autonomy means more value."** Value comes from finishing the job correctly. A tightly limited agent that resolves 60% of cases and hands over the rest cleanly is worth more than an ambitious one that gets 85% right and quietly breaks the other 15%.
- **"An agent learns on the job by itself."** Most production agents do not retrain themselves. They improve because people review logs, fix instructions, add tools and extend the test set.
- **"We need agentic AI to compete."** You need outcomes. Many of the quickest wins come from generative AI for staff and plain workflow automation, with no agent involved.
- **"Agents are only for large enterprises."** Small firms with clear, repetitive work often get value faster, because their processes are simpler and decisions are quicker. The key is a narrow job and a clear owner.

## Where each one fits in a business

| Need | Best fit | Why |
|---|---|---|
| Faster writing, summaries, analysis | Generative AI tools | Cheap, low risk, staff stay in control |
| Answers from your own documents | Generative AI with retrieval (RAG) | Grounded answers, no actions needed |
| Fixed multi-step process | Workflow automation, maybe with an LLM step | Predictable, cheaper than an agent |
| Repeated cases that need lookups and judgement | A single AI agent | Handles variation, escalates exceptions |
| A whole process across teams and systems | Agentic system | Only after single agents are proven |

Two of these rows are not agentic at all, and they are where most businesses get their first return. If you are weighing automation against agents, our [RPA vs agentic automation](/blogs/rpa-vs-agentic-automation) post compares them directly.

## Cost and risk: how they differ

**Generative AI** costs are mostly per-seat subscriptions (for example, ChatGPT Business and Claude Team standard seats are both listed at $20 to $25 per user per month in 2026) or small API bills. The main risk is incorrect content, which staff catch before it goes anywhere.

**AI agents** cost more to build because the work is integration, testing and guardrails, not prompting. Running costs grow with the number of model and tool calls each task needs. Risks include wrong actions, data exposure and prompt injection. See our breakdown of [AI agent development cost](/blogs/ai-agent-development-cost).

**Agentic systems** multiply both. Gartner predicted in June 2025 that over 40% of agentic AI projects will be cancelled by the end of 2027 due to escalating costs, unclear business value or inadequate risk controls, and warned of "agent washing" by vendors relabelling chatbots ([Gartner press release](https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027)).

> **Watch out:** If a vendor cannot show you which tools their "agent" calls and where a person approves its actions, you are probably looking at a chatbot with a new label.

## Which should a business invest in first?

For most companies the sensible order is:

1. **Generative AI for staff,** with approved tools and a simple usage policy, so people learn what the models do well and badly.
2. **Generative AI on your own data,** such as an internal knowledge assistant or a grounded customer FAQ, built with [RAG development](/ai-development/rag-development-services) or an [LLM development](/ai-development/llm-development-services) team.
3. [Workflow automation](/ai-development/workflow-automation) for the fixed, repetitive processes, which removes manual hand-offs and creates clean triggers.
4. **One AI agent** on one bounded job where lookups and judgement are needed.
5. **Agentic systems** only once several single agents are reliable and measured.

Skipping straight to step five is the most common way to join Gartner's cancelled 40%.

**How Algon approaches this:** At Algon, a Kochi-based team delivering for clients in India, the UAE and the USA, we usually fix the process and automate the fixed steps first, then add generative AI where drafting or answering helps, and only then build an [AI agent](/ai-development/ai-agent-development) for the cases that need decisions. Each step has a named reviewer and runs alongside staff before it goes live.

## Conclusion: layers, not rivals

Generative AI creates; AI agents act; agentic AI is the design approach that connects acting to business goals. The model inside is often the same. What differs is the tools, permissions, memory and oversight you wrap around it, and therefore the value and the risk. Invest from the bottom of the stack up, and let evidence, not labels, decide when to give AI more autonomy.`,
    faq: [
      { q: "What is the difference between agentic AI and generative AI?", a: "Generative AI creates content such as text, images or code in response to a prompt. Agentic AI pursues a goal by planning steps and taking actions in other systems using tools, usually with a generative model doing the reasoning." },
      { q: "Is agentic AI a type of generative AI?", a: "Agentic AI is built on top of generative AI rather than being a subtype of it. The language model that decides each step is generative, but tools, memory, a control loop, permissions and hand-offs are what make the overall system agentic." },
      { q: "What is the difference between agentic AI and AI agents?", a: "An AI agent is a specific deployed system with a model, tools and instructions. Agentic AI is the broader capability and field of building systems that act towards goals, which can involve one agent or several working together." },
      { q: "Is ChatGPT generative AI or agentic AI?", a: "ChatGPT is primarily a generative AI assistant. Its agent mode, launched in July 2025, adds agentic capabilities such as browsing and completing multi-step tasks on a virtual computer with permission checks." },
      { q: "Which should a business invest in first, generative AI or agentic AI?", a: "Most businesses should start with generative AI tools for staff and answers grounded in their own documents, then automate fixed workflows, and only then build an AI agent for one bounded job. Agentic systems spanning whole processes come last, once single agents are proven." },
    ],
    cta: {"title":"Work out where your business sits on the AI stack","text":"Tell us which tasks take the most manual effort. We will map each one to generative AI, automation or an agent, and tell you honestly which is worth doing first.","href":"/ai-development/ai-agent-development"},
  },
  {
    slug: "how-to-build-an-ai-agent",
    title: "How to Build an AI Agent for Your Business: A Step-by-Step Guide",
    metaTitle: "How to Build an AI Agent: A Step-by-Step Business Guide",
    description: "How to build an AI agent step by step: pick the job, design tools and guardrails, choose no-code or a framework, test with an eval set, then deploy and monitor.",
    excerpt: "A practical, business-first guide to building an AI agent: one worked example from job definition to tools, guardrails, evaluation, deployment and monitoring.",
    category: "AI & Automation",
    tags: ["AI Agents","How-To","Frameworks","Evaluation"],
    keywords: ["how to build an ai agent","build ai agents","how to create ai agents","how to build an ai agent for business","steps to build an ai agent","can i build my own ai agent","best framework for ai agents","ai agent no code vs code"],
    date: "2026-11-12",
    author: "ai",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1600&q=80",
    imageAlt: "Code on a dark editor screen, representing the steps to build an AI agent with tools and guardrails",
    content: `How to build an AI agent, in short: choose one narrow job, write down the tools and data the agent needs, give a language model clear instructions and strict limits, test it against real past cases, then launch it alongside your staff with logging and a human hand-off. The model is the easy part. Defining the job, the tools and the tests is where agents succeed or fail.

Most guides on this topic list six generic steps or turn into a Python tutorial. This one follows a single worked example, an order-status agent for an online retailer, from idea to production, and explains each decision in terms a founder, operations head or CTO can act on. A short technical note at the end covers frameworks.

If you are still deciding whether you need an agent at all, read [what an AI agent is](/blogs/what-is-an-ai-agent) first. Many problems are better solved with plain automation.

## How to build an AI agent: can you build your own?

Yes. In 2026 anyone can assemble a basic agent in an afternoon with no-code tools. The harder question is whether it will be reliable enough to touch customers or money. That depends on four things more than on any tool:

- **A narrow job** with a clear finish line.
- **Data you can reach** through APIs or a database.
- **A test set** of real cases with known correct outcomes.
- **An owner** who reviews the agent's work and decides when it is ready.

If you have those, you can build. If you do not, no framework will save the project. Anthropic's engineering guidance, [Building effective agents](https://www.anthropic.com/research/building-effective-agents), makes the same point: start with the simplest solution and add agent autonomy only when it clearly improves results.

## Step 1: Define one job and what "done" means

Our example business is a mid-sized online retailer receiving about 3,000 "where is my order?" messages a month across email, website chat and WhatsApp. Two staff spend most of their day answering them.

Write the job as a one-paragraph brief:

- **Goal:** answer order-status questions with the correct, current status and expected delivery date.
- **In scope:** status, tracking link, expected date, address changes before dispatch.
- **Out of scope:** refunds, complaints about products, anything legal or abusive.
- **Done means:** the customer receives an accurate answer, or the case is handed to a person with a summary.
- **Success target:** at least 70% resolved without staff, under 1% wrong answers, hand-offs in under two minutes.

> **Tip:** If you cannot write "done means" in one sentence, the job is too broad for a first agent. Split it.

## Step 2: Decide whether you need an agent or a workflow

Map the steps. If every case follows the same path (look up order, read status, send template), a fixed workflow with an LLM writing the reply is cheaper and more predictable. You need an agent when the path varies: customers give an email instead of an order number, have three orders, ask about one item in a split shipment, or want to change an address.

Our retailer's cases vary enough to justify an agent, but the agent's world stays small: it decides which lookups to run and what to say, nothing more.

## Step 3: Design the tools (the most important step)

Tools are the functions an agent can call. Each one needs a clear name, a plain-language description the model reads, defined inputs and a predictable output. Good tools are narrow and boring.

| Tool | What it does | Access | Approval needed |
|---|---|---|---|
| find_customer_orders | Finds orders by email, phone or order number | Read | No |
| get_order_status | Returns status, items, dispatch date | Read | No |
| get_tracking | Gets courier status and expected date | Read | No |
| update_delivery_address | Changes address if not yet dispatched | Write | No, if rules pass |
| handoff_to_staff | Creates a ticket with a summary for a person | Write | No |

Notice what is missing: no refund tool, no generic database query, no email-anything tool. Every tool you add widens what can go wrong. If your systems already expose services through the Model Context Protocol (MCP), you can reuse those servers, but still restrict the agent to the specific tools its job needs.

## Step 4: Write the instructions and guardrails

The system prompt is the agent's job description. Write it with the staff who handle these messages today. It should cover:

1. Role and tone ("You help customers of X with order status...").
2. The order of operations (identify the customer, find the order, check status, answer).
3. Rules ("Never promise a delivery date the courier has not given").
4. Hand-off triggers (angry customer, refund request, three failed lookups, anything outside scope).
5. Output format for each channel (short for WhatsApp, fuller for email).

Then add guardrails outside the prompt, in code, because prompts can be ignored or manipulated:

- **Identity check** before revealing any order details.
- **Step limit** of, say, eight tool calls per conversation.
- **Address change rule** enforced by the tool itself, not the model: the API refuses changes after dispatch.
- **Input screening** for prompt injection in messages and attachments. See [prompt injection defence](/blogs/prompt-injection-defence-for-ai-agents).
- **Output check** that any date or tracking number in the reply came from a tool result.

## Step 5: Choose no-code or a code framework

| Option | Examples | Best for | Watch out for |
|---|---|---|---|
| No-code agent builders | n8n AI Agent node, Microsoft Copilot Studio, Salesforce Agentforce | Internal tools, teams already on that platform, quick pilots | Limits on testing, versioning and custom guardrails |
| Model vendor SDKs | OpenAI Agents SDK, Claude Agent SDK, Google ADK | Teams committed to one model family | Tighter coupling to one provider |
| Independent frameworks | LangGraph, CrewAI, Microsoft Agent Framework, Pydantic AI | Complex stateful flows, human-in-the-loop pauses, multi-agent | Learning curve, framework churn |
| Plain API plus your own loop | Direct calls to OpenAI, Anthropic or Google APIs with tool use | Simple agents where you want full control | You build logging and retries yourself |

Comparisons such as LangChain's [overview of AI agent frameworks](https://www.langchain.com/resources/ai-agent-frameworks) are useful but written by a vendor; judge frameworks on your own needs. Our honest default: for a single, well-defined agent, a direct API loop or a light vendor SDK is often enough. Reach for LangGraph or similar when you need durable state, pauses for human approval or several agents. If the steps turn out to be fixed after all, n8n-style [workflow automation](/ai-development/workflow-automation) may be all you need.

For the model, start with a capable mid-tier model and test a smaller one later, as you would in any [LLM development](/ai-development/llm-development-services) project. Price differences are large: Anthropic lists Claude Sonnet 5.5 at $2 per million input tokens and Claude Haiku 5.5 at $0.10, so a cheaper model that passes your tests can cut running costs sharply.

## Step 6: Build an evaluation set before you launch

This is the step most teams skip, and the reason many agents never leave pilot. Pull 100 to 200 real past conversations, including the awkward ones, and record the correct outcome for each.

- 60% routine: single order, clear question.
- 25% tricky: multiple orders, no order number, split shipments, address change after dispatch.
- 15% must hand off: refunds, complaints, abuse, attempted prompt injection.

Run the agent against the full set after every change to its prompt, tools or model. Track resolution rate, wrong-answer rate, correct hand-offs and cost per conversation. Use automated checks where possible (did the reply contain the right tracking number?) and a person, or a carefully validated LLM judge, for tone and completeness. Our [LLM evaluation guide](/blogs/llm-evaluation-and-observability) covers the methods.

> **Key takeaway:** An agent without an evaluation set is a demo. The eval set is what tells you it is ready, and what stops a later "small change" from breaking it.

## Step 7: Deploy in shadow mode, then go live with monitoring

1. **Shadow mode (2 to 4 weeks):** the agent drafts answers; staff send or correct them. Compare its drafts with what staff actually sent.
2. **Partial live:** the agent answers one channel or one category on its own; everything else stays with staff.
3. **Full live** for in-scope cases, with hand-off working and a person reviewing a sample daily, then weekly.

Monitor these from day one:

- Volume, resolution rate and hand-off rate by category.
- Wrong-answer reports from customers and staff.
- Cost per conversation and per resolved case.
- Average tool calls per conversation (a sudden rise often means a broken tool or a confused agent).
- Latency, especially on WhatsApp and chat.

## How long does it take to build an AI agent?

For a bounded job like our example, with systems that already have APIs:

| Phase | Typical duration |
|---|---|
| Job definition, data and tool design | 1 to 2 weeks |
| Build tools, prompt and guardrails | 2 to 4 weeks |
| Evaluation set and testing | 1 to 2 weeks, overlapping |
| Shadow mode | 2 to 4 weeks |
| Total to confident go-live | About 6 to 12 weeks |

Missing APIs, messy data or approvals from several departments are what stretch timelines, not the AI. Cost depends on the same factors; see [AI agent development cost](/blogs/ai-agent-development-cost) for ranges and a token-cost worked example.

## A short technical appendix for CTOs

- **Structured tool inputs:** use the provider's strict schema or structured output features so tool arguments always validate.
- **Idempotent write tools:** an address update retried twice should not create two changes. The same principles as reliable webhook retries apply.
- **Prompt caching:** keep the system prompt and tool definitions stable so the provider can cache them; it cuts cost and latency.
- **Tracing:** log each step with a conversation ID so you can replay any case.
- **Secrets:** the model never sees API keys; tools hold credentials on the server.
- **Data:** send the model only the fields it needs. That keeps costs down and supports DPDP, GDPR and UAE data protection obligations.

## Choosing a build partner

If you bring in outside help, look for a team that will work this way: a named owner for each step, short build cycles where you see the agent on your own cases early, design around your existing process and systems, reusable building blocks from earlier projects, and working hours that overlap with yours.

**How Algon approaches this:** Algon is a Kochi-based team delivering for clients in India, the UAE and the USA, with working hours that overlap Gulf and US business days. Our [AI agent development](/ai-development/ai-agent-development) process follows the steps above: pick the job, set the limits, test on your real cases, run alongside staff, go live with logging. Where an agent needs a new interface or backend, our [MVP development](/product-engineering/mvp-development) team builds it alongside.

## Conclusion: small, tested, owned

To build an AI agent that lasts, keep it small, give it boring tools, test it on real cases and give it an owner. The framework matters far less than the job definition and the evaluation set. Get one agent working well, measure it honestly, then decide what to build next.`,
    faq: [
      { q: "Can I build my own AI agent?", a: "Yes. No-code tools such as n8n or Copilot Studio let you build a basic agent quickly. Making it reliable for customers or money requires a narrow job, access to your data through APIs, a test set of real cases and a person who owns its results." },
      { q: "How long does it take to build an AI agent?", a: "A bounded business agent typically takes about 6 to 12 weeks from job definition to confident go-live, including 2 to 4 weeks of shadow mode. Missing APIs, messy data or multi-department approvals are the usual reasons for delays." },
      { q: "What is the first step when building an AI agent?", a: "Define one narrow job and what done means in a single sentence, including what is out of scope and when the agent must hand over to a person. Then check whether a fixed workflow would do the job more cheaply." },
      { q: "Do I need to code to build an AI agent?", a: "Not for simple internal agents; no-code builders work for pilots and teams already on those platforms. For customer-facing agents with custom guardrails, versioned testing and integrations, some code is usually needed, either with a framework or a direct API loop." },
      { q: "Which framework is best for building AI agents?", a: "There is no single best one. A direct API loop or a vendor SDK such as the OpenAI Agents SDK or Claude Agent SDK suits single agents; LangGraph and similar frameworks suit stateful flows with human approval pauses or several agents. Choose based on your job, team and model provider." },
      { q: "How do you test an AI agent before launch?", a: "Build an evaluation set of 100 to 200 real past cases with known correct outcomes, including tricky cases and ones that must be handed off. Run the agent against it after every change and track resolution, wrong answers, correct hand-offs and cost." },
    ],
    cta: {"title":"Plan your first agent with us","text":"Share the job and the systems involved. We will help you define the tools, limits and test set, and give you a realistic timeline before anything is built.","href":"/ai-development/ai-agent-development"},
  },
  {
    slug: "ai-agent-development-cost",
    title: "AI Agent Development Cost in 2026: Build, Run and Hidden Costs",
    metaTitle: "AI Agent Development Cost in 2026: Build and Run Costs",
    description: "AI agent development cost in 2026: build ranges in USD, INR and AED by complexity, monthly token costs worked out per 1,000 conversations, and hidden costs.",
    excerpt: "What it really costs to build and run an AI agent: build ranges by complexity in USD, INR and AED, token maths per 1,000 conversations, and the costs teams forget.",
    category: "AI & Automation",
    tags: ["AI Agents","Cost","Budgeting","LLM"],
    keywords: ["ai agent development cost","how much does it cost to build an ai agent","ai agent cost per month","ai agent cost in india","cost of building an ai agent","ai agent vs salary","ai agent running cost","llm token cost calculation"],
    date: "2026-11-12",
    author: "ai",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80",
    imageAlt: "Laptop showing analytics charts, representing budgeting AI agent development and running costs",
    content: `AI agent development cost in 2026 typically ranges from about $5,000 to $15,000 for a proof of concept, $15,000 to $50,000 for a production agent doing one bounded job, and $50,000 to $150,000 or more for agents with many integrations and approval flows. Running costs are separate: for a support agent handling 1,000 conversations a month, model usage can be as little as a few dollars or over $100, depending on the model and design.

Those are indicative ranges, not quotes. What you actually pay depends on scope, the state of your systems and data, where your team is based and how much testing the agent needs before it is trusted.

This guide breaks the cost into build, run and hidden costs, gives ranges in USD, INR and AED, works through the token maths for a real example, and ends with ways to keep the bill under control. All currency conversions use roughly ₹95 and AED 3.67 to the US dollar (November 2026).

## How much does it cost to build an AI agent?

| Complexity | What it looks like | Typical timeline | USD | INR | AED |
|---|---|---|---|---|---|
| Proof of concept | One job, 2-3 read-only tools, test data, no production hardening | 2-4 weeks | $5k-15k | ₹4.75-14 lakh | AED 18k-55k |
| Single-job production agent | One job, 3-6 tools incl. a write action, eval set, hand-off, logging | 6-12 weeks | $15k-50k | ₹14-48 lakh | AED 55k-185k |
| Multi-tool business agent | Several systems, approval flows, multiple channels, role-based access | 3-6 months | $50k-150k | ₹48 lakh-1.4 crore | AED 185k-550k |
| Multi-agent or enterprise programme | Several coordinating agents, compliance reviews, high volume | 6+ months | $150k+ | ₹1.4 crore+ | AED 550k+ |

These are our indicative ranges. Published vendor cost guides land in similar territory: many quote roughly $10,000 to $30,000 for simple agents, $25,000 to $120,000 for mid-complexity ones and up to $500,000 for enterprise systems ([Cleveroad's AI agent cost guide](https://www.cleveroad.com/blog/ai-agent-development-cost/) is one example), though such figures are vendor-reported and rarely show their working.

> **Key takeaway:** The AI model is rarely the expensive part of the build. Integrations, guardrails, testing and change management are.

## What drives AI agent development cost

1. **Number and quality of integrations.** An agent that reads from one modern API is cheap. One that needs data from a legacy ERP with no API, a shared inbox and a spreadsheet is not. Each integration needs authentication, error handling and tests.
2. **Write actions and approvals.** Read-only agents are simpler. Any action that changes records, sends messages or moves money needs rules, approval flows and audit logs.
3. **Channels.** Website chat, WhatsApp, email and voice each add interface work. Voice is the most demanding.
4. **Knowledge base work.** If the agent must answer from documents, someone has to collect, clean and structure them, and build retrieval. See [what RAG is](/blogs/what-is-rag-in-ai).
5. **Evaluation and safety.** Building a test set of real cases, red-teaming for prompt injection and running a shadow period is significant work, and it is what separates a demo from a dependable agent.
6. **Compliance.** Health, finance and personal data raise the bar: HIPAA in the US, GDPR in the UK and EU, the DPDP Act and Rules 2025 in India, and UAE federal data protection law, plus DHA or DOH rules for health data in Dubai and Abu Dhabi.
7. **Team location.** The same scope costs very different amounts depending on who builds it.

## India vs UAE vs US: what team location does to cost

Hourly rates vary widely by firm and seniority, so treat any single figure with caution. One Indian vendor's published estimate for a 400-hour chatbot build was about $14,000 with an India-based team versus about $46,000 with a US team, a gap of roughly three times ([SolGuruz](https://solguruz.com/blog/ai-chatbot-development-cost/), vendor-reported). That ratio is broadly what buyers see in practice.

| Team model | Relative cost | Strengths | Watch for |
|---|---|---|---|
| US or UK onshore agency | Highest | Same time zone, local compliance knowledge | Budget limits scope |
| UAE-based agency | High | Local presence, Arabic, regional rules | Often subcontracts delivery |
| India-based team | Lowest for comparable seniority | Cost, depth of engineering talent, overlap with Gulf hours and partial US overlap | Needs clear ownership and communication |
| Hybrid (local lead, India delivery) | Middle | Local accountability, lower build cost | Hand-offs between teams |

If you are hiring rather than outsourcing, our [dedicated teams](/product-engineering/hire-dedicated-teams) page covers engagement models.

## How much does an AI agent cost per month to run?

Running costs have four parts: model usage (tokens), hosting and databases, third-party services such as WhatsApp or telephony, and people time for monitoring and improvement.

Model usage is the part people find hardest to estimate, so here is a worked example.

**Example: a customer support agent.** Each conversation involves about six model calls (the agent reads the message, calls tools, reads results, replies, and so on). Each call sends about 4,000 input tokens (instructions, tool definitions, conversation so far, retrieved documents) and receives about 300 output tokens.

Per conversation: 6 x 4,000 = 24,000 input tokens and 6 x 300 = 1,800 output tokens.

Using Anthropic's published API prices ([Claude pricing](https://platform.claude.com/docs/en/about-claude/pricing), per million tokens, November 2026):

| Model | Price (input / output) | Cost per conversation | Per 1,000 conversations | Per 10,000 conversations |
|---|---|---|---|---|
| Claude Opus 5.5 | $4 / $20 | $0.132 | $132 | $1,320 |
| Claude Sonnet 5.5 | $2 / $10 | $0.066 | $66 | $660 |
| Claude Sonnet 5.5 with caching | $2 / $10, cached reads $0.10 | about $0.032 | about $32 | about $320 |
| Claude Haiku 5.5 | $0.10 / $0.50 | $0.0033 | $3.30 | $33 |

How the Sonnet line works: 24,000 x $2 per million = $0.048 for input, plus 1,800 x $10 per million = $0.018 for output, equals $0.066. With prompt caching, if 3,000 of each 4,000 input tokens are a stable prefix (instructions and tool definitions) billed at the cached rate, input falls to about $0.014, and the total to about $0.032. Cache writes cost a little more than normal input, so real savings are slightly lower than this simple maths.

OpenAI and Google publish their own per-token prices, and the same method applies. The model choice matters by a factor of 40 here, which is why testing a smaller model against your evaluation set is one of the most valuable things you can do. See [small language models vs frontier APIs](/blogs/small-language-models-vs-frontier-apis).

> **Watch out:** An agent that loops, retries or pulls whole documents into every call can multiply token use several times over. Cap tool calls per task and monitor tokens per conversation from day one.

## A realistic monthly running-cost budget

For a single-job agent handling about 10,000 conversations a month:

| Item | Indicative monthly cost (USD) | INR | AED |
|---|---|---|---|
| Model usage (mid-tier model, with caching) | $30-700 | ₹2,850-66,500 | AED 110-2,570 |
| Hosting, database, vector search, logging | $50-500 | ₹4,750-47,500 | AED 185-1,835 |
| Messaging (e.g. WhatsApp templates), telephony | Varies by country and volume | | |
| Monitoring, review and improvements (people time) | Often the largest line | | |
| Maintenance and updates (annualised) | Often 15-30% of build cost per year | | |

The 15-30% annual maintenance figure is widely quoted in vendor guides; in our experience it depends mostly on how often your systems, policies and products change.

## Hidden costs teams forget

- **Data clean-up:** fixing customer records, policies and product data so the agent has something reliable to work from.
- **Process redesign:** deciding who handles hand-offs, how fast, and what happens out of hours.
- **Evaluation upkeep:** adding new cases to the test set as products and policies change.
- **Model changes:** providers retire models; switching means re-running tests and sometimes rewriting prompts.
- **Security reviews:** penetration tests and prompt-injection testing, especially before customer-facing launch.
- **Observability tools:** tracing and evaluation platforms often charge per seat or per trace.
- **Staff training:** reviewers need to know what to check and how to correct the agent.

## AI agent vs salary: how to compare honestly

Comparing an agent to a full salary is usually misleading. Agents rarely replace a whole role; they take a share of the volume. A fairer calculation:

1. Count the cases per month the agent will handle on its own (after hand-offs).
2. Multiply by the staff minutes each case takes today, to get hours saved.
3. Value those hours at fully loaded cost (salary plus benefits and overheads).
4. Subtract monthly running costs and annualised build and maintenance.
5. Add value that is not time: faster replies, out-of-hours coverage, fewer errors.

For example, if an agent resolves 6,000 of 10,000 monthly order-status queries and each took a staff member three minutes, that is 300 hours a month. Whether that justifies a $30,000 build depends on your local labour cost, which is why the same agent pays back faster in the US or UAE than in India.

## Build vs buy

Platform agents such as Salesforce Agentforce, Microsoft Copilot Studio, Intercom's Fin or Zendesk's AI agents charge per seat, per conversation or per resolution. For example, Fin is widely reported at $0.99 per resolution. These make sense when your data already lives in that platform and the job is standard support.

Custom builds make sense when the job crosses several of your own systems, needs custom rules, or when per-resolution pricing at your volume exceeds the cost of running your own. Run both numbers at your expected volume for two years before deciding.

## How to keep AI agent costs under control

- Start with one bounded job and a proof of concept before committing to the full build.
- Use the smallest model that passes your evaluation set; route only hard cases to a larger model. This is routine work in [LLM development](/ai-development/llm-development-services).
- Keep prompts and tool definitions stable so prompt caching works. See [LLM cost optimization](/blogs/llm-cost-optimization-caching-routing).
- Send only the fields and passages the model needs, not whole records.
- Cap tool calls and tokens per task.
- Review cost per resolved case monthly, not just total spend.

**How Algon approaches this:** Algon is a Kochi-based team delivering for clients in India, the UAE and the USA. On [AI agent development](/ai-development/ai-agent-development) projects we agree the job, the reviewer and an indicative cost before building, reuse proven building blocks from earlier deployments, send only the relevant context to the model and show you cost per task once live. If you would rather hand over running and improving the agent after launch, see [managed engineering services](/product-engineering/managed-engineering-services).

## Conclusion: budget for the build, watch the run

A useful AI agent for one job usually costs tens of thousands of dollars to build properly, far less with an India-based team, and anywhere from a few dollars to a few hundred a month in model usage at moderate volume. The biggest swings come from integrations, testing and model choice. Price the whole lifecycle, not just the demo, and measure cost per resolved case from the first week. For the build process itself, see [how to build an AI agent](/blogs/how-to-build-an-ai-agent).`,
    faq: [
      { q: "How much does it cost to build an AI agent?", a: "Indicatively, about $5,000 to $15,000 for a proof of concept, $15,000 to $50,000 for a production agent doing one bounded job, and $50,000 to $150,000 or more for agents with many integrations and approvals. India-based teams usually sit at the lower end of each range." },
      { q: "How much does an AI agent cost per month to run?", a: "Model usage for 1,000 support conversations can range from about $3 on a small model to over $130 on a top-tier model, using current Anthropic list prices. Add hosting, databases, messaging fees and people time for monitoring, which is often the largest line." },
      { q: "How much does an AI agent cost in India?", a: "With an India-based team, a single-job production agent typically costs around ₹14 lakh to ₹48 lakh to build, depending on integrations and testing. Running costs depend on volume and model choice, from a few thousand rupees a month upwards." },
      { q: "How do AI agent costs compare with an employee's salary?", a: "Agents rarely replace a whole role. Compare the hours saved on cases the agent fully resolves, valued at fully loaded staff cost, against monthly running costs plus annualised build and maintenance, and add benefits such as faster replies and out-of-hours coverage." },
      { q: "What are the hidden costs of AI agents?", a: "Common hidden costs include data clean-up, process redesign, keeping the evaluation set up to date, re-testing when models change, security and prompt-injection testing, observability tools and training staff who review the agent's work." },
      { q: "How much does agentic AI cost for a small business?", a: "A small business can often start with a proof of concept for $5,000 to $15,000, or less using no-code tools for internal tasks. Running costs at small volumes are usually modest, from a few dollars to tens of dollars a month in model usage." },
    ],
    cta: {"title":"Get a realistic cost for your agent","text":"Tell us the job, the systems it touches and your monthly volume. We will give you an indicative build and running cost, and tell you where the money really goes.","href":"/ai-development/ai-agent-development"},
  },
  {
    slug: "ai-chatbot-development-guide",
    title: "AI Chatbot Development in 2026: Process, Tech Stack and Cost",
    metaTitle: "AI Chatbot Development in 2026: Process, Stack and Cost",
    description: "AI chatbot development explained: build process, tech stack, website vs WhatsApp, grounding with RAG, hand-off, and build and monthly costs in $, ₹ and AED.",
    excerpt: "A complete guide to AI chatbot development for businesses: process, tech stack, channels, grounding, hand-off, and what it costs to build and run in $, ₹ and AED.",
    category: "AI & Automation",
    tags: ["Chatbots","LLM","WhatsApp","Cost"],
    keywords: ["ai chatbot development","chatbot development cost","ai chatbot development cost in india","ai chatbot for website","whatsapp ai chatbot for business","how to create an ai chatbot","custom ai chatbot for business","ai chatbot development company"],
    date: "2026-11-12",
    author: "ai",
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1600&q=80",
    imageAlt: "Person working on a laptop at a desk, representing building and managing a business AI chatbot",
    content: `AI chatbot development is the process of building a conversational assistant, usually powered by a large language model, that answers customer or staff questions on your website, WhatsApp or internal tools, grounded in your own information and connected to your systems. In 2026 a well-built business chatbot typically costs about $5,000 to $15,000 for a document-based FAQ bot, $15,000 to $40,000 for one connected to your systems, and more for multi-channel, transactional bots, plus monthly running costs from a few dollars to a few hundred.

The technology is no longer the hard part. Any developer can connect a model to a chat window in a day. What separates a useful chatbot from an embarrassing one is grounding (answering only from approved information), knowing when to hand over to a person, and measuring results honestly.

This guide covers the full picture for a general business: when a chatbot is the right tool, the development process step by step, the tech stack, website vs WhatsApp, cost to build and run in USD, INR and AED, and the mistakes to avoid. Hospitals and clinics should also read our healthcare-specific guide, [AI chatbot for hospitals](/blogs/ai-chatbot-for-hospitals).

## Chatbot, AI assistant or AI agent: which do you need?

| Type | What it does | Example | Build effort |
|---|---|---|---|
| Rule-based chatbot | Follows fixed menus and buttons | "Press 1 for store hours" | Low |
| AI FAQ chatbot | Answers free-text questions from your documents | Policy, product and pricing questions | Low to medium |
| Connected AI chatbot | Answers using live data from your systems | Order status, appointment availability | Medium |
| Transactional chatbot | Completes simple tasks | Booking, rescheduling, lead capture | Medium to high |
| AI agent | Decides steps and takes actions across systems | Resolving a delivery issue end to end | High |

Most businesses should start in rows two or three. If you need the last row, read about [AI agent development](/ai-development/ai-agent-development) before you scope it.

## The AI chatbot development process, step by step

1. **Pick the questions that matter.** Export the last three to six months of enquiries from email, chat, WhatsApp and phone notes. Group them. Usually 20 to 40 question types cover most of the volume.
2. **Decide scope and hand-off rules.** List which questions the bot answers, which it hands to a person, and how quickly a person responds in office hours and outside them.
3. **Collect and clean the knowledge.** Policies, product information, price lists, FAQs. Remove outdated versions; this step alone often fixes half the wrong answers.
4. **Design the conversation.** Greeting, tone, how the bot asks for missing details, what it says when it does not know, and how it confirms a booking or lead.
5. **Build retrieval and integrations.** Index the knowledge so the bot can search it, and connect to systems such as your CRM, booking calendar or order database through APIs.
6. **Write the instructions and guardrails.** Answer only from retrieved information, cite sources where useful, never invent prices or policies, and hand over when unsure.
7. **Test with real questions.** Build a test set from the enquiries you exported, including off-topic, rude and tricky questions, and score the answers.
8. **Soft launch.** Put the bot on one channel or one page first, with staff reviewing conversations daily.
9. **Measure and improve.** Track resolution, hand-off and satisfaction, and fix the top failure each week.

> **Tip:** The single best predictor of chatbot quality is the quality of the documents behind it. Budget time for clean-up before you budget for features.

## Grounding: why your chatbot needs RAG

A raw language model answers from its general training, which means it will confidently describe a return policy you do not have. Retrieval-augmented generation (RAG) fixes this: for each question, the system searches your approved documents, passes the relevant passages to the model and instructs it to answer only from them. Our explainer on [what RAG is](/blogs/what-is-rag-in-ai) covers how it works, and [RAG vs fine-tuning](/blogs/rag-vs-fine-tuning-for-business) explains why RAG, not fine-tuning, is the right default for business chatbots.

For questions that depend on live data, such as "is my order shipped?", the bot calls your systems through APIs instead of searching documents.

## The AI chatbot tech stack in 2026

| Layer | Common choices | Notes |
|---|---|---|
| Language model | OpenAI GPT models, Anthropic Claude, Google Gemini, open-weight models such as Llama or Qwen | Test two or three on your questions; smaller models often suffice |
| Retrieval | Vector search in PostgreSQL (pgvector), managed vector databases, or hybrid keyword plus vector search | Hybrid search handles product codes and names better |
| Backend | Node.js or Python service handling conversations, tools and logging | Keep API keys and business rules here, not in the browser |
| Channels | Website widget, WhatsApp Business Platform, Instagram, Slack or Teams for internal bots | Each channel has its own formatting and rules |
| Automation | n8n, Make or custom code for follow-ups and CRM updates | See [workflow automation](/ai-development/workflow-automation) |
| Monitoring | Conversation logs, evaluation runs, cost tracking | Non-negotiable for customer-facing bots |

## Website chatbot vs WhatsApp chatbot

In India and the UAE, WhatsApp is often where customers already are; in the US and UK, website chat and email still dominate many sectors. Many businesses need both, built on one backend.

| | Website chatbot | WhatsApp chatbot |
|---|---|---|
| Where customers are | Visitors already on your site | Customers on their phones |
| Setup | Embed a widget | WhatsApp Business Platform via Meta or a provider, verified business, approved templates |
| Messaging costs | None beyond hosting | Meta charges per template message by category and country |
| Proactive messages | Only while visitor is on site | Allowed with approved templates and opt-in |
| Rich features | Full control of the interface | Buttons, lists, WhatsApp Flows, payments in some markets |
| Best for | Pre-sales questions, support, lead capture | Bookings, reminders, order updates, repeat customers |

Meta moved the WhatsApp Business Platform to per-message pricing on 1 July 2025. Replies to customer-initiated messages within the customer service window are free, utility templates sent inside that window are free, and marketing, authentication and out-of-window utility templates are charged per message at rates that vary by country ([Meta's WhatsApp pricing documentation](https://developers.facebook.com/docs/whatsapp/pricing)).

## How much does AI chatbot development cost?

Indicative build costs, converted at roughly ₹95 and AED 3.67 to the dollar:

| Chatbot type | USD | INR | AED | Typical timeline |
|---|---|---|---|---|
| AI FAQ bot on your documents, one channel | $5k-15k | ₹4.75-14 lakh | AED 18k-55k | 3-6 weeks |
| Connected chatbot (CRM, bookings or orders), one or two channels | $15k-40k | ₹14-38 lakh | AED 55k-147k | 6-10 weeks |
| Transactional, multi-channel chatbot with hand-off inbox | $30k-80k | ₹28.5-76 lakh | AED 110k-294k | 2-4 months |
| Agent-level assistant with several systems and approvals | $60k+ | ₹57 lakh+ | AED 220k+ | 3-6 months |

India-based teams typically sit at the lower end of each range for the same scope. One Indian vendor's published estimate puts a 400-hour chatbot build at about $14,000 with an India team against about $46,000 with a US team, and quotes generative AI chatbots at $40,000 to $100,000 and more at the high end ([SolGuruz](https://solguruz.com/blog/ai-chatbot-development-cost/), vendor-reported).

What moves the price:

- Number of integrations and how good their APIs are.
- Number of channels and languages (Arabic, Hindi, Malayalam and other regional languages need separate testing).
- Volume and quality of knowledge to clean and index.
- Whether the bot only answers or also takes actions such as bookings.
- Compliance needs, such as HIPAA for US health data, GDPR in the UK and EU, India's DPDP Act and Rules 2025, and UAE data protection law.

## How much does it cost to run an AI chatbot each month?

Model usage for a chatbot handling 10,000 conversations a month, at about four turns each, with roughly 3,000 input tokens (instructions, retrieved passages, history) and 250 output tokens per turn, using Anthropic's published API prices:

| Model | Cost per turn | Per conversation | Per month (10,000 conversations) | INR | AED |
|---|---|---|---|---|---|
| Claude Sonnet 5.5 ($2 / $10 per million tokens) | $0.0085 | $0.034 | $340 | about ₹32,300 | about AED 1,250 |
| Claude Haiku 5.5 ($0.10 / $0.50 per million tokens) | $0.000425 | $0.0017 | $17 | about ₹1,600 | about AED 62 |

Prices from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing), November 2026. Prompt caching of the stable instructions lowers the mid-tier figure further. OpenAI and Google price comparably, and the same arithmetic applies.

Add to that:

- **Hosting, database and vector search:** often $20 to $300 a month at this scale.
- **WhatsApp template fees:** depend on how many proactive or out-of-window messages you send and to which countries.
- **Monitoring and improvement time:** a few hours a week from someone who owns the bot.
- **Maintenance:** updates when policies, products or models change.

> **Key takeaway:** For most business chatbots, model usage is not the big monthly cost. People time to review conversations and keep knowledge current is.

## Hand-off to humans: design it first, not last

The fastest way to lose customer trust is a bot that traps people. Good hand-off design:

- A visible "talk to a person" option at any point.
- Automatic hand-off on frustration, repeated failure, complaints, payments disputes or sensitive topics.
- The full conversation and a short summary passed to the agent, so the customer never repeats themselves.
- Honest expectations out of hours ("A person will reply by 10 am tomorrow").
- Tracking of hand-off reasons, which become your improvement backlog.

Our guide to [AI customer support automation metrics](/blogs/ai-customer-support-automation-metrics) covers how to measure deflection and quality without fooling yourself.

## Common chatbot mistakes to avoid

- Launching on every channel at once.
- Letting the bot answer from general knowledge instead of your documents.
- No owner, so nobody reads conversations after week two.
- Measuring "conversations handled" instead of questions actually resolved.
- Hiding the human option to inflate deflection numbers.
- Ignoring prompt injection and abuse; a public bot will be tested by strangers.

## Choosing an AI chatbot development company

Look for a partner who starts from your enquiry data rather than a template, assigns a named owner to each step, shows you the bot answering your real questions within the first couple of weeks, builds on your existing CRM and booking systems, and reuses proven components so you are not paying for everything from scratch. Time-zone overlap matters for launch weeks.

**How Algon approaches this:** Algon is a Kochi-based team building chatbots and assistants for clients in India, the UAE and the USA. We begin with your past enquiries, ground answers in your approved information with sources shown, design hand-off to a named person from day one, and run the bot alongside staff before widening its scope. See our [LLM development services](/ai-development/llm-development-services) and [RAG development](/ai-development/rag-development-services) pages for how we build them.

## Conclusion: a chatbot is a knowledge and process project

AI chatbot development in 2026 is affordable and fast, but quality depends on clean knowledge, sensible scope, honest hand-off and an owner who keeps improving it. Start with the questions that fill your inbox, ground every answer, launch on one channel, and expand once the numbers show it is working.`,
    faq: [
      { q: "How much does it cost to build a chatbot?", a: "Indicatively, an AI FAQ chatbot on your documents costs about $5,000 to $15,000, a chatbot connected to your CRM or booking system about $15,000 to $40,000, and a multi-channel transactional chatbot $30,000 to $80,000. India-based teams usually sit at the lower end." },
      { q: "How much does it cost to run an AI chatbot each month?", a: "For 10,000 conversations a month, model usage can range from under $20 on a small model to around $340 on a mid-tier model at current Anthropic list prices. Add hosting, any WhatsApp template fees, and a few hours a week of review time." },
      { q: "How much does an AI chatbot cost in India?", a: "With an India-based team, a document-based AI chatbot typically costs around ₹4.75 lakh to ₹14 lakh, and a connected chatbot ₹14 lakh to ₹38 lakh, depending on integrations, channels and languages. Monthly running costs can start from a few thousand rupees." },
      { q: "How do I build a custom chatbot for my business?", a: "Start from your real enquiries, decide what the bot answers and what goes to a person, clean your documents, add retrieval so answers come only from approved information, connect the systems it needs, test on real questions and launch on one channel first." },
      { q: "Should my chatbot be on my website, WhatsApp or both?", a: "Go where your customers already message you. In India and the UAE that is often WhatsApp; in the US and UK website chat is common. Many businesses run both on one backend so answers and hand-offs stay consistent." },
      { q: "Will an AI chatbot give wrong answers?", a: "It can if it answers from general knowledge or outdated documents. Grounding answers in approved, current information with retrieval, instructing it to hand over when unsure, and reviewing conversations regularly keeps wrong answers rare." },
    ],
    cta: {"title":"Scope your chatbot on real enquiries","text":"Send us a sample of the questions your team answers every day. We will tell you what a chatbot could handle, which channel to start with and what it would cost.","href":"/ai-development/llm-development-services"},
  },
  {
    slug: "what-is-rag-in-ai",
    title: "RAG Development Cost and Timeline: What an 8-Week Build Looks Like",
    metaTitle: "RAG Development Cost and 8-Week Build Plan",
    description: "RAG development cost, itemised: ingestion, embeddings, vector store, tokens per 1,000 questions, evaluation and access control, with an 8-week build plan.",
    excerpt: "What a RAG system really costs to build and run: an itemised model with formulas and current prices, the four document problems that break it, and an 8-week plan.",
    category: "AI & Automation",
    tags: ["RAG","Cost","Knowledge Base","LLM"],
    keywords: ["rag development cost","what is rag in ai","rag implementation cost","how much does a rag system cost","rag development services","retrieval augmented generation","rag timeline","rag cost per query"],
    date: "2026-11-12",
    updated: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80",
    imageAlt: "Rows of servers in a data centre, representing the document index and infrastructure behind a RAG system",
    content: `A first RAG system for company documents is typically an 8-week build. In our planning estimate below (an assumption, not measured data) that is 52 to 86 engineer-days plus 17 to 28 days of your own staff time, and the model bills are small next to the people cost. Published vendor ranges run from about $10,000 to $150,000 and rarely show their working, so this post shows it: the line items, the formulas, current official prices and the four document problems that decide whether the number holds.

## What is RAG?

Retrieval-augmented generation (RAG) makes a language model answer from your own documents. When someone asks a question, the system first retrieves the most relevant passages from an index of your files, then gives them to the model with instructions to answer only from them and cite the source. Updating knowledge means updating the index, not retraining the model, which is why RAG suits policies, manuals and records that change.

The pipeline has six stages, and every cost line below maps to one of them: ingest the documents, chunk them, embed the chunks, store them in an index, retrieve and rerank the best passages per question, and generate a cited answer.

## What does a RAG system cost? The short answer

Vendor guides disagree because they price different scopes. [RaftLabs](https://www.raftlabs.com/blog/rag-development-cost) puts a RAG pipeline at $10,000 to $80,000 depending on data complexity, and [ScalaCode](https://www.scalacode.com/blog/rag-development-cost/), in a guide dated 16 July 2026, quotes $10,000 to $150,000 or more, with most production systems at $25,000 to $60,000. Both are vendor-reported, and neither cites sources or shows a calculation.

The honest formula is: build cost = engineer-days x day rate + your staff days x their internal cost. Running cost = model tokens + vector store + monitoring + review time. The rest of this post fills in each term. Conversions use roughly Rs 94 and AED 3.67 to the US dollar.

## The itemised cost model

| Line item | Formula | One-off or monthly | What moves it |
|---|---|---|---|
| Ingestion and OCR | Scanned pages x price per page, plus engineering | One-off, repeated on re-ingest | Share of scans and table-heavy pages, languages |
| Chunking and embeddings | Document tokens x 1.15 overlap / 1M x embedding price | One-off, plus changes | Corpus size, re-chunking experiments |
| Vector store | Chunks x dimensions x 4 bytes = GB; hosting or licence | Monthly | Chunk count, filters, availability |
| Answer tokens | Questions x (input tokens x input price + output tokens x output price) / 1M | Monthly | Passages per question, model tier, caching |
| Evaluation set | Questions x minutes each / 60 x staff rate | One-off, rerun each release | Subject-expert time |
| Access control | Source systems x days per permission model | One-off, plus upkeep | Number of sources, role complexity |
| Monitoring and review | Logging tools + review hours a week x rate | Monthly | Volume, cost of a wrong answer |

Official prices used below, all checked on 1 December 2026: [Anthropic's model pricing](https://platform.claude.com/docs/en/about-claude/pricing), [OpenAI's embedding prices](https://developers.openai.com/api/docs/pricing), [Amazon Textract](https://aws.amazon.com/textract/pricing/) and [Pinecone](https://www.pinecone.io/pricing/).

## A worked example: 2,000 documents and 20,000 questions a month

Assumptions (illustrative, replace with yours):

- 2,000 documents of 20 pages each is 40,000 pages. Of these, 30% are scanned (12,000 pages) and 10% are table-heavy (4,000 pages).
- 500 tokens per page gives 20 million tokens. With 15% chunk overlap that is 23 million tokens to embed, or 57,500 chunks of 400 tokens.
- 200 staff asking 5 questions a day for 20 days gives 20,000 questions a month. Each question sends 2,600 input tokens (400 for instructions, five passages of 400, 200 for the question and history) and receives 300 output tokens.

| Line | Calculation | Result |
|---|---|---|
| Plain OCR on scans | 12,000 / 1,000 x $1.50 | $18 |
| Table extraction | 4,000 / 1,000 x $15 | $60 |
| Embeddings, small / large model | 23M x $0.02 per M, 23M x $0.13 per M | $0.46 / $2.99 |
| Vector storage | 57,500 x 1,536 dimensions x 4 bytes | about 0.35 GB (0.71 GB at 3,072 dimensions) |
| Answer tokens per question, Claude Sonnet 5.5 | 2,600 x $2 per M + 300 x $10 per M | $0.0082 |
| Per 1,000 questions: Haiku 5.5, Sonnet 5.5, Opus 5.5 | Prices $0.10 / $0.50, $2 / $10, $4 / $20 per M | $0.41, $8.20, $16.40 |
| Per month at 20,000 questions | 20 x the line above | $8.20, $164, $328 |
| Evaluation set | 150 questions x 15 minutes | 37.5 staff hours; a full run on Sonnet costs about $1.23 |

Sources for the table: OCR ($1.50) and table extraction ($15) are Textract's first-tier US West rates per 1,000 pages, embeddings are OpenAI's text-embedding-3-small and 3-large per million tokens, and answer tokens use Anthropic's per-million-token prices. Anthropic notes that newer tokenizers produce about 30% more tokens for the same text and that counts vary by language, so count tokens on your own documents with your model's counter.

The one-off OCR and embedding bill for the whole corpus is about $80, or a few hundred dollars if you re-run it three times while tuning. At this size a managed vector database costs little for storage (Pinecone lists $0.33 per GB a month) but its Standard plan has a $50 monthly minimum, while Postgres with pgvector adds nothing to a database you already run. For monitoring and hosting, RaftLabs lists $50 to $200 and $100 to $500 a month respectively, again vendor-reported.

> **Key takeaway:** At this scale the model bill ($8 to $328 a month) is comparable to or smaller than the vendor-reported monitoring and hosting lines ($150 to $700 a month combined). The money is in people: engineer-days, subject-expert hours and the weekly review.

Build cost uses the 8-week plan below. At hypothetical blended day rates of $200, $400 and $800, 52 to 86 engineer-days cost $10,400 to $17,200 (about Rs 9.8 to 16.2 lakh), $20,800 to $34,400 (Rs 19.6 to 32.3 lakh, about AED 76,000 to 126,000) and $41,600 to $68,800 (Rs 39.1 to 64.7 lakh). These rates are placeholders, not Algon rates and not a market survey. Put your quoted day rate into the formula. The results sit inside the vendor-reported ranges, which is a sanity check, not proof.

## What drives the cost up or down

- **Scans and tables:** table extraction on Textract is priced at ten times plain OCR ($15 against $1.50 per 1,000 pages), and bad scans need human checking.
- **Number of sources and permission models:** every extra SharePoint site, drive or database adds its own access list to sync.
- **Languages:** Arabic, Hindi and Malayalam documents need OCR and retrieval tested on your own files before you trust either.
- **Accuracy bar:** answers that feed regulated decisions need a bigger evaluation set and a reviewer in the loop.
- **Update rate:** documents that change daily need change detection and re-indexing, not a one-off load.
- **Model tier:** Sonnet 5.5 costs 20 times Haiku 5.5 per token, and cache hits on Sonnet 5.5 are billed at $0.10 per million input tokens against $2 for fresh input.
- **Residency:** Anthropic lists a 10% premium for regional endpoints on Amazon Bedrock and Google Cloud, and 1.1x for US-only inference on its own API. Check which regions you can use before you price.

## Four ways RAG fails on real company documents

| Failure | How it shows up | Test before launch | Fix |
|---|---|---|---|
| Scanned PDFs | Empty or garbled passages, "not found" for documents that exist | Count pages with almost no extractable text, then read 50 OCR pages against the image | OCR with layout, re-scan the few that matter, exclude the rest |
| Tables | A price or limit comes back attached to the wrong row or column | Ask 20 questions whose answers sit in tables | Extract tables as rows with headers repeated, or query price lists from a database instead |
| Stale versions | Answers quote the superseded policy | Ask questions where old and new versions differ | Metadata for effective date and status, retire old versions, show last-reviewed date in citations, re-index on change |
| Permissions | Someone sees an HR or finance passage they should not | Ask the same question as a new joiner, a branch manager and an HR executive | Store the access list with each chunk and filter before ranking |

Each failure has a cost, and it is mostly people. Bad scans need someone to decide what to re-scan. Stale versions need an owner per document, permanently. Permissions need engineering time per source system. Our guides on [intelligent document processing](/blogs/intelligent-document-processing-vision-ai) and the [internal AI knowledge assistant for SOPs](/blogs/internal-ai-knowledge-assistant-for-sops) go deeper on scans, tables and oversharing. When single-pass retrieval is not enough, see [GraphRAG, agentic RAG and long context](/blogs/graphrag-agentic-rag-long-context).

> **Watch out:** Measure retrieval before you judge answers. If the right passage is not in the top five results, no prompt will rescue the answer. Our [LLM evaluation guide](/blogs/llm-evaluation-and-observability) covers how to score it.

## What a first 8-week build looks like

| Week | What happens | Exit check |
|---|---|---|
| 1 | Collect 150 real questions. Audit documents for scans, tables, versions and owners. List sources and who may see what. | Question list and inventory signed off by a named owner |
| 2 | Ingestion: parse, OCR, add metadata, retire stale versions. | Nearly every in-scope page has usable text (target agreed in week 1) |
| 3 | Chunking, embeddings and the first index. Build the evaluation set with a subject expert. | Baseline retrieval hit rate recorded |
| 4 | Retrieval tuning: hybrid search, reranking, chunk context. | Hit rate in the top five meets the target |
| 5 | Answers with citations, and a refusal when nothing relevant is found. | Refusals are correct on questions with no answer |
| 6 | Access control and persona tests, plus logging. | No leakage across personas |
| 7 | Interface (web, Teams or WhatsApp) and a shadow run with five to ten staff. | Staff accept the answers, failures are logged |
| 8 | Pilot with named users, dashboard, runbook and handover. | Go or no-go against the targets |

Summed across the plan: 52 to 86 engineer-days and 17 to 28 days of your staff, who supply subject expertise, document owners and access lists. The heaviest lines are ingestion (8 to 15 engineer-days) and retrieval tuning (8 to 12), then access control and the interface (5 to 10 each). These are planning figures for a team of about two engineers, not a quote. About 30% of engineer-days sit in discovery, ingestion and the evaluation set, and the share grows with messy documents, so treat any single percentage, including the 40 to 50% that one vendor guide (RaftLabs) quotes without a source, as a heuristic.

Vendor guides report 6 to 10 weeks for a simple document assistant or a production RAG and 10 to 16 weeks for multi-source production systems, so eight weeks is realistic for one department and one or two sources. It stretches when documents are not collected, experts are unavailable or nobody knows the access lists. Compare this with our wider guide to [AI proof of concept plans and cost](/blogs/ai-proof-of-concept-plan-cost) and the [AI agent development cost](/blogs/ai-agent-development-cost) breakdown.

## How Algon builds RAG

We start with your real questions and documents. We collect what people actually ask, audit which files answer them, which are out of date and what is missing, and build retrieval first. We measure whether the right passage comes back before judging any answer. Then come answers with sources shown, a refusal when nothing relevant is found, retrieval filtered by role so each person only gets answers from content they may see, and logging of failed and low-rated questions so gaps get fixed.

Documents and indexes stay in systems you control, with hosting confirmed per project, and code and accounts are in your name. As a reference point from our own work, the campus platform with one AI teaching assistant per department, each grounded by retrieval in that department's own material, was an eight-week full build ([campus AI teacher agents](/work/campus-ai-teacher-agents)). If RAG is not the right fit, for example when the answer lives in a live system rather than a document, we say so. See [RAG vs fine-tuning](/blogs/rag-vs-fine-tuning-for-business) for that decision. For scope and a costed plan, start at our [RAG development services](/ai-development/rag-development-services) page.

## What to do next

1. Write 100 to 150 real questions and the document that answers each one.
2. Inventory your documents: share scanned, share table-heavy, how many versions, who may see what.
3. Fill the cost table with your own pages, questions per month and the model price on the day you buy.
4. Set pass marks before the build: a retrieval hit rate target and zero permission leaks.
5. Ask every vendor for a weekly exit check like the one above, and compare quotes line by line.`,
    faq: [
      { q: "How much does it cost to build a RAG system?", a: "In our planning estimate a first system for about 2,000 documents is 52 to 86 engineer-days plus 17 to 28 days of your staff, so cost depends on the day rate you are quoted. Vendor-reported ranges run from about $10,000 to $150,000, and neither vendor guide we read shows its working." },
      { q: "How long does it take to build a RAG system?", a: "About 8 weeks for one department and one or two sources, with weekly exit checks. Vendor guides report 6 to 10 weeks for simple or production RAG and 10 to 16 weeks for multi-source systems. Missing documents, unavailable experts and unknown access lists are what stretch the timeline." },
      { q: "What does a RAG system cost to run each month?", a: "In our example of 20,000 questions a month, model tokens cost about $8 on Claude Haiku 5.5, $164 on Sonnet 5.5 and $328 on Opus 5.5 at Anthropic's prices checked on 1 December 2026. Add vector storage, monitoring, hosting and weekly review time, which are often larger." },
      { q: "What is RAG in simple terms?", a: "RAG, or retrieval-augmented generation, means the AI searches your documents for relevant passages before answering, then writes its answer from what it found and cites the source. It lets an assistant use current company knowledge without retraining the model." },
      { q: "Does RAG need a vector database?", a: "It needs a searchable index. At 57,500 chunks the index is under one gigabyte, so Postgres with pgvector is often enough, while a managed vector database suits larger scale or advanced filtering. Choose by volume, data residency and what your team already runs." },
      { q: "Is data preparation really 40 to 50% of RAG cost?", a: "That figure comes from one vendor guide (RaftLabs), which cites no source, and ScalaCode's guide does not repeat it. In our planning estimate about 30% of engineer-days go on discovery, ingestion and the evaluation set, and your own staff time is mostly content work. Messy, scanned documents push the share up, so measure yours." },
    ],
    cta: {"title":"Get your RAG build costed from your own documents","text":"Send us a sample of your documents and the questions people ask. We will tell you what the ingestion, evaluation and access-control work looks like before you commit.","href":"/ai-development/rag-development-services"},
  },
  {
    slug: "chatgpt-vs-claude-for-business",
    title: "ChatGPT vs Claude for Business: Plans, Pricing, Privacy and Fit",
    metaTitle: "ChatGPT vs Claude for Business: Plans, Price, Privacy",
    description: "ChatGPT vs Claude for business in 2026: team and enterprise prices, data training and privacy terms, residency, strengths, where Gemini fits and how to choose.",
    excerpt: "A fair, sourced comparison of ChatGPT and Claude for business: plans and prices, what happens to your data, where each is strong, and how Gemini fits in.",
    category: "AI & Automation",
    tags: ["ChatGPT","Claude","Gemini","Comparison"],
    keywords: ["chatgpt vs claude","claude vs chatgpt","chatgpt vs claude for business","chatgpt business pricing","chatgpt enterprise pricing","claude for business","claude team pricing","chatgpt business vs enterprise"],
    date: "2026-11-12",
    author: "ai",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&q=80",
    imageAlt: "Business team in a meeting around a table with laptops, comparing AI assistants for company use",
    content: `ChatGPT vs Claude for business comes down to three questions: which plan fits your team size, what each vendor does with your data, and which assistant handles your actual work better. On price they are now almost identical at the team level: both list standard business seats at $20 per user per month billed annually, or $25 billed monthly. Both say they do not train on business-plan data by default. The real differences are in features, ecosystem, data residency options and how each performs on your own tasks.

This comparison sticks to what OpenAI and Anthropic publish, flags where you should check the current terms, and avoids benchmark claims that change every few months. It also covers Google Gemini briefly, because for many companies it is already included in their office suite.

Prices and terms below were checked in November 2026. AI plans change often, so confirm on the vendor pages before you buy.

## ChatGPT vs Claude: the quick comparison

| | ChatGPT (OpenAI) | Claude (Anthropic) |
|---|---|---|
| Individual paid plan | Plus, Pro | Pro ($17/month annual, $20 monthly), Max (from $100/month) |
| Team plan | ChatGPT Business | Claude Team (2 to 150 seats) |
| Standard team seat | $20/user/month annual, $25 monthly | $20/user/month annual, $25 monthly |
| Premium team seat | $100 annual, $125 monthly | $100 annual, $125 monthly |
| Enterprise | Custom pricing via sales | $20/seat/month annual, 20-seat minimum, plus usage at API rates |
| Training on business data | Not by default (Business, Enterprise, API) | Not by default (Team, Enterprise, API) |
| Agent features | ChatGPT agent (virtual computer and browser) | Claude agent features, Claude Code for software work |
| Developer API | OpenAI API | Claude API, also via AWS, Google Cloud and Microsoft Foundry |

Sources: [Claude pricing](https://claude.com/pricing); OpenAI's help centre for ChatGPT Business pricing (standard seats were cut by $5 in April 2026 and premium seats added in August 2026).

> **Key takeaway:** At team level, price is no longer the deciding factor. Decide on data terms, integrations and how each performs on your own work.

## ChatGPT business plans explained

**ChatGPT Business** (formerly ChatGPT Team) is OpenAI's self-serve plan for teams. It includes a shared workspace, admin controls, access to OpenAI's latest models with higher limits than individual plans, custom GPTs that can be shared within the company, connectors to tools such as Google Drive and SharePoint, and agent mode. OpenAI lists standard seats at $20 per user per month billed annually and $25 billed monthly in most countries, with premium seats for heavy users.

**ChatGPT Enterprise** adds enterprise identity management, longer context and higher limits, analytics, a data processing addendum and data residency options. OpenAI does not publish an Enterprise price; it is negotiated. OpenAI's help centre lists data residency regions that include India and the UAE for eligible Enterprise and Edu workspaces, which matters for organisations with local data rules.

**Agent mode:** in July 2025 OpenAI launched ChatGPT agent, which can browse, fill forms and complete multi-step tasks on a virtual computer, asking for permission before consequential actions.

## Claude business plans explained

**Claude Team** is Anthropic's plan for 2 to 150 people. Anthropic's pricing page lists standard seats at $20 per seat per month billed annually or $25 monthly, and premium seats at $100 annually or $125 monthly; you can mix seat types. It includes admin controls, shared Projects (workspaces with their own documents and instructions), connectors to tools such as Google Workspace and Microsoft 365, and "no model training on your content by default".

**Claude Enterprise** is listed at $20 per seat per month billed annually with a 20-seat minimum, plus usage charged at API rates, with single sign-on, audit logs, expanded context and compliance features. Anthropic's [regional compliance page](https://claude.com/regional-compliance) lists SOC 2 Type 2, ISO/IEC 27001, HIPAA support with a business associate agreement, and regional data residency through cloud platforms in the US, Europe, Canada and Asia-Pacific, naming India among the Asia-Pacific countries.

**Claude Code** is Anthropic's coding agent, included with paid plans, and is a major reason software teams choose Claude.

## Data privacy and training: what each vendor does with your data

This is the section most business buyers care about, and the one where consumer and business plans differ most.

| | ChatGPT | Claude |
|---|---|---|
| Free and individual plans | Users can opt out of training in settings | Users choose whether chats are used for training; opted-in data may be kept up to 5 years |
| Business and Team plans | Not used for training by default | Not used for training by default |
| Enterprise plans | Not used for training by default; DPA; residency options | Not used for training by default; DPA; compliance features |
| API | Not used for training by default | Not used for training by default |

OpenAI states on its [business data page](https://openai.com/business-data/) that it does not train on ChatGPT Business, ChatGPT Enterprise or API data by default. Anthropic's [2025 consumer terms update](https://www.anthropic.com/news/updates-to-our-consumer-terms) asked Free, Pro and Max users to choose whether their chats could be used for training, extended retention to five years for those who opt in, and explicitly excluded commercial plans and the API.

> **Watch out:** The biggest privacy risk is not which vendor you pick. It is staff pasting customer data into personal Free or Plus accounts because no approved business account exists. Provide one.

For regulated data, check more than training: where data is stored, how long it is retained, whether a business associate agreement (US healthcare) or data processing addendum (GDPR, UK GDPR) is available, and how the setup fits India's DPDP Act and Rules 2025 or UAE data protection law. Our guide to [health data residency in India and the UAE](/blogs/health-data-residency-india-uae-cloud) covers the regional detail for healthcare.

## Strengths: where each tends to fit

Benchmarks shift with every model release, so treat any "X is smarter" claim with suspicion, including ours. What is more stable is each product's shape:

**ChatGPT tends to suit teams that want:**
- A broad all-in-one assistant: chat, image generation, voice, data analysis, deep research and agent mode in one place.
- Custom GPTs that non-technical staff can build and share.
- A large ecosystem of integrations and familiarity, since many employees already use it personally.

**Claude tends to suit teams that want:**
- Long-document work: reading and comparing contracts, reports and policies inside Projects.
- Writing that needs a careful, consistent tone.
- Software development, through Claude Code and strong coding performance on the API.
- Access through AWS, Google Cloud or Microsoft Foundry under existing cloud agreements.

Both now offer connectors, file analysis, web search, admin controls and agent features, so the overlap is large. The honest advice is to run a two-week trial with 10 to 20 staff on real tasks and compare.

## Admin, security and rollout features to check

Before you sign, ask both vendors (or check their admin consoles in a trial) about the controls your IT and legal teams will need:

- **Single sign-on and user provisioning,** so leavers lose access the day they leave.
- **Admin control over connectors,** deciding which company systems staff can connect to the assistant.
- **Retention settings and audit logs,** so you can answer "who shared what, when" during an incident or audit.
- **Data processing addendum,** and a business associate agreement if you handle US health data.
- **Usage analytics,** to see which teams actually use the tool and justify seat counts at renewal.
- **Seat flexibility,** since both vendors now offer standard and premium seats; give premium seats only to heavy users.

Most of the deeper controls sit on the Enterprise tiers. Small teams on Business or Team plans should compensate with a clear written usage policy.

If you later want the assistant to act inside your own systems rather than only chat, that becomes an [AI agent development](/ai-development/ai-agent-development) project, and answering from your own documents with citations is a [RAG development](/ai-development/rag-development-services) project. Both use the vendors' APIs rather than the chat apps.

## Where Google Gemini fits

If your company runs on Google Workspace, Gemini is already included in the business editions, so staff get AI inside Gmail, Docs, Sheets and Meet without another subscription. Microsoft 365 users have the equivalent in Copilot, sold as an add-on. For many organisations the practical choice is "our suite's built-in AI plus one specialist assistant", rather than ChatGPT vs Claude alone. Our guide to [the best AI tools for business](/blogs/best-ai-tools-for-business) puts all of these side by side.

## How to choose: a simple decision guide

| Your situation | Likely starting point |
|---|---|
| Already on Google Workspace, light AI use | Gemini in Workspace first |
| Already on Microsoft 365, heavy Office use | Copilot, then evaluate a specialist assistant |
| Want one broad assistant for many roles | ChatGPT Business |
| Heavy document, writing or coding work | Claude Team |
| Need India or UAE data residency for chat data | Check ChatGPT Enterprise and Claude via your cloud provider |
| Regulated data (health, finance) | Enterprise tier of either, with BAA or DPA, after legal review |
| Building AI into your own product | Compare APIs on your own test set, not the chat apps |

A practical trial plan:

1. Pick five tasks your team does weekly, such as summarising a report, drafting a proposal, analysing a spreadsheet or answering a policy question.
2. Give 10 to 20 people both tools for two weeks.
3. Score outputs blind where possible, and record time saved.
4. Check admin, security and data settings with IT or legal.
5. Decide, and write a short usage policy covering what data may be entered.

## Beyond chat: using the APIs

Chat subscriptions are for people. If you want AI inside your own software (a support assistant, a document pipeline or an agent), you use the APIs, which are priced per token. Anthropic publishes current API prices on its pricing page; OpenAI and Google do the same. Many products use more than one model behind a single integration layer so they can switch as prices and quality change. See [how to integrate AI into your software](/blogs/how-to-integrate-ai-into-your-software).

**How Algon approaches this:** Algon is a Kochi-based team that builds with OpenAI, Anthropic and Google models for clients in India, the UAE and the USA. For [LLM development](/ai-development/llm-development-services) projects we test the candidate models on your own examples, choose the smallest one that does the job well, keep sensitive data in infrastructure you control and send only the relevant records to the model. If you need help deciding where AI fits at all, our [AI development services](/ai-development/ai-development-services) start with a bottleneck review.

## Conclusion: same price, different shapes

In 2026 ChatGPT and Claude cost the same per business seat and both keep business data out of training by default. ChatGPT is the broader all-rounder with the bigger ecosystem; Claude is often preferred for long documents, careful writing and coding. Gemini or Copilot may already be in your office suite. Run a short trial on real work, check data terms with your legal team, and give staff an approved option so sensitive data never ends up in personal accounts.`,
    faq: [
      { q: "Is ChatGPT or Claude better for business?", a: "Neither is better for every business. ChatGPT is a broad all-in-one assistant with a large ecosystem; Claude is often preferred for long-document work, writing and coding. Both cost about the same per seat, so a two-week trial on real tasks is the best way to decide." },
      { q: "How much does ChatGPT Business cost?", a: "OpenAI lists ChatGPT Business standard seats at $20 per user per month billed annually or $25 billed monthly in most countries, with premium seats for heavier use. ChatGPT Enterprise pricing is negotiated with OpenAI's sales team." },
      { q: "How much does Claude for business cost?", a: "Anthropic lists Claude Team standard seats at $20 per seat per month billed annually or $25 monthly, premium seats at $100 annually or $125 monthly, for 2 to 150 people. Claude Enterprise is listed at $20 per seat per month annually with a 20-seat minimum plus usage at API rates." },
      { q: "Do ChatGPT and Claude train on business data?", a: "Both vendors state that they do not use data from their business, team, enterprise or API offerings to train models by default. Consumer plans differ: users of free and individual plans should check their training settings." },
      { q: "What is the difference between ChatGPT Business and Enterprise?", a: "ChatGPT Business is a self-serve team plan with admin controls and no training on your data by default. Enterprise adds negotiated pricing, enterprise identity management, higher limits, analytics, a data processing addendum and data residency options in regions including India and the UAE." },
      { q: "Should we use Gemini instead of ChatGPT or Claude?", a: "If your company already uses Google Workspace, Gemini is included in the business editions and is a sensible first step. Many organisations use their office suite's built-in AI plus one specialist assistant for heavier writing, research or coding work." },
    ],
    cta: {"title":"Building AI into your own software?","text":"We test OpenAI, Anthropic and Google models on your real examples and help you choose the one that fits your quality, cost and data needs.","href":"/ai-development/llm-development-services"},
  },
  {
    slug: "best-ai-tools-for-business",
    title: "Which AI Tools Should a Small Business Pay For in 2026?",
    metaTitle: "AI Tools for Small Business 2026: Cost, Data, Trial Plan",
    description: "Which AI tools should a small business pay for in 2026? A stack by function with prices checked on 1 December 2026, data-training terms and a 30-day trial.",
    excerpt: "A small-business AI stack by function, with monthly costs checked on 1 December 2026, whether each vendor trains on your data, and a 30-day pass/fail trial.",
    category: "AI & Automation",
    tags: ["AI Tools","Build vs Buy","Small Business","Pricing"],
    keywords: ["which ai tools should a small business pay for","ai tools for small business","best ai tools for business","which generative ai software is worth buying for business operations","ai tools for business","business ai assistant pricing","ai software for business","do ai tools train on your data"],
    date: "2026-11-12",
    updated: "2026-12-01",
    author: "ai",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1600&q=80",
    imageAlt: "Team planning with sticky notes on a wall, representing choosing which AI tools a small business should pay for",
    content: `A small business should pay for three things in 2026: one general AI assistant on a business plan for everyone, one automation platform, and a function-specific tool only after it passes a 30-day trial with a number attached. Standalone business-plan assistants cost about $20 to $25 per user per month (checked on 1 December 2026; Microsoft's Copilot add-on is $18 to $21 and Gemini is bundled into Google Workspace), and the plan matters more than the brand: the vendors below say they do not train on business-plan data by default.

Free and individual plans work differently. Claude's pricing page lists model training on its Free, Pro and Max plans as opt-out, and OpenAI's help centre says content from ChatGPT Free, Plus and Pro may be used to train models unless you opt out. That is why staff pasting client data into personal accounts is the real risk to fix first. Prices are in US dollars; at roughly Rs 94 and AED 3.67 per dollar, $20 is about Rs 1,880 or AED 73.

## Which generative AI software is worth buying for business operations?

Start with the function, not the brand. The table gives a default pick, its cost, the data-handling position and the pass mark for a 30-day trial. Prices and terms were read from each vendor's own pages on 1 December 2026 and change often, so confirm before you pay.

| Function | Default pick and cost | Does the vendor train on your data? | 30-day pass mark |
|---|---|---|---|
| General assistant | ChatGPT Business or Claude Team Standard seat: $20 per user per month billed annually, $25 monthly | Not by default on business plans (next table) | 60%+ of pilot users active in week 4; median 2+ hours saved per user per week |
| Meeting notes | The notes built into Teams, Meet or Zoom first. Otter Pro: $8.33 per user per month annual, $16.99 monthly, 1,200 minutes | Otter's privacy policy (effective 16 June 2026) says it trains on de-identified audio and transcripts. Fireflies' pricing page says it does not train on meeting data | Action items match a human note-taker in 8 of 10 meetings |
| Customer support | Intercom Fin: $0.99 per outcome, plus a monthly minimum when added to an existing helpdesk | Intercom trains its own Fin models on de-identified conversation logs unless you opt out in workspace security settings; BAA customers and EU or AU hosted workspaces are excluded automatically (help article, 8 September 2026) | On 100 real past tickets, 60%+ resolved correctly and no wrong policy answer |
| Workflow automation | Zapier Pro $19.99 per month annual (750 tasks) or n8n Cloud Starter 20 euros per month annual (2,500 executions). Make bills in credits; Core was listed from $9 a month billed annually for 10,000 credits | Zapier: Enterprise is opted out automatically, other plans can opt out by form, subprocessors are barred (page dated 2 July 2026). n8n self-hosted keeps data on your server | One workflow runs 30 days, every failure raises an alert, none fail silently |
| Coding | GitHub Copilot Business: $19 per seat per month | GitHub states it does not use Copilot Business or Enterprise data to train its models | Two sprints: tickets closed not lower, escaped defects not higher |
| Sales and CRM | The AI already inside your CRM; ask for its metering rule | Read the CRM's data processing terms | Reply-draft edit rate under 40% |

The pass marks are our illustrative thresholds. Set yours before the trial starts.

## Which general-purpose AI assistant is worth paying for?

Pick one for the whole company. The table compares the four most common business options on price and data handling.

| Product and plan | Price (checked 1 December 2026) | Business-plan data handling |
|---|---|---|
| [ChatGPT Business](https://openai.com/business/chatgpt-pricing/), Standard seat | $20 per user per month billed annually, $25 monthly; minimum 2 users | "No training on your business data by default" |
| [Claude Team](https://claude.com/pricing), Standard seat | $20 per seat per month annual, $25 monthly; 2 to 150 seats | No model training on your content by default |
| [Gemini in Google Workspace](https://knowledge.workspace.google.com/admin/billing/ai-features-and-pricing-updates-for-google-workspace-business-editions) | Business Starter $7, Standard $14, Plus $22 per user per month annual ($8.40, $16.80, $26.40 flexible); Gemini is included, with higher limits on Standard and Plus | Google says Workspace does not use customer data for model training without your prior permission |
| [Microsoft 365 Copilot Business](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing) add-on | $18 per user per month billed yearly on a promotional offer (1 July to 31 December 2026, first year only); the list price is $21; needs an existing Microsoft 365 plan | [Microsoft states](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy) prompts, responses and Graph data are not used to train foundation models |

Google's India pricing page showed different plan names (Base, Starter, Standard) in rupees on the same day, so check the page for your country. For a head-to-head of the two standalone assistants, see [ChatGPT vs Claude for business](/blogs/chatgpt-vs-claude-for-business).

> **Tip:** Choose the assistant that matches where your files live. A Microsoft 365 firm gets more from Copilot's access to its own documents, and a Google Workspace firm from Gemini, than from a third app they must feed by hand.

## Do AI vendors train on your business data?

It depends on four things, and the privacy page answers each if you read it for them.

1. **Which plan.** Business plans from the vendors above say no training by default. Individual plans often require an opt-out.
2. **Whose model.** Some vendors train their own models on de-identified customer data. Intercom's Fin and Otter both describe this. Intercom documents an opt-out in workspace security settings; for Otter, check its help centre and get the opt-out route in writing.
3. **Who else touches it.** Zapier says its subprocessors are prohibited from training on customer content, and that non-Enterprise plans can opt out of Zapier's own use through a form.
4. **Where it sits.** Self-hosted tools such as n8n keep data on your server, which moves the security work to you.

If the page cannot answer all four in plain words, ask the vendor in writing before buying.

## How do you trial an AI tool in 30 days with a pass or fail?

Use 10 to 15 real staff doing three recurring tasks each, not open-ended play.

| Week | What happens | Evidence you collect |
|---|---|---|
| 1 | Write a one-page data policy, pick the pilot group, time each task by hand | Baseline minutes per task |
| 2 | Pilot users do the tasks with the tool and log time and edits | Time per task, edit rate |
| 3 | Review a sample of outputs for errors and for confidential data | Error count, data incidents |
| 4 | Score against the pass mark and decide: buy, switch or cancel | Active users, hours saved, incidents |

A tool passes only if it meets its function's pass mark above and has zero data incidents. Fail on any miss. Do not prepay a year until it passes.

## When should you build instead of buy?

Buy for common tasks. Compare a build when a per-use fee has grown into a line item. Intercom's $0.99 per outcome at 3,000 outcomes a month is $2,970 a month, or $35,640 a year. At that point a quote for a custom build and its running costs is worth collecting.

Other triggers, from our experience of where tools stop fitting:

- The task crosses three or more of your own systems.
- Your process is what customers choose you for.
- Data must stay in a specific country or in infrastructure you control.
- Staff copy and paste between several tools every day.

The full decision logic is in our [build vs buy AI decision framework](/blogs/build-vs-buy-ai-decision-framework). If the task is automation more than AI, read [AI automation for business](/blogs/ai-automation-for-business) first.

## Which AI tools are not worth buying?

- **Premium seats for everyone.** ChatGPT Business and Claude Team Premium seats list at $100 per user per month on annual billing, five times the $20 Standard seat. Buy them only for people who hit Standard limits.
- **A second general assistant for the same people.** Pay once and spend the time on training.
- **A meeting-notes tool you have not read the data terms for.** If client calls are involved, confirm in writing whether transcripts are used for training.
- **Per-outcome support AI on a messy help centre.** It will resolve what your articles say, wrongly or rightly. Fix the articles and track [support automation metrics](/blogs/ai-customer-support-automation-metrics) first.
- **An agent for a job a rule can do.** A fixed rule is cheaper to run and easier to audit.

> **Watch out:** The most expensive AI tool is the one nobody uses. Review seats monthly and remove inactive ones.

## How Algon helps when tools stop being enough

Where an off-the-shelf tool does the job, we say so and tell you to keep it. If the 30-day trial fails, or the build-versus-buy triggers above apply, we start with a bottleneck review of the task that costs the most time, check that the process and data are ready, and agree the reviewer and running cost before anything is built.

We then build in short cycles on your own examples, with a named owner for each step, and the code and accounts are in your name. Often the answer is a [workflow automation](/ai-development/workflow-automation) with one AI step rather than a new product. Our team is based in Kochi and works with clients in India, the UAE and the USA, and our [AI development services](/ai-development/ai-development-services) page explains how we scope the work. We choose tools by task, cost and where your data must stay, not by brand.

## What to do next

1. Write a one-page policy: which assistant is approved, what data staff may enter, and who to ask.
2. Pick one assistant and 10 to 15 pilot users, and time three recurring tasks by hand.
3. Run the 30-day trial and score it against the pass mark before paying for a year.
4. Read the privacy page of every tool for the four data questions above.
5. If a per-use fee passes $2,000 a month, collect a build quote and compare.`,
    faq: [
      { q: "Which AI tools should a small business pay for?", a: "One general assistant on a business plan for everyone, one automation platform, and function-specific tools only after a 30-day trial meets a pass mark. For the assistant, ChatGPT Business and Claude Team list at $20 per user per month billed annually, and Gemini is included in Google Workspace business editions (prices checked on 1 December 2026)." },
      { q: "Which generative AI software is worth buying for business operations?", a: "Buy the assistant that matches where your files live (ChatGPT, Claude, Gemini or Microsoft 365 Copilot), then an automation platform such as Zapier or n8n for the repetitive hand-offs. Add support, meeting-notes or coding tools only for a function with a measured need." },
      { q: "How much do AI tools for a small business cost per month?", a: "ChatGPT Business and Claude Team are $20 to $25 per user per month on the vendors' list prices, Microsoft's Copilot add-on is $21 list ($18 on a promotion ending 31 December 2026), an entry automation plan is about $20 per month, and support AI such as Intercom Fin is priced per outcome at $0.99. Check each vendor's page on the day you buy, as prices and promotions change." },
      { q: "Do AI tools train on your business data?", a: "On the business plans of ChatGPT, Claude, Google Workspace and Microsoft 365 Copilot, the vendors say they do not train on your data by default. Individual plans often make training the default with an opt-out, and some tools train their own models on de-identified data unless you opt out, so read the plan-specific page." },
      { q: "Is it safe to use ChatGPT or Claude with company data?", a: "It is safer on a business plan than a personal account, because the vendors state no training on business data by default and offer admin controls. Give staff an approved business account and a one-page policy on what may be entered." },
      { q: "When should a small business build its own AI instead of buying tools?", a: "When a per-use fee has grown into a large line item, the task crosses three or more of your systems, your process is your advantage, or data must stay in specific infrastructure. Then collect a build quote and compare it with a year of fees." },
    ],
    cta: {"title":"Outgrowing off-the-shelf AI tools?","text":"Tell us which task your tools cannot handle. We will say honestly whether to configure what you have, automate around it or build something custom.","href":"/ai-development/ai-development-services"},
  },
  {
    slug: "how-to-integrate-ai-into-your-software",
    title: "How to Integrate AI Into Your Existing Software: A Practical Guide",
    metaTitle: "How to Integrate AI Into Your Software: A Practical Guide",
    description: "How to integrate AI into your existing software: APIs and providers, five architecture patterns, data handling, security risks, cost control and a rollout plan.",
    excerpt: "A practical guide to AI integration for existing apps: choosing APIs, five architecture patterns, data and security rules, cost control and a safe rollout.",
    category: "AI & Automation",
    tags: ["AI Integration","LLM","Architecture","Security"],
    keywords: ["ai integration","ai integration services","how to integrate ai into your app","integrate ai into business software","openai api integration","llm integration architecture","add ai to existing software","ai integration security"],
    date: "2026-11-12",
    author: "ai",
    image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=1600&q=80",
    imageAlt: "Laptop and technology workspace, representing integrating AI features into existing business software",
    content: `AI integration means adding AI capabilities, usually through a large language model API from OpenAI, Anthropic or Google, to software you already run, so it can summarise, classify, extract, answer questions or take actions inside your existing workflows. You do not need to rebuild your application. In most cases you add a small AI service layer that talks to the model provider, connects to your data, applies your rules and logs everything.

The technical connection is the easy part; a developer can call a model API in an afternoon. The real work is choosing the right pattern, sending the model only the data it needs, defending against new security risks, keeping costs predictable and measuring quality.

This guide is for CTOs, product owners and founders with an existing product or internal system. It covers which AI features are worth adding, the providers and APIs, five architecture patterns, data and security rules, cost control and a rollout plan.

## Start with the feature, not the model

The best AI integrations remove a specific, frequent piece of manual work inside the software people already use. Good candidates:

| Feature | Example inside existing software | Pattern |
|---|---|---|
| Summarise | Ticket history summary for a support agent | Single API call |
| Classify and route | Tag incoming emails by type and urgency | Single API call |
| Extract | Pull fields from invoices or forms into records | Single call or document AI |
| Draft | Suggested reply, report or letter for approval | Single call with context |
| Answer from documents | In-app help or policy assistant | RAG |
| Search by meaning | Find similar cases, products or records | Embeddings |
| Take actions | Update records or book slots from a request | Tool calling or agent |

Pick one feature with high volume and a clear measure of success, such as minutes saved per ticket. Broad goals like "add AI to the product" lead to demos nobody uses.

## Choosing AI APIs and providers

The main options in 2026:

- **OpenAI API:** GPT models, widely supported by libraries and tools.
- **Anthropic Claude API:** available directly and through AWS Bedrock, Google Cloud and Microsoft Foundry, which helps when you want billing and data under an existing cloud agreement.
- **Google Gemini API:** directly or through Vertex AI on Google Cloud.
- **Open-weight models** (such as Llama, Qwen or Mistral) hosted on your own servers or a cloud GPU, for strict data control or very high volumes. Smaller models often handle narrow tasks such as classification and extraction as well as frontier models, at a fraction of the cost and latency.

Choose by testing two or three models on 50 to 100 of your own real examples. Compare quality, speed, price and data terms. Price differences between model tiers are large: Anthropic's [published API prices](https://platform.claude.com/docs/en/about-claude/pricing) range from $0.10 per million input tokens for Claude Haiku 5.5 to $4 for Claude Opus 5.5, so the smallest model that passes your tests can save a lot.

> **Tip:** Put a thin abstraction between your application and the provider. Models change every few months, and switching should be a configuration change, not a rewrite.

## Five AI integration architecture patterns

**1. Direct call from a backend service**
Your backend sends a prompt plus the relevant record to the model and stores the result. Best for summaries, classification, extraction and drafts. Simple, cheap and easy to test.

**2. Retrieval-augmented generation (RAG)**
Your documents are indexed for search; for each question, relevant passages are retrieved and passed to the model. Best for in-app help, policy assistants and knowledge search. See [what RAG is](/blogs/what-is-rag-in-ai) and our [RAG development](/ai-development/rag-development-services) service.

**3. Tool calling and agents**
The model can call functions you expose, such as search_orders or create_booking, and decide which to call. Best when requests vary and need lookups or actions. Needs strict permissions and approvals. See [how to build an AI agent](/blogs/how-to-build-an-ai-agent) and our [AI agent development](/ai-development/ai-agent-development) approach.

**4. Batch and background processing**
Large volumes of non-urgent work, such as tagging historical tickets or extracting fields from an archive, sent through batch APIs. Anthropic, for example, prices its Batch API at a 50% discount on both input and output tokens.

**5. Event-driven automation**
AI steps placed inside workflows triggered by events: a new email, form or order. Tools such as n8n or your own queue workers run the steps. See [workflow automation](/ai-development/workflow-automation).

## The reference architecture: an AI service layer

Whatever pattern you choose, keep AI logic in one service rather than scattering API calls across your codebase. A typical layout:

- **Application** (web or mobile) calls your own AI endpoints, never the model provider directly.
- **AI service layer** holds prompts and their versions, chooses the model, assembles context, calls the provider and validates outputs.
- **Data access** fetches only the fields needed from your databases and document index.
- **Guardrails** check inputs for prompt injection, redact sensitive data where possible, validate structured outputs and enforce permissions.
- **Cache and queue** reuse results where safe and absorb spikes and rate limits.
- **Logging and evaluation** record prompts, context, outputs, cost and latency, and run regular tests against a fixed evaluation set. See [LLM evaluation and observability](/blogs/llm-evaluation-and-observability).

This structure also makes it easier to meet audit and compliance requirements, because every AI decision is traceable.

## Data: what to send to the model, and what not to

- **Minimise:** send the fields the task needs, not whole records. It cuts cost and exposure.
- **Redact or pseudonymise** personal identifiers where the task does not need them.
- **Respect residency rules:** India's DPDP Act and Rules 2025, UK and EU GDPR, UAE federal data protection law and sector rules such as HIPAA in the US or DHA and DOH requirements for health data in the UAE may affect where data can be processed. Some providers offer regional processing; Anthropic's [regional compliance page](https://claude.com/regional-compliance) lists options through major cloud platforms.
- **Check provider terms:** confirm API data is not used for training by default and agree a data processing addendum, or a business associate agreement for US health data.
- **Clean your data first:** AI on top of inconsistent records produces confident mistakes.

## Security: the new risks AI integration adds

The OWASP Top 10 for LLM Applications 2025 ranks prompt injection as the number one risk and lists excessive agency, giving a model too much functionality, permission or autonomy, among the top risks ([HackerOne summary of the OWASP 2025 list](https://www.hackerone.com/blog/owasp-top-10-llms-2025-how-genai-risks-are-evolving)). Practical controls:

- **Treat all model input as untrusted,** including emails, documents and web pages the model reads, because they can contain hidden instructions.
- **Keep API keys server-side;** never call providers from the browser or mobile app.
- **Enforce permissions in code, not prompts:** the AI should only see and change what the logged-in user could.
- **Validate outputs** against schemas before writing to your database.
- **Require approval** for irreversible actions such as payments or deletions.
- **Rate-limit and monitor** for abuse and unusual cost spikes.

Our guide to [prompt injection defence](/blogs/prompt-injection-defence-for-ai-agents) covers these in depth.

> **Watch out:** The most common AI integration security bug is giving the model a database connection or admin API key "to make it flexible". Give it narrow functions with the user's own permissions instead.

## Cost: how to keep AI integration affordable

AI APIs charge per token, for both the text you send and the text you get back. Keep costs predictable with:

- **The smallest model that passes your tests,** with a larger one only for hard cases.
- **Prompt caching:** stable instructions and reference text can be cached; on Anthropic's current models, cache reads cost a small fraction of normal input.
- **Batch processing** for anything that does not need an instant answer.
- **Tight context:** retrieve the top few passages rather than whole documents.
- **Output limits** and structured outputs to avoid long, unused text.
- **Per-feature cost tracking** so you can see what each AI feature costs per user or per action.

Review these numbers monthly alongside quality, not just total spend.

## Handling failures: what happens when the AI is wrong or unavailable

Every AI feature will sometimes be slow, unavailable or wrong. Design for it from the start:

- **Timeouts and fallbacks:** if the provider does not respond in time, show the normal non-AI screen or retry with a second model.
- **Graceful degradation:** a missing summary should never block a user from doing their job.
- **Confidence and review:** for extraction and classification, send low-confidence results to a person instead of saving them silently.
- **Easy correction:** let users edit AI output, and log their corrections; they are your best source of new test cases.
- **Version everything:** record which prompt and model produced each output, so you can trace a bad result and roll back a change.

These are ordinary engineering habits, and they matter more than which model you choose.

## A practical AI integration rollout plan

1. **Weeks 1-2: choose and measure.** Pick one feature, gather 50 to 100 real examples with good outputs, and record current time and error rates.
2. **Weeks 2-4: prototype.** Build the AI service layer and test two or three models on your examples.
3. **Weeks 4-6: harden.** Add guardrails, logging, permission checks, fallbacks for provider outages and a cost dashboard.
4. **Weeks 6-8: limited release.** Ship to a small group of users with feedback buttons; compare against the baseline.
5. **After launch:** review samples weekly, extend the evaluation set, and only then move on to the next feature.

## Build in-house or bring in a partner?

Teams with strong backend engineers can integrate a single AI feature themselves. Partners help when you need several patterns at once, experience with evaluation and security, or extra capacity without hiring. If you use a partner, look for one that works in short cycles on your real data, builds on your existing architecture instead of replacing it, assigns a named owner to each part, and reuses proven components.

**How Algon approaches this:** Algon is a Kochi-based engineering team delivering for clients in India, the UAE and the USA. We connect AI to existing systems where that is cheaper than replacing them, place the AI step where your team already works, send only the relevant records to the model and show you what each feature costs. See our [LLM development services](/ai-development/llm-development-services), and if the underlying system needs work first, our [application modernization](/product-engineering/application-modernization) team can help.

## Conclusion: one feature, one service layer, measured

To integrate AI into your existing software, start with one high-volume feature, route all model calls through a single AI service layer, send only the data the task needs, enforce permissions in code, and measure quality and cost from day one. Once the first feature proves itself, the same layer makes every next feature faster and safer to add.`,
    faq: [
      { q: "How do I integrate AI into my existing app?", a: "Pick one high-volume feature, such as summarising tickets or extracting invoice fields. Add an AI service layer in your backend that fetches only the needed data, calls a model API, validates the output and logs everything, then release to a small group and measure." },
      { q: "Which AI API should I use for integration?", a: "Test two or three models from providers such as OpenAI, Anthropic and Google on 50 to 100 of your own examples, comparing quality, speed, price and data terms. Use a thin abstraction layer so you can switch models later without rewriting your application." },
      { q: "Is it safe to send company data to AI APIs?", a: "It can be, with the right setup. Major providers state that API data is not used for training by default; you should also sign a data processing addendum, send only necessary fields, redact identifiers where possible and check data residency rules for your region and sector." },
      { q: "How much does AI integration cost?", a: "Build cost depends on the pattern: a single summarisation or classification feature is a few weeks of work, while RAG or agent features take longer. Running costs are per token and range widely by model, so testing smaller models and using caching and batching keeps bills predictable." },
      { q: "What are the main security risks of AI integration?", a: "The OWASP Top 10 for LLM Applications 2025 ranks prompt injection first and also highlights excessive agency. Keep API keys server-side, enforce user permissions in code, treat all model inputs as untrusted, validate outputs and require approval for irreversible actions." },
      { q: "Do I need to rebuild my software to add AI?", a: "Usually not. Most AI features can be added through a separate AI service that connects to your existing databases and APIs. Rebuilding is only worth considering if the underlying system has no usable APIs or data is too inconsistent to trust." },
    ],
    cta: {"title":"Add AI to the software you already run","text":"Tell us which manual step inside your system costs the most time. We will propose an integration pattern, an indicative cost and a safe rollout plan.","href":"/ai-development/llm-development-services"},
  },
]
export default posts
