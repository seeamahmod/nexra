export type Team = "support" | "finance" | "sales" | "it";

export const teams: Array<{ id: Team; label: string; blurb: string }> = [
  { id: "support", label: "Support", blurb: "Resolve the repetitive 70% of tickets — refunds, order changes, account questions — in your brand voice." },
  { id: "finance", label: "Finance", blurb: "Reconcile payments, chase invoices and prep month-end so the books close days earlier." },
  { id: "sales", label: "Sales & RevOps", blurb: "Enrich leads, de-duplicate records and keep pipeline data clean without manual admin." },
  { id: "it", label: "IT & Security", blurb: "Handle access requests, onboarding checklists and device tickets with a full audit trail." },
];

export type Agent = { name: string; team: Team; role: string; body: string; tasks: string[]; stat: [string, string] };

export const agents: Agent[] = [
  { name: "Atlas", team: "support", role: "Ticket resolution", body: "Reads every new ticket, checks order history and policy, then refunds, replies or escalates.", tasks: ["Refunds under your limit", "Order & address changes", "Billing questions"], stat: ["98%", "accuracy"] },
  { name: "Relay", team: "support", role: "Triage & routing", body: "Tags, prioritises and routes tickets to the right queue with a summary attached.", tasks: ["Auto-tagging", "Sentiment & urgency", "Smart routing"], stat: ["<1 min", "first response"] },
  { name: "Ledger", team: "finance", role: "Invoice reconciliation", body: "Matches payments to POs across Stripe, QuickBooks and your bank — down to the cent.", tasks: ["3-way matching", "Exception reports", "Vendor credits"], stat: ["100%", "invoices checked"] },
  { name: "Keeper", team: "finance", role: "Renewals & collections", body: "Tracks contract renewals and sends polite, persistent payment reminders.", tasks: ["Dunning sequences", "Renewal alerts", "Payment plans"], stat: ["-41%", "days sales outstanding"] },
  { name: "Scout", team: "sales", role: "Lead enrichment", body: "Enriches inbound leads with firmographics and routes them to the right rep instantly.", tasks: ["Firmographic data", "Lead scoring", "Round-robin routing"], stat: ["42k", "records enriched / mo"] },
  { name: "Tidy", team: "sales", role: "CRM hygiene", body: "Merges duplicates, fills missing fields and keeps every record up to date automatically.", tasks: ["Duplicate merging", "Field validation", "Stale deal alerts"], stat: ["0", "duplicate records"] },
  { name: "Sentinel", team: "it", role: "Access requests", body: "Grants and revokes app access against your policies, with manager approval when needed.", tasks: ["Okta & Google groups", "Time-boxed access", "Quarterly reviews"], stat: ["99%", "auto-resolved"] },
  { name: "Onboard", team: "it", role: "Joiner–mover–leaver", body: "Runs every onboarding and offboarding checklist so nobody is missed.", tasks: ["Account provisioning", "Device orders", "Leaver lockdown"], stat: ["4 h", "saved per new hire"] },
];

export const integrations: Array<{ name: string; category: string }> = [
  { name: "Zendesk", category: "Support" },
  { name: "Intercom", category: "Support" },
  { name: "Freshdesk", category: "Support" },
  { name: "Gorgias", category: "Support" },
  { name: "Stripe", category: "Finance" },
  { name: "QuickBooks", category: "Finance" },
  { name: "NetSuite", category: "Finance" },
  { name: "Xero", category: "Finance" },
  { name: "Salesforce", category: "CRM" },
  { name: "HubSpot", category: "CRM" },
  { name: "Pipedrive", category: "CRM" },
  { name: "Attio", category: "CRM" },
  { name: "Slack", category: "Collaboration" },
  { name: "Microsoft Teams", category: "Collaboration" },
  { name: "Gmail", category: "Collaboration" },
  { name: "Notion", category: "Collaboration" },
  { name: "Okta", category: "IT" },
  { name: "Google Workspace", category: "IT" },
  { name: "Jira", category: "IT" },
  { name: "Snowflake", category: "Data" },
  { name: "BigQuery", category: "Data" },
  { name: "Postgres", category: "Data" },
  { name: "Shopify", category: "Commerce" },
  { name: "Webhooks & REST", category: "Developer" },
];

