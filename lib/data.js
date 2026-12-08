export const services = [
  { slug: "cloud-infrastructure", name: "Cloud and infrastructure", short: "AWS, Azure and Google Cloud setup, migrations, cost control and monitoring.",
    forWho: "Teams moving off old servers, or running in the cloud with a bill nobody understands.", timeline: "4–8 weeks for a typical migration",
    overview: "We design a cloud setup that matches how your team works, move your systems over with a tested rollback, and leave you with monitoring and cost alerts that someone actually reads.",
    includes: ["Infrastructure as code with Terraform", "Migration planning and cutover", "Cost reviews and budget alerts", "Monitoring, logging and backups"],
    steps: ["Inventory every service, owner and dependency", "Build the new environment and test a rollback", "Cut over in a planned window, then review costs after 30 days"] },
  { slug: "security-compliance", name: "Security and compliance", short: "Access control, device policies, backups and the paperwork for SOC 2 or ISO 27001.",
    forWho: "Startups answering security questionnaires from larger customers.", timeline: "3–6 weeks to close gaps; audits take longer",
    overview: "We find the gaps customers and auditors care about, fix the technical ones, and write policies short enough for your team to follow.",
    includes: ["Gap assessment against SOC 2 or ISO 27001", "Single sign-on and multi-factor login", "Device management and encryption", "Incident response plan and audit support"],
    steps: ["Assess your current setup against the standard", "Fix technical gaps and write the policies", "Support your auditor with evidence and answers"] },
  { slug: "custom-software", name: "Custom software", short: "Web apps, APIs and integrations built by engineers who stay for the long haul.",
    forWho: "Companies that need an internal tool, customer portal or integration that off-the-shelf software can’t cover.", timeline: "8–14 weeks to a first production release",
    overview: "We scope the smallest useful version, build it in two-week releases you can try each time, and document it so your team can take it over.",
    includes: ["Web apps and customer portals", "APIs and third-party integrations", "Design and prototyping", "Testing, deployment and handover docs"],
    steps: ["Agree scope and a fixed first milestone", "Ship every two weeks with a live demo", "Launch, then support or hand over the code"] },
  { slug: "managed-it", name: "Managed IT support", short: "Onboarding, helpdesk and outage response for teams of 5 to 200.",
    forWho: "Teams without an in-house IT person, or whose founders still reset passwords.", timeline: "Starts within 1 week",
    overview: "A named team handles accounts, laptops and outages through one inbox, with a first reply within the hour on working days.",
    includes: ["Helpdesk with a one-hour first reply", "New starter and leaver setup", "Laptop ordering and management", "Software licences and vendor contacts"],
    steps: ["Audit accounts, devices and subscriptions", "Move requests into one inbox and set priorities", "Review tickets and costs with you each month"] },
  { slug: "devops-automation", name: "DevOps and automation", short: "Reliable deploys, CI/CD pipelines and on-call setups that let you ship daily.",
    forWho: "Engineering teams whose releases are slow, manual or stressful.", timeline: "2–6 weeks",
    overview: "We automate build, test and deploy, make rollback a button, and set up alerts on what customers feel instead of every server metric.",
    includes: ["CI/CD pipelines in GitHub Actions or GitLab", "Containers and Kubernetes", "One-click rollback", "Alerting and on-call rotation"],
    steps: ["Map how code reaches production today", "Automate the slowest and riskiest steps first", "Train the team and run a practice incident"] },
  { slug: "data-ai", name: "Data and AI integration", short: "Connect your data sources, build dashboards, and add AI features where they pay off.",
    forWho: "Teams with data spread across tools, or a clear task AI could speed up.", timeline: "4–10 weeks",
    overview: "We bring your data into one place, build dashboards people open daily, and add AI features only where we can measure that they help.",
    includes: ["Data pipelines and warehouse setup", "Dashboards and reports", "AI assistants and document search", "Evaluation and privacy review"],
    steps: ["Pick one question or task worth solving", "Build the pipeline and a first working version", "Measure results and decide what to expand"] },
];