export const changelog: Array<{ date: string; version: string; title: string; tag: "New" | "Improved" | "Fixed"; items: string[] }> = [
  { date: "Dec 2, 2026", version: "v3.8", title: "Approvals in Microsoft Teams", tag: "New", items: ["Approve, reject or edit agent actions directly from Teams", "Approval threads now include the full reasoning trace", "New per-channel routing rules"] },
  { date: "Nov 18, 2026", version: "v3.7", title: "Replay any task step by step", tag: "New", items: ["Re-run a past task against new policies before you ship them", "Side-by-side diff of old vs new decisions", "Export replays as audit evidence"] },
  { date: "Nov 4, 2026", version: "v3.6", title: "Faster reconciliation for large ledgers", tag: "Improved", items: ["Ledger now matches 1M+ line items in under 4 minutes", "Fuzzy matching for vendor names and partial payments", "Better currency conversion handling"] },
  { date: "Oct 21, 2026", version: "v3.5", title: "Spend limits per customer", tag: "Improved", items: ["Cap refunds and credits per customer per month", "Alerts when an agent nears a limit", "Limits now visible in the agent's reasoning trace"] },
  { date: "Oct 7, 2026", version: "v3.4", title: "Reliability fixes", tag: "Fixed", items: ["Fixed duplicate Slack notifications on retried tasks", "Resolved a timezone issue in weekly ROI reports", "Improved webhook retry back-off"] },
];

export const roles: Array<{ title: string; team: string; location: string; type: string }> = [
  { title: "Senior Product Engineer, Agents", team: "Engineering", location: "Lisbon · Hybrid", type: "Full-time" },
  { title: "Staff Engineer, Platform Reliability", team: "Engineering", location: "Remote (EU/US)", type: "Full-time" },
  { title: "Machine Learning Engineer, Evaluations", team: "AI", location: "Austin · Hybrid", type: "Full-time" },
  { title: "Product Designer, Approvals", team: "Design", location: "Dhaka · Hybrid", type: "Full-time" },
  { title: "Solutions Engineer, Enterprise", team: "Customer", location: "Austin · On-site", type: "Full-time" },
  { title: "Customer Success Manager", team: "Customer", location: "Remote (EU)", type: "Full-time" },
  { title: "Security Engineer", team: "Security", location: "Remote (Global)", type: "Full-time" },
];

export const posts: Array<{ slug: string; title: string; excerpt: string; category: string; date: string; read: string; body: string[] }> = [
  {
    slug: "shadow-mode-first",
    title: "Why every agent should start in shadow mode",
    excerpt: "Running agents alongside your team before they go live is the fastest way to earn trust — and catch policy gaps.",
    category: "Playbooks",
    date: "Nov 26, 2026",
    read: "6 min read",
    body: [
      "The hardest part of rolling out an AI agent isn’t the model — it’s trust. Your team needs to see that the agent makes the same call they would, for the same reasons, before they hand it the keys.",
      "Shadow mode makes that concrete. The agent receives every real task, drafts the action it would take and logs its reasoning — but nothing is executed. Your team keeps working as normal, and at the end of each day you get a side-by-side comparison.",
      "Most teams find two things in their first week: a handful of policies that were never written down, and a long tail of tasks where the agent was more consistent than the humans. Both are valuable.",
      "Once agreement is above your threshold for a given action — say 97% for refunds under $100 — switch that action live and keep the rest in shadow. Expand from there.",
    ],
  },
  {
    slug: "measuring-agent-roi",
    title: "How to measure the ROI of an AI agent (honestly)",
    excerpt: "Hours saved is the headline number, but cost per task, accuracy and time-to-resolution tell the real story.",
    category: "Analytics",
    date: "Nov 12, 2026",
    read: "8 min read",
    body: [
      "It’s tempting to report one big number: hours saved. It’s easy to explain and it looks great on a slide. But on its own it hides the things finance actually cares about.",
      "We recommend four metrics per agent: tasks completed, accuracy against human review, fully-loaded cost per task, and change in time-to-resolution for the customer.",
      "Together they answer the real question — is this agent doing more work, at higher quality, for less money, and are customers better off?",
      "Nexra computes all four automatically and sends a weekly ROI report to whoever needs it. No spreadsheets required.",
    ],
  },
  {
    slug: "writing-policies-in-plain-english",
    title: "Writing agent policies in plain English",
    excerpt: "Good policies read like instructions to a sharp new hire. Here’s the template our customers use.",
    category: "Guides",
    date: "Oct 29, 2026",
    read: "5 min read",
    body: [
      "An agent policy is just a set of instructions — the same ones you’d give a capable new teammate on day one.",
      "Start with the goal, then the limits, then the exceptions. ‘Refund duplicate charges automatically. Never refund more than $500 without approval. Escalate anything mentioning legal action.’",
      "Keep each rule testable. If you can’t imagine a ticket that would break it, it’s probably too vague.",
      "Finally, review the agent’s reasoning trace weekly. The best policy improvements come from reading what the agent was unsure about.",
    ],
  },
  {
    slug: "month-end-in-two-days",
    title: "How Lumenfield closes the books in two days",
    excerpt: "Priya Raman’s finance team cut month-end from six days to two by letting Ledger handle reconciliation.",
    category: "Customer stories",
    date: "Oct 15, 2026",
    read: "7 min read",
    body: [
      "Before Nexra, Lumenfield’s five-person finance team spent the first week of every month matching Stripe payouts to invoices by hand.",
      "Ledger now reconciles continuously throughout the month. By the time the period ends, 98% of transactions are already matched and the rest are waiting in the approvals inbox with context attached.",
      "The team now spends month-end on analysis instead of data entry — and the CFO gets a clean close two days after period end.",
    ],
  },
  {
    slug: "approvals-without-bottlenecks",
    title: "Designing approvals that don’t become bottlenecks",
    excerpt: "Human-in-the-loop only works if the loop is fast. Lessons from 4,000 teams.",
    category: "Product",
    date: "Sep 30, 2026",
    read: "6 min read",
    body: [
      "Approvals are the safety net that lets teams trust agents with real money and real customers. But a slow approval is just a new queue.",
      "The fix is to bring the decision to where people already are — Slack, Teams or email — with everything needed to decide in one glance: what, why, how much and what happens if you say no.",
      "Our median approval time across customers is now 4 minutes. The teams with the fastest approvals set clear thresholds and review them monthly.",
    ],
  },
  {
    slug: "soc2-for-ai-agents",
    title: "What SOC 2 means for AI agents",
    excerpt: "Auditors are starting to ask about AI. Here’s how we map agent actions to familiar controls.",
    category: "Security",
    date: "Sep 16, 2026",
    read: "9 min read",
    body: [
      "SOC 2 wasn’t written with AI agents in mind, but its principles map well: access control, change management, monitoring and incident response.",
      "Every Nexra agent action is logged with inputs, outputs, reasoning, cost and the identity of any human who approved it. That log is immutable and exportable.",
      "Policy changes are versioned and can be replayed against historical tasks before they go live — which gives auditors exactly the change-management evidence they want.",
    ],
  },
];

export const templates: Array<{ name: string; team: Team; body: string; setup: string }> = [
  { name: "Refund duplicate charges", team: "support", body: "Detect duplicate payments and refund them automatically under your limit.", setup: "5 min" },
  { name: "Order status replies", team: "support", body: "Answer ‘where is my order?’ with live tracking from Shopify or your 3PL.", setup: "8 min" },
  { name: "Cancel & retain", team: "support", body: "Offer the right save before processing a cancellation request.", setup: "12 min" },
  { name: "Stripe ↔ QuickBooks reconciliation", team: "finance", body: "Match every payout to invoices and flag the exceptions.", setup: "10 min" },
  { name: "Overdue invoice chaser", team: "finance", body: "Polite, escalating reminders with payment links.", setup: "6 min" },
  { name: "Expense policy check", team: "finance", body: "Review expense claims against your policy before approval.", setup: "9 min" },
  { name: "Inbound lead enrichment", team: "sales", body: "Enrich, score and route new leads in under a minute.", setup: "7 min" },
  { name: "Duplicate contact merge", team: "sales", body: "Find and merge duplicates in Salesforce or HubSpot nightly.", setup: "5 min" },
  { name: "App access requests", team: "it", body: "Grant time-boxed access with manager approval in Slack.", setup: "10 min" },
  { name: "New hire onboarding", team: "it", body: "Provision accounts, order devices and send the welcome pack.", setup: "15 min" },
];

export const docSections: Array<{ title: string; body: string; links: string[] }> = [
  { title: "Getting started", body: "Create your workspace, connect your first tool and launch an agent in shadow mode.", links: ["Quickstart", "Core concepts", "Shadow mode", "Going live"] },
  { title: "Agents & policies", body: "Write policies in plain English, set limits and decide what needs approval.", links: ["Writing policies", "Spend & risk limits", "Escalation rules", "Brand voice"] },
  { title: "Integrations", body: "Connect 120+ tools with OAuth, or bring your own with webhooks and the REST API.", links: ["Connecting tools", "Webhooks", "Custom actions", "Rate limits"] },
  { title: "Approvals", body: "Route decisions to Slack, Teams or email with the full context attached.", links: ["Approval routing", "Thresholds", "Delegation", "SLA alerts"] },
  { title: "Analytics", body: "Track accuracy, cost per task and ROI, and schedule weekly reports.", links: ["Dashboards", "ROI reports", "Exporting data", "Benchmarks"] },
  { title: "Security & admin", body: "SSO, SCIM, roles, audit logs and data residency for your workspace.", links: ["SSO & SCIM", "Roles & permissions", "Audit log", "Data residency"] },
];

export const statusComponents: Array<{ name: string; uptime: string }> = [
  { name: "Agent runtime", uptime: "99.998%" },
  { name: "Approvals (Slack, Teams, email)", uptime: "99.995%" },
  { name: "Integrations & webhooks", uptime: "99.991%" },
  { name: "Dashboard & analytics", uptime: "99.999%" },
  { name: "Public REST API", uptime: "99.996%" },
];