export const products = [
  { name: "Quorum Monitor", tag: "Uptime and alerts", text: "Watch your sites, APIs and servers from one page and get alerted in Slack or SMS before customers notice.", price: "From $29 / month" },
  { name: "Quorum Backup", tag: "Automatic backups", text: "Encrypted daily backups of databases and cloud storage, with one-click restore and a monthly restore test.", price: "From $49 / month" },
  { name: "Quorum Access", tag: "Staff accounts and devices", text: "Single sign-on, onboarding checklists and laptop policies for teams that don’t have an IT person yet.", price: "$6 / user / month" },
];

export const posts = [
  { slug: "cloud-migration-checklist", title: "A 10-point checklist before you migrate to the cloud", date: "2026-11-18", read: "6 min", summary: "What to inventory, test and decide before moving a single server.",
    body: ["Most failed migrations are decided before the first server moves. The teams that get through cleanly spend a week on inventory first: every service, who owns it, what it talks to, and what breaks if it is off for an hour.", "Start with data. Know where it lives, how big it is, and how long a copy takes over your actual network. Many teams find that the transfer, not the setup, sets the schedule.", "Next, write the rollback plan. If you can’t describe how to go back in three steps, you aren’t ready to go forward. Test it once, on a copy, before cutover night.", "Finally, set a cost budget and alert on it from day one. Cloud bills rarely surprise teams who watch them weekly."] },
  { slug: "soc2-for-small-teams", title: "SOC 2 for a team of 15: what you actually need", date: "2026-11-04", read: "5 min", summary: "Customers keep asking. Here is the shortest honest path to a report.",
    body: ["SOC 2 sounds like a company-sized project, but a small team can reach a Type I report in about two months if the scope is narrow.", "Begin with the basics auditors look for: single sign-on, multi-factor login, managed laptops, an offboarding checklist, and written policies people have actually read.", "Pick a compliance tool only after you know your scope. Tools collect evidence; they don’t decide what is in scope for you.", "Aim for Type I first, then run three to six months of clean operation before Type II."] },
  { slug: "stop-the-friday-deploy-fear", title: "How to stop fearing Friday deploys", date: "2026-10-21", read: "4 min", summary: "Small releases, fast rollbacks and honest alerts beat a deploy freeze.",
    body: ["A deploy freeze treats the symptom. The cause is usually big releases and slow recovery.", "Ship smaller changes more often. Each one is easier to review, and when something breaks the cause is obvious.", "Make rollback a button, not a meeting. Practise it monthly so it feels boring.", "Alert on what customers feel, such as failed sign-ins and slow pages, not on every server metric."] },
  { slug: "first-it-hire-or-managed-service", title: "Your first IT hire, or a managed service?", date: "2026-10-07", read: "5 min", summary: "A practical way to decide at 10, 30 and 80 people.",
    body: ["At ten people, a full-time IT hire is mostly idle. A managed service covers laptops, accounts and outages for a fraction of the cost.", "Around thirty, the work becomes steady enough for one in-house person, ideally backed by a service for after-hours cover.", "By eighty, you likely need a small team. Keep outside help for projects like migrations and audits.", "Whichever you choose, write down who owns each system. Unowned systems are where outages hide."] },
];

export const team = [
  { name: "Priya Raman", role: "Co-founder, Cloud and DevOps", bio: "Ten years running production systems for fintech and logistics teams." },
  { name: "Daniel Okafor", role: "Co-founder, Software", bio: "Led product engineering at two startups before starting Quorum Labs." },
  { name: "Mei Tanaka", role: "Head of Security", bio: "Has taken more than twenty small companies through their first SOC 2 audit." },
  { name: "Sam Rivera", role: "Support Lead", bio: "Keeps the one-hour first reply promise for our managed IT customers." },
];

export const values = [
  ["Plain language", "We explain what we’re doing and why, in words your whole team understands."],
  ["Fixed scope, fixed price", "You get a written plan and a price before work starts, not an open-ended invoice."],
  ["Leave it better, and documented", "Everything we build comes with runbooks, so you are never locked in to us."],
];
