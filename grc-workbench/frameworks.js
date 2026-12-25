(function(root) {
  const EDITION2 = { id: "work", name: "GRC Workbench", modes: ["iso", "nist", "ca"], start: "iso", map: ["iso", "nist", "ca"], hide: ["safes", "tools", "proof", "guests", "trust", "answers", "quests", "attest", "audits", "import", "training", "settings", "account", "log", "dash", "progress", "pcs", "ms365", "cloud", "month", "fromrev", "score", "ssp", "maps", "map", "assets", "reviews", "sets"], lists: ["reqs", "risks", "vendors", "policies", "tasks", "evidence", "incidents"], menu: ["home", "atlas", "risks", "policies", "tasks", "notes"], form: "", formLive: !1 };
  typeof module < "u" ? module.exports = { EDITION: EDITION2 } : root.EDITION = EDITION2;
})(this), (function(root) {
  const GUIDE = {
    accounts: { why: "Old accounts are an easy way in. If someone leaves and their login still works, they, or anyone who has their password, can still reach your files.", help: ["Yes: one list covers email, shared drives, business software and administrator accounts. Partly: some systems are missing.", "Yes: it happens the same day, and someone is responsible for it. Partly: it happens, but only when someone remembers.", "Yes: you check at least every quarter and note the date. Partly: you have checked, but on no schedule."] },
    access: { why: "The less each person can reach, the less damage one stolen password or honest mistake can do.", help: ["Yes: access is set by job, and contract files are limited to the people who work on them. Partly: some folders are open to everyone.", "Yes: only named people have administrator rights, and they use a separate account for that work. Partly: a few extra people still have them."] },
    external: { why: "Contract information often leaks through systems you don’t manage, such as a personal email account or a home computer.", help: ["Yes: you have written down every cloud app, partner portal and home device used for this work. Partly: you know the main ones.", "Yes: staff know the rule, and unapproved systems can’t reach your files. Partly: there is a rule but nothing enforces it."] },
    public: { why: "A photo, case study or drawing posted online can reveal contract details, and copies stay around after you delete it.", help: ["Yes: one named person checks posts before they go up. Partly: it depends on who is posting.", "Yes: you have looked through your website and social pages and noted the date. Partly: you checked once, with no record."] },
    users: { why: "When people share a login, you can’t tell who did what, and you can’t remove one person without locking out everyone.", help: ["Yes: every person has their own account on every system in scope. Partly: a shop floor or shared computer still uses one login.", "Yes: nothing opens without a password or other sign-in. Partly: some machines open straight to the desktop."] },
    devices: { why: "A device you don’t know about is one you can’t protect. It may be out of date, infected or simply not yours.", help: ["Yes: the list has every laptop, desktop, server and phone used for this work, and who has it. Partly: some are missing.", "Yes: a new device can’t join until someone approves it, and guests use separate Wi-Fi. Partly: anyone with the Wi-Fi password can join."] },
    mfa: { why: "Passwords get guessed, reused and stolen. A second step stops most of those attempts, even when the password is right.", help: ["Yes: everyone needs a code, app prompt or security key. Partly: it is optional, or only some people use it.", "Yes: it is required for every remote connection and administrator account. Partly: one of the two is covered."] },
    media: { why: "Deleting a file usually doesn’t remove it. Old drives, phones and copiers can still hold contract information.", help: ["Yes: everything is wiped with a proper tool or physically destroyed before it leaves. Partly: computers are, but phones, USB sticks or copiers are not.", "Yes: you note the item, date, method and person, or keep a certificate. Partly: you have some certificates."] },
    entrylist: { why: "Someone who can touch a computer or server can often get around its passwords, so you need to decide who may get close.", help: ["Yes: a written list names who may enter each area. Partly: everyone knows, but nothing is written down.", "Yes: it changes the same week a person joins, leaves or moves. Partly: it is updated now and then."] },
    entry: { why: "A list only helps if the door enforces it. Logs also let you work out what happened if something goes missing.", help: ["Yes: doors are locked or watched whenever the area is empty. Partly: they are locked only overnight.", "Yes: visitors are always with a staff member in these areas. Partly: regular visitors and contractors walk in alone.", "Yes: a paper or electronic log shows who entered and when. Partly: only visitors are logged.", "Yes: you know who holds each key and card, and get them back when people leave. Partly: some are unaccounted for."] },
    boundary: { why: "Your internet connection is where most outside attacks arrive. A firewall decides what gets in and out.", help: ["Yes: someone maintains it, and it blocks everything you haven’t allowed. Partly: you rely on the box your internet provider supplied.", "Yes: a named person or IT provider looks at alerts regularly. Partly: alerts go to an inbox nobody checks.", "Yes: guests and public systems can’t reach your internal files. Partly: guest Wi-Fi is separate, but a public system is not. If you run no public systems, answer for guest Wi-Fi."] },
    flaws: { why: "Attackers look for known weaknesses that already have a fix. Installing updates quickly closes those doors.", help: ["Yes: you have a time limit, such as 14 days for serious updates, and you meet it. Partly: updates are automatic on some machines.", "Yes: you know what is out of support and have a date to replace or isolate it. Shop machines count. Partly: you know, but have no plan."] },
    malware: { why: "One infected attachment or download can lock your files or send them to someone else.", help: ["Yes: every computer and server in scope has it switched on. Partly: some machines are missing.", "Yes: updates install without anyone doing it by hand. Partly: some machines need a manual update.", "Yes: both scheduled scans and live checking are on. Partly: only one is on."] }
  };
  typeof module < "u" ? module.exports = { GUIDE } : root.GUIDE = GUIDE;
})(this), (function(root) {
  const q = (text, fix, refs, help) => ({ text, fix, refs, help }), t = (id, group, title, tpl, ev, why, qs, na) => ({ id, group, title, tpl, ev, why, q: qs, na: !!na }), NIST = [
    t("n_oc", "Govern", "Organizational context", "policy", "Summary of business goals, legal and customer duties", "You can’t decide what to protect until you know what the business depends on and what it has promised others.", [
      q("Have you written down what the business depends on most to operate?", "List the services, systems and partners the business can’t run without", "GV.OC", "Leaders agree on a short list, and it is current."),
      q("Do you know which laws, contracts and customer rules on security and privacy apply to you?", "List legal, contract and privacy duties and who tracks each", "GV.OC", "There is a list, and each duty has someone responsible.")
    ]),
    t("n_rm", "Govern", "Risk management strategy", "risk", "Risk approach, risk limits, leadership approval", "Without an agreed limit on risk, every decision becomes an argument and money goes to the loudest problem.", [
      q("Have leaders agreed how much cyber risk is acceptable?", "Agree what level of risk needs action, and who can accept it", "GV.RM", "It is written down and used in real decisions."),
      q("Is cyber risk discussed alongside other business risks?", "Add cyber risk to the regular business risk discussion", "GV.RM", "It is on the same agenda as money, safety and operations.")
    ]),
    t("n_rr", "Govern", "Roles and responsibilities", "policy", "Role list, job descriptions, budget", "When nobody owns a task, it gets missed. When two people own it, each assumes the other did it.", [
      q("Does a named leader answer for cyber security?", "Name one leader who answers for cyber security", "GV.RR", "One person has the job, the authority and the time."),
      q("Do staff and IT providers know their own security duties?", "Write down who does what, including your IT provider", "GV.RR", "Duties are written, and people can describe theirs.")
    ]),
    t("n_po", "Govern", "Policy", "policy", "Approved security policy, staff acknowledgement", "A short clear policy tells people what is expected before something goes wrong.", [
      q("Is there an approved security policy that staff have seen?", "Write a short policy, approve it and share it", "GV.PO", "Leaders signed it and staff confirmed they read it."),
      q("Is it reviewed at least yearly and after big changes?", "Set a yearly policy review date", "GV.PO", "The last review date is within a year.")
    ]),
    t("n_ov", "Govern", "Oversight", "review", "Meeting notes, measures, decisions", "Checking results tells you whether the money and effort are working.", [
      q("Do leaders regularly review how security is doing and adjust the plan?", "Hold a security review with leaders at least twice a year", "GV.OV", "Meetings happen on schedule and decisions are recorded.")
    ]),
    t("n_sc", "Govern", "Supply chain risk", "supplier", "Supplier list, contract terms, reviews", "A supplier with access to your systems or data can become your breach.", [
      q("Do you know which suppliers could affect your security, ranked by importance?", "List suppliers with access to your data or systems and rank them", "GV.SC", "The list is current and the most important ones stand out."),
      q("Do contracts with those suppliers include security terms?", "Add security and incident notice terms to key contracts", "GV.SC", "Key contracts cover protection, incident notice and what happens at the end."),
      q("Do you check them before signing and during the relationship?", "Check key suppliers before signing and once a year", "GV.SC", "Checks are recorded, and problems are followed up.")
    ]),
    t("n_am", "Identify", "Asset management", "assets", "Hardware, software and data lists", "You can’t protect, update or recover something you don’t know you have.", [
      q("Do you have current lists of devices, software and cloud services?", "Build one list of devices, software and cloud services", "ID.AM", "New items are added when bought and old ones removed."),
      q("Do you know where important data is kept and where it goes?", "Map where important data is stored and sent", "ID.AM", "A simple map shows systems, people and outside parties."),
      q("Are the most important items marked?", "Mark the systems and data that matter most", "ID.AM", "People would agree on what to restore first.")
    ]),
    t("n_ra", "Identify", "Risk assessment", "risk", "Risk list, vulnerability scans, action plan", "A risk list turns vague worry into a ranked set of things to fix.", [
      q("Do you assess cyber risks at least yearly, with likelihood and impact?", "Run a risk assessment and rank the results", "ID.RA", "Risks are ranked and the date is within a year."),
      q("Do you look for known weaknesses in your systems?", "Scan systems for weaknesses on a schedule", "ID.RA", "Scans or checks run regularly and someone reads them."),
      q("Does each serious risk have an owner and a decision?", "Give each serious risk an owner, a decision and a date", "ID.RA", "Each one is being fixed, reduced, shared or knowingly accepted.")
    ]),
    t("n_im", "Identify", "Improvement", "corrective", "Test results, lessons learned, action list", "Tests and near misses show you what to fix before a real incident does.", [
      q("Do lessons from tests, audits and incidents become tracked actions?", "Record lessons as actions with owners and dates", "ID.IM", "You can show changes made because of a test or incident.")
    ]),
    t("n_aa", "Protect", "Identity and access", "access", "Account list, access reviews, multifactor settings", "Most break-ins use a real login, so who can sign in, and to what, matters more than almost anything else.", [
      q("Does each person and service have its own account, removed when no longer needed?", "Remove shared and old accounts", "PR.AA", "The account list matches current staff."),
      q("Is multifactor sign-in required for important systems?", "Require multifactor sign-in for email, remote and administrator access", "PR.AA", "It is required, not optional."),
      q("Is access limited to what each job needs, and reviewed?", "Review access and remove what isn’t needed", "PR.AA", "Managers confirm access on a schedule."),
      q("Is entry to rooms with important equipment controlled?", "Lock and record entry to equipment rooms", "PR.AA", "Only approved people can enter, and visits are recorded.")
    ], 1),
    t("n_at", "Protect", "Awareness and training", "training", "Training records, phishing test results", "Staff see suspicious messages first. Training turns them into an early warning.", [
      q("Do all staff get security training when they start and every year?", "Train new staff in their first month and everyone yearly", "PR.AT", "Records show who completed it and when."),
      q("Do people with higher access or risk get extra training?", "Add training for administrators, finance and leaders", "PR.AT", "It covers the risks of their job.")
    ]),
    t("n_ds", "Protect", "Data security", "backup", "Encryption settings, backup and restore tests", "Encryption limits the harm if data is stolen. Backups limit the harm if it is lost.", [
      q("Is important data encrypted when stored and when sent?", "Turn on encryption for laptops, servers, backups and transfers", "PR.DS", "Laptops, servers and connections are covered."),
      q("Are backups made, kept separate and test restored?", "Keep one backup offline and test a restore", "PR.DS", "A restore was tested in the last six months.")
    ]),
    t("n_ps", "Protect", "Platform security", "flaws", "Setup standards, patch reports, log settings", "Default settings and old software are the easiest things to attack.", [
      q("Are systems set up to a standard, with defaults changed?", "Write a setup standard and apply it to every system", "PR.PS", "New machines are built the same way every time."),
      q("Is software kept updated and removed when unsupported?", "Set update time limits and retire old software", "PR.PS", "You have time limits and usually meet them."),
      q("Are logs switched on, and is unapproved software blocked?", "Turn on logging and block unapproved software", "PR.PS", "Important systems keep logs, and staff can’t install anything they like.")
    ]),
    t("n_ir", "Protect", "Technology resilience", "boundary", "Network diagram, capacity and failover plans", "A good design stops one problem from taking down everything.", [
      q("Are networks separated and protected from unapproved access?", "Separate guest, office and critical systems", "PR.IR", "One infected machine couldn’t reach everything."),
      q("Could important systems keep running through a failure or power loss?", "Plan for power, internet and equipment failure", "PR.IR", "You know what fails over, and what doesn’t.")
    ], 1),
    t("n_cm", "Detect", "Continuous monitoring", "monitoring", "Alert settings, monitoring reports", "The sooner you notice an attack, the less it costs.", [
      q("Are networks, devices and sign-ins watched for unusual activity?", "Turn on alerts for sign-ins, devices and the network", "DE.CM", "Alerts reach a person who acts on them."),
      q("Do you watch what outside providers do in your systems?", "Log and review provider access", "DE.CM", "Provider sessions are logged and reviewed.")
    ]),
    t("n_ae", "Detect", "Event analysis", "monitoring", "Alert reviews, incident criteria", "Alerts help only if someone can tell the serious ones from the noise.", [
      q("Does someone investigate alerts and work out what they mean?", "Name who investigates alerts and how fast", "DE.AE", "Alerts have notes that show what was found."),
      q("Is it clear when an event becomes an incident?", "Define what counts as an incident", "DE.AE", "Written criteria exist, and people use them.")
    ]),
    t("n_ma", "Respond", "Incident management", "incident", "Incident plan, contact list, exercise notes", "During an attack is the worst time to decide who does what.", [
      q("Is there an incident plan with roles and contact details?", "Write an incident plan with names and phone numbers", "RS.MA", "It can be reached even if your systems are down."),
      q("Has it been practised in the last year?", "Run a one-hour practice exercise", "RS.MA", "You ran an exercise and noted what to improve.")
    ]),
    t("n_an", "Respond", "Incident analysis", "incident", "Incident records, preserved evidence", "If you don’t find the cause, the attacker can come back the same way.", [
      q("Do you find the cause of incidents and keep the evidence?", "Add cause and evidence steps to the incident plan", "RS.AN", "Records show the cause, scope and what was kept.")
    ]),
    t("n_co", "Respond", "Incident reporting and communication", "incident", "Notification list, message drafts", "Late or confused communication can break the law or a contract, and lose customers.", [
      q("Do you know who must be told about an incident, and how quickly?", "List who to notify, the deadline and who makes the call", "RS.CO", "The list covers customers, regulators, insurers and police.")
    ]),
    t("n_mi", "Respond", "Incident mitigation", "incident", "Containment steps, provider agreement", "Quick containment keeps a small problem small.", [
      q("Can you contain an attack quickly, at any hour?", "Write containment steps and arrange out-of-hours help", "RS.MI", "Someone can isolate a machine or account, day or night.")
    ]),
    t("n_rp", "Recover", "Recovery plan", "backup", "Recovery plan, restore order, test results", "Knowing the order to restore things turns weeks of downtime into days.", [
      q("Is there a recovery plan that says what is restored first?", "Write the restore order and who does it", "RC.RP", "It lists systems in order, with target times."),
      q("Do you check that backups are clean before restoring?", "Add a clean backup check to the recovery plan", "RC.RP", "The plan has this step, and it was tested.")
    ]),
    t("n_rc", "Recover", "Recovery communication", "incident", "Message drafts, contact list", "People forgive problems more easily when they hear from you early and often.", [
      q("Is it clear who updates staff, customers and partners during recovery?", "Name who sends updates and how", "RC.CO", "A named person has draft messages ready.")
    ])
  ], ISO = [
    t("i_context", "Management system", "Know your organization and set the scope", "policy", "Scope statement, list of interested parties", "The scope decides what the auditor looks at. Too wide costs money. Too narrow may not satisfy customers.", [
      q("Have you listed the outside and inside issues that affect information security?", "List issues such as laws, customers, technology and staffing", "4.1", "The list is written, and reviewed yearly."),
      q("Do you know who cares about your security and what they expect?", "List customers, regulators, staff and others with their needs", "4.2", "Each group has its needs recorded."),
      q("Is there a written scope that covers sites, teams and services?", "Write a one-page scope statement", "4.3 4.4", "An outsider could tell what is in and what is out.")
    ]),
    t("i_lead", "Management system", "Leadership and responsibility", "policy", "Signed policy, role list, meeting notes", "Auditors speak to leaders. If leaders aren’t involved, the rest rarely works.", [
      q("Can leaders show how they support and pay for security?", "Put security on the leadership agenda with a budget", "5.1", "Meeting notes and budgets show it."),
      q("Is there a short top-level policy that leaders approved?", "Write and approve a top-level policy", "5.2", "It is signed, dated and shared with staff."),
      q("Are the main security roles assigned to named people?", "Assign and publish the main security roles", "5.3", "Someone owns the system, and someone reports on it.")
    ]),
    t("i_risk", "Management system", "Risk assessment and treatment", "risk", "Risk method, risk register, treatment plan, statement of applicability", "This is the heart of ISO 27001. Your controls should come from your risks, not from a checklist.", [
      q("Is there a written, repeatable way to assess risk?", "Write the risk method and scoring", "6.1", "Two people would score the same risk in a similar way."),
      q("Has it been used, and is there a current risk register?", "Run the assessment and record results", "8.2", "The register is dated within the past year."),
      q("Is there a treatment plan with owners and dates?", "Write the plan and get risk owners to approve it", "8.3", "Risk owners approved the plan and what remains."),
      q("Is there a statement listing every Annex A control, whether it applies, and why?", "Prepare the statement of applicability", "6.1", "All 93 controls have a decision and a reason.")
    ]),
    t("i_plan", "Management system", "Goals and planned change", "review", "Security goals, measures, change notes", "Goals you can measure show whether the system is getting better.", [
      q("Are there measurable security goals with owners and dates?", "Set three to five measurable goals", "6.2", "Each has a number, an owner and a date."),
      q("Are changes to the security system planned before they are made?", "Add a planning step for changes to the system", "6.3", "Changes have a reason, a plan and approval.")
    ]),
    t("i_support", "Management system", "People, communication and documents", "training", "Training records, communication plan, document list", "The system runs on people who know their part and documents they can trust.", [
      q("Are there enough people, time and money for it?", "Agree the resources with leaders", "7.1", "Planned work isn’t stalled for lack of them."),
      q("Can you show that people in security roles are competent?", "Record training, experience and gaps", "7.2", "Records exist for each role."),
      q("Do staff know the policy and their part in it?", "Brief staff on the policy and their role", "7.3", "Staff can describe it in their own words."),
      q("Is it clear who communicates what, to whom and when?", "Write a short communication plan", "7.4", "It covers inside and outside messages."),
      q("Are documents approved, current and protected?", "Set up version control and approval for documents", "7.5", "People can find only the current version.")
    ]),
    t("i_operate", "Management system", "Running the plan", "procedures", "Operating plans, records", "Auditors want proof that you do what the documents say.", [
      q("Do planned security activities happen, with records to prove it?", "Schedule the activities and keep records", "8.1", "Records match the plan, including work done by outside providers.")
    ]),
    t("i_check", "Management system", "Measuring, auditing and reviewing", "review", "Measures, internal audit report, management review notes", "You need to complete an internal audit and a management review before certification.", [
      q("Do you measure whether security is working?", "Choose what to measure, how often and who reviews it", "9.1", "Results are recorded and discussed."),
      q("Has someone independent done an internal audit?", "Plan an internal audit by someone who doesn’t run the area", "9.2", "There is a plan, a report and a list of findings."),
      q("Have leaders held a formal review and recorded decisions?", "Hold a management review with an agenda and notes", "9.3", "Notes show results reviewed and decisions made.")
    ]),
    t("i_improve", "Management system", "Fixing problems and improving", "corrective", "Corrective action log", "An auditor expects to see problems. What matters is that you found the cause and fixed it.", [
      q("Are problems recorded, traced to a cause, fixed and checked?", "Start a corrective action log", "10.2", "Closed items show the cause and proof that the fix worked."),
      q("Can you show the system getting better over time?", "Record improvements and results", "10.1", "You can name improvements from the past year.")
    ]),
    t("i_policy", "Organization", "Policies, roles and oversight", "policy", "Policy set, role list, review records", "Clear rules and separate duties make mistakes and misuse harder.", [
      q("Is there a set of security policies that is approved, shared and reviewed?", "List the policies you need, then approve and share them", "A.5.1", "Each has an owner and a review date."),
      q("Are duties assigned, and risky tasks split between people?", "Assign duties and separate request, approval and payment type tasks", "A.5.2 A.5.3", "No one person can do a risky task alone and unseen."),
      q("Do managers make sure their teams follow the rules?", "Give managers clear security duties", "A.5.4", "Managers check, and act on problems."),
      q("Does someone independent review security, and are teams checked against policy?", "Schedule independent and internal checks", "A.5.35 A.5.36", "Reviews are dated and findings are tracked.")
    ], 1),
    t("i_intel", "Organization", "Outside contacts, threats and projects", "risk", "Contact list, threat notes, project checklist", "Knowing who to call and what is coming saves time when it matters.", [
      q("Do you have contacts at authorities and security groups?", "List authorities and join a security group", "A.5.5 A.5.6", "Names and numbers are current."),
      q("Do you follow new threats and act on the ones that affect you?", "Choose threat sources and who reads them", "A.5.7", "You can show an action taken because of a warning."),
      q("Is security considered at the start of every project?", "Add security questions to project planning", "A.5.8", "Projects have a security check before approval.")
    ], 1),
    t("i_assets", "Organization", "Assets and information handling", "assets", "Asset list, handling rules, return records", "People handle information better when they know what is sensitive and what to do with it.", [
      q("Is there a current list of information and equipment, with owners?", "Build an asset list with owners", "A.5.9", "Every item has an owner."),
      q("Are there rules for acceptable use, and is everything returned when people leave?", "Write use rules and add returns to the leaver checklist", "A.5.10 A.5.11", "Staff agreed to the rules, and returns are recorded."),
      q("Is information sorted by sensitivity and marked?", "Choose two to four levels and how to mark them", "A.5.12 A.5.13", "Staff can tell the level of a document at a glance."),
      q("Are there rules for sending information safely?", "Write rules for email, file sharing and couriers", "A.5.14", "The rules cover digital, paper and spoken.")
    ], 1),
    t("i_access", "Organization", "Access and identity", "access", "Access rules, account list, access reviews", "Access that builds up over the years is one of the most common audit findings.", [
      q("Are there written rules for who gets access to what?", "Write access rules based on job needs", "A.5.15", "Requests are approved against the rules."),
      q("Does each identity belong to one person or system, from start to finish?", "Give every person and system its own identity", "A.5.16", "Joiners, movers and leavers are handled the same way."),
      q("Are passwords and other secrets issued and stored safely?", "Set password rules and use a password manager", "A.5.17", "Secrets aren’t shared, written down or emailed."),
      q("Are access rights approved, reviewed and removed?", "Review access on a schedule and record it", "A.5.18", "The last review is recorded, with changes made.")
    ], 1),
    t("i_supplier", "Organization", "Suppliers and cloud services", "supplier", "Supplier list, contracts, review notes", "You stay responsible for your information, even when someone else holds it.", [
      q("Do you assess the security risk of each supplier?", "Rank suppliers by risk and check the important ones", "A.5.19 A.5.21", "The check covers their own suppliers where it matters."),
      q("Do supplier agreements include security terms?", "Add security terms to agreements", "A.5.20", "Key agreements cover protection, incidents and exit."),
      q("Do you review suppliers and manage changes to their service?", "Review key suppliers yearly", "A.5.22", "Reviews are recorded and problems raised."),
      q("Are there rules for choosing, using and leaving cloud services?", "Write cloud rules, including how you get data back", "A.5.23", "You know who secures what, and how to leave.")
    ], 1),
    t("i_incident", "Organization", "Handling incidents", "incident", "Incident plan, reports, lessons learned", "A practised response limits damage and gives you a record to learn from.", [
      q("Is there an incident plan with roles?", "Write an incident plan and assign roles", "A.5.24", "People know their role and have the contact list."),
      q("Can staff report concerns easily and quickly?", "Give staff one simple way to report", "A.6.8", "Staff know the route, and use it."),
      q("Are events judged, handled and recorded the same way each time?", "Set severity levels and response steps", "A.5.25 A.5.26", "Records show the decision and the steps taken."),
      q("Do you learn from incidents and keep evidence properly?", "Add lessons and evidence steps to the plan", "A.5.27 A.5.28", "Changes were made, and evidence was kept safely.")
    ], 1),
    t("i_continuity", "Organization", "Staying secure during disruption", "backup", "Continuity plan, test results", "Shortcuts taken in a crisis often cause the next one.", [
      q("Would security still hold during a major disruption?", "Add security to the continuity plan", "A.5.29", "Workarounds keep access and data protected."),
      q("Can technology be restored in the time the business needs, and has it been tested?", "Set restore times and test them", "A.5.30", "Tests met the target, or fixes are planned.")
    ], 1),
    t("i_legal", "Organization", "Laws, records and privacy", "procedures", "Legal register, retention schedule, privacy records", "Breaking a legal or contract duty can cost more than the incident itself.", [
      q("Do you track the laws and contract terms that apply?", "Build a register of legal and contract duties", "A.5.31", "Someone keeps it current."),
      q("Do you respect software licences and other people’s material?", "Check licences and sources", "A.5.32", "Licences match what is installed."),
      q("Are important records kept safely for as long as needed?", "Set how long to keep each kind of record", "A.5.33", "Records can be found, and aren’t changed."),
      q("Is personal information handled as privacy law requires?", "List the personal information you hold and the rules for it", "A.5.34", "You know what you hold, why, and who can see it."),
      q("Are key operating tasks written down?", "Write procedures for key IT tasks", "A.5.37", "Someone else could do the task from the document.")
    ], 1),
    t("i_people", "People", "Before, during and after employment", "people", "Screening records, signed agreements, training records", "People have the access attackers want, so expectations need to be clear from the first day to the last.", [
      q("Are background checks done before giving access, as the law allows?", "Set checks by role and record them", "A.6.1", "Checks fit the role and are done before the start date."),
      q("Do contracts state security duties and confidentiality?", "Add security and confidentiality terms", "A.6.2 A.6.6", "Every person with access has signed."),
      q("Do staff get regular training that fits their job?", "Train staff at the start and yearly", "A.6.3", "Records show who is trained and who is due."),
      q("Is there a fair process when rules are broken, and are duties clear after someone leaves?", "Write the process and remind leavers of their duties", "A.6.4 A.6.5", "Both are written and have been followed.")
    ], 1),
    t("i_remote", "People", "Working away from the office", "devices", "Remote work rules, device settings", "Home and travel networks don’t have your office protections.", [
      q("Are there rules and protections for remote work?", "Write remote work rules", "A.6.7", "They cover the network, screens, paper and family use."),
      q("Are laptops and phones managed and protected?", "Manage devices with encryption and remote wipe", "A.8.1 A.7.9", "A lost device can be locked or wiped.")
    ], 1),
    t("i_building", "Physical", "Building and entry", "entry", "Site plan, entry logs, camera policy", "Someone who walks in can bypass a lot of expensive technology.", [
      q("Are secure areas defined, and is entry controlled?", "Mark secure areas and control entry", "A.7.1 A.7.2", "Entry is limited, and visitors are recorded."),
      q("Are offices and rooms protected and watched for intruders?", "Add locks, alarms or cameras where needed", "A.7.3 A.7.4", "An intruder out of hours would be noticed."),
      q("Are you protected from fire, flood and similar threats?", "Check fire, water and weather risks", "A.7.5", "Protection fits the location and is tested."),
      q("Are there rules for working in secure areas, clear desks and locked screens?", "Write and check clear desk and screen rules", "A.7.6 A.7.7", "Spot checks find few problems.")
    ], 1),
    t("i_equipment", "Physical", "Equipment and media", "media", "Maintenance log, disposal log", "Equipment carries information from the day it arrives until the day it is destroyed.", [
      q("Is equipment placed safely, with reliable power and protected cables?", "Check placement, power and cabling", "A.7.8 A.7.11 A.7.12", "A spill, bump or outage wouldn’t cause a loss."),
      q("Is equipment maintained on schedule?", "Set up a maintenance schedule", "A.7.13", "A log shows the work done."),
      q("Are USB sticks, drives and papers controlled, then safely destroyed?", "Control media and record disposal", "A.7.10 A.7.14", "Disposal records or certificates are kept.")
    ], 1),
    t("i_signin", "Technology", "Sign-in and high-level access", "mfa", "Administrator list, sign-in settings", "Administrator accounts can undo every other protection.", [
      q("Are administrator rights limited, approved and reviewed?", "Cut administrator rights and review them", "A.8.2 A.8.18", "Only named people have them, including powerful tools."),
      q("Is access to data and source code limited?", "Limit access to data and code by role", "A.8.3 A.8.4", "Only people who need it can open or change it."),
      q("Is sign-in strong, with multifactor where it matters?", "Require multifactor sign-in for important systems", "A.8.5", "It is required for remote and administrator access.")
    ], 1),
    t("i_harden", "Technology", "Protecting and updating systems", "flaws", "Patch report, setup standard, anti-malware report", "Most attacks use weaknesses that already have a fix.", [
      q("Is protection against harmful software running everywhere it should?", "Install and monitor anti-malware", "A.8.7", "Coverage is complete, and alerts are read."),
      q("Are weaknesses found, ranked and fixed in time?", "Scan regularly and set time limits for fixes", "A.8.8", "Overdue items are few and explained."),
      q("Are systems set up to a standard, and is new software controlled?", "Write setup standards and approve software first", "A.8.9 A.8.19", "Systems are checked against the standard."),
      q("Do you watch capacity so systems don’t run out?", "Track storage and performance", "A.8.6", "You act before limits are reached.")
    ], 1),
    t("i_data", "Technology", "Protecting data", "backup", "Retention settings, encryption standard, restore tests", "Data you no longer hold can’t be stolen, and data you backed up can’t be held to ransom.", [
      q("Is data deleted when no longer needed, and hidden where full detail isn’t needed?", "Set deletion rules and mask sensitive fields", "A.8.10 A.8.11", "Deletion happens on schedule."),
      q("Are there protections against data leaking out?", "Limit and watch how sensitive data leaves", "A.8.12", "Large or unusual transfers raise an alert."),
      q("Are backups made and test restored, with spare capacity for key systems?", "Test restores and plan for failures", "A.8.13 A.8.14", "A recent test worked within the target time."),
      q("Are there rules for encryption and managing keys?", "Write encryption and key rules", "A.8.24", "You know what is encrypted and who holds the keys.")
    ], 1),
    t("i_monitor", "Technology", "Logging and monitoring", "monitoring", "Log settings, alert reviews", "Without logs, you can’t tell what happened, when or how far it went.", [
      q("Do important systems keep protected logs, with clocks that match?", "Turn on logs, protect them and sync clocks", "A.8.15 A.8.17", "Logs can’t be changed by the people they record."),
      q("Does someone watch for unusual activity and act?", "Assign alert monitoring", "A.8.16", "Alerts are reviewed, and actions recorded.")
    ], 1),
    t("i_network", "Technology", "Networks and web access", "boundary", "Network diagram, firewall rules", "Separate networks stop one infected machine from reaching everything.", [
      q("Are networks and network services secured and managed?", "Secure the network and set terms with providers", "A.8.20 A.8.21", "Changes are controlled, and provider terms are clear."),
      q("Are networks separated by sensitivity?", "Split guest, office and critical networks", "A.8.22", "Guests can’t reach business systems."),
      q("Are harmful websites blocked?", "Turn on web filtering", "A.8.23", "Filtering works on and off site.")
    ], 1),
    t("i_develop", "Technology", "Building and changing systems", "change", "Development rules, test results, change records", "Fixing a flaw in design is far cheaper than fixing it after release. If you don’t build software, some of this may not apply.", [
      q("Is security built into how you design and write software?", "Write secure development rules", "A.8.25 A.8.26 A.8.27 A.8.28", "Rules cover needs, design and coding, and are followed."),
      q("Is software security tested, including outside developers’ work?", "Add security testing before release", "A.8.29 A.8.30", "Serious findings are fixed before release."),
      q("Are development, test and live systems separate, with test data protected?", "Separate environments and avoid real data in tests", "A.8.31 A.8.33", "Real personal data isn’t used, or is protected."),
      q("Are changes approved and tested, and are audits planned to avoid disruption?", "Use a change process and plan audit tests", "A.8.32 A.8.34", "Changes have approval, a test and a way back.")
    ], 1)
  ];
  typeof module < "u" ? module.exports = { NIST, ISO } : root.PACKS = { NIST, ISO };
})(this), (function(root) {
  const RAW = `
@accounts
A user account is any login a person or program uses. You need one list of all of them, not a separate idea in each person's head. | A spreadsheet with 31 rows: name, email login, accounting login, shared drive access, manager and start date. | Export the user list from Microsoft 365 or Google Workspace;Export or write down the users in your accounting, shop and other business software;Put them in one sheet and add who each login belongs to;Mark any login nobody recognizes and find out what it is;Name one person to keep the list current | The account list, or a screenshot of the user page with the date showing
When someone leaves, their logins should stop working that day. When they change jobs, access they no longer need should go. | Dana left on 12 March. HR emailed IT that morning, and her logins were turned off at 4 pm. | Ask HR for everyone who left in the past year and check that their logins are off;Turn off any that still work today;Add "turn off accounts" to the leaver checklist;Agree who tells IT, and how early | The leaver checklist for a recent leaver, or the ticket showing the date the account was turned off
A review means someone reads the whole list and asks "does this person still work here, and do they still need this?" | Every January, April, July and October, the office manager checks the list with each team lead and signs it. | Choose how often, such as every three months;Put it in the calendar of a named person;Send each manager their team's list to confirm;Fix what is wrong and write down the date | The reviewed list with a date, a name and any changes made
@access
People should reach only what their job uses. An estimator needs quotes. They probably don't need payroll. | Drawings for the defence contract are in one folder that only six named people can open. | List each job title;Beside each, write the folders and systems it needs;Look at who can open your most sensitive folder today;Remove anyone who doesn't need it;Repeat for the next folder | The job and access table, or a screenshot of the folder's permission page
An administrator can install software, change settings and see everything. The fewer there are, the smaller the damage if one is tricked. | Two people have administrator accounts. Both use a normal account for email. | Export the list of administrators from your email system, server and computers;Ask why each one needs it;Remove the ones who don't;Give the rest a second account used only for administrator work | The administrator list with a reason beside each name
@external
An outside system is anything you don't run yourself: cloud apps, a customer's portal, a home computer, a personal phone. | The list shows Microsoft 365, the customer's portal, Dropbox (not allowed) and two home laptops. | Ask each team what websites and apps they use for this work;Ask who works from home and on what device;Check invoices and card statements for software subscriptions;Write each one down with who uses it and why | The list of outside systems with the date it was last checked
Knowing what people use isn't enough. Someone has to decide what is allowed and stop the rest. | Staff may use Microsoft 365 and the customer's portal. Dropbox is blocked at the firewall. | Go through the list and mark each one allowed or not allowed;Write a one-page rule and send it to staff;Ask your IT person to block the ones that aren't allowed;Give people an approved way to do the same job | The approved list, the rule staff received, and a screenshot of the block
@public
One person should look at every post, photo and page before it goes public, to catch contract details. | The office manager checks every LinkedIn post. A photo was refused because a drawing was visible on a bench. | Name one person and a backup;Tell everyone who can post that they need approval first;Give the checker a short list: drawings, part numbers, screens, customer names;Keep the approvals in an email folder | An email or message approving a recent post
Things go online and get forgotten. Look through what is already public. | On 3 June we checked the website, LinkedIn and Facebook. We removed one shop photo. | List every public page you have, including old ones;Look at each page and photo for contract details;Remove anything that shouldn't be there;Write down the date and put the next check in the calendar | A note of what was checked, when, by whom and what was removed
@users
Each person signs in as themselves. If three people use "shop1", you can't tell who did what. | The shop computer has five accounts, one for each person who uses it. | Walk around and ask what login each shared computer uses;Look for names like admin, shop, office or reception;Create an account for each person;Turn off the shared one and tell everyone why | A screenshot of the user list showing individual names
Nothing with business information should open without a sign-in. | Every laptop asks for a password when it starts and after 10 minutes of not being used. | Restart each computer and see if it asks for a password;Check tablets, phones and shop machines too;Turn on sign-in and screen lock where it is missing | A photo or screenshot of the sign-in setting
@devices
You need to know which computers, phones and other equipment are used for this work. | The list shows 18 laptops, 4 desktops, 1 server and 6 phones, with serial numbers and who has each. | Walk around and write down every device;Ask people who work from home;Note the type, serial number and who uses it;Compare it with what your Wi-Fi or router shows as connected | The device list with the date it was last checked
A strange laptop shouldn't be able to join the network your files are on. | Visitors use "Guest" Wi-Fi, which can't see the file server. New laptops are added by IT. | Ask your IT person how a new device joins today;Change the main Wi-Fi password if many people know it;Set up a guest Wi-Fi that can't reach business systems;Have IT approve each new device | A screenshot of the guest Wi-Fi settings, or of the approved device list in the router
@mfa
After the password, people also use something else, such as an app on their phone. It is also called MFA or 2FA. | Everyone uses Microsoft Authenticator to open email. It is required, so nobody can skip it. | In Microsoft 365 or Google Workspace, open the security settings and look for multifactor or 2-step verification;Turn it on for one person and test it;Give staff a date and a short guide;Make it required for everyone;Check the report for anyone missed | A screenshot showing it is required, and the report of who has it set up
Remote access means reaching work systems from outside, such as a VPN or remote desktop. These and administrator logins are what attackers want most. | The VPN asks for a code every time. Both administrators use a security key. | List every way someone can connect from outside;List every administrator account;Turn on the second step for each one;Close any remote access that can't use it | Screenshots of the VPN and administrator sign-in settings
@media
"Media" is anything that holds information: hard drives, phones, USB sticks, copiers and paper. Deleting files isn't enough, because they can be recovered. | Old laptops are wiped with an approved tool. Dead drives go to a shredding company. | Find where old equipment is piled up;Lock it away until it is dealt with;Choose a wiping tool or a destruction company;Remember copiers, phones and backup drives | A destruction certificate, or a log line showing the wipe
Without a record, you can't show that an old drive was destroyed. | 14 May, Dell laptop, serial 7XK2, wiped by Sam, donated to a school. | Make a sheet with item, serial number, method, person and date;Add what you remember from the past year;Keep it where the old equipment is stored;Ask the disposal company for certificates | The disposal log and any certificates
@entrylist
Write down who is allowed in the rooms where these systems or papers are. | Server closet: Sam and Priya. Drawing office: the six people on the contract. | Walk the building and note each room with a server, contract papers or computers used for this work;Decide who needs to go in;Write the names beside each room;Get a manager to approve it | The list of rooms and names, with a date and approval
A list from two years ago won't match who works here now. | The list changed on 2 April, when Leo joined, and the date is at the top. | Compare the list with current staff;Remove people who left;Add this step to your joining and leaving checklists;Check the whole list every three months | The current list with its last change date
@entry
A locked door, key card or staffed desk keeps out people who aren't on the list. | The server closet is always locked. The drawing office locks itself behind you. | Try each door yourself at different times of day;Fix doors that are left open or don't lock;Decide who locks up at night;Consider a self-locking door or key card | A photo of the lock, or the access card settings
Visitors include cleaners, repair people and delivery drivers. Someone should be with them near these systems. | The copier technician signs in at the front and Sam stays with him. | Write a simple rule that visitors are never left alone in these areas;Tell all staff;Buy visitor badges;Don't forget regular visitors such as cleaners | The visitor rule and a filled-in page from the visitor log
A log tells you who was there when something goes missing. | A book at reception shows name, company, who they saw, time in and time out. | Put a sign-in book or tablet at the entrance;Ask for name, company, host and times;If you have key cards, find out how to export the log;Decide how long to keep it, such as one year | A page from the log, or a key card export
You should know who holds each key and card, and get them back. | Key 4 for the server closet is with Sam. Card 17 was returned by Dana on 12 March. | List every key and card you have given out;Ask people to show theirs;Record who has which;Change the lock or cancel the card if one is missing;Add key return to the leaver checklist | The key and card list
@boundary
A firewall is a device or service that decides what traffic can enter and leave your network. "Managed" means someone looks after it. | A Fortinet firewall installed by our IT company, which updates it monthly. | Ask your IT person or internet provider what sits between you and the internet;Find out who can change its settings and when it was last updated;If nobody looks after it, arrange for someone to;Change the default password | The firewall model and a screenshot of its update page, or the IT company's service agreement
A firewall can warn you about attacks, but only if someone reads the warnings. | Our IT company checks alerts every day and emails a monthly summary. | Find out where alerts go today;Name who reads them and how often;Agree what they do when one looks serious;Keep a short note of each check | A recent alert report, or an email from the IT company
Guests and public websites shouldn't share a network with your files. | Guest Wi-Fi is separate. Our website is hosted by another company. | Connect a phone to the guest Wi-Fi and see if it can find a printer or shared folder;Ask your IT person to separate them if it can;List anything the public can reach, such as a website or camera;Move those off the internal network | A simple network drawing and a screenshot of the guest Wi-Fi settings
@flaws
Updates fix weaknesses that attackers already know about. A time limit makes sure they get done. | Serious updates go on within 14 days. The monthly report shows 24 of 25 computers done. | Turn on automatic updates on every computer and phone;Set a time limit, such as 14 days for serious updates;Include servers, the firewall and shop machines;Have someone check once a month | An update report, or screenshots showing the last update date
When a company stops supporting software, new holes in it never get fixed. | One milling machine ran Windows 7, so it was taken off the network until it is replaced in June. | List the version of Windows or macOS on each computer;Look up whether each is still supported;Check old business and machine software too;Replace it, or take it off the network with a date to replace it | The list of versions with support end dates and your plan
@malware
Malware is harmful software, such as viruses and ransomware. Every computer needs protection against it. | Microsoft Defender runs on all 23 computers and the server. | Compare your device list with the anti-malware list;Turn on the built-in protection where it is missing;Make sure staff can't turn it off | The console or report showing every device covered
New threats appear daily, so the protection needs to keep itself current. | Defender updates several times a day. The last update was this morning. | Open the anti-malware program on a few computers;Look at the date of the last update;Turn on automatic updates;Find out why any computer is behind | A screenshot of the last update date
Live checking looks at a file when you open it. A scheduled scan looks through everything. You need both. | Live checking is always on, with a full scan every Friday at noon. | Open the settings and find real-time or live protection;Turn it on;Set a weekly full scan at a time computers are on;Check next week that it ran | A screenshot of both settings and the last scan result
@n_oc
What would stop you from working or getting paid if it broke? | We need the machine shop, email, accounting and the customer's order portal. | Ask each manager what would stop their team within a day;Combine the answers into a list of five to ten things;Ask the owner or a senior leader to agree the order | The list, with the date leaders agreed it
These are the rules others can hold you to, such as privacy law and security terms in customer contracts. | Privacy law for customer information, two customers that need incident notice in 72 hours, and our cyber insurance terms. | Search your biggest contracts for security, privacy, confidential and breach;Read the conditions in your cyber insurance;Ask a lawyer or adviser which privacy laws apply;Put it in a sheet with an owner beside each | The list of duties with owners
@n_rm
This is called risk appetite or tolerance. It is a leader's decision about what the company will live with. | We accept a day without email. We don't accept losing customer drawings. | Ask leaders for examples of losses they could and couldn't live with;Turn these into two or three sentences;Say who can accept a risk, such as the owner for anything serious;Get it approved | The approved statement or meeting notes
Cyber problems cost money and stop work, so they belong in the same talk as other business risks. | Ransomware is number 2 on our business risk list, after losing our main customer. | Find where leaders already talk about risk;Add cyber security to that agenda;Bring your top three cyber risks in plain words | Meeting notes or the business risk list
@n_rr
One leader needs to be the person who answers when something goes wrong. It doesn't have to be a technical person. | The operations director answers for security. Our IT company does the technical work. | Pick a leader who can approve money and change;Write the duty into their job description;Tell all staff who it is | The job description or the announcement
People can't do a duty they don't know about. That includes your IT company. | Our IT company handles updates and backups. The office manager handles leavers. Everyone reports odd emails. | List the regular security tasks, such as updates, backups, accounts and training;Put one name beside each;Check that your IT company agrees with its part, in writing | A table of tasks and names, and the IT company's agreement
@n_po
A policy says what your company expects. It can be two pages. | "Information security policy", approved by the owner on 5 May and read by all 25 staff. | Get the template on this page and fill it in;Ask a senior leader to read and sign it;Send it to everyone and ask them to confirm they read it;Save the confirmations | The signed policy and the list of people who read it
Companies change, so the policy needs a regular check. | Last reviewed 5 May. The next review is in the owner's calendar. | Look for the date on the policy;Read it and mark what is no longer true;Update it, get it approved and set the next date | The version history or review date on the policy
@n_ov
Leaders should look at results, not only approve spending. | Every six months we look at incidents, late updates and training, and decide what to change. | Choose three to five numbers, such as late updates and training completed;Book a one-hour meeting twice a year;Write down what was decided | Notes from the last meeting
@n_sc
Any company that can reach your systems or holds your information can cause you a problem. | High: our IT company and payroll provider. Low: the office supply company. | Ask accounting for a list of everyone you pay;Mark those with access to your systems or information;Rank each high, medium or low by the harm they could cause | The supplier list with rankings
If it isn't in the contract, a supplier may not have to tell you about a breach. | Our payroll contract says they must tell us within 48 hours and return our data at the end. | Pull the contracts for suppliers ranked high;Look for terms on protection, breach notice, subcontractors and data return;Ask for missing ones at renewal, or by a short added agreement | The page of the contract with these terms
A check can be ten questions and a look at their security certificate. | We asked our payroll provider for its SOC 2 report and read it in March. | Send the questions in the supplier template;Ask for a security report or certificate if they have one;Write down concerns and what you decided;Repeat each year for the important ones | The answers, report and your notes
@n_am
You can't protect what you've forgotten about. List hardware, software and online services. | 24 computers, 1 server, 14 programs and 9 online services, each with an owner. | Start with your device list;Export installed programs from your IT tool, or write them down;Check invoices for online services;Name an owner for each | The list with the date it was last checked
Follow your important information from the moment it arrives to the moment it is deleted. | Customer orders arrive by email, are saved in SharePoint and copied to the accounting system. | Pick one kind of information, such as customer records;Ask who receives it, where they save it and who they send it to;Draw boxes and arrows on one page;Repeat for the next kind | The drawing or table
If everything went down, what would you bring back first? | Marked critical: file server, accounting and email. | Go through the list and ask what stops work within a day;Mark those as critical;Check with managers | The list with critical items marked
@n_ra
A risk assessment asks what could go wrong, how likely it is and how bad it would be. | "Someone tricks accounting into paying a fake invoice." Likelihood 4, impact 3, score 12. | Get the risk template on this page;Sit with three or four people for 90 minutes;Write ten things that could go wrong;Score each from 1 to 5 for likelihood and impact;Sort by score | The risk list with a date within the past year
A vulnerability scan is a tool that looks for missing updates and weak settings. | Our IT company scans every month and sends a list of what to fix. | Ask your IT company if it scans and how often;If not, ask for a monthly scan of computers and anything facing the internet;Have someone read the results and fix the serious ones | The last scan report and what was fixed
A risk list is only useful when somebody does something about it. | Fake invoices: accounting lead will call to confirm any new bank details, starting 1 June. | Take your top five risks;Decide whether to fix, share, avoid or accept each;Write a name and a date beside it;Have a leader approve any you accept | The risk list with owners, decisions and dates
@n_im
When a test or mistake shows you a weakness, write down what will change. | A backup test took two days, so we bought a faster drive. | Start a simple action list;Add findings from tests, audits and incidents;Give each an owner and a date;Look at it monthly | The action list with some items closed
@n_aa
Each login should belong to one person or one program, and be turned off when no longer used. | 25 staff logins and 3 for programs, such as the backup. All are on the list. | Export the user list from each system;Match each login to a person or program;Turn off the ones you can't match;Replace shared logins | The matched account list
A password alone can be stolen. A second step, such as an app on a phone, stops most of those attacks. | Required for email, VPN, accounting and all administrator logins. | List your important systems;Turn it on for administrators first, then email, then the rest;Make it required;Check who hasn't set it up | A screenshot showing it is required
Access should match the job, and someone should check it from time to time. | Managers confirm their team's access every six months. In June we removed four. | Write what each job needs;Send each manager a list of what their team can reach;Remove what isn't needed;Record the date | The last review with the changes made
Someone who can touch a server can damage or steal it. | The server closet is locked, and two people have a key. | List rooms with servers or network equipment;Lock them;Write down who can enter;Log visitors | The entry list and a photo of the lock
@n_at
Training can be a 20 minute video and a short quiz. What matters is that everyone does it. | All 25 staff finished phishing training in February. New staff do it in their first month. | Choose a short course, or run a session yourself;Cover fake emails, passwords and how to report;Record who finished;Chase those who didn't | The list of names and completion dates
Some jobs attract attackers, so those people need to know more. | Accounting had a session on fake invoices. Administrators had one on safe remote access. | List who handles money, administrator accounts or sensitive information;Pick one topic for each group;Hold a short session and record it | The session topic and attendance
@n_ds
Encryption scrambles information so it is useless to anyone without the key. | BitLocker is on for every laptop. Our website and email use encrypted connections. | On Windows look for BitLocker, on Mac look for FileVault;Turn it on for every laptop first;Check servers, backups and phones;Send sensitive files through a secure link, not as a plain attachment | A report or screenshot showing encryption is on
A backup you've never restored might not work. One copy should be out of reach of an attacker. | Nightly backups go to the cloud, with a weekly copy offline. We restored a folder in April in 40 minutes. | Find out what is backed up, where and how often;Make sure one copy is offline or can't be changed;Restore one folder and time it;Put a test in the calendar every six months | The backup report and notes from the last restore test
@n_ps
Every new computer should be set up the same safe way, with factory passwords changed. | A one-page checklist: encryption, updates, anti-malware, screen lock and no administrator rights. | Write down what you do for a new computer today;Add the settings above;Check a few existing computers against it;Change default passwords on routers, printers and cameras | The checklist, filled in for a recent computer
Old and un-updated software is the easiest way in. | Serious updates within 14 days. Two old programs were removed in May. | Turn on automatic updates;Set a time limit for serious ones;List software that no longer gets updates;Remove or replace it | The update report
Logs are a record of what happened on a system. Blocking unknown software stops many attacks before they start. | Microsoft 365 keeps sign-in logs. Staff can't install programs without IT. | Check that logging is on for email, servers and the firewall;Remove administrator rights from everyday accounts so people can't install software;Ask IT to allow only approved programs if possible | Screenshots of the log and software settings
@n_ir
If one computer is infected, separate networks stop the problem from spreading to everything. | Guest Wi-Fi, office computers and shop machines are on three separate networks. | Draw your network on one page;Ask what a guest or an infected computer could reach;Have IT separate guests first, then critical systems | The network drawing
Think about losing power, internet or one important machine. | Battery backup on the server and a phone hotspot for internet. | Ask what happens if power or internet is out for a day;List equipment with no spare;Decide what is worth buying and what you will live with | The plan, and the date you last tested it
@n_cm
Someone or something should notice odd activity, such as a sign-in from another country. | Microsoft 365 emails our IT company when a sign-in looks risky. | Find the alert settings in your email system, anti-malware and firewall;Turn on alerts for risky sign-ins and infections;Send them to a person, not an unread inbox;Test one | A recent alert and what was done about it
Your IT company and other outside people may have powerful access. You should be able to see what they did. | The IT company connects through a tool that records every session. We look at it monthly. | List outside people who can connect;Ask how their access is recorded;Turn it off between jobs if you can;Look at the record once a month | The session record and your review note
@n_ae
An alert says something might be wrong. Someone has to look and decide. | Alert: sign-in from Brazil. Checked with Leo, who was on holiday. Closed. | Name who looks at alerts and a backup;Set how fast, such as four hours for serious ones;Write a short note for each | A few alerts with notes
An event is anything unusual. An incident is one that causes harm, or could. People need to know which is which. | An incident is any lost device, infected computer, stolen password or wrong person seeing customer data. | Write four or five examples that fit your company;Say who decides;Add it to the incident plan | The page of the plan with the definition
@n_ma
This is a short plan for the first hours of an attack. Who decides? Who do you call? | A three page plan with phone numbers for the owner, IT company, insurer and lawyer, printed and in the office safe. | Get the incident template on this page;Fill in names and phone numbers;Ask your insurer who you must call first;Print a copy, because your computers may be down | The plan with its date
Practice means sitting together and talking through a made-up attack. | In March we spent an hour on "all files are locked and there is a ransom note". We found we had no phone number for the insurer. | Pick a believable story;Invite the people named in the plan;Ask "what do we do now?" at each step;Write down what didn't work and fix it | Notes from the exercise with the date
@n_an
After you stop an attack, find out how it got in. Keep the evidence before you wipe anything. | A stolen password from a fake email. We kept the email, the sign-in logs and photos of the screen. | Add "what caused it?" and "what did we keep?" to your incident form;Tell staff not to wipe or restart a machine until told;Know who can help investigate | An incident record showing the cause and what was kept
@n_co
Some people must be told, and some have a deadline. Work this out before you need it. | Privacy Commissioner, affected customers, our insurer within 24 hours, and one customer within 72 hours. | List customers, regulators, insurer, bank and police;Find the deadline for each in the contract or law;Write who makes the call;Ask a lawyer to check it | The notification list
@n_mi
Contain means stop it from spreading. Attacks often happen at night or on weekends. | Our IT company answers day and night and can cut off any computer from its office. | Write how to disconnect a computer and turn off an account;Ask your IT company what happens at 2 am on a Sunday;Get an after-hours number | The steps, and the after-hours agreement
@n_rp
After an attack, you can't restore everything at once. Decide the order now. | 1. Sign-in system. 2. File server. 3. Accounting, within two days. 4. Everything else. | Take your list of critical systems;Put them in order, noting what depends on what;Set a target time for each;Name who does the work | The restore order with target times
Attackers sometimes hide in backups. Restoring one could bring them back. | We scan each backup on a separate computer before we restore it. | Ask your IT company how it checks a backup;Add the check to the plan;Try it during your next restore test | The step in the plan and the test note
@n_rc
During recovery, people will ask what is going on. One person should answer. | The operations director sends an update at 9 am and 4 pm. We have a draft email for customers. | Name the person and a backup;Write a short draft for staff and one for customers;Decide how you will send it if email is down | The draft messages and the name in the plan
@i_context
Outside issues are things like laws, customers and new threats. Inside issues are things like staff skills, old systems and budget. | Outside: customers ask for ISO 27001. Inside: only one person understands our server. | Hold a 45 minute talk with two or three leaders;Ask "what outside the company affects our security?" and then "what inside?";Write five to eight of each;Say how each one affects security | A one-page list with a date
Interested parties are people or groups who expect something from your security. | Customers want their data protected. Staff want privacy. The bank wants fraud prevented. | List customers, staff, owners, regulators, insurers and key suppliers;Write what each expects;Mark the ones that are legal or contract duties;Decide which ones this system will address | The table of parties and their needs
The scope says which parts of the company the certificate will cover. An auditor reads this first. | "Design and support of our online booking service, by the Winnipeg office, using Microsoft Azure." | Fill in this tool's Details page, which drafts a scope for you;Check it covers what customers ask about;List anything left out, and why;Have a leader approve it | The approved scope statement
@i_lead
Leaders show support by giving time, money and attention, not only by signing. | The CEO opens the yearly security meeting and approved $30,000 for it. | Book 30 minutes with leaders and explain why you're doing this;Ask them to approve a budget and a person;Put security on the agenda every three months;Keep the notes | Meeting notes and the approved budget
This is the main security policy, often called the information security policy. If you already have a security plan or policy that management approved, you may be able to use it. | "Information security policy", two pages, signed by the CEO on 5 May and shared with all staff. | Look for something you already have, such as an information security plan or a staff handbook section;Check that it says what you protect, your goals, who is responsible, and that you will meet your duties and keep improving;If something is missing, add it. If you have nothing, use the template on this page;Ask a senior leader to approve it, and keep the signature or email;Share it with staff | The policy showing the approver's name and date, plus the message that shared it
Security roles are jobs or duties, not always job titles. In a small company, one person may hold several. | Information security manager: Priya. Risk owner for finance: Tom. Incident lead: Sam. Internal auditor: an outside consultant. | Start with these roles: a leader who answers for security, an information security manager who runs it, risk owners, an incident lead, an IT or system administrator, a privacy lead and an internal auditor;Larger companies may add a security analyst, a governance and risk manager or a security architect;Write a name beside each, and what they must do;Check that the internal auditor doesn't check their own work;Tell those people and the rest of the staff | The role table, job descriptions or an organization chart
@i_risk
You need written rules for how you assess risk, so results can be compared from year to year. | Likelihood 1 to 5 times impact 1 to 5. Anything 12 or more needs action. | Get the risk template on this page;Agree what each score from 1 to 5 means, with examples in dollars or days;Set the score that needs action;Say who can accept a risk | The approved risk method
Now use the method. The result is called a risk register. | 22 risks, each with a score, an owner and a date. | List your important information and systems;For each, ask what could go wrong with its secrecy, accuracy or availability;Score each risk with what you do today;Name an owner for each | The risk register with a date within the past year
Treatment means what you will do about each risk: reduce it, avoid it, share it or accept it. | Lost laptops: encrypt all by 30 June. Owner: Sam. | Take every risk above your limit;Choose what to do and which control helps;Add an owner and a date;Have each risk owner approve the plan and what remains | The treatment plan with approvals
This document is called the Statement of Applicability. It goes through all 93 controls and says whether you use each one, and why. | "A.7.4: applies, we have an office. In place: alarm and cameras." | Answer the questions in GRC Workbench for A.5 to A.8;Mark what doesn't apply, with a reason;Export the Excel report, which lists every control and its status;Add why each control is included, then have it approved | The statement, with a version and approval
@i_plan
A goal you can measure tells you whether things are getting better. | Everyone trained by 30 June. Serious updates installed within 14 days, 95% of the time. | Choose three to five goals linked to your biggest risks;Give each a number, an owner and a date;Decide how you will measure it;Check progress every three months | The goals with the latest results
When you change how security is run, think it through first. | Moving to a new IT company: we listed the risks and the handover steps before signing. | List big changes coming this year;For each, write the reason, the risks, who does what and when;Get approval before you start | A change plan or meeting note
@i_support
Work stalls when nobody has time or money for it. | Priya has two days a week for security, and there is a budget for audits. | List the work for the next year;Estimate hours and cost;Agree it with leaders;Check whether late tasks are caused by lack of time | The approved budget and time
Competent means they can do the job because of training, education or experience. | Priya is an ISO 27001 lead implementer. Sam is taking a firewall course in May. | List each security role;Write the skills it needs;Compare them with the person's training and experience;Plan training for the gaps | Certificates, résumés or training records
Staff don't need to recite the policy. They should know it exists, what it asks of them and why it matters. | Any staff member can say how to report a strange email. | Talk about it at a staff meeting;Explain what they must do and what happens if rules are ignored;Ask a few people a week later what they remember | Meeting attendance or signed confirmations
Decide who talks to whom about security, inside and outside the company. | Incidents: the CEO tells customers within 48 hours, by email. | Make a small table: what, who sends it, who gets it, when and how;Include incidents, policy changes and customer questions;Share it with those people | The communication table
People should find the current version of a document and nothing else. | Policies are in one SharePoint folder. Only Priya can edit. Each shows a version and date. | Choose one place for all security documents;Add an owner, version and approval date to each;Remove old copies or mark them old;Limit who can edit | The document list and a screenshot of the folder
@i_operate
Your plans say what you'll do. This asks whether it was really done. | The yearly plan shows backup tests in April and October, with a record for each. | List every regular security task and how often it happens;Put them in a calendar with owners;Keep a record each time;Include tasks done by outside companies | The calendar and a few records
@i_check
Choose a few numbers that tell you if security works. | Monthly: late updates, failed backups, untrained staff and incidents. | Pick four or five measures you can get easily;Say who collects them and how often;Set what counts as good;Talk about the results in a meeting | The latest results
An internal audit is a friendly check before the real one. The auditor can't check their own work. | A consultant checked us in September and found six things to fix. | Choose someone who doesn't run the system: a colleague from another team, or a consultant;Plan what will be checked and when;Compare what you do with the standard and your own rules;Write down findings and assign fixes | The audit plan and report
This is a formal meeting where leaders look at the whole security system. | 15 October, 90 minutes, with the CEO and managers. Four decisions were recorded. | Make an agenda: past actions, changes, audit results, incidents, goals, risks and feedback;Invite the top leaders;Record decisions, owners and dates | The meeting notes
@i_improve
When something goes wrong, fix it, find out why and check that it stays fixed. | Two leavers still had logins. Cause: HR didn't tell IT. Fix: an automatic ticket. Checked in 60 days. | Start the log from the template on this page;Add audit findings, incidents and missed tasks;Ask "why?" until you reach the real cause;Check later that the fix worked | The log with some closed items
Improvement can be small, but you should be able to show it. | Phishing test clicks fell from 22% to 6% in a year. | Look at last year's numbers beside this year's;List what you changed and the result;Pick one more thing to improve | A short list of improvements with results
@i_policy
You need the main policy plus shorter ones for certain topics. | Main policy, plus access, acceptable use, suppliers, incidents and backups. | List the topics you need, based on your risks;Use this tool's templates for each;Get them approved and share them;Set a yearly review | The policy list with owners and dates
If one person can ask for, approve and pay for something, nobody will notice a mistake or a theft. | Tom requests payments. The owner approves them. | List risky tasks, such as payments, new accounts and code releases;See who does each step;Split steps between two people;If you're too small, have someone review afterward | The role table and an example with two names
Managers set the example and notice problems first. | Each manager confirms their team's training and access every six months. | Write down what you expect of managers;Tell them in a meeting;Ask them to confirm their team follows the rules | Manager confirmations
There are two checks here: an outside view of the whole system, and regular checks that teams follow the rules. | A consultant reviews us yearly. Managers check desks and access every three months. | Plan one independent review a year;Make a short checklist for team checks;Record findings and fix them | The review report and a filled-in checklist
@i_intel
In an emergency, you don't want to be searching for a phone number. Security groups help you hear about threats early. | Local police, the Privacy Commissioner and the Canadian Centre for Cyber Security alerts. | List the police, privacy regulator, insurer and internet provider;Join one free security mailing list or group;Name who keeps the list | The contact list and a recent group email
This is called threat intelligence. It means reading warnings and asking "does this affect us?" | An alert about our firewall model came out on Tuesday. We updated it on Wednesday. | Subscribe to alerts from your national cyber centre and main software suppliers;Name who reads them;Write down what you did about any that matter | An alert and the action taken
It is cheaper to add security at the start of a project than at the end. | Our new website project had a security check before we chose the supplier. | Write five questions: what information, who can see it, which supplier, what could go wrong, what the law asks;Add them to your project form;Ask them before money is approved | A project form with the questions answered
@i_assets
List what you have and who looks after it. Include information, not only equipment. | Customer database, owner: sales manager. Server, owner: Sam. | List equipment, software, online services and important information;Name an owner for each;Set a date to check it again | The asset list
People need to know what is allowed, and to give things back when they leave. | Staff signed the acceptable use rules. Dana returned a laptop, phone and key on her last day. | Write one page on what is and isn't allowed with company equipment;Ask staff to sign it;Add returns to the leaver checklist | Signed rules and a completed return list
Sorting information by how sensitive it is tells people how careful to be. This is called classification. | Three levels: public, internal and restricted. Restricted files have it in the footer. | Choose three simple levels;Write one example for each;Decide how to mark files, email and paper;Show staff | The levels page and a marked document
Information often leaks when it is being sent. | Restricted files go by a secure link that expires, never as an attachment. | List how people send information today, including chat and paper;Set a rule for each level;Give staff an easy, safe way to send files | The rules and a screenshot of the tool
@i_access
Before giving anyone access, decide the rules. | Access is given by job. The system owner approves anything extra. | Write a simple rule: people get what their job needs;List who approves access to each system;Tell managers | The access rules
Every person has their own identity from the day they join to the day they leave. | One login per person. Programs have their own, with a named owner. | List all logins, including shared ones and programs;Match each to an owner;Remove or replace the rest | The matched account list
Secrets are passwords, keys and codes. They shouldn't be on sticky notes or in email. | Everyone uses a password manager. New passwords are sent by a one-time link. | Choose a password manager;Set a minimum length, such as 14 characters;Stop sending passwords by email or chat;Change any that were shared | The password rule and a screenshot of the tool
Someone approves access, someone checks it later, and it is removed when no longer needed. | Reviewed in June: 118 permissions checked, 9 removed. | List who can reach each important system;Ask the owner to confirm each name;Remove what isn't needed;Repeat every three to six months | The last review with changes
@i_supplier
Look at what each supplier could do to you, and who they rely on. | Our software host uses Amazon. We checked both. | List suppliers with access to your information or systems;Rank them high, medium or low;Send questions to the high ones;Ask which other companies they use | The ranked list and answers
Put your expectations in writing before you share information. | The contract says 48 hours for incident notice, and data deleted at the end. | Make a list of terms you always want;Check your most important contracts;Ask for missing terms at renewal | The contract pages with these terms
Suppliers change, so one check at the start isn't enough. | We meet our IT company every three months and review its report. | Put a yearly review in the calendar for each important supplier;Ask what changed and whether they had incidents;Record problems and follow up | The last review note
With cloud services, the provider protects some things and you protect others. | Microsoft protects its buildings. We decide who can sign in and share files. | List your cloud services;For each, write what they protect and what you protect;Check your own settings;Find out how to get your data out if you leave | The cloud list with who does what
@i_incident
An incident plan says who does what when something goes wrong. | A four page plan with roles, phone numbers and steps, printed in two places. | Fill in the incident template on this page;Name an incident lead and a backup;Add phone numbers;Practise once a year | The plan and practice notes
Staff often see the first sign. Make reporting easy and safe. | One address, security@, and a phone number on a poster. Nobody is blamed for an honest report. | Choose one email address or phone number;Tell everyone;Thank people who report;Test whether staff know it | The notice to staff and a recent report
Use the same steps each time: look, decide how serious it is, act and write it down. | Level 2: one infected laptop. Disconnected in 20 minutes, cleaned and closed the same day. | Set three levels of seriousness with examples;Write what happens at each level;Record every incident on the same form | Two or three incident records
Every incident can teach you something, and you may need proof later. | We kept the fake email and logs, and changed how we confirm bank details. | Hold a short talk within two weeks of an incident;Write what you'll change;Keep logs, emails and photos in a locked folder with dates | The lessons note and the evidence folder
@i_continuity
In a crisis, people take shortcuts. Think now about how you'll stay secure. | If the office is closed, staff work from company laptops, not personal ones. | List the workarounds people would use in an emergency;Mark the unsafe ones;Decide on a safe option for each;Add it to your emergency plan | The section in your emergency plan
Ask how long the business can be without each system, then prove you can beat that time. | Accounting must be back in one day. The April test took five hours. | Ask managers how long they could manage without each system;Compare it with your last restore test;Fix the ones that take too long | The target times and test results
@i_legal
Someone should know which laws and contract terms apply to your information. | Privacy law, health rules for one client, and four contracts with security terms. | List where you do business and what information you hold;Ask a lawyer or adviser which laws apply;Search contracts for security and privacy terms;Name an owner for the list | The register of duties
Using unlicensed software or copying other people's material can lead to claims against you. | 25 Office licences for 25 staff. Images on our website were bought. | Compare installed software with licences;Remove what you haven't paid for;Check where website images and text came from | Licence records
Records must be kept long enough, and protected from loss or changes. | Tax records are kept seven years in a read-only folder. | List the types of records you keep;Find the required time for each;Set who can change them;Set a date for deleting them | The retention table
Personal information is anything about a person who can be identified, such as names, emails and health details. | We hold staff files and customer contacts. Only HR opens staff files. | List the personal information you hold, about whom and why;Write where it is and who sees it;Delete what you don't need;Check which privacy law applies;Name a privacy lead | The personal information list and privacy notice
If only one person knows how to do a task, you have a problem when they're away. | Backup, new user and server restart steps are written down. | List IT tasks that only one person knows;Have them write the steps, with pictures;Ask someone else to follow them | One or two written procedures
@i_people
A check before hiring lowers the risk of giving access to the wrong person. | References and identity for all. A criminal record check for finance staff, with consent. | Decide which checks fit each type of job;Ask HR or a lawyer what the law allows;Do them before the first day;Record that they were done, not the private details | The check policy and a completed record
Staff should agree in writing to protect information. | Every contract has a confidentiality section. Contractors sign a separate agreement. | Look at your standard employment contract;Add security duties and confidentiality;Ask existing staff and contractors to sign if it is missing | A signed example, with private details hidden
Training should match what each person does. | Everyone does a yearly course. Developers learn safe coding. | Choose a yearly course for all;Add topics for finance, IT and developers;Record who finished;Send short reminders during the year | The training record
Staff should know what happens if rules are broken, and what they must still keep secret after leaving. | HR has a three step process. Leavers get a letter reminding them about confidentiality. | Ask HR to write or confirm the process;Tell staff about it;Add a reminder to the leaver letter | The process and a leaver letter
@i_remote
Home, cafés and airports are less safe than the office. | Use company laptops and the VPN, lock the screen and don't take calls about clients in public. | Write one page of remote work rules;Cover Wi-Fi, family members, paper and screens;Ask remote staff to confirm they read it | The rules and confirmations
You should be able to protect, find and wipe a laptop or phone, even when it's away. | All laptops and phones are in Microsoft Intune, encrypted and set for remote wipe. | List all laptops and phones, including personal ones used for work;Turn on encryption and screen lock;Set up a management tool with remote wipe;Test it on one device | The device report from the tool
@i_building
Decide which rooms need more protection, and control who enters. | Reception is open. The office needs a card. The server room needs a card and a code. | Draw your floor plan and mark public, staff and restricted areas;Check how each door is controlled;Log visitors | The marked floor plan and entry log
Would anyone notice if someone broke in at night? | Alarm on all outside doors and cameras at the entrances, checked monthly. | Walk around and look for weak doors and windows;Check alarms and cameras work;Tell people about cameras, as the law requires;Fix what you find | The alarm contract or test record
Fire, water, heat and storms can destroy equipment too. | Smoke detectors tested yearly. The server is off the floor. | Look above and around equipment for pipes and heat;Check fire detectors and extinguishers;Move equipment that is at risk | The inspection record
Papers on desks and unlocked screens are easy to read or photograph. | Screens lock after 5 minutes. A Friday check found one paper left out. | Write a short rule: lock your screen, clear your desk;Set screens to lock by themselves;Set extra rules for restricted rooms, such as no photos;Walk around once a month | The rule and a check record
@i_equipment
Put equipment where it won't be knocked, soaked, overheated or unplugged. | The server is in a cool locked room, with battery backup and labelled cables. | Look at where important equipment is;Check for heat, water and loose cables;Add battery backup for critical equipment | Photos and the battery test date
Equipment that isn't looked after fails at the worst time. | The air conditioner and battery were serviced in May. | List equipment that needs service;Find the maker's schedule;Put dates in a calendar;Keep the service records | The maintenance log
Anything that holds information needs care until it is wiped or destroyed. | USB sticks are blocked. Old drives are shredded with a certificate. | Decide if USB sticks are allowed;Lock away old drives and papers;Wipe or destroy them before they leave;Record each one | The disposal log and certificates
@i_signin
Administrators can change anything. Special tools can get around normal controls. | Three administrators, reviewed every three months. They use separate accounts. | List all administrators on each system;Remove those who don't need it;Give separate accounts for administrator work;Limit special tools to those people | The administrator list and last review
Not everyone should open every file or change your software's code. | Only four developers can change the code. Salary files are limited to HR. | List your most sensitive folders and any code;Check who can open and who can change them;Remove those who don't need it | A permissions screenshot
Strong sign-in means a good password plus a second step. | An app code is needed for email, VPN and administrator logins. | List important systems;Turn on the second step for each;Set lockout after several wrong tries;Make it required | Screenshots of the sign-in settings
@i_harden
Every computer and server should have protection against harmful software. | Defender on all 40 devices, with alerts going to Sam. | Compare your device list with the protection list;Fix those missing;Send alerts to a person;Remind staff not to open strange files | The coverage report
Weaknesses are found all the time. You need to find yours before someone else does. | Monthly scan. Serious ones are fixed in 14 days. Two are late, with reasons. | Arrange a monthly scan;Set time limits by seriousness;Fix or record a reason;Check the numbers monthly | The last scan and the fix list
A standard setup means every system starts safe, and nobody adds software without a check. | New laptops follow a 12 step list. IT approves new software. | Write a setup checklist for laptops, servers and network equipment;Compare a few with it;Set who approves new software;Remove installation rights from normal users | A completed checklist and a software request
Systems slow down or stop when storage or power runs out. | An alert is sent when a disk is 80% full. | Check free space on servers and cloud storage;Turn on alerts;Look at growth twice a year | The alert setting or a usage report
@i_data
Keep information only as long as you need it. Hide parts people don't need to see. | Old customer files are deleted after seven years. Support staff see only the last four digits of a card. | Decide how long to keep each kind of information;Set automatic deletion where you can;Find screens that show more than needed and hide fields | The deletion setting and a record
Look at the ways information could leave: email, USB, printing and uploads. | Email with many customer records is stopped for a check. | List the ways information can leave;Block the ones nobody needs;Turn on warnings in Microsoft 365 or Google Workspace;Decide who looks at them | The settings and a recent alert
Backups are your way back after ransomware or a mistake. Key systems may also need a spare. | Nightly backups, one copy offline. The last restore test passed in April. | Check what is backed up;Keep one copy offline;Restore something and time it;List systems with no spare and decide if that is acceptable | The backup report and test note
Encryption only works if the keys are looked after. | Laptops use BitLocker. Recovery keys are stored where only two people can reach them. | List where you use encryption, and where you should;Write who holds the keys;Store them safely, apart from the data;Plan what to do if one is lost | The encryption rules and key list
@i_monitor
Logs show who did what, and when. If clocks don't match, the story won't make sense. | Email, server and firewall logs are kept for a year. All clocks use the same time service. | List systems that matter;Turn on logs and set how long to keep them;Stop administrators from deleting their own logs;Set all systems to the same time source | The log settings
Someone needs to look for strange behaviour and act on it. | Our IT company watches day and night. In May it blocked two sign-ins. | Decide what is unusual, such as night sign-ins or big downloads;Turn on alerts for these;Name who responds;Record what was done | Recent alerts with notes
@i_network
Someone should look after the network, know its layout and control changes. | A network drawing from March. Only the IT company changes the firewall, with a ticket. | Draw the network;List who can change it;Change default passwords;Check what your internet and network providers promise on security | The drawing and a recent change ticket
Splitting the network stops a problem in one part from reaching the rest. | Guests, staff and servers are on separate networks. | Ask what a guest can reach;Separate guests first;Then separate servers and anything critical;Test it | The drawing and a test result
Blocking known bad websites stops many attacks. | A filter blocks harmful sites on all laptops, even at home. | Ask your IT company about web filtering or protected DNS;Turn on the harmful site categories;Give staff a way to ask for a site to be opened | A screenshot of the filter
@i_develop
If you write software or have it written, plan security from the start. If you only buy ready-made software, this may not apply. | Developers use a checklist, and every change is read by a second person. | Write what security each project needs before design starts;Choose coding rules for your language, such as the OWASP guides;Have a second person read each change;Keep outside code libraries updated | The rules and a reviewed change
Test for weaknesses before release, including work done by outside developers. | An automatic scan runs on each change. An outside tester checks us yearly. | Add a scanning tool to your build;Arrange a yearly test for anything on the internet;Put security testing in outside developers' contracts;Fix serious findings before release | A test report and what was fixed
Testing on live systems, or with real customer data, causes accidents and leaks. | Three separate environments. Test data is made up. | List where you develop, test and run;Separate them if they're mixed;Replace real data with made-up data;Limit who can reach the live system | A drawing or list of environments
A change can break things. So can an audit test on a live system. | Change 114: approved by Tom, tested Tuesday, live Wednesday, with a way to undo it. | Make a short change form: what, why, risk, test, approval and how to undo;Use it for every live change;Agree the time and limits of any audit test first | Recent change records
`, TEACH = {};
  let id = null;
  for (const line of RAW.split(`
`)) {
    if (!line.trim()) continue;
    if (line[0] === "@") {
      id = line.slice(1).trim(), TEACH[id] = [];
      continue;
    }
    const [mean, eg, steps, proof] = line.replace(/'/g, "’").split(" | ").map((x) => x.trim());
    TEACH[id].push({ mean, eg, steps: steps.split(";").map((x) => x.trim()), proof });
  }
  typeof module < "u" ? module.exports = { TEACH } : root.TEACH = TEACH;
})(this), (function(root) {
  const D = {
    name: {
      why: "It goes on your reports and policies, and shows which company the answers are about.",
      how: [
        "Use the legal name on your business registration or invoices.",
        "If only one branch or division is taking part, add it after the name."
      ],
      eg: "Prairie Rotor Ltd."
    },
    people: {
      why: "The size of the company affects how much process you need. Ten people can agree something in a meeting. Two hundred can’t.",
      how: [
        "Count everyone who works for you, full time and part time.",
        "Include contractors who use your email or computers.",
        "Payroll or HR can give you the number. A close estimate is fine."
      ],
      eg: "25"
    },
    lead: {
      why: "One person needs to keep this moving and answer questions. An assessor will ask who it is.",
      how: [
        "Choose someone who can ask other teams for information and has time each week.",
        "They don’t need to be technical. An office or operations manager is often a good choice.",
        "If your IT company does the work, still name someone inside your company."
      ],
      eg: "Priya Nair, operations manager"
    },
    date: {
      why: "A date lets GRC Workbench count the days left and helps you plan the work.",
      how: [
        "Check whether a customer or contract gives a deadline, and use a date before it.",
        "If there is no deadline, choose a date you can defend. You can change it later."
      ],
      eg: "30 September 2027",
      iso: [
        "Check whether a customer or contract gives a deadline.",
        "Work back from it. Before a certificate, you need time to run the system, do an internal audit, hold a management review and book the auditor.",
        "Ask a certification body how far ahead it books. If you are starting from nothing, months is more realistic than weeks."
      ]
    },
    info: {
      why: "Everything else depends on this. You can only decide which computers, people and rooms matter once you know what you are protecting.",
      how: [
        "Think about one normal order or customer, from first contact to the end.",
        "Write down what you receive, what you create and what you send out.",
        'Use general names, such as "customer drawings". Don’t paste the information itself.'
      ],
      eg: `Customer contact details
Orders and prices
Staff records`,
      picks: [
        "Customer records",
        "Staff records",
        "Designs and drawings",
        "Source code",
        "Contracts and prices"
      ],
      def: {
        why: "These programs protect information the government gives you, or that you create, under a contract. You need to know what that is before you can protect it.",
        how: [
          "Open a current defence contract or purchase order and look for what you were sent.",
          "Think about drawings, specifications, emails, schedules and prices tied to that contract.",
          "Leave out anything already public, such as a published notice.",
          "Not sure? Ask the customer who sent it, in writing.",
          "Use general names. Don’t paste the information itself."
        ],
        eg: `Part drawings from the customer
Purchase orders and delivery dates
Inspection reports we create`,
        picks: [
          "Part drawings",
          "Specifications",
          "Purchase orders",
          "Delivery schedules",
          "Inspection reports",
          "Emails about the contract"
        ]
      },
      nist: {
        why: "Security should protect what keeps the business alive first. This tells you what that is.",
        how: [
          "Ask each manager: what would stop your team within a day if it broke?",
          "Write the services, systems and information they name.",
          "Keep it to five to ten items."
        ],
        eg: `Taking and shipping orders
Email
Accounting and payroll`,
        picks: [
          "Email",
          "Order system",
          "Accounting",
          "Payroll",
          "Customer records",
          "Website",
          "Production machines"
        ]
      }
    },
    where: {
      why: "Any system that holds or opens the information has to be protected. Forgetting one is a common reason to fail an assessment.",
      how: [
        "Take each kind of information you listed above.",
        "Ask: where does it arrive? Where is it saved? Who is it sent to? Where is it backed up?",
        "Include paper, phones and USB sticks if you use them.",
        "Check invoices for online services you may have forgotten."
      ],
      eg: `Microsoft 365 (email and SharePoint)
File server in the office
18 laptops
Nightly backup to the cloud`,
      picks: [
        "Microsoft 365",
        "Google Workspace",
        "File server",
        "Laptops and desktops",
        "Phones",
        "Accounting software",
        "Cloud backup",
        "Amazon Web Services",
        "Microsoft Azure",
        "Paper files",
        "USB sticks"
      ]
    },
    who: {
      why: "These are the people who need training, their own logins and clear rules. Fewer people means less to protect.",
      how: [
        "For each system above, ask who can open it.",
        "Write jobs or teams with a number, not a long list of names.",
        "Include managers, temporary staff and people who work from home."
      ],
      eg: `Drawing office: 6 people
Shop supervisors: 2
Accounting: 2`,
      picks: [
        "All staff",
        "Owners and managers",
        "IT",
        "Finance",
        "HR",
        "Sales",
        "Customer support",
        "Developers",
        "Production"
      ]
    },
    providers: {
      why: "Outside companies with access can cause a problem for you, and an assessor will ask about them.",
      how: [
        "Think about your IT company, cloud services, accountant, payroll, cleaners and repair people.",
        "Write what each one can reach.",
        'If there are none, write "None".'
      ],
      eg: `Northern IT: looks after all computers and the firewall
Our payroll provider: staff names, pay and bank details`,
      picks: [
        "IT company",
        "Payroll provider",
        "Accountant",
        "Web host",
        "Software developer",
        "Cleaners",
        "None"
      ]
    },
    sites: {
      why: "Every place where the work happens needs doors, visitors and equipment looked after. That includes homes.",
      how: [
        "List each office, shop, warehouse and storage place.",
        "Say what happens there.",
        "If people work from home, add it as a location."
      ],
      eg: `Main office and shop, 12 Example Road, Winnipeg
Home offices of 4 staff`,
      picks: [
        "Main office",
        "Workshop",
        "Warehouse",
        "Data centre",
        "Home offices"
      ]
    },
    out: {
      why: "Leaving something out can save work, but you need a good reason. If you say nothing, people may think you forgot it.",
      how: [
        "Look for parts of the company that never touch this information.",
        "Check that they really are separate. A shared network or shared login brings them back in.",
        'Write what is left out and why. If nothing is, write "Nothing".'
      ],
      eg: "The retail store. It has its own network, and its staff can’t open these files.",
      picks: [
        "Nothing"
      ]
    }
  }, detail = (key, pack) => {
    const x = D[key], v = x[pack];
    return Array.isArray(v) ? { ...x, how: v } : { ...x, ...v || {} };
  };
  typeof module < "u" ? module.exports = { detail, DETAIL_KEYS: Object.keys(D) } : root.detail = detail;
})(this), (function(root) {
  const TEACH2 = {};
  function read(raw) {
    const out = [];
    for (const line of raw.replace(/'/g, "’").split(`
`)) {
      if (!line.trim()) continue;
      const p = line.split(" | ").map((x) => x.trim());
      if (line[0] === "@") {
        const [id, group, title, tpl, ev, why] = p;
        out.push({ id: id.slice(1), group, title, tpl, ev, why, q: [], na: !0 }), TEACH2[id.slice(1)] = [];
        continue;
      }
      const t = out[out.length - 1], [text, fix, refs, help, mean, eg, steps, proof] = p;
      t.q.push({ text, fix, refs, help }), TEACH2[t.id].push({ mean, eg, steps: steps.split(";").map((x) => x.trim()), proof });
    }
    return out;
  }
  const P2 = { pipeda: read(`
`), phia: read(`
`), hipaa: read(`
`), ssdf: read(`
`), law25: read(`
`), gdpr: read(`
`), rmf: read(`
`), TEACH2, read };
  typeof module < "u" ? module.exports = P2 : root.PACKS2 = P2;
})(this), (function(root) {
  const PACKS3 = { PROVINCES: [] };
  typeof module < "u" ? module.exports = PACKS3 : root.PACKS3 = PACKS3;
})(this), (function(root) {
  const PACKS4 = {};
  typeof module < "u" ? module.exports = PACKS4 : root.PACKS4 = PACKS4;
})(this), (function(root) {
  const LABELS = {}, ANSWER = Object.fromEntries("".trim().split(`
`).filter(Boolean).map((l) => {
    const [k, tip, p, n, who, where, lb] = l.split(" | ").map((x) => x.trim());
    return [k, { tip, p, n, who, where, lb }];
  })), TERMS2 = [
    [/\binformation managers?\b/i, "Information manager", "An outside company that stores, handles or destroys health information for you, or looks after the computers that hold it."],
    [/\bsafeguards?\b/i, "Safeguards", "Everything that protects health information: locks, passwords, rules, training and checks."],
    [/\brisk of (significant )?harm\b|\bjudge the (risk|harm)\b|\bharm\b/i, "Real risk of significant harm", "A real chance that someone is hurt, shamed, loses money or has their identity stolen because of the breach."]
  ], GUIDES = { GATE: {}, LEAD: {}, LABELS, ANSWER, TERMS: TERMS2, words: (text) => TERMS2.filter(([re]) => re.test(text)).map(([, n, x]) => [n, x]), FORM_FOR: {} };
  typeof module < "u" ? module.exports = { GUIDES } : root.GUIDES = GUIDES;
})(this), (function(root) {
  const LIKELY = [["Very unlikely", "Less than once in 10 years"], ["Unlikely", "Once in 5 to 10 years"], ["Possible", "Once in 2 to 5 years"], ["Likely", "About once a year"], ["Very likely", "Several times a year"]], IMPACT = [["Minor", "Under $1,000. Fixed the same day"], ["Small", "Up to $10,000, or a day of lost work"], ["Serious", "Up to $50,000, or an unhappy important customer"], ["Major", "Up to $250,000, a lost customer or a report to a regulator"], ["Severe", "The company might not survive"]], DECIDE = { reduce: ["Reduce it", "Do something that makes it less likely or less harmful. Most risks end up here."], share: ["Share it", "Move some of the cost to someone else, such as an insurer or a supplier. You are still responsible."], avoid: ["Avoid it", "Stop doing the thing that causes the risk."], accept: ["Accept it", "Live with it, because fixing it costs more than it is worth. A leader must agree."] }, SETS = {
    l: { 3: [["Unlikely", "Less than once in 5 years"], ["Possible", "Once in 1 to 5 years"], ["Likely", "Once a year or more"]], 4: [["Very unlikely", "Less than once in 10 years"], ["Unlikely", "Once in 3 to 10 years"], ["Possible", "Once in 1 to 3 years"], ["Likely", "Once a year or more"]], 5: LIKELY },
    i: { 3: [["Minor", "Under $10,000, or a day of lost work"], ["Serious", "Up to $100,000, or an unhappy important customer"], ["Severe", "More than that, a report to a regulator, or the company is at risk"]], 4: [["Minor", "Under $1,000. Fixed the same day"], ["Moderate", "Up to $25,000, or a few days of lost work"], ["Major", "Up to $250,000, a lost customer or a report to a regulator"], ["Severe", "The company might not survive"]], 5: IMPACT }
  }, PRESETS = [[3, 3, "Simple. Good for a first try or a small team."], [3, 5, "Three levels of likelihood and five of impact."], [5, 3, "Five levels of likelihood and three of impact."], [4, 4, "No middle choice, so people have to lean one way."], [5, 5, "The most common. Good if customers or auditors will read it."]], copy = (x) => x.map((y) => [...y]), scores = (l, i) => [...new Set(Array.from({ length: l * i }, (_, k) => (Math.floor(k / i) + 1) * (k % i + 1)))].sort((a, b) => a - b), cutoffs = (l, i) => {
    const v = scores(l, i), hi = v.find((x) => x >= l * i * 0.48);
    return [hi, v.find((x) => x >= hi / 2)];
  }, matrix = (l, i) => ({ l: copy(SETS.l[l]), i: copy(SETS.i[i]) }), move = (v, from, to) => v ? Math.round((v - 1) * (to - 1) / (from - 1)) + 1 : 0;
  function resize(s, l, i) {
    const a = s.rm.l.length, b = s.rm.i.length;
    for (const r of s.rk)
      r.l = move(r.l, a, l), r.l2 = move(r.l2, a, l), r.i = move(r.i, b, i), r.i2 = move(r.i2, b, i);
    s.rm = { l: l === a ? s.rm.l : copy(SETS.l[l]), i: i === b ? s.rm.i : copy(SETS.i[i]) }, [s.rl, s.rd] = cutoffs(l, i);
  }
  function matrixClean(x) {
    const ok = (v) => Array.isArray(v) && v.length >= 3 && v.length <= 5 && v.every((y) => Array.isArray(y) && typeof y[0] == "string" && typeof y[1] == "string");
    return x && ok(x.l) && ok(x.i) ? { l: x.l.map((y) => [y[0].slice(0, 40), y[1].slice(0, 200)]), i: x.i.map((y) => [y[0].slice(0, 40), y[1].slice(0, 200)]) } : matrix(5, 5);
  }
  const R = (k, n, w, x, p, t) => ({ k, n, w, x, p: p.split(" | "), t: t.split(" ") }), STARTERS = [
    R("ransom", "All our files are locked by an attacker who wants money", "Someone opens a harmful attachment, or a system is missing updates", "Work stops for days or weeks, and customer information may be published", "Keep one backup offline and test a restore | Install serious updates within 14 days | Run anti-malware on every device", "malware flaws n_ds n_rp n_ps i_harden i_data i_continuity"),
    R("phish", "Someone types their password into a fake sign-in page", "Fake emails look real, and a password alone is enough to get in", "An attacker reads email, steals files and writes to customers as us", "Require a second sign-in step | Train staff on fake emails | Make reporting easy", "mfa n_aa n_at i_signin i_people"),
    R("invoice", "We pay a fake invoice or send money to the wrong bank account", "An email that seems to come from a supplier or the boss asks for new bank details", "Money is lost and is hard to get back", "Call a known number to confirm any new bank details | Have a second person approve payments | Train the accounting team", "n_at i_policy i_people"),
    R("laptop", "A laptop or phone with company information is lost or stolen", "Devices travel, and are left in cars and cafés", "Someone reads customer or staff information", "Encrypt every laptop and phone | Set up remote wipe | Lock screens after a few minutes", "devices n_ds i_remote"),
    R("leaver", "A person who left can still sign in", "Nobody tells IT when someone leaves", "Information is taken or deleted, and we may not notice", "Turn off accounts on the last day | Review accounts every three months", "accounts n_aa i_access i_people"),
    R("access", "Staff can open information they don’t need", "Access is added over the years and never removed", "A mistake or one stolen password exposes far more than it should", "Set access by job | Have managers review access twice a year", "access n_aa i_access"),
    R("admin", "An administrator account is taken over", "Too many people have high access, or use that account for email", "An attacker can change or delete anything", "Limit administrators to a few people | Use separate accounts for that work | Require a second sign-in step", "access mfa n_aa i_signin"),
    R("patch", "An attacker uses a known weakness in old software", "Updates are late, or the software no longer gets them", "Someone breaks in without needing a password", "Set time limits for updates | Replace unsupported software, or take it off the network", "flaws n_ps n_ra i_harden"),
    R("itco", "Our IT company or another key supplier is attacked", "They can reach our systems, so their problem becomes ours", "Attackers reach us through a trusted connection, or our service stops", "Check important suppliers yearly | Put incident notice in contracts | Limit and record their access", "external n_sc i_supplier"),
    R("cloud", "An online service we depend on goes down", "We rely on one provider and have no other way to work", "Orders, email or payments stop", "Write down how to work without it for two days | Keep a separate copy of important data", "n_sc n_ir i_supplier i_continuity"),
    R("share", "Files are shared with everyone by accident", "A cloud folder or link is set to open for anyone", "Private information becomes public", "Turn off open links | Review shared folders every three months", "external public n_ds i_supplier i_data"),
    R("wrong", "We send private information to the wrong person", "Email fills in the wrong address, or the wrong file is attached", "A privacy breach we may have to report", "Send sensitive files by secure link | Turn on a warning for outside addresses", "n_ds i_assets i_legal"),
    R("backup", "We need a backup, and it doesn’t work", "Nobody has tested a restore", "Information is lost for good", "Test a restore every six months | Get an alert when a backup fails", "n_ds n_rp i_data i_continuity"),
    R("keyperson", "The one person who understands a system leaves or is ill", "Nothing is written down", "Nobody can fix it when it breaks", "Write down the key steps | Train a second person", "n_rr n_am i_legal i_support"),
    R("fire", "Fire, flood or theft damages our office or equipment", "Equipment and backups are in the same place", "Work stops and equipment must be replaced", "Keep a backup somewhere else | Check insurance | Plan where people would work", "entry n_ir i_building i_continuity"),
    R("walkin", "A stranger walks into an area with sensitive equipment or papers", "Doors are left open and visitors aren’t met", "Equipment or information is stolen", "Lock these areas | Sign visitors in and stay with them", "entry entrylist n_aa i_building"),
    R("late", "An attack goes unnoticed for months", "Nobody watches alerts or keeps logs", "More information is stolen, and we can’t tell what was taken", "Turn on alerts for unusual sign-ins | Name someone to check them | Keep logs for a year", "boundary n_cm n_ae i_monitor"),
    R("chaos", "We handle an incident badly because nobody knows what to do", "There is no plan, or it was never practised", "It takes longer, costs more and we miss legal deadlines", "Write a short incident plan | Practise it once a year", "n_ma n_co n_mi i_incident"),
    R("privacy", "We break a privacy law or a contract without knowing", "Nobody tracks what we promised or which laws apply", "Fines, complaints or a lost customer", "List the laws and contract terms that apply | Name an owner for each", "n_oc i_legal"),
    R("hoard", "We lose old information we should have deleted", "We keep everything and nobody decides what to remove", "A breach affects far more people than it needed to", "Set how long to keep each kind of information | Delete it on schedule", "media i_data i_legal"),
    R("dispose", "Old equipment leaves the building with information still on it", "Drives, phones and copiers aren’t wiped", "Whoever gets it can read it", "Wipe or destroy every item | Keep a record", "media n_ds i_equipment"),
    R("aichat", "Staff paste customer information into public AI tools", "They use personal accounts, and nobody offered a safe one", "The tool may keep it or learn from it, and we can’t get it back", "Approve two AI tools with a contract that stops training on our information | Write a one page staff rule | Block the others once the approved ones work", "x_rules x_list external i_policy n_po"),
    R("aibias", "An AI tool treats some people unfairly", "It learned from old decisions, and nobody compared results across groups", "Someone loses a job, loan or service. We may break human rights law", "Compare results across groups using our own data | Have a person review every rejection | Tell people AI is used and how to ask for a review", "x_people y_risk z_high j_map"),
    R("aiwrong", "AI gives a wrong answer that we act on or send to a customer", "It sounds sure even when it is wrong, and nobody checks", "We may have to honour a wrong promise, or someone is harmed", "Make the sender check every answer | Limit the chatbot to our own approved pages | Check a sample each week", "x_rules j_measure y_life y_use"),
    R("unapproved", "Staff put company information into apps we haven’t approved", "It is quicker than the approved way, and nobody said not to", "We lose control of where it goes and who sees it", "Write a short approved apps list | Offer a good approved option | Include AI tools in the rule", "external n_po i_policy i_supplier"),
    R("change", "A change to a system breaks something important", "It wasn’t tested, and there is no way to undo it", "Customers can’t use our service", "Test changes first | Always have a way back", "n_ps i_develop"),
    R("code", "Our own software has a weakness that attackers find", "Security isn’t checked while it is being built", "Customer information is stolen through our product", "Have a second person review each change | Scan the code | Test before release", "n_ps i_develop")
  ], score = (r) => r.l * r.i, after = (r) => r.l2 * r.i2, now = (r) => r.done && after(r) || score(r), band = (n, limit, med = limit / 2) => n ? n >= limit ? "high" : n >= med ? "medium" : "low" : "none", BAND = { high: "High", medium: "Medium", low: "Low", none: "Not scored" };
  function needs(r, limit) {
    const o = [];
    return r.n.trim() || o.push("Describe what could happen"), score(r) || o.push("Score how likely it is and how bad it would be"), r.o.trim() || o.push("Name an owner"), r.d ? r.d === "accept" ? r.ok.trim() || o.push("Record who accepted it") : (r.p.trim() || o.push("Write what you will do"), r.u || o.push("Set a date"), r.done ? after(r) ? after(r) >= limit && !r.ok.trim() && o.push("It is still above your limit. Do more, or record who accepted it") : o.push("Score it again, now that the work is done") : o.push("Do the work, then tick it as done")) : o.push("Decide what to do about it"), o;
  }
  const CATS = ["Security", "Privacy", "Suppliers", "People", "Operations", "Legal", "AI", "Other"], CAT = { invoice: "People", leaver: "People", keyperson: "People", itco: "Suppliers", cloud: "Suppliers", share: "Privacy", wrong: "Privacy", hoard: "Privacy", dispose: "Privacy", privacy: "Legal", backup: "Operations", fire: "Operations", chaos: "Operations", change: "Operations", aichat: "AI", aibias: "AI", aiwrong: "AI", unapproved: "Suppliers" }, TEXT = ["n", "w", "x", "h", "p", "o", "u", "ok", "v"], empty = () => ({ k: "", ...Object.fromEntries(TEXT.map((k) => [k, ""])), l: 0, i: 0, l2: 0, i2: 0, d: "", g: "Security", done: !1, t: [] }), start = (k) => {
    const x = STARTERS.find((y) => y.k === k);
    return { ...empty(), k, g: CAT[k] || "Security", n: x.n, w: x.w, x: x.x, p: x.p.join(`
`), t: [...x.t] };
  };
  function clean(y, known, m = matrix(5, 5)) {
    if (!y || typeof y != "object") return null;
    const r = empty();
    for (const k of TEXT) typeof y[k] == "string" && (r[k] = y[k].slice(0, 4e3));
    for (const k of ["l", "i", "l2", "i2"]) Number.isInteger(y[k]) && y[k] >= 1 && y[k] <= m[k[0]].length && (r[k] = y[k]);
    return Object.hasOwn(DECIDE, y.d) && (r.d = y.d), r.done = y.done === !0, STARTERS.some((x) => x.k === y.k) && (r.k = y.k), r.g = CATS.includes(y.g) ? y.g : CAT[r.k] || (r.k ? "Security" : "Other"), Array.isArray(y.t) && (r.t = [...new Set(y.t)].filter((id) => known.has(id))), r;
  }
  const RISK = { CATS, LIKELY, IMPACT, DECIDE, SETS, PRESETS, scores, cutoffs, matrix, resize, matrixClean, STARTERS, BAND, score, after, now, band, needs, empty, start, clean };
  typeof module < "u" ? module.exports = { RISK } : root.RISK = RISK;
})(this), (function(root) {
  const rows = `
c_sso | Can our staff sign in to your service with our own company accounts? | People who leave us lose access at once. | Yes, single sign-on is included. | Only separate passwords, or it costs extra.
Notre personnel peut-il utiliser nos propres comptes d’entreprise pour se connecter? | Une personne qui nous quitte perd son accès tout de suite. | Oui, l’authentification unique est incluse. | Seulement des mots de passe séparés, ou des frais de plus.
c_logs | Can we see who opened or changed our information in your service? | You may need this after an incident. | Yes, we can export the activity log. | Logs exist, but only their staff can see them.
Pouvons-nous voir qui a ouvert ou modifié nos renseignements dans votre service? | Vous pourriez en avoir besoin après un incident. | Oui, le journal d’activité peut être exporté. | Les journaux existent, mais seul leur personnel les voit.
c_split | How do you keep our information apart from your other customers’? | A mistake could show it to someone else. | A clear method, checked by an outside tester. | “It’s in the same database, but it’s fine.”
Comment séparez-vous nos renseignements de ceux de vos autres clients? | Une erreur pourrait les montrer à quelqu’un d’autre. | Une méthode claire, vérifiée par un testeur externe. | « C’est la même base de données, mais tout va bien. »
c_admin | When does your staff look at our information, and do we know about it? | Support staff often have more access than people expect. | Only when we ask for help, and each time is recorded. | Any support person, at any time.
Quand votre personnel consulte-t-il nos renseignements, et le savons-nous? | Le soutien technique a souvent plus d’accès qu’on ne le croit. | Seulement à notre demande, et chaque fois est notée. | Tout le soutien, en tout temps.
c_export | Can we take all of our information out ourselves, and in which format? | It keeps you free to leave. | Yes, at any time, in a common format. | Only by asking them, or for a fee.
Pouvons-nous extraire tous nos renseignements nous-mêmes, et dans quel format? | Vous restez libre de partir. | Oui, en tout temps, dans un format courant. | Seulement sur demande, ou moyennant des frais.
i_priv | How do you protect the administrator accounts you use on our systems? | Attackers go after IT companies to reach their customers. | Separate accounts for each person, a second sign-in step, and a safe place for passwords. | One shared administrator account.
Comment protégez-vous les comptes d’administrateur que vous utilisez chez nous? | Les pirates visent les entreprises de TI pour atteindre leurs clients. | Un compte par personne, un second facteur et un coffre à mots de passe. | Un seul compte d’administrateur partagé.
i_remote | Which remote access tools do you use, and who can use them to reach us? | These tools can open every computer at once. | A named tool, a short list of people, and a second sign-in step. | Several tools, and they aren’t sure who has access.
Quels outils d’accès à distance utilisez-vous, et qui peut s’en servir chez nous? | Ces outils peuvent ouvrir tous les ordinateurs en même temps. | Un outil nommé, une courte liste de personnes et un second facteur. | Plusieurs outils, et ils ne savent pas qui y a accès.
i_leave | How fast do you remove access when one of your technicians leaves? | A former technician may still know your passwords. | The same day, and shared passwords are changed. | At the end of the month, or they don’t track it.
En combien de temps retirez-vous l’accès d’un technicien qui part? | Un ancien technicien peut encore connaître vos mots de passe. | Le jour même, et les mots de passe partagés sont changés. | À la fin du mois, ou sans suivi.
i_patch | How quickly do you install serious security updates on our systems? | Attackers use new weaknesses within days. | A number of days, and a report we can read. | “When we get to it.”
En combien de temps installez-vous les mises à jour critiques sur nos systèmes? | Les pirates exploitent les nouvelles failles en quelques jours. | Un nombre de jours, et un rapport que nous pouvons lire. | « Quand on a le temps. »
i_log | Do you keep a record of the work and changes you make on our systems? | It helps you find out what went wrong. | Yes, each change has a date, a name and a reason. | No record, or only invoices.
Gardez-vous un registre du travail et des changements faits sur nos systèmes? | Il aide à comprendre ce qui a mal tourné. | Oui, chaque changement a une date, un nom et une raison. | Aucun registre, ou seulement des factures.
d_review | Does a second person review code before it goes live? | A second look catches mistakes and bad changes. | Yes, always, and it is recorded. | Only for big changes.
Une deuxième personne révise-t-elle le code avant sa mise en ligne? | Un second regard détecte les erreurs et les mauvais changements. | Oui, toujours, et c’est noté. | Seulement pour les gros changements.
d_secret | Where do you keep the passwords and keys your software uses? | Keys left in code are easy to steal. | In a secrets vault, and never in the code. | In a file, or in the code.
Où gardez-vous les mots de passe et les clés utilisés par votre logiciel? | Des clés laissées dans le code sont faciles à voler. | Dans un coffre à secrets, jamais dans le code. | Dans un fichier ou dans le code.
d_oss | How do you track weaknesses in the open source parts you use? | Most software is built from other people’s parts. | A list of parts, checked by a tool each day. | They don’t keep a list.
Comment suivez-vous les failles des composants libres que vous utilisez? | La plupart des logiciels sont faits de pièces venues d’ailleurs. | Une liste des composants, vérifiée chaque jour par un outil. | Ils ne tiennent pas de liste.
d_real | Do you use our real information for testing? | Test systems are usually less protected. | No, only made-up information. | Yes, a copy of the live data.
Utilisez-vous nos vrais renseignements pour faire des essais? | Les systèmes d’essai sont souvent moins protégés. | Non, seulement des données fictives. | Oui, une copie des données réelles.
d_own | Who owns the code, and can we get a copy if you close? | You may need to carry on without them. | We own it, or a copy is held for us. | The contract doesn’t say.
À qui appartient le code, et pouvons-nous en avoir une copie si vous fermez? | Vous pourriez devoir continuer sans eux. | Il est à nous, ou une copie est gardée pour nous. | Le contrat n’en parle pas.
s_keys | Who holds keys, cards or alarm codes to our building, and how do you track them? | A lost key can cost a new lock, or worse. | A list with names, and a report the same day if one is lost. | They don’t keep a list.
Qui détient les clés, cartes ou codes d’alarme de notre immeuble, et comment les suivez-vous? | Une clé perdue peut coûter une serrure, ou pire. | Une liste de noms, et un avis le jour même en cas de perte. | Ils ne tiennent pas de liste.
s_team | Do we know who will come, and will you tell us when that changes? | Strangers with a uniform are rarely questioned. | Named people with photo ID. | Whoever is free that day.
Savons-nous qui viendra, et nous préviendrez-vous des changements? | On questionne rarement un inconnu en uniforme. | Des personnes nommées, avec carte d’identité. | La personne libre ce jour-là.
s_paper | What should your staff do if they see papers or an unlocked screen? | Cleaning staff see more than people think. | Leave it alone, and tell us. | Nobody has told them.
Que fait votre personnel s’il voit des papiers ou un écran déverrouillé? | Le personnel d’entretien voit plus qu’on ne le pense. | Ne pas y toucher et nous prévenir. | Personne ne le leur a dit.
k_device | Which device will you use for our work, and is it encrypted and up to date? | A personal laptop may hold your files for years. | A company device, encrypted, with automatic updates. | A shared family computer.
Quel appareil utiliserez-vous pour notre travail, et est-il chiffré et à jour? | Un portable personnel peut garder vos fichiers des années. | Un appareil d’entreprise chiffré, avec mises à jour automatiques. | Un ordinateur familial partagé.
k_nda | Will you sign a confidentiality agreement before you start? | It makes the rules clear on both sides. | Yes, before any files are shared. | “We can do that later.”
Signerez-vous une entente de confidentialité avant de commencer? | Elle clarifie les règles des deux côtés. | Oui, avant tout partage de fichiers. | « On fera ça plus tard. »
k_done | What will you do with our files and accounts when the work ends? | Old copies are easy to forget. | Return the files, delete copies and confirm it in writing. | Keep them in case we need them.
Que ferez-vous de nos fichiers et comptes à la fin du travail? | On oublie facilement les vieilles copies. | Rendre les fichiers, supprimer les copies et le confirmer par écrit. | Les garder au cas où.
`.trim().split(`
`), BANK = [], FRB = [];
  for (let i = 0; i < rows.length; i += 2) {
    const a = rows[i].split(" | ").map((x) => x.trim()), f = rows[i + 1].split(" | ").map((x) => x.trim());
    BANK.push([a[0], 0, ...a.slice(1)]), a.slice(1).forEach((x, k) => FRB.push([x, f[k]]));
  }
  const SETS = [
    ["quick", "Five quick questions", "A light check for anyone who holds a little of your information.", "data mfa enc tell end"],
    ["full", "Full security review", "For vendors you depend on, or who hold sensitive information.", "data who mfa enc tell back subs end cert past test train plan down ai"],
    ["cloud", "Cloud and online software", "For any service your staff sign in to on the web.", "data enc mfa c_sso c_split c_admin c_logs back down subs cert test c_export end"],
    ["it", "IT support company", "For whoever looks after your computers, network or accounts.", "who mfa i_priv i_remote i_leave i_patch i_log back train tell plan"],
    ["dev", "Software developers", "For people who build your website, app or custom software.", "d_review d_secret d_oss d_real d_own mfa test end"],
    ["site", "Building, cleaning and security", "For people who can walk into your workplace.", "s_team s_keys s_paper train tell"],
    ["solo", "Consultants and contractors", "For one person, or a very small company.", "k_nda k_device mfa data tell k_done"]
  ].map(([id, n, w, q]) => ({ id, n, w, k: q.split(" ") })), QBANK = { BANK, SETS, FRB };
  typeof module < "u" ? module.exports = { QBANK } : root.QBANK = QBANK;
})(this), (function(root) {
  const KIND = ["h", "p", "li"], line = (k, t) => ({ k, t }), clean = (v) => (Array.isArray(v) ? v.slice(0, 3e3) : []).filter((x) => x && KIND.includes(x.k) && typeof x.t == "string").map((x) => line(x.k, x.t.replace(/[\u0000-\u0008\u000b-\u001f]/g, "").replace(/\s+/g, " ").trim().slice(0, 6e3))).filter((x) => x.t);
  function match(a, b) {
    let s = 0, e = 0;
    const n = a.length, m = b.length, out = [];
    for (; s < n && s < m && a[s] === b[s]; )
      out.push([s, s]), s++;
    for (; e < n - s && e < m - s && a[n - 1 - e] === b[m - 1 - e]; ) e++;
    const N = n - s - e, M = m - s - e, W = M + 1;
    if (N && M) {
      const t = new Uint16Array((N + 1) * W);
      for (let i2 = N - 1; i2 >= 0; i2--) for (let j2 = M - 1; j2 >= 0; j2--) t[i2 * W + j2] = a[s + i2] === b[s + j2] ? t[(i2 + 1) * W + j2 + 1] + 1 : Math.max(t[(i2 + 1) * W + j2], t[i2 * W + j2 + 1]);
      let i = 0, j = 0;
      for (; i < N && j < M; ) a[s + i] === b[s + j] ? (out.push([s + i, s + j]), i++, j++) : t[(i + 1) * W + j] >= t[i * W + j + 1] ? i++ : j++;
    }
    for (let i = e; i > 0; i--) out.push([n - i, m - i]);
    return out;
  }
  const words = (t) => t.match(/\s+|[^\s]+/g) || [];
  function inside(a, b) {
    const x = words(a), y = words(b), o = [], add = (s, t) => {
      if (!t) return;
      const l = o[o.length - 1];
      l && l[0] === s ? l[1] += t : o.push([s, t]);
    };
    let i = 0, j = 0;
    for (const [p, q] of [...match(x, y), [x.length, y.length]])
      add(-1, x.slice(i, p).join("")), add(1, y.slice(j, q).join("")), p < x.length && add(0, x[p]), i = p + 1, j = q + 1;
    const z = [];
    for (let n = 0; n < o.length; n++) {
      if (o[n][0] === 0 && !o[n][1].trim() && z.length && o[n + 1]) {
        const d = z.filter((c) => c[0] === -1).pop(), u = z.filter((c) => c[0] === 1).pop(), tail = z.slice(-2);
        if (tail.some((c) => c[0])) {
          d && tail.includes(d) && (d[1] += o[n][1]), u && tail.includes(u) && (u[1] += o[n][1]), (!(d && tail.includes(d)) || !(u && tail.includes(u))) && (d && tail.includes(d) ? z.push([1, o[n][1]]) : z.push([-1, o[n][1]]));
          continue;
        }
      }
      z.push([...o[n]]);
    }
    const r = [];
    let del = "", ins = "";
    const flush = () => {
      del && r.push([-1, del]), ins && r.push([1, ins]), del = "", ins = "";
    };
    for (const [s, t] of z)
      s < 0 ? del += t : s > 0 ? ins += t : (flush(), r.push([0, t]));
    return flush(), r;
  }
  const like = (a, b) => {
    const x = new Set(a.toLowerCase().match(/[\p{L}\d]+/gu) || []), y = new Set(b.toLowerCase().match(/[\p{L}\d]+/gu) || []);
    let n = 0;
    for (const w of x) y.has(w) && n++;
    return x.size + y.size ? 2 * n / (x.size + y.size) : 0;
  };
  function diff(a, b) {
    const o = [], key = (x) => x.k + "|" + x.t;
    let i = 0, j = 0;
    for (const [p, q] of [...match(a.map(key), b.map(key)), [a.length, b.length]]) {
      const was = a.slice(i, p), now = b.slice(j, q);
      let w = 0;
      for (now.forEach((x, n) => {
        let hit = -1;
        for (let c = w; c < was.length; c++) if (like(was[c].t, x.t) >= 0.4) {
          hit = c;
          break;
        }
        if (hit < 0) {
          o.push({ op: "add", k: x.k, parts: [[1, x.t]], i: j + n });
          return;
        }
        for (; w < hit; )
          o.push({ op: "del", k: was[w].k, parts: [[-1, was[w].t]], i: -1 }), w++;
        o.push({ op: "mod", k: x.k, was: was[hit].k, parts: inside(was[hit].t, x.t), i: j + n }), w = hit + 1;
      }); w < was.length; )
        o.push({ op: "del", k: was[w].k, parts: [[-1, was[w].t]], i: -1 }), w++;
      q < b.length && o.push({ op: "same", k: b[q].k, parts: [[0, b[q].t]], i: q }), i = p + 1, j = q + 1;
    }
    return o;
  }
  const count = (rows) => {
    const n = (x) => rows.filter((r) => r.op === x).length;
    return { add: n("add"), del: n("del"), mod: n("mod"), all: rows.filter((r) => r.op !== "same").length };
  };
  function fromText(t) {
    return clean(String(t).slice(0, 2e6).split(/\r?\n/).map((x) => {
      const s = x.trim();
      return /^#{1,6}\s/.test(s) ? line("h", s.replace(/^#+\s*/, "")) : /^[-*•]\s+/.test(s) ? line("li", s.replace(/^[-*•]\s+/, "")) : line("p", s);
    }));
  }
  const REDLINE2 = { MAX: 3e3, line, clean, diff, count, inside, fromText };
  typeof module < "u" ? module.exports = { REDLINE: REDLINE2 } : root.REDLINE = REDLINE2;
})(this), (function(root) {
  const { QBANK } = typeof module < "u" ? require("./bank") : root, str = (v, n = 4e3) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], day = (d) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, "0")).join("-"), RANKQ = [
    ["sens", "Will they hold or see sensitive information?", "Such as customer records, staff files, health details, payment details or contract information."],
    ["sys", "Can they sign in to your systems or connect to your network?", "Such as an IT company, a software developer or a remote support tool."],
    ["stop", "Would your work stop within a few days without them?", "Think about what happens if they close or go offline tomorrow."],
    ["some", "Will they hold any other information of yours?", "Such as names, email addresses or delivery details."]
  ], RANK = { critical: "Critical", high: "High", medium: "Medium", low: "Low", none: "Not ranked" }, RANKWHY = { critical: "You depend on them and they can reach your systems or sensitive information. Send the full questionnaire, check the contract and review them every year.", high: "Send the full questionnaire, check the contract and review them every year.", medium: "Send the short questionnaire, check the contract and review them every two years.", low: "No questionnaire needed. Record them, and look again every two years or if what they do for you changes.", none: "Answer the four questions to see the level." }, VQ = [
    ["data", 1, "What information of ours will you hold, and in which country?", "You need to know what is at risk, and which country’s laws apply.", "A clear list, and a named country.", "“It’s in the cloud.”"],
    ["who", 1, "Who in your company can see our information?", "Fewer people means fewer ways for it to leak.", "Only the team that supports you, and access is reviewed.", "“All our staff”, or they aren’t sure."],
    ["mfa", 1, "Do your staff need a second sign-in step to reach it?", "Stolen passwords are one of the most common ways in.", "Yes, required for everyone, with no exceptions.", "“It’s available if people want it.”"],
    ["enc", 1, "Is our information encrypted when it is stored and when it is sent?", "It makes stolen information useless to a thief.", "Yes to both, and they can say how.", "Yes to one only, or a vague answer."],
    ["tell", 1, "How quickly will you tell us about a security incident?", "You may have your own deadlines to meet.", "A number of hours, written in the contract.", "“As soon as reasonably possible.”"],
    ["back", 1, "How do you back up our information, and when did you last test a restore?", "A backup nobody has tested may not work.", "Regular backups, and a test in the past year.", "They back up but have never tested it."],
    ["subs", 1, "Which other companies will handle our information for you?", "Their suppliers can put you at risk too.", "A list, and a promise to tell you about changes.", "They won’t say, or don’t know."],
    ["end", 1, "What happens to our information when we leave?", "It shouldn’t stay with them for years.", "Returned in a usable format, then deleted by a set date.", "No process, or a fee to get it back."],
    ["cert", 0, "Do you have a current security report or certificate we can read, such as SOC 2 Type 2 or ISO 27001?", "Someone independent has checked them.", "Dated within the past year, and it covers the service you use.", "It covers a different service, or belongs only to their cloud host."],
    ["past", 0, "Have you had a security incident in the past two years? What did you change?", "How they handled it tells you a lot. Having had one isn’t a fail.", "An honest answer and clear changes.", "They refuse to discuss it."],
    ["test", 0, "How do you look for weaknesses in your systems, and how fast do you fix serious ones?", "New weaknesses appear all the time.", "Regular scans, a yearly outside test, and fix times in days.", "No testing, or no time limit."],
    ["train", 0, "How do you check and train the staff who can reach our information?", "People make most mistakes, and most catches.", "Checks before hiring and training every year.", "Training happened once, at the start."],
    ["plan", 0, "Do you have an incident plan, and when did you last practise it?", "A plan nobody has practised often fails.", "Practised in the past year, with lessons recorded.", "They have a plan but have never used it."],
    ["down", 0, "If your service goes down, how long until we can work again?", "It tells you what you need to plan for.", "A time in hours that fits what you need.", "No target."],
    ["ai", 0, "Do you use our information to train AI, or put it into AI tools?", "Once it is in, it may not come out.", "No, or only with your written permission.", "They don’t know, or it is buried in the terms."]
  ], VQAI = [].map(([k, ...x]) => [k, 1, ...x]), ALLQ = [...VQ, ...VQAI, ...QBANK.BANK], QMAP = new Map(ALLQ.map((q) => [q[0], q])), CONTRACT = [["protect", "They must protect our information"], ["limits", "They may use it only to do work for us"], ["notice", "They must tell us about an incident within a set time"], ["subs", "They must tell us about other companies they use"], ["check", "We may ask for proof or check them"], ["return", "They must return and delete our information at the end"]], VERDICT = { ok: ["Approve", "No serious concerns."], cond: ["Approve with conditions", "You can use them, but some things must be fixed by a date."], no: ["Do not use", "The risk is too high, or they won’t answer."] }, ANS = { y: "Good", p: "Some concern", n: "Not good enough", x: "Doesn’t apply" }, YEARS = { critical: 1, high: 1, medium: 2, low: 2, none: 1 }, later = (d, years) => {
    const [y, m, x] = d.split("-").map(Number), n = new Date(y + years, m - 1, x);
    return day(n.getMonth() === m - 1 ? n : new Date(y + years, m, 0));
  }, plus = (d, months) => {
    const [y, m, x] = d.split("-").map(Number);
    if (!y || !m || !x) return "";
    const end = new Date(y, m + months, 0).getDate();
    return day(new Date(y, m - 1 + months, Math.min(x, end)));
  }, due = (x) => x.r && /^\d{4}-\d\d-\d\d$/.test(x.d || "") ? plus(x.d, x.r) : "", stale = (x, today) => {
    const u = due(x);
    return !!u && u < today;
  }, vDate = (v) => {
    v.auto && v.on && v.d && v.d !== "no" && (v.nx = later(v.on, YEARS[vRank(v)]));
  }, vRank = (v) => {
    const a = v.r;
    return a.stop === "y" && (a.sens === "y" || a.sys === "y") ? "critical" : a.sens === "y" || a.sys === "y" || a.stop === "y" ? "high" : RANKQ.some(([k]) => !a[k]) ? "none" : a.some === "y" ? "medium" : "low";
  }, own = (x) => [x.id, 1, x.t, "", "", ""], addAi = (v, l) => v.r.ai === "y" ? [...l, ...VQ.filter((x) => x[0] === "ai"), ...VQAI].filter((x, i, a) => a.findIndex((y) => y[0] === x[0]) === i) : l, vPick = (v, set) => {
    v.qn = set ? set.n : "", v.qk = set ? set.k.filter((k) => QMAP.has(k)) : [], v.qx = set ? (set.x || []).map((x) => ({ ...x })) : [];
  }, vQuestions = (v) => {
    if (v.qk.length || v.qx.length) return addAi(v, [...v.qk.map((k) => QMAP.get(k)), ...v.qx.map(own)]);
    const r = vRank(v), l = r === "high" || r === "critical" ? VQ : r === "medium" ? VQ.filter((x) => x[1]) : [];
    return v.r.ai === "y" && r !== "none" ? [...l, ...l.some((x) => x[0] === "ai") ? [] : VQ.filter((x) => x[0] === "ai"), ...VQAI] : l;
  }, concerns = (v) => vQuestions(v).filter(([k]) => v.a[k] === "n" || v.a[k] === "p");
  function vNeeds(v, today) {
    if (v.ended) return [];
    const o = [], r = vRank(v), q = vQuestions(v), left = q.filter(([k]) => !v.a[k]).length;
    if (v.n.trim() || o.push("Name the vendor"), v.u.trim() || o.push("Name the person here who manages them"), r === "none")
      return o.push("Answer the four questions to rank them"), o;
    if (left && o.push(left === q.length ? v.back ? "Read their answers and judge each one" : v.sent ? "Waiting for their answers" : "Send the questionnaire" : `Record ${left} more ${left === 1 ? "answer" : "answers"}`), r !== "low") {
      const c = CONTRACT.filter(([k]) => !v.c.includes(k)).length;
      c && !v.cn.trim() && o.push(`Check the contract: ${c} ${c === 1 ? "term" : "terms"} not confirmed`);
    }
    return v.d ? (v.by.trim() || o.push("Record who decided"), v.d === "cond" && !v.cond.trim() && o.push("Write the conditions"), v.d !== "no" && !v.nx && o.push("Set the next review date"), v.d !== "no" && v.nx && v.nx < today && o.push("Review is overdue")) : o.push("Make a decision"), o;
  }
  const VT = ["n", "s", "ct", "u", "i", "cn", "cond", "by", "on", "nx", "no", "w", "em", "sent", "back"], lkClean = (k) => k && /^[a-f0-9]{16}$/.test(k.id) && /^[A-Za-z0-9+/=]{100,400}$/.test(k.key) ? { id: k.id, key: k.key, on: str(k.on, 10), u: list(k.u, 60).filter((x) => /^u[a-z0-9]{1,12}$/.test(x)) } : null, xClean = (l) => list(l, 60).filter((x) => x && /^u[a-z0-9]{1,12}$/.test(x.id) && str(x.t).trim()).map((x) => ({ id: x.id, t: str(x.t, 500) })), setClean = (y) => y && typeof y == "object" && str(y.n).trim() ? { id: /^[a-z0-9]{1,12}$/.test(y.id) ? y.id : Math.random().toString(36).slice(2, 10), n: str(y.n, 100), w: str(y.w, 300), k: [...new Set(list(y.k, 200))].filter((k) => QMAP.has(k)), x: xClean(y.x) } : null, files = (l) => (Array.isArray(l) ? l.slice(0, 50) : []).filter((x) => x && /^[0-9a-f]{32}$/.test(x.id) && typeof x.n == "string" && x.n).map((x) => ({ id: x.id, n: x.n.slice(0, 200), s: Number.isFinite(x.s) ? x.s : 0 })), vEmpty = () => ({ ...Object.fromEntries(VT.map((k) => [k, ""])), r: {}, a: {}, t: {}, c: [], fl: [], d: "", ended: !1, auto: !0, hist: [], lk: null, qn: "", qk: [], qx: [] });
  function vClean(y) {
    if (!y || typeof y != "object") return null;
    const v = vEmpty();
    for (const k of VT) v[k] = str(y[k]);
    v.fl = files(y.fl), v.lk = lkClean(y.lk), v.qn = str(y.qn, 100), v.qk = [...new Set(list(y.qk, 200))].filter((k) => QMAP.has(k)), v.qx = xClean(y.qx);
    for (const [k] of RANKQ) y.r && ["y", "n"].includes(y.r[k]) && (v.r[k] = y.r[k]);
    y.r && ["y", "n"].includes(y.r.ai) && (v.r.ai = y.r.ai);
    for (const [k] of [...ALLQ, ...v.qx.map(own)])
      y.a && ["y", "p", "n", "x"].includes(y.a[k]) && (v.a[k] = y.a[k]), y.t && str(y.t[k]) && (v.t[k] = str(y.t[k]));
    return v.c = CONTRACT.map(([k]) => k).filter((k) => list(y.c, 20).includes(k)), Object.hasOwn(VERDICT, y.d) && (v.d = y.d), v.ended = y.ended === !0, v.auto = y.auto === void 0 ? !v.nx : y.auto === !0, v.hist = list(y.hist, 100).filter((h) => h && typeof h == "object").map((h) => ({ on: str(h.on, 20), d: str(h.d, 60), by: str(h.by, 300), c: str(h.c, 2e3) })), v;
  }
  function vAgain(v) {
    v.hist.unshift({ on: v.on, d: v.d ? VERDICT[v.d][0] : "", by: v.by, c: v.cond || v.no }), Object.assign(v, { a: {}, t: {}, d: "", by: "", on: "", nx: "", cond: "", no: "", sent: "", back: "", auto: !0, lk: null });
  }
  const COLS = [["todo", "To do"], ["doing", "In progress"], ["blocked", "Blocked"], ["done", "Done"]], PRI = { high: "High", med: "Medium", low: "Low" }, TY = { epic: "Epic", story: "Story", task: "Task" }, LEVEL = { epic: 3, story: 2, task: 1 }, kEmpty = () => ({ id: Math.random().toString(36).slice(2, 10), no: 0, ty: "task", pa: "", n: "", x: "", st: "todo", o: "", sd: "", u: "", p: "med", k: "", f: "", c: "", end: "", rp: "", m: [], ck: [] }), kids = (l, k) => l.filter((x) => x.pa === k.id), leaf = (l, k) => k.ty === "task" || !l.some((x) => x.pa === k.id), under = (l, k) => kids(l, k).flatMap((x) => kids(l, x).length ? under(l, x) : [x]), roll = (l, k) => {
    const a = under(l, k);
    return { d: a.filter((x) => x.st === "done").length, n: a.length };
  }, epicOf = (l, k) => {
    let x = k;
    for (let i = 0; i < 3 && x && x.ty !== "epic"; i++) x = l.find((y) => y.id === x.pa);
    return x && x !== k ? x : null;
  }, mayHold = (a, b) => LEVEL[a.ty] > LEVEL[b.ty];
  function kSync(l, today) {
    let top = l.reduce((n, k) => Math.max(n, k.no || 0), 0);
    const by = new Map(l.map((k) => [k.id, k]));
    for (const k of l) {
      k.no || (k.no = ++top);
      const p = by.get(k.pa);
      k.pa && (!p || !mayHold(p, k)) && (k.pa = "");
    }
    for (const ty of ["story", "epic"]) for (const k of l) if (k.ty === ty) {
      const a = kids(l, k);
      if (!a.length) continue;
      const was = k.st;
      k.st = a.every((x) => x.st === "done") ? "done" : a.every((x) => x.st === "todo") ? "todo" : a.some((x) => x.st !== "blocked" && x.st !== "done" && x.st !== "todo") || a.some((x) => x.st === "done") ? "doing" : "blocked", k.st !== was && (k.end = k.st === "done" ? k.end || today : "");
    }
  }
  function kPlan(l, gaps, names, today) {
    const have = new Map(l.filter((k) => k.k).map((k) => [k.k, k])), need = (key, ty, n, pa, f) => {
      let k = have.get(key);
      return k || (k = { ...kEmpty(), ty, n, k: key, pa, f, c: today }, l.push(k), have.set(key, k)), k;
    };
    let made = 0;
    for (const g of gaps) {
      const id = g.k.split(":")[0], x = names(id), old = have.get(g.k);
      if (old && old.pa) continue;
      const e = need("epic:" + x.pack, "epic", x.epic, "", g.f), s = need("story:" + id, "story", x.story, e.id, g.f);
      if (old) {
        old.pa = s.id;
        continue;
      }
      l.push({ ...kEmpty(), ...g, pa: s.id, c: today }), have.set(g.k, l[l.length - 1]), made++;
    }
    return kSync(l, today), made;
  }
  function kClean(y) {
    if (!y || typeof y != "object") return null;
    const k = kEmpty();
    /^[a-z0-9]{1,12}$/.test(y.id) && (k.id = y.id);
    for (const f of ["n", "x", "o", "u", "k", "f", "c", "end", "sd"]) k[f] = str(y[f]);
    return Object.hasOwn(TY, y.ty) && (k.ty = y.ty), Number.isInteger(y.no) && y.no > 0 && (k.no = y.no), /^[a-z0-9]{1,12}$/.test(y.pa) && (k.pa = y.pa), ["w", "m", "q", "y"].includes(y.rp) && (k.rp = y.rp), k.ck = list(y.ck, 100).filter((c) => c && str(c.t).trim()).map((c) => ({ t: str(c.t, 300), ok: c.ok === !0 })), COLS.some((c) => c[0] === y.st) && (k.st = y.st), Object.hasOwn(PRI, y.p) && (k.p = y.p), k.m = list(y.m, 500).filter((m) => m && str(m.t).trim()).map((m) => ({ t: str(m.t), on: str(m.on, 20), who: str(m.who, 100) })), k;
  }
  const kMove = (k, st, today) => {
    k.st = st, k.end = st === "done" ? k.end || today : "";
  }, PSTART = [
    [
      "Information security policy",
      "policy",
      "Everyone",
      "The main one. Almost every framework and customer asks for it."
    ],
    [
      "Acceptable use policy",
      "external",
      "Everyone",
      "What staff may and may not do with company devices, apps and AI tools."
    ],
    [
      "Password and sign-in policy",
      "users",
      "Everyone",
      "Covers passwords, shared logins and screen locks."
    ],
    [
      "Access policy",
      "access",
      "Managers and IT",
      "Who gets access to what, and who approves it."
    ],
    [
      "Incident response plan",
      "incident",
      "Everyone needs to know how to report. The team needs the whole plan",
      "What to do in the first hours of an attack or a privacy breach."
    ],
    [
      "Backup and recovery plan",
      "backup",
      "IT and managers",
      "How you get your information back."
    ],
    [
      "Vendor security policy",
      "supplier",
      "Anyone who buys services",
      "How suppliers are checked before you share information."
    ],
    [
      "Information handling policy",
      "assets",
      "Everyone",
      "How to label, store and send information."
    ],
    [
      "Joining and leaving checklist",
      "people",
      "HR, IT and managers",
      "Access on the first day, and none after the last.",
      "People and HR"
    ],
    [
      "Update and patching procedure",
      "flaws",
      "IT",
      "How fast security updates are installed."
    ],
    [
      "Risk assessment procedure",
      "risk",
      "Leaders and risk owners",
      "How risks are found, scored and dealt with."
    ]
  ], PG = ["Security", "Privacy", "People and HR", "Other"], PT = ["n", "k", "g", "v", "o", "who", "w", "by", "on", "nx"], { REDLINE: RL } = typeof module < "u" ? require("./redline") : root, pid = () => Math.random().toString(36).slice(2, 10), pEmpty = () => ({ ...Object.fromEntries(PT.map((k) => [k, ""])), id: pid(), g: "Security", v: "1.0", ack: {}, fl: [], hist: [], rv: null, cm: [], tx: [], was: [], nt: [], lk: null, ak: null, aks: "" }), pStart = (n) => {
    const x = PSTART.find((y) => y[0] === n);
    return { ...pEmpty(), n: x[0], k: x[1], who: x[2], g: x[4] || "Security" };
  }, pState = (p, today) => p.rv ? "review" : !p.by.trim() || !p.on ? p.cm.length && p.cm[p.cm.length - 1].k === "back" ? "back" : "draft" : p.nx && p.nx < today ? "late" : "live", PSTATE = { draft: "Draft", review: "Waiting for approval", back: "Changes needed", late: "Review overdue", live: "Approved" }, pRead = (p, people) => people.filter((x) => !(p.skip || []).includes(x) && p.ack[x]).length, pMust = (p, people) => people.filter((x) => !(p.skip || []).includes(x)), pHeld = (p) => p.nt.filter((n) => n.who === "GRC Workbench" && !n.ok).length;
  function pNeeds(p, people, today) {
    const o = [];
    p.n.trim() || o.push("Name the document"), p.o.trim() || o.push("Name an owner"), !p.w.trim() && !p.tx.length && !p.fl.length && o.push("Write it here, attach it, or say where it is kept");
    const held = pHeld(p), opn = p.nt.filter((n) => !n.ok).length - held;
    if (held && o.push(`Check ${held} ${held === 1 ? "comment" : "comments"} from GRC Workbench against the Word file, and mark ${held === 1 ? "it" : "each one"} Done`), opn && !p.rv && o.push(`Deal with ${opn} ${opn === 1 ? "comment" : "comments"}`), p.rv ? o.push(`Waiting for ${p.rv.to} to approve it`) : pState(p, today) === "back" ? o.push("Make the changes, then send it again") : (!p.by.trim() || !p.on) && o.push("Send it for approval"), p.nx ? p.nx < today && o.push("Review is overdue") : p.by.trim() && o.push("Set a review date"), ["live", "late"].includes(pState(p, today))) {
      const m = pMust(p, people), left = m.length - pRead(p, people);
      people.length ? left && o.push(`${left} ${left === 1 ? "person hasn’t" : "people haven’t"} confirmed`) : o.push("Add the people who must read it");
    }
    return o;
  }
  function pNext(p, people) {
    p.hist.unshift({ v: p.v, on: p.on, by: p.by, read: `${pRead(p, people)} of ${pMust(p, people).length}`, tx: p.tx }), p.hist.slice(10).forEach((h) => {
      h.tx = [];
    }), p.was = [], p.nt = [], p.lk = null, p.ak = null, p.aks = "";
    const m = /^(\d+)(?:\.(\d+))?$/.exec(p.v.trim());
    p.v = m ? `${m[1]}.${+(m[2] || 0) + 1}` : p.v + " (new)", p.by = "", p.on = "", p.nx = "", p.ack = {}, p.rv = null, p.cm = [];
  }
  function pClean(y, people) {
    if (!y || typeof y != "object") return null;
    const p = pEmpty();
    for (const k of PT) p[k] = str(y[k]);
    p.fl = files(y.fl), /^[a-z0-9]{1,12}$/.test(y.id) && (p.id = y.id), y.rv && str(y.rv.to).trim() && (p.rv = { to: str(y.rv.to, 200), email: str(y.rv.email, 200), by: str(y.rv.by, 200), note: str(y.rv.note, 2e3), on: str(y.rv.on, 10) }), p.cm = list(y.cm, 200).filter((c) => c && ["ask", "ok", "back"].includes(c.k)).map((c) => ({ on: str(c.on, 10), who: str(c.who, 200), to: str(c.to, 200), t: str(c.t, 2e3), k: c.k })), PG.includes(p.g) || (p.g = "Other"), y.g === void 0 && (p.g = PSTART.find((x) => x[0] === p.n)?.[4] || "Security"), p.k && !/^[a-z]+$/.test(p.k) && (p.k = "");
    for (const x of people) y.ack && Object.hasOwn(y.ack, x) && /^\d{4}-\d\d-\d\d$/.test(y.ack[x]) && (p.ack[x] = y.ack[x]);
    p.skip = list(y.skip, 2e3).filter((x) => people.includes(x)), p.hist = list(y.hist, 100).filter((h) => h && typeof h == "object").map((h) => ({ v: str(h.v, 40), on: str(h.on, 20), by: str(h.by, 300), read: str(h.read, 40), tx: RL.clean(h.tx) })), p.tx = RL.clean(y.tx), p.was = RL.clean(y.was);
    const key = (k) => k && /^[a-f0-9]{16}$/.test(k.id) && /^[A-Za-z0-9+/=]{100,400}$/.test(k.key) ? { id: k.id, key: k.key } : null;
    return p.lk = key(y.lk), p.ak = key(y.ak), p.aks = str(y.aks, 10), p.nt = list(y.nt, 500).filter((n) => n && str(n.t).trim()).map((n) => ({ q: str(n.q, 6e3), t: str(n.t, 2e3), who: str(n.who, 200), on: str(n.on, 10), ok: n.ok === !0 })), p;
  }
  const pFree = (p) => !p.rv && !(p.by.trim() && p.on), pBase = (p) => p.hist[0] ? p.hist[0].tx : [];
  function pFrom(t, fill) {
    const l = RL.line, f = (x) => fill(x).replace(/^./, (a) => a.toUpperCase());
    return RL.clean([l("h", "Purpose"), l("p", f(t.purpose)), l("h", "Rules"), ...t.rules.map((x) => l("li", f(x))), l("h", "Procedure"), ...t.steps.map((x) => l("li", f(x))), l("h", "Exceptions"), l("p", "Any exception is written down with the reason, the extra risk, who approved it and the date it ends.")]);
  }
  function pAck(p, people, l, day2) {
    const n = { ok: 0, extra: [] };
    for (const x of l) {
      const who = people.find((y) => y.toLowerCase() === x.name.trim().toLowerCase());
      if (!who) {
        n.extra.includes(x.name) || n.extra.push(x.name);
        continue;
      }
      p.ack[who] = /^\d{4}-\d\d-\d\d$/.test(x.on) && x.on <= day2 ? x.on : day2, p.skip && (p.skip = p.skip.filter((y) => y !== who)), n.ok++;
    }
    return n;
  }
  const TOOLS = { pHeld, QMAP, QBANK, vPick, setClean, TY, kids, leaf, under, roll, epicOf, mayHold, kSync, kPlan, plus, due, stale, files, day, YEARS, later, vDate, vAgain, COLS, PRI, PG, kEmpty, kClean, kMove, RANKQ, RANK, RANKWHY, VQ, ALLQ, CONTRACT, VERDICT, ANS, vRank, vQuestions, concerns, vNeeds, vEmpty, vClean, PSTART, PSTATE, pEmpty, pStart, pState, pRead, pMust, pNeeds, pNext, pFree, pBase, pFrom, pAck, pClean, peopleClean: (v) => [...new Set(list(v, 2e3).map((x) => str(x, 200).trim()).filter((x) => x && x !== "__proto__"))] };
  typeof module < "u" ? module.exports = { TOOLS } : root.TOOLS = TOOLS;
})(this), (function(root) {
  const REVIEW = { empty: () => ({}), clean: () => ({}), dates: () => ({}), state: () => "", setLast: () => "", setNext: () => "" };
  typeof module < "u" ? module.exports = { REVIEW } : root.REVIEW = REVIEW;
})(this), (function(root) {
  const LOGO = '<img alt="" src="logo.svg">', esc = (x) => String(x).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[m]);
  function html(o) {
    let out = "", li = !1, box = !1, last = !1;
    const end = () => {
      li && (out += "</ul>", li = !1);
    };
    for (const [k, a, b] of o) {
      if (k === "li") {
        li || (out += "<ul>", li = !0), out += `<li>${esc(a)}</li>`;
        continue;
      }
      end(), last && k === "pb" && (out += "</div>", last = !1), k === "h2" && (out += '<div class="rone">', box = !0), k === "h1" && a === "Next review" && (out += '<div class="rone">', last = !0), out += k === "pb" ? '<div class="rpb"></div>' : k === "cover" ? `<div class="rcov"><div class="rlogo">${LOGO}<b>GRC Workbench</b></div><h1>${esc(a[0])}</h1><p class="rcl">${esc(a[1])}</p><dl><dt>Review dates</dt><dd>${esc(a[2])}</dd><dt>Reviewed by</dt><dd>${esc(a[3])}${a[4] ? `<span>${esc(a[4])}</span>` : ""}</dd></dl></div>` : k === "title" ? `<h1>${esc(a)}</h1>` : k === "sub" ? `<p class="rsub">${esc(a)}</p>` : k === "draft" ? `<p class="rdraft">${esc(a)}</p>` : k === "h1" ? `<h2>${esc(a)}</h2>` : k === "h2" ? `<h3>${esc(a)}</h3>` : k === "p" ? `<p>${esc(a)}</p>` : k === "kv" ? `<table class="rkv"><tbody>${a.map((r) => `<tr><th>${esc(r[0])}</th><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table>` : k === "tb" ? `<table class="rtb"><colgroup>${a.map((w) => `<col style="width:${(w / a.reduce((x, y) => x + y, 0) * 100).toFixed(1)}%">`).join("")}</colgroup><thead><tr>${b[0].map((x) => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>${b.slice(1).map((r) => `<tr>${r.map((x) => `<td>${esc(x).replace(/\n/g, "<br>")}</td>`).join("")}</tr>`).join("")}</tbody></table>` : k === "sign" ? `<div class="rsign"><b>${esc(a[0])}</b><span>${esc(a[1])}</span><span>${esc(a[2])}</span></div>` : "", box && k !== "h2" && (out += "</div>", box = !1), last && k === "sign" && (out += "</div>", last = !1);
    }
    return end(), out + (last ? "</div>" : "");
  }
  const PAGE = { html, esc };
  typeof module < "u" ? module.exports = { PAGE } : root.PAGE = PAGE;
})(this), (function(root) {
  const AFTER = { JOBS: [], month: (d) => String(d).slice(0, 7), said: () => "", doneIn: () => 0, nudge: () => null, waiting: () => [], cleanFu: () => [], cleanNt: () => [], cleanPf: () => [], cleanMc: () => ({}) };
  typeof module < "u" ? module.exports = { AFTER } : root.AFTER = AFTER;
})(this), (function(root) {
  const BLANKS = { FORMS: {} };
  typeof module < "u" ? module.exports = BLANKS : root.BLANKS = BLANKS;
})(this), (function(root) {
  const SAFE = { clean: () => [], state: () => "", later: () => !0, hold: (a, b) => b };
  typeof module < "u" ? module.exports = { SAFE } : root.SAFE = SAFE;
})(this), (function(root) {
  const PROOF = { clean: () => [], clues: () => [] };
  typeof module < "u" ? module.exports = { PROOF } : root.PROOF = PROOF;
})(this), (function(root) {
  const T = typeof module < "u" ? require("./tools").TOOLS : root.TOOLS, str = (v, n = 4e3) => typeof v == "string" ? v.slice(0, n) : "", ASK = [
    ["stop", "Could this be a use that is banned in Europe?", "Such as tricking people in harmful ways, scoring people’s behaviour to treat them badly, or reading emotions at work or school. If you aren’t sure, say yes and get advice."],
    ["area", "Is it used in a sensitive area?", "Hiring, managing staff, education, credit, insurance, health, essential services, policing or borders."],
    ["people", "Does it make or shape a decision about a person?", "Such as ranking, rejecting, pricing, flagging or scoring a customer, applicant or employee."],
    ["cust", "Does it use customer, staff or other personal information?", "Count what people paste into it."],
    ["eu", "Could it affect people in Europe?", "Customers, applicants, staff or website visitors there."]
  ], LEVEL = { stop: "Prohibited", high: "High", elevated: "Elevated", standard: "Standard", none: "Not ranked" }, LOOK = { stop: "critical", high: "high", elevated: "medium", standard: "low", none: "none" }, WHY = { stop: "Stop using it now, and get legal advice before anyone turns it back on.", high: "It can seriously affect someone’s life. Assess it before use, keep a person in charge, and review it every three months.", elevated: "It uses personal information or reaches Europe. Assess it, tell people about it, and review it twice a year.", standard: "Low risk if people follow the staff rules. Look at it once a year.", none: "Answer the five questions to see the level." }, FROM = { tool: ["A tool we pay for", "Software or a service made by another company."], part: ["A feature inside another tool", "Often switched on in an update."], own: ["Something we built", "Including a model you trained or changed."], staff: ["Staff signed up themselves", "Nobody approved it yet."] }, STATE = { review: ["Under review", "Being checked. Don’t rely on it yet."], ok: ["Approved", "People may use it as described."], block: ["Blocked", "Turned off or not allowed."], gone: ["Retired", "No longer used."] }, CTRL = [
    ["check", "We checked it against the banned uses", "high elevated standard"],
    ["use", "Its approved use is written down, and staff know the limits", "high elevated standard"],
    ["vendor", "The vendor answered our AI questions", "high elevated standard", 1],
    ["impact", "An impact assessment is done and signed", "high elevated"],
    ["privacy", "Privacy was reviewed, and the contract stops training on our information", "high elevated"],
    ["safe", "It was tested for leaks and trick questions", "high elevated"],
    ["tell", "People are told they are dealing with AI, and who to ask", "high elevated"],
    ["person", "A trained person can review, overrule or stop it", "high"],
    ["fair", "Results were compared across groups of people, using our own data", "high"],
    ["logs", "Logs are on, and someone checks mistakes on set dates", "high"],
    ["fall", "We have another way to work if it fails", "high"]
  ], MONTHS = { high: 3, elevated: 6, standard: 12 }, TEXT = ["n", "w", "o", "from", "data", "vn", "by", "on", "nx", "note", "st"], empty = () => ({ ...Object.fromEntries(TEXT.map((k) => [k, ""])), st: "review", r: {}, c: [], auto: !0, fl: [] }), level = (a) => a.r.stop === "y" ? "stop" : a.r.area === "y" || a.r.people === "y" ? "high" : ASK.some(([k]) => !a.r[k]) ? "none" : a.r.cust === "y" || a.r.eu === "y" ? "elevated" : "standard", live = (a) => a.st !== "gone" && a.st !== "block", controls = (a) => {
    const l = level(a);
    return CTRL.filter(([, , on, bought]) => on.split(" ").includes(l) && !(bought && a.from === "own"));
  }, addMonths = (d, n) => {
    const [y, m, x] = d.split("-").map(Number), t = new Date(y, m - 1 + n, 1), end = new Date(t.getFullYear(), t.getMonth() + 1, 0).getDate();
    return T.day(new Date(t.getFullYear(), t.getMonth(), Math.min(x, end)));
  }, date = (a) => {
    a.auto && /^\d{4}-\d\d-\d\d$/.test(a.on) && (a.nx = MONTHS[level(a)] ? addMonths(a.on, MONTHS[level(a)]) : "");
  }, role = (a) => a.from ? a.from === "own" ? "You are probably the provider. European law puts most of the work on you." : "You are probably the deployer. If you put your name on it, or change it a lot, you can become the provider." : "";
  function needs(a, today) {
    if (!live(a)) return [];
    const o = [], l = level(a);
    if (a.n.trim() || o.push("Name the system"), a.o.trim() || o.push("Name an owner"), a.from || o.push("Say where it came from"), l === "none")
      return o.push("Answer the five questions"), o;
    if (l === "stop")
      return o.push("Stop using it and mark it blocked"), o;
    const left = controls(a).filter(([k]) => !a.c.includes(k)).length;
    return left && o.push(`Put ${left} more ${left === 1 ? "control" : "controls"} in place`), a.st === "review" && o.push("Decide whether to approve it"), a.st === "ok" && !a.by.trim() && o.push("Record who approved it"), a.st === "ok" && !a.on ? o.push("Add the date of the last review") : a.nx && a.nx < today && o.push("Review is overdue"), o;
  }
  const unassessed = (l, today) => l.filter((a) => live(a) && level(a) === "high" && (!a.c.includes("impact") || !a.on || a.nx && a.nx < today)), START = [["Writing assistant", "Drafts emails, summaries and documents", "tool"], ["Meeting notes", "Records meetings and writes notes", "part"], ["Website chatbot", "Answers customer questions", "tool"], ["Hiring tool", "Ranks or screens job applicants", "part"], ["Code assistant", "Suggests code to developers", "tool"], ["Image or video maker", "Makes pictures or video for marketing", "tool"], ["Fraud or risk scoring", "Scores customers or payments", "part"], ["Forecasting", "Predicts sales, stock or staffing", "own"], ["Personal chat accounts", "Staff use public AI tools on their own accounts", "staff"]], start = (n) => {
    const x = START.find((y) => y[0] === n);
    return x ? { ...empty(), n: x[0], w: x[1], from: x[2] } : empty();
  };
  function clean(y) {
    if (!y || typeof y != "object") return null;
    const a = empty();
    for (const k of TEXT) a[k] = str(y[k]);
    Object.hasOwn(STATE, a.st) || (a.st = "review"), Object.hasOwn(FROM, a.from) || (a.from = "");
    for (const [k] of ASK) y.r && ["y", "n"].includes(y.r[k]) && (a.r[k] = y.r[k]);
    return a.c = CTRL.map(([k]) => k).filter((k) => Array.isArray(y.c) && y.c.includes(k)), a.auto = y.auto !== !1, a.fl = T.files(y.fl), a;
  }
  const AI = { ASK, LEVEL, LOOK, WHY, FROM, STATE, CTRL, MONTHS, START, start, empty, level, live, controls, date, role, needs, unassessed, clean };
  typeof module < "u" ? module.exports = { AI } : root.AI = AI;
})(this), (function(root) {
  const NAMES = "n_oc=Organizational Context|n_rm=Risk Management Strategy|n_rr=Roles, Responsibilities, and Authorities|n_po=Policy|n_ov=Oversight|n_sc=Cybersecurity Supply Chain Risk Management|n_am=Asset Management|n_ra=Risk Assessment|n_im=Improvement|n_aa=Identity Management, Authentication, and Access Control|n_at=Awareness and Training|n_ds=Data Security|n_ps=Platform Security|n_ir=Technology Infrastructure Resilience|n_cm=Continuous Monitoring|n_ae=Adverse Event Analysis|n_ma=Incident Management|n_an=Incident Analysis|n_co=Incident Response Reporting and Communication|n_mi=Incident Mitigation|n_rp=Incident Recovery Plan Execution|n_rc=Incident Recovery Communication|i_context=Context of the organization|i_lead=Leadership|i_risk=Risk assessment and treatment|i_plan=Planning: objectives and changes|i_support=Support|i_operate=Operation|i_check=Performance evaluation|i_improve=Improvement".trim().split(/[\n|]/).map((x) => {
    const i = x.indexOf("=");
    return [x.slice(0, i), x.slice(i + 1)];
  }), GROUPS = {
    iso: {
      "Management system": "Clauses 4 to 10",
      Organization: "Organizational controls",
      People: "People controls",
      Physical: "Physical controls",
      Technology: "Technological controls"
    }
  }, S = ["section", "sections"], TERM = {
    ca: [
      "Questions",
      "requirement",
      "requirements",
      "family"
    ],
    nist: [
      "Questions",
      "category",
      "categories",
      "function"
    ],
    iso: [
      "Questions",
      "section",
      "sections",
      "theme"
    ]
  }, uniq = (l) => [...new Set(l)], some = (l, max = 3) => l.length > max ? `${l.slice(0, 2).join(", ")} and ${l.length - 2} more` : l.join(", ");
  function code(t, mode, show) {
    const p = mode === "both" ? "ca" : mode === "both2" ? t.q.some((q) => (q.refs.ca2 || []).length) ? "ca2" : "us2" : mode, r = uniq(t.q.flatMap((q) => q.refs[p] || []).filter((x) => x !== "Good_practice" && x !== "To_confirm")), n = (l, one, many) => l.length ? `${l.length > 1 ? many : one} ${some(l)}` : "";
    if (["iso", "iso77", "iso30", "a42"].includes(p)) {
      const a = r.filter((x) => x.startsWith("A.")), k = r.filter((x) => !x.startsWith("A."));
      return [n(uniq(k.map((x) => x.split(/[._]/)[0])), "Clause", "Clauses"), n(a, "Annex", "Annex")].filter(Boolean).join("; ");
    }
    return p === "soc2" && t.id === "s_more" ? "A1, C1, PI1 and P" : p === "soc2" ? some(uniq(r.map((x) => x.split(".")[0])).filter((x) => x !== "Planning")) : p === "pci" ? n(uniq(r.map((x) => x.split(".")[0])).sort((a, b) => a - b), "Requirement", "Requirements") : ["aic", "hr", "hca", "rmf"].includes(p) ? "" : p === "air" ? r[0].split("_")[0] : some(r.map(show));
  }
  function apply(all) {
    const by = new Map(NAMES);
    for (const t of all) {
      by.has(t.id) && by.get(t.id).toLowerCase() !== t.title.toLowerCase() && (t.plain = t.title), by.has(t.id) && (t.title = by.get(t.id));
      const g = GROUPS[t.pack];
      g && Object.hasOwn(g, t.group) && (t.group = g[t.group]);
    }
  }
  const TERMS = { NAMES, TERM, code, apply };
  typeof module < "u" ? module.exports = { TERMS } : root.TERMS = TERMS;
})(this), (function(root) {
  const { TOOLS: T } = typeof module < "u" ? require("./tools") : root, str = (v, n = 4e3) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], id = () => Math.random().toString(36).slice(2, 10), isId = (x) => /^[a-z0-9]{1,12}$/.test(x), keep = (y, f, keys) => {
    for (const k of keys) f[k] = str(y[k]);
    return f;
  }, RST = { open: "To do", ready: "Ready to send", sent: "Sent", back: "Sent back", ok: "Accepted" }, aEmpty = () => ({ id: id(), n: "", by: "", u: "", from: "", to: "", done: !1, rq: [] }), rEmpty = (n) => ({ id: id(), ref: "", n: n || "", o: "", u: "", st: "open", x: "", g: "", lk: [], no: [], ev: [], fl: [] });
  function aClean(y, ev) {
    if (!y || typeof y != "object") return null;
    const a = keep(y, aEmpty(), ["n", "by", "u", "from", "to"]);
    return isId(y.id) && (a.id = y.id), a.done = y.done === !0, a.rq = list(y.rq, 1e3).filter((r) => r && typeof r == "object").map((r) => {
      const o = keep(r, rEmpty(), ["ref", "n", "o", "u", "x", "g"]);
      for (const k of ["lk", "no"]) o[k] = [...new Set(list(r[k], 50))].filter((z) => typeof z == "string" && /^[a-z0-9]{1,8}:[a-z0-9_]{1,30}$/i.test(z));
      return isId(r.id) && (o.id = r.id), Object.hasOwn(RST, r.st) && (o.st = r.st), o.ev = [...new Set(list(r.ev, 100))].filter((k) => ev.has(k)), o.fl = T.files(r.fl), o;
    }), a;
  }
  const open = (r) => ["open", "back"].includes(r.st), late = (r, a, day) => (open(r) || r.st === "ready") && !!(r.u || a.u) && (r.u || a.u) < day, left = (a, day) => a.rq.filter((r) => open(r) || late(r, a, day)).length, proofs = (r, ev) => [...r.ev.map((k) => ev.find((x) => x.id === k)).filter(Boolean)];
  function rNeeds(r, a, ev, day) {
    if (r.st === "ok") return [];
    const o = [];
    return r.n.trim() || o.push("Write what the auditor asked for"), r.o.trim() || o.push("Name an owner"), !r.ev.length && !r.fl.length && o.push("Attach a file or link evidence"), proofs(r, ev).some((x) => T.stale(x, day)) && o.push("Renew the evidence that is out of date"), r.st === "back" ? o.push("Fix what the auditor sent back") : r.st === "open" && !o.length ? o.push("Check it, then mark it ready to send") : r.st === "ready" && o.push("Send it to the auditor"), o;
  }
  const lines = (text) => String(text).slice(0, 2e5).split(/\r?\n/).map((l) => l.replace(/^[\s•*\-–]+/, "").trim()).filter(Boolean).slice(0, 500).map((l) => {
    const m = /^((?:[A-Za-z]{0,6}[-.]?\d[\w.\-]*|[A-Z]{1,6}-\d+))(?:[):]\s*|\.?\s+|\.(?=[A-Za-zÀ-ÿ]{2}))(\S.*)$/.exec(l), r = rEmpty((m ? m[2] : l).slice(0, 2e3));
    return m && (r.ref = m[1].replace(/[.):]+$/, "")), r;
  }), again = (a) => ({ ...aEmpty(), n: /\b20\d\d\b/.test(a.n) ? a.n.replace(/\b20\d\d\b/, (y) => +y + 1) : `${a.n} (next)`, by: a.by, rq: a.rq.map((r) => ({ ...rEmpty(r.n), ref: r.ref, g: r.g, x: r.x, lk: [...r.lk], o: r.o, ev: [...r.ev] })) }), CAT = ["Company", "People", "Access", "Data", "Systems", "Incidents", "Vendors", "Privacy", "AI", "Other"], qEmpty = (q) => ({ id: id(), q: q || "", a: "", c: "Other", by: "", on: "", r: 12, x: "" }), RENEW = { 0: "No reminder", 3: "Every 3 months", 6: "Every 6 months", 12: "Every year", 24: "Every 2 years" };
  function qClean(y) {
    if (!y || typeof y != "object") return null;
    const q = keep(y, qEmpty(), ["q", "a", "by", "on", "x"]);
    return isId(y.id) && (q.id = y.id), CAT.includes(y.c) && (q.c = y.c), q.r = Object.hasOwn(RENEW, y.r) ? +y.r : 12, q;
  }
  const qDue = (q) => q.r && q.on && q.a.trim() ? T.plus(q.on, q.r) : "", qState = (q, day) => q.a.trim() ? !q.by.trim() || !q.on ? "draft" : qDue(q) && qDue(q) < day ? "late" : "ok" : "empty", QS = { empty: "No answer yet", draft: "Draft", late: "Check again", ok: "Approved" }, COMMON = [
    ["Do you have an information security policy, and who approves it?", "Company", "Say who approved it, when, and how often it is reviewed."],
    ["Who is responsible for security in your company?", "Company", "Give a job title and a contact for security questions."],
    ["Do you hold a security certificate or an independent report, such as ISO 27001 or SOC 2?", "Company", "If you don’t, say so and say what you follow instead. Never claim a certificate you don’t hold."],
    ["Do you carry out risk assessments, and how often?", "Company", "Say how often, and who sees the result."],
    ["Do you run background checks on staff?", "People", "Say which roles, and what the law lets you check."],
    ["Do staff receive security training?", "People", "Say when they get it, how often, and how you track it."],
    ["How do you remove access when someone leaves?", "People", "Give a time, such as the same day, and who does it."],
    ["Do you require multi-factor authentication?", "Access", "Say which systems, and whether anyone is excepted."],
    ["How do you decide who can see our data, and how often do you review it?", "Access", "Describe approval, least access and how often you review."],
    ["What are your password rules?", "Access", "Give the length, and say if you use a password manager."],
    ["Is our data encrypted when it is stored and when it is sent?", "Data", "Say yes or no for each, and the method."],
    ["Where is our data stored?", "Data", "Name the country and the hosting company."],
    ["How do you return or delete our data when the contract ends?", "Data", "Give a number of days, and say if you confirm it in writing."],
    ["How do you back up data, and when did you last test a restore?", "Data", "Give how often, where, and the date of the last test."],
    ["How quickly do you install security updates?", "Systems", "Give a number of days for serious ones."],
    ["Do all your computers have malware protection?", "Systems", "Say which product, and who watches the alerts."],
    ["Do you test your systems for weaknesses?", "Systems", "Say scans or penetration tests, how often, and by whom."],
    ["Do you keep activity logs, and for how long?", "Systems", "Say what is logged, who reviews it and how long it is kept."],
    ["Do you have an incident response plan, and have you tested it?", "Incidents", "Give the date of the last test."],
    ["How quickly will you tell us about a security incident?", "Incidents", "Give a number of hours. Check that it matches your contracts."],
    ["Have you had a security incident in the past three years?", "Incidents", "Tell the truth, and ask a leader or lawyer to check this answer before you send it."],
    ["Which other companies will handle our data?", "Vendors", "List them, what they do and where they are."],
    ["How do you check the security of your own vendors?", "Vendors", "Describe how you rank, question and review them."],
    ["Do you follow privacy laws that apply to us, and who is your privacy contact?", "Privacy", "Name the laws that apply and your privacy officer."],
    ["Do you use AI with our data?", "AI", "Say which tools, what they see, and whether our data trains any model."]
  ], common = (n) => ({ ...qEmpty(COMMON[n][0]), c: COMMON[n][1] }), STOP = new Set("a an and any are as at be been by can could do does for from had has have how if in into is it its may of on or our please that the their them then there these they this to us was we what when where which who will with would you your yes no describe provide explain list company organization organisation".split(" ")), SAME = [["mfa", "2fa", "multifactor", "twofactor", "twostep"], ["encrypt", "encryption", "encrypted", "cryptography"], ["breach", "incident"], ["vendor", "supplier", "subprocessor", "subcontractor", "thirdparty", "subprocessors"], ["patch", "update"], ["staff", "employee", "personnel", "worker"], ["data", "information"], ["antivirus", "malware", "antimalware"], ["pentest", "penetration", "weakness", "vulnerability", "vulnerabilities"], ["delete", "destroy", "erase", "disposal"], ["policy", "policies"], ["certificate", "certification", "certified"], ["training", "train", "awareness"], ["store", "stored", "storage", "rest", "located", "hosted"], ["send", "sent", "transit", "transmission"], ["restore", "recovery"], ["notify", "tell", "notification", "inform"], ["screening", "background"], ["log", "logs", "logging"]], ROOT = new Map(SAME.flatMap((l) => l.map((w) => [w, l[0]]))), words = (s) => [...new Set(String(s).toLowerCase().replace(/multi[- ]factor/g, "multifactor").replace(/two[- ]factor/g, "twofactor").replace(/two[- ]step/g, "twostep").replace(/third[- ]part(y|ies)/g, "thirdparty").replace(/[^a-z0-9àâçéèêëîïôûùüÿœ ]/g, " ").split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w)).map((w) => ROOT.get(w) || ROOT.get(w.replace(/(es|s)$/, "")) || w.replace(/(ing|ed|es|s)$/, "")))];
  function matcher(book) {
    const B = book.map((q) => ({ q, w: new Set(words(q.q)) })), all = [...COMMON.map((c) => new Set(words(c[0]))), ...B.map((b) => b.w)], df = /* @__PURE__ */ new Map();
    for (const b of all) for (const w of b) df.set(w, (df.get(w) || 0) + 1);
    const v = (w) => df.has(w) ? Math.log(1 + all.length / df.get(w)) + 0.3 : 1.2, size = (l) => Math.sqrt([...l].reduce((t, w) => t + v(w) ** 2, 0)) || 1;
    return (text) => {
      const w = words(text), a = size(w);
      return B.map(({ q, w: x }) => ({ q, s: w.filter((y) => x.has(y)).reduce((t, y) => t + v(y) ** 2, 0) / (a * size(x)) })).filter((m) => m.s >= 0.3).sort((x, y) => y.s - x.s).slice(0, 3);
    };
  }
  const nEmpty = () => ({ id: id(), n: "", u: "", sent: "", it: [] }), item = (q) => ({ q: str(q, 2e3), a: "", k: "", ok: !1 });
  function nClean(y, ids) {
    if (!y || typeof y != "object") return null;
    const n = keep(y, nEmpty(), ["n", "u", "sent"]);
    return isId(y.id) && (n.id = y.id), n.it = list(y.it, 500).filter((x) => x && str(x.q).trim()).map((x) => ({ q: str(x.q, 2e3), a: str(x.a), k: ids.has(x.k) ? x.k : "", ok: x.ok === !0 })), n;
  }
  function suggest(n, book, day) {
    const m = matcher(book.filter((q) => q.a.trim()));
    let c = 0;
    for (const x of n.it) if (!x.a.trim()) {
      const [b] = m(x.q);
      b && b.s >= 0.45 && (x.a = b.q.a, x.k = b.q.id, x.ok = !1, c++);
    }
    return c;
  }
  const ask = (text) => String(text).slice(0, 2e5).split(/\r?\n/).map((l) => l.replace(/^\s*(?:[•*\-–]|\(?\d+(?:\.\d+)*[.):]?|[A-Za-z][.)])\s+/, "").trim()).filter((l) => l.length > 5).slice(0, 500);
  function clean(x, b) {
    const ev = new Set(b.ev.map((e) => e.id));
    b.au = list(x.au, 200).map((y) => aClean(y, ev)).filter(Boolean), b.qa = list(x.qa, 2e3).map(qClean).filter(Boolean);
    const ids = new Set(b.qa.map((q) => q.id));
    b.qs = list(x.qs, 500).map((y) => nClean(y, ids)).filter(Boolean);
  }
  const AUD = { id, RST, aEmpty, rEmpty, left, late, open, proofs, rNeeds, lines, again, CAT, RENEW, qEmpty, qDue, qState, QS, COMMON, common, words, matcher, nEmpty, item, suggest, ask, clean };
  typeof module < "u" ? module.exports = { AUD } : root.AUD = AUD;
})(this), (function(root) {
  const { TOOLS: T } = typeof module < "u" ? require("./tools") : root, str = (v, n = 300) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], id = () => Math.random().toString(36).slice(2, 10), ST = { cert: ["Certified", "An accredited body checked you and gave you a certificate."], rep: ["Report available", "An independent auditor or tester wrote a report, such as SOC 2."], self: ["Self-assessed", "You checked yourselves against the standard."], work: ["Working toward it", "You have started, but nothing has been issued yet."] }, SHOWN = { cert: "Certified", rep: "Report available", self: "Self-assessed", work: "In progress" }, NAMES = [], empty = () => ({ id: id(), n: "", st: "", by: "", no: "", on: "", ex: "", sc: "", pub: !1, fl: [] }), late = (c, day) => !!c.ex && c.ex < day, state = (c, day) => c.st ? c.st !== "work" && late(c, day) ? "late" : c.st : "new";
  function needs(c, day) {
    const o = [];
    return c.n.trim() || o.push("Name the standard or report"), c.st || o.push("Say what you have"), (c.st === "cert" || c.st === "rep") && (c.by.trim() || o.push("Say who issued it"), c.on || o.push("Add the date it was issued"), c.st === "cert" && !c.ex && o.push("Add the date it runs out"), c.fl.length || o.push("Attach the certificate or report")), c.st === "self" && !c.on && o.push("Add the date you finished"), c.st !== "work" && late(c, day) && o.push("Renew it, or take it off your page"), o;
  }
  const live = (c, day) => c.pub && !needs(c, day).length, blank = () => ({ t: "", m: "", c: [], p: [], q: [], s: [] });
  function clean(y, pl, qa) {
    const o = blank();
    if (!y || typeof y != "object") return o;
    o.t = str(y.t, 1500), o.m = str(y.m, 200), o.c = list(y.c, 200).filter((c) => c && typeof c == "object").map((c) => ({ ...empty(), .../^[a-z0-9]{1,12}$/.test(c.id) ? { id: c.id } : {}, n: str(c.n), st: Object.hasOwn(ST, c.st) ? c.st : "", by: str(c.by), no: str(c.no, 100), on: str(c.on, 10), ex: str(c.ex, 10), sc: str(c.sc, 1e3), pub: c.pub === !0, fl: T.files(c.fl) }));
    const P = new Set(pl.map((p) => p.id)), Q = new Set(qa.map((q) => q.id));
    return o.p = [...new Set(list(y.p, 500))].filter((x) => P.has(x)), o.q = [...new Set(list(y.q, 500))].filter((x) => Q.has(x)), o.s = [...new Set(list(y.s, 500).map((x) => str(x, 200)))].filter(Boolean), o;
  }
  function page(s, day, AUD) {
    const t = s.tc;
    return {
      us: s.s.name.trim(),
      intro: t.t.trim(),
      mail: /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(t.m.trim()) ? t.m.trim() : "",
      day,
      certs: t.c.filter((c) => live(c, day)).map((c) => ({ n: c.n, look: SHOWN[c.st], by: c.by, no: c.no, on: c.on, ex: c.ex, sc: c.sc, st: c.st })),
      policies: s.pl.filter((p) => t.p.includes(p.id) && T.pState(p, day) === "live").map((p) => ({ n: p.n, on: p.on })),
      answers: s.qa.filter((q) => t.q.includes(q.id) && AUD.qState(q, day) === "ok").map((q) => ({ q: q.q, a: q.a })),
      vendors: s.vd.filter((v) => !v.ended && v.n.trim() && t.s.includes(v.n)).map((v) => ({ n: v.n, s: v.s }))
    };
  }
  const TRUST = { ST, SHOWN, NAMES, empty, state, needs, live, blank, clean, page };
  typeof module < "u" ? module.exports = { TRUST } : root.TRUST = TRUST;
})(this), (function(root) {
  const PRAC = { PASS: 80, VIEW: {}, READY: [], FRP: [], clean: () => ({ fw: [], rs: [] }), item: () => ({}), fresh: () => ({}), usable: () => [], copy: (x) => x, score: () => ({}) };
  typeof module < "u" ? module.exports = { PRAC } : root.PRAC = PRAC;
})(this), (function(root) {
  const COURSE = { COURSES: [], TOPICS: [], ASKED: [], PASS: 80, course: () => null, topic: () => null, exam: () => [], lesson: () => [], mark: () => ({}), needs: () => !1, setNeed() {
  }, standing: () => "", needClean: () => ({}) };
  typeof module < "u" ? module.exports = { COURSE } : root.COURSE = COURSE;
})(this), (function(root) {
  const { TOOLS: T } = typeof module < "u" ? require("./tools") : root, two = (n) => String(n).padStart(2, "0"), iso = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`, from = (day) => {
    const [y, m, d] = day.split("-").map(Number);
    return new Date(y, m - 1, d);
  }, add = (day, n) => {
    const d = from(day);
    return d.setDate(d.getDate() + n), iso(d);
  }, DAYS = [["sunday", "sun", "dimanche"], ["monday", "mon", "lundi"], ["tuesday", "tue", "mardi"], ["wednesday", "wed", "mercredi"], ["thursday", "thu", "jeudi"], ["friday", "fri", "vendredi"], ["saturday", "sat", "samedi"]], MON = ["jan", "f[eé]v|feb", "mar", "a[pv]r", "ma[iy]", "jui?n", "jui?l", "a[ou][uûg]", "sep", "oct", "nov", "d[eé]c"], NUM = { a: 1, one: 1, un: 1, une: 1, two: 2, deux: 2, three: 3, trois: 3 };
  function when(text, day) {
    const t = ` ${text}`, now = from(day), tail = (re) => {
      const m2 = new RegExp(`\\s(?:(?:by|due|on|before|pour|avant|le|d'ici)\\s+)*(${re})\\s*$`, "iu").exec(t);
      return m2 && [m2[1].toLowerCase(), m2[0]];
    };
    let m;
    if ((m = tail("\\d{4}-\\d{2}-\\d{2}")) && iso(from(m[0])) === m[0]) return [m[0], m[1]];
    if (m = tail("today|aujourd[’']hui")) return [day, m[1]];
    if (m = tail("tomorrow|demain")) return [add(day, 1), m[1]];
    if (m = tail("next week|la semaine prochaine|semaine prochaine")) return [add(day, (8 - now.getDay()) % 7 || 7), m[1]];
    if (m = tail("next month|le mois prochain|mois prochain")) return [iso(new Date(now.getFullYear(), now.getMonth() + 1, 1)), m[1]];
    if (m = tail("(?:in|dans) (?:\\d{1,3}|an?|one|two|three|une?|deux|trois) (?:days?|weeks?|months?|jours?|semaines?|mois)")) {
      const [, n, u] = m[0].split(/\s+/), k = +n || NUM[n] || 1;
      return [/^(w|s)/.test(u) ? add(day, k * 7) : /^mo/.test(u) ? T.plus(day, k) : add(day, k), m[1]];
    }
    const wd = DAYS.map((x) => x.join("|")).join("|");
    if (m = tail(`(?:next |this )?(?:${wd})(?: prochain)?`)) {
      const w = m[0].replace(/^(next|this) | prochain$/g, ""), i = DAYS.findIndex((x) => x.includes(w));
      return [add(day, (i - now.getDay() + 7) % 7 || 7), m[1]];
    }
    const date = (d, mon) => {
      const i = MON.findIndex((x2) => new RegExp(`^(${x2})`, "i").test(mon));
      if (i < 0) return "";
      let y = now.getFullYear(), x = new Date(y, i, d);
      return x.getDate() !== d ? "" : (iso(x) < day && (x = new Date(++y, i, d)), iso(x));
    }, mm = MON.map((x) => `(?:${x})[a-zéû]*\\.?`).join("|");
    if (m = tail(`(?:${mm}) \\d{1,2}(?:st|nd|rd|th)?`)) {
      const [a, b] = m[0].split(" "), d = date(parseInt(b, 10), a);
      if (d) return [d, m[1]];
    }
    if (m = tail(`\\d{1,2}(?:st|nd|rd|th|er)? (?:${mm})`)) {
      const [a, b] = m[0].split(" "), d = date(parseInt(a, 10), b);
      if (d) return [d, m[1]];
    }
    return null;
  }
  const PR = { high: "high", urgent: "high", haute: "high", élevée: "high", medium: "med", med: "med", moyenne: "med", low: "low", basse: "low", faible: "low" };
  function read(line, people, epics, day) {
    let s = line.replace(/\s+/g, " ").trim();
    const o = { n: "", o: "", p: "", u: "", pa: "" };
    s = s.replace(/(^|\s)!([\p{L}]+)/gu, (m, a, w) => PR[w.toLowerCase()] ? (o.p = PR[w.toLowerCase()], a) : m), s = s.replace(/(^|\s)@("[^"]+"|[\p{L}\p{M}'’.-]+)/gu, (m, a, w) => {
      const x = w.replace(/"/g, "").toLowerCase();
      return o.o = people.find((p) => p.toLowerCase() === x) || people.find((p) => p.toLowerCase().split(/\s+/).some((y) => y === x)) || people.find((p) => p.toLowerCase().startsWith(x)) || w.replace(/"/g, ""), a;
    }), s = s.replace(/(^|\s)#([\p{L}\d]+)/gu, (m, a, w) => {
      const e = epics.find((x) => x.n.toLowerCase().replace(/[^\p{L}\d]/gu, "").includes(w.toLowerCase()));
      return e ? (o.pa = e.id, a) : m;
    }).replace(/\s+/g, " ").trim();
    const d = when(s, day);
    return d && ` ${s}`.length > d[1].length + 1 && (o.u = d[0], s = ` ${s}`.slice(0, -d[1].length).trim()), o.n = s.slice(0, 1e3), o;
  }
  const REP = { "": "Never", w: "Every week", m: "Every month", q: "Every 3 months", y: "Every year" };
  function again(k, day) {
    if (!k.rp) return null;
    const base = k.u && k.u > day ? k.u : day, u = k.rp === "w" ? add(base, 7) : T.plus(base, { m: 1, q: 3, y: 12 }[k.rp]), x = { ...T.kEmpty(), ...k, id: T.kEmpty().id, no: 0, st: "todo", end: "", sd: "", u, c: day, m: [], ck: k.ck.map((c) => ({ t: c.t, ok: !1 })), k: "" };
    return k.rp = "", x;
  }
  const RAW = `
= Get ready for CPCSC Level 1 | For a first defence contract. | Se préparer au niveau 1 du CPCSC | Pour un premier contrat de défense.
List every place contract information is kept | 7 | high | Dresser la liste des endroits où se trouvent les renseignements du contrat
Give each person their own login | 14 | high | Donner à chaque personne son propre accès
Turn on 2FA for email and remote access | 14 | high | Activer la 2FA pour le courriel et l’accès à distance
Lock the rooms and cabinets that hold contract work | 21 | med | Verrouiller les pièces et armoires qui contiennent le travail du contrat
Wipe or destroy old drives and record it | 28 | med | Effacer ou détruire les vieux disques et le noter
Check that antivirus and updates run on every computer | 28 | high | Vérifier l’antivirus et les mises à jour sur chaque ordinateur
Answer the Level 1 questions and attach proof | 42 | med | Répondre aux questions du niveau 1 et joindre les preuves
Have a senior leader review the result | 49 | med | Faire réviser le résultat par un haut dirigeant
= First 30 days of security | For a company starting from nothing. | Les 30 premiers jours de sécurité | Pour une entreprise qui part de zéro.
Choose who is responsible for security | 2 | high | Choisir le responsable de la sécurité
List your computers, phones and online services | 5 | high | Dresser la liste des ordinateurs, téléphones et services en ligne
Turn on 2FA for email, banking and admin accounts | 7 | high | Activer la 2FA pour le courriel, la banque et les comptes d’administrateur
Back up what matters and restore one file as a test | 14 | high | Sauvegarder l’essentiel et restaurer un fichier pour essai
Write a one-page plan for a security incident | 18 | med | Rédiger un plan d’une page en cas d’incident
Give all staff the awareness course | 24 | med | Faire suivre le cours de sensibilisation à tout le personnel
Remove accounts nobody uses | 28 | med | Retirer les comptes inutilisés
= Prepare for an audit | From the auditor’s list to the closing meeting. | Préparer un audit | De la liste de l’auditeur à la réunion de clôture.
Get the auditor’s list and import it | 2 | high | Obtenir la liste de l’auditeur et l’importer
Give each request an owner and a date | 4 | high | Donner à chaque demande un responsable et une date
Collect the evidence and check the dates on it | 14 | high | Recueillir les preuves et vérifier leurs dates
Have someone else read everything before it is sent | 18 | med | Faire relire le tout par une autre personne avant l’envoi
Tell the people who will be interviewed | 20 | med | Avertir les personnes qui seront interviewées
Share the documents with the auditor | 21 | high | Partager les documents avec l’auditeur
Turn each finding into a task | 35 | med | Transformer chaque constat en tâche
= Someone new starts | The same steps every time. | Une nouvelle personne arrive | Les mêmes étapes chaque fois.
Sign the confidentiality agreement | 0 | high | Signer l’entente de confidentialité
Create their accounts with only the access they need | 1 | high | Créer ses comptes avec seulement l’accès nécessaire
Turn on 2FA with them | 1 | high | Activer la 2FA avec la personne
Hand over the laptop and record its number | 1 | med | Remettre le portable et noter son numéro
Have them read the policies | 5 | med | Lui faire lire les politiques
Have them pass the awareness course | 10 | med | Lui faire réussir le cours de sensibilisation
= Someone leaves | So no access is forgotten. | Une personne quitte | Pour n’oublier aucun accès.
Turn off all their accounts on the last day | 0 | high | Fermer tous ses comptes le dernier jour
Collect the laptop, phone, keys and badge | 0 | high | Récupérer le portable, le téléphone, les clés et le badge
Change any password they shared with others | 1 | high | Changer les mots de passe qu’elle partageait
Move their files to a named owner | 5 | med | Transférer ses fichiers à un responsable nommé
Check the access lists once more | 7 | med | Vérifier les listes d’accès une dernière fois`, FRL = [], PLANS = [];
  for (const l of RAW.trim().split(`
`))
    if (l[0] === "=") {
      const [n, x, a, b] = l.slice(2).split(" | ");
      PLANS.push({ n, x, it: [] }), FRL.push([n, a], [x, b]);
    } else {
      const [n, d, p, f] = l.split(" | ");
      PLANS[PLANS.length - 1].it.push([n, +d, p]), FRL.push([n, f]);
    }
  function use(l, i, day, tr = (x) => x) {
    const p = PLANS[i], e = { ...T.kEmpty(), ty: "epic", n: tr(p.n), x: tr(p.x), sd: day, u: add(day, Math.max(...p.it.map((x) => x[1]))), c: day };
    l.push(e);
    for (const [n, d, pr] of p.it) l.push({ ...T.kEmpty(), n: tr(n), pa: e.id, sd: day, u: add(day, d), p: pr, c: day });
    return T.kSync(l, day), e;
  }
  const PLAN = { read, when, again, use, add, REP, PLANS, FRL };
  typeof module < "u" ? module.exports = { PLAN } : root.PLAN = PLAN;
})(this), (function(root) {
  const { TOOLS: T } = typeof module < "u" ? require("./tools") : root, str = (v, n = 300) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], id = () => Math.random().toString(36).slice(2, 10), MAX = 60 * 1024 * 1024, empty = (day) => ({ id: id(), who: "", org: "", note: "", au: "", rq: [], pl: [], ev: [], ex: T.plus(day, 1), mark: !0, save: !1, on: "", n: 0, back: "", ended: !1, lk: null }), state = (g, day) => g.ended ? "ended" : g.on ? g.ex < day ? "late" : g.back ? "back" : "live" : "draft", STATE = { draft: "Not shared yet", live: "Shared", back: "They answered", late: "Past its date", ended: "Ended" }, LOOK = { draft: "none", live: "sentl", back: "low", late: "medium", ended: "na" };
  function contents(s, g) {
    const a = s.au.find((x) => x.id === g.au), o = [];
    if (a) for (const r of a.rq) g.rq.includes(r.id) && o.push({ id: r.id, kind: "rq", ref: r.ref, n: r.n, g: r.g, fl: [...r.fl, ...r.ev.flatMap((k) => (s.ev.find((x) => x.id === k) || { fl: [] }).fl)].filter((f, i, l) => l.findIndex((y) => y.id === f.id) === i) });
    for (const p of s.pl) g.pl.includes(p.id) && o.push({ id: p.id, kind: "pl", ref: "", n: p.n || "Document", g: "Policies", fl: p.fl });
    for (const x of s.ev) g.ev.includes(x.id) && o.push({ id: x.id, kind: "ev", ref: "", n: x.n, g: "Evidence", fl: x.fl });
    return o;
  }
  const size = (l) => {
    const m = new Map(l.flatMap((x) => x.fl.map((f) => [f.id, f.s])));
    return { files: m.size, bytes: [...m.values()].reduce((a, b) => a + b, 0) };
  };
  function needs(s, g, day) {
    const o = [], c = contents(s, g), z = size(c);
    return g.who.trim() || o.push("Name the person"), g.ex ? g.ex < day && o.push("Choose an end date in the future") : o.push("Choose an end date"), c.length ? z.files || o.push("Choose something with a document attached") : o.push("Choose what they can see"), z.bytes > MAX && o.push("Share fewer documents. The limit is 60 MB"), o;
  }
  const key = (k) => k && /^[a-f0-9]{16}$/.test(k.id) && /^[A-Za-z0-9+/=]{100,400}$/.test(k.key) ? { id: k.id, key: k.key } : null;
  function clean(y, s) {
    return list(y, 500).filter((g) => g && typeof g == "object").map((g) => {
      const has = (l) => new Set(l.map((x) => x.id)), pick = (v, h) => [...new Set(list(v, 5e3))].filter((x) => h.has(x)), a = s.au.find((x) => x.id === g.au), o = empty(T.day(/* @__PURE__ */ new Date()));
      return /^[a-z0-9]{1,12}$/.test(g.id) && (o.id = g.id), { ...o, who: str(g.who), org: str(g.org), note: str(g.note, 2e3), au: a ? a.id : "", rq: a ? pick(g.rq, has(a.rq)) : [], pl: pick(g.pl, has(s.pl)), ev: pick(g.ev, has(s.ev)), ex: str(g.ex, 10), mark: g.mark !== !1, save: g.save === !0, on: str(g.on, 10), n: Number.isInteger(g.n) ? g.n : 0, back: str(g.back, 10), ended: g.ended === !0, lk: key(g.lk) };
    });
  }
  function apply(s, g, r, day) {
    const a = s.au.find((x) => x.id === g.au), n = { ok: 0, more: 0 };
    for (const [k, [v, t]] of Object.entries(r.a)) {
      const q = a && a.rq.find((x) => x.id === k && g.rq.includes(k));
      q && (v === "ok" && (q.st = "ok", n.ok++), v === "more" && (q.st = "back", n.more++), t && (q.x = [q.x, `${g.who}, ${r.on || day}: ${t}`].filter(Boolean).join(`
`).slice(0, 4e3)));
    }
    return g.back = day, n;
  }
  const GUEST = { MAX, STATE, LOOK, empty, state, contents, size, needs, clean, apply };
  typeof module < "u" ? module.exports = { GUEST } : root.GUEST = GUEST;
})(this), (function(root) {
  const node = typeof module < "u", { TOOLS: T } = node ? require("./tools") : root, F = () => node ? require("./frameworks") : root.FW, str = (v, n = 300) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], id = () => Math.random().toString(36).slice(2, 10), low = (x) => String(x || "").trim().toLowerCase(), ANS = { y: ["Working", "It is in place and it worked for the whole period."], n: ["Not fully", "Something is missing or didn’t work. Say what."], x: ["Doesn’t apply", "Say why."] }, EVERY = { 0: "Once", 3: "Every 3 months", 6: "Every 6 months", 12: "Every year" }, empty = (day) => ({ id: id(), n: "", fw: [], by: "", on: day, u: T.plus(day, 1), rp: 3, it: [], em: {}, lk: {}, sent: {}, sig: null });
  function lines(s, fw) {
    const f = F(), seen = /* @__PURE__ */ new Set(), o = [];
    for (const m of fw) for (const t of f.topics(m)) {
      if (seen.has(t.id)) continue;
      seen.add(t.id);
      const r = s.c[t.id];
      o.push({ id: id(), m, t: t.id, ref: f.code(t, m) || "", n: t.title, st: f.topicStatus(s, t, m), o: r.o.trim(), a: "", x: "", who: "", d: "", tk: "" });
    }
    return o;
  }
  const proof = (s, it, day) => {
    const l = s.ev.filter((e) => e.t.includes(it.t));
    return { good: l.filter((e) => !T.stale(e, day)).map((e) => e.n), old: l.filter((e) => T.stale(e, day)).map((e) => e.n) };
  }, owners = (r) => {
    const m = /* @__PURE__ */ new Map();
    for (const i of r.it) {
      const k = low(i.o);
      m.has(k) || m.set(k, { n: i.o, it: [] }), m.get(k).it.push(i);
    }
    return [...m.values()].sort((a, b) => !a.n - !b.n || a.n.localeCompare(b.n));
  }, open = (i) => !i.a || i.a !== "y" && !i.x.trim(), tally = (r) => {
    const n = (k) => r.it.filter((i) => i.a === k).length;
    return { all: r.it.length, y: n("y"), n: n("n"), x: n("x"), left: r.it.filter(open).length };
  }, state = (r, day) => r.sig ? "done" : r.it.length ? tally(r).left ? r.u && r.u < day ? "late" : "open" : "sign" : "draft", STATE = { draft: "Not started", open: "Waiting for owners", late: "Late", sign: "Ready to sign", done: "Signed" }, LOOK = { draft: "none", open: "medium", late: "high", sign: "sentl", done: "low" };
  function needs(r, day) {
    const o = [];
    if (!r.it.length) return ["Choose the frameworks"];
    const n = r.it.filter((i) => !i.o.trim()).length, z = tally(r);
    return n && o.push(`Name an owner for ${n} ${n === 1 ? "requirement" : "requirements"}`), z.left && o.push(`Get ${z.left} more ${z.left === 1 ? "answer" : "answers"}`), !z.left && !r.sig && o.push("Ask a leader to sign"), !r.sig && r.u && r.u < day && o.push("It is past the due date"), o;
  }
  function answer(r, i, a, x, who, day) {
    return r.sig || !Object.hasOwn(ANS, a) ? !1 : (i.a = a, i.x = str(x, 2e3).trim(), i.who = str(who, 200), i.d = day, !0);
  }
  function apply(r, owner, a, who, day) {
    const n = { ok: 0, bad: 0 };
    for (const i of r.it) low(i.o) === low(owner) && a[i.id] && !r.sig && (answer(r, i, a[i.id][0], a[i.id][1], who, day), n[a[i.id][0] === "n" ? "bad" : "ok"]++);
    return n;
  }
  function statement(r, us, names) {
    const z = tally(r);
    return `On behalf of ${us || "the company"}, I confirm that the people named in this record checked each requirement for ${names.join(", ")} up to ${r.on}. ${z.y} of ${z.all} ${z.y === 1 ? "is" : "are"} working.${z.n ? ` ${z.n} ${z.n === 1 ? "is" : "are"} not fully working, and ${z.n === 1 ? "is" : "are"} listed here.` : ""}${z.x ? ` ${z.x} ${z.x === 1 ? "does" : "do"} not apply, for the reasons given.` : ""}`;
  }
  const next = (r) => r.rp ? T.plus(r.on, r.rp) : "", later = (s, r) => s.sg.some((x) => x !== r && x.on > r.on && x.fw.some((f) => r.fw.includes(f)));
  function tasks(s, r, day) {
    let n = 0;
    for (const i of r.it) if (i.a === "n" && !i.tk) {
      const k = { ...T.kEmpty(), n: `Fix: ${i.n}`, x: i.x, o: i.o, u: T.plus(day, 1), p: "high", f: "Attestation", c: day };
      s.tk.push(k), i.tk = k.id, n++;
    }
    return n;
  }
  const key = (k) => k && /^[a-f0-9]{16}$/.test(k.id) && /^[A-Za-z0-9+/=]{100,400}$/.test(k.key) ? { id: k.id, key: k.key } : null, map = (v, f) => Object.fromEntries(Object.entries(v && typeof v == "object" && !Array.isArray(v) ? v : {}).slice(0, 500).filter(([k]) => k !== "__proto__").map(([k, x]) => [k.slice(0, 200), f(x)]).filter((x) => x[1]));
  function clean(y, modes, known) {
    return list(y, 200).filter((r) => r && typeof r == "object").map((r) => {
      const o = empty("");
      return /^[a-z0-9]{1,12}$/.test(r.id) && (o.id = r.id), {
        ...o,
        n: str(r.n),
        fw: [...new Set(list(r.fw, 40))].filter((m) => Object.hasOwn(modes, m)),
        by: str(r.by),
        on: str(r.on, 10),
        u: str(r.u, 10),
        rp: Object.hasOwn(EVERY, r.rp) ? +r.rp : 0,
        it: list(r.it, 3e3).filter((i) => i && known.has(i.t) && Object.hasOwn(modes, i.m)).map((i) => ({ id: /^[a-z0-9]{1,12}$/.test(i.id) ? i.id : id(), m: i.m, t: i.t, ref: str(i.ref, 60), n: str(i.n), st: str(i.st, 10), o: str(i.o, 200), a: Object.hasOwn(ANS, i.a) ? i.a : "", x: str(i.x, 2e3), who: str(i.who, 200), d: str(i.d, 10), tk: /^[a-z0-9]{1,12}$/.test(i.tk) ? i.tk : "" })),
        em: map(r.em, (x) => str(x, 200)),
        lk: map(r.lk, key),
        sent: map(r.sent, (x) => str(x, 10)),
        sig: r.sig && str(r.sig.who).trim() ? { who: str(r.sig.who, 200), ti: str(r.sig.ti, 200), d: str(r.sig.d, 10), t: str(r.sig.t, 3e3) } : null
      };
    });
  }
  const ATT2 = { ANS, EVERY, STATE, LOOK, empty, lines, proof, owners, open, tally, state, needs, answer, apply, statement, next, later, tasks, clean, key };
  node ? module.exports = { ATT: ATT2 } : root.ATT = ATT2;
})(this), (function(root) {
  const { TOOLS: T } = typeof module < "u" ? require("./tools") : root, str = (v, n = 300) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], id = () => Math.random().toString(36).slice(2, 10), TY = { pc: "Computer", srv: "Server", ph: "Phone or tablet", net: "Network equipment", app: "Software or cloud app", dat: "Data store", mac: "Shop-floor machine", med: "Medical device", usb: "Backup or USB drive", oth: "Other" }, HOLDS = {
    def: "Defence contract information",
    per: "Personal information",
    biz: "Company information"
  }, SENS = ["def", "phi", "card", "per"], SC = { in: ["Holds it", "CUI Asset", "Stores, sends or uses defence contract information."], sec: ["Protects it", "Security Protection Asset", "Such as a firewall, or the system people sign in with."], risk: ["Could, but isn’t meant to", "Contractor Risk Managed Asset", "Your rules keep the information off it."], spec: ["Special equipment", "Specialized Asset", "Shop-floor machines, test equipment and government property."], out: ["Out of scope", "Out-of-Scope Asset", "Can’t reach the information, and is kept separate."] }, ST = { use: "In use", spare: "Spare", fix: "Being repaired", gone: "Retired" }, YN = { y: "Yes", n: "No", x: "Not possible" }, TXT = ["n", "tag", "sn", "mk", "o", "loc", "os", "eol", "chk", "nt"], empty = () => ({ ...Object.fromEntries(TXT.map((k) => [k, ""])), id: id(), ty: "", dt: [], sc: "", enc: "", upd: "", bak: "", st: "use", gone: { on: "", how: "", by: "" }, fl: [] }), live = (a) => a.st !== "gone", sens = (a) => a.dt.some((d) => SENS.includes(d)), guess = (a) => a.dt.includes("def") ? a.ty === "mac" ? "spec" : "in" : a.ty === "net" ? "sec" : a.ty === "mac" ? "spec" : "";
  function needs(a, day, def) {
    const o = [];
    if (a.n.trim() || o.push(["medium", "Give it a name"]), a.ty || o.push(["medium", "Say what kind it is"]), !live(a))
      return sens(a) && !a.gone.how.trim() && o.push(["high", "Say how its information was destroyed"]), a.gone.on || o.push(["medium", "Add the date it was retired"]), sens(a) && !a.gone.by.trim() && o.push(["medium", "Say who did it"]), o.sort((x, y) => (x[0] === "high" ? 0 : 1) - (y[0] === "high" ? 0 : 1));
    a.eol && a.eol < day && o.push(["high", "Replace it. The maker no longer sends updates"]), sens(a) && a.enc === "n" && o.push(["high", "Turn on encryption"]), sens(a) && a.upd === "n" && o.push(["high", "Install security updates"]), a.o.trim() || o.push(["medium", "Name an owner"]), a.dt.length || o.push(["medium", "Say what it holds"]), def && a.dt.includes("def") && !a.sc && o.push(["medium", "Choose its group"]), a.sc === "out" && a.dt.includes("def") && o.push(["high", "It holds contract information, so it can’t be out of scope"]), sens(a) && !a.enc && o.push(["medium", "Check whether it is encrypted"]), sens(a) && ["srv", "dat", "app"].includes(a.ty) && a.bak === "n" && o.push(["medium", "Set up a backup"]), a.eol && a.eol >= day && a.eol <= T.plus(day, 6) && o.push(["medium", "Plan its replacement. Updates end soon"]), a.chk ? T.plus(a.chk, 12) < day && o.push(["medium", "Check it again. It has been over a year"]) : o.push(["low", "Check it and add the date"]);
    const R = { high: 0, medium: 1, low: 2 };
    return o.sort((x, y) => R[x[0]] - R[y[0]]);
  }
  const level = (a, day, def) => {
    const n = needs(a, day, def);
    return n.length ? n[0][0] : "ok";
  }, LEVEL = { high: "Act now", medium: "Needs work", low: "Almost done", ok: "Up to date" }, LOOK = { high: "high", medium: "medium", low: "none", ok: "low" };
  function clean(y) {
    return list(y, 5e3).filter((a) => a && typeof a == "object").map((a) => {
      const o = empty();
      for (const k of TXT) o[k] = str(a[k], k === "nt" ? 2e3 : 300);
      /^[a-z0-9]{1,12}$/.test(a.id) && (o.id = a.id), Object.hasOwn(TY, a.ty) && (o.ty = a.ty), o.dt = Object.keys(HOLDS).filter((d) => list(a.dt, 9).includes(d)), Object.hasOwn(SC, a.sc) && (o.sc = a.sc);
      for (const k of ["enc", "upd", "bak"]) Object.hasOwn(YN, a[k]) && (o[k] = a[k]);
      Object.hasOwn(ST, a.st) && (o.st = a.st);
      for (const k of Object.keys(o.gone)) o.gone[k] = str(a.gone && a.gone[k]);
      return o.fl = T.files(a.fl), o;
    });
  }
  const HEAD = {
    n: /^(name|asset( name)?|device( name)?|host ?name|computer( name)?|machine|identifier|resource( name| id)?|nom( de l.appareil)?|actif|appareil)$/i,
    sn: /^(serial( ?(no|number|#))?\.?|s\/n|sn|num[ée]ro de s[ée]rie)$/i,
    tag: /^(asset ?(tag|id|no|number|#)|tag|inventory ?(no|number)|[ée]tiquette)$/i,
    ty: /^(type|kind|category|asset type|device type|resource type|cat[ée]gorie)$/i,
    o: /^(owner|user|assigned( to| user)?|primary user( display name)?|used by|responsible|custodian|utilisateur|responsable)$/i,
    loc: /^(location|site|office|room|region|building|emplacement|lieu|r[ée]gion)$/i,
    mk: /^(model|make( and model)?|make\/model|manufacturer|vendor|mod[èe]le|fabricant)$/i,
    os: /^(os|operating system|os ?version|platform|syst[èe]me( d.exploitation)?)$/i,
    eol: /^(end of (life|support)|support ends?|eol|eos|updates? ends?|fin de (vie|support))$/i,
    enc: /^(encrypt(ed|ion)( status)?|bitlocker|filevault|chiffr[ée]e?|chiffrement)$/i,
    chk: /^(last (checked|check-?in|seen|inventory|audit)|date checked|derni[èe]re v[ée]rification)$/i,
    svc: /^service$/i
  }, KIND = [["ph", /phone|ipad|tablet|android|ios\b|mobile|t[ée]l[ée]phone/i], ["net", /firewall|switch|router|access point|wi-?fi|network|gateway|security ?group|vpc|elb|load ?balancer|pare-feu|commutateur/i], ["med", /medical|infusion|imaging|ultrasound|mri|x-?ray|m[ée]dical/i], ["mac", /cnc|plc|scada|lathe|mill\b|robot|3d printer|machine-outil/i], ["dat", /database|\bdb|rds|dynamo|s3|bucket|storage|volume|nas\b|efs|redshift|base de donn/i], ["srv", /server|ec2|instance|virtual machine|\bvm\b|ecs|eks|serveur/i], ["usb", /usb|backup|external (drive|disk)|tape|sauvegarde/i], ["pc", /laptop|desktop|computer|workstation|notebook|macbook|windows|pc\b|portable|ordinateur/i], ["app", /software|application|\bapp\b|saas|cloud|lambda|function|licen[cs]e|logiciel/i]], kind = (...t) => {
    for (const x of t) for (const [k, r] of KIND) if (x && r.test(x)) return k;
    return "";
  };
  function read(rows, date) {
    const tx = (v) => String(v ?? "").replace(/\s+/g, " ").trim();
    let h = -1, best = 0;
    if (rows.slice(0, 25).forEach((r, i) => {
      const n = new Set(r.map((c) => Object.keys(HEAD).find((k) => HEAD[k].test(tx(c)))).filter(Boolean)).size;
      n > best && (best = n, h = i);
    }), best < 2) return null;
    const col = {};
    if (rows[h].forEach((c, i) => {
      const k = Object.keys(HEAD).find((x) => HEAD[x].test(tx(c)) && col[x] === void 0);
      k && (col[k] = i);
    }), col.n === void 0 && col.sn === void 0 && col.tag === void 0) return null;
    const out = [];
    for (const r of rows.slice(h + 1)) {
      const g = (k) => (col[k] === void 0 ? "" : tx(r[col[k]])).replace(/^(n\/a|none|null|-|\(not tagged\))$/i, ""), a = empty();
      if (a.n = (g("n") || g("tag") || g("sn")).slice(0, 300), !a.n) continue;
      for (const k of ["sn", "tag", "o", "loc", "mk", "os"]) a[k] = g(k).slice(0, 300);
      a.eol = date(g("eol")), a.chk = date(g("chk")), a.ty = kind(g("ty"), g("svc"), g("mk"), g("os"), a.n);
      const e = g("enc");
      a.enc = /^(y|yes|true|on|encrypted|enabled|compliant|oui|chiffr)/i.test(e) ? "y" : /^(n|no|false|off|not|disabled|unencrypted|non)/i.test(e) ? "n" : "", out.push(a);
    }
    return { col: Object.keys(col), items: out };
  }
  function merge(have, more) {
    const n = { add: 0, same: 0 }, by = /* @__PURE__ */ new Map(), k = (a) => [a.sn && "s" + a.sn.toLowerCase(), a.tag && "t" + a.tag.toLowerCase(), !a.sn && !a.tag && "n" + a.n.trim().toLowerCase()].filter(Boolean);
    for (const a of have) for (const x of [...k(a), "n" + a.n.trim().toLowerCase()]) by.set(x, a);
    for (const a of more) {
      const old = k(a).map((x) => by.get(x)).find(Boolean) || (() => {
        const z = by.get("n" + a.n.trim().toLowerCase());
        return z && !(z.sn && a.sn) ? z : null;
      })();
      if (old) {
        n.same++;
        for (const f of ["sn", "tag", "o", "loc", "mk", "os", "eol", "ty", "enc"]) old[f] || (old[f] = a[f]);
        a.chk > old.chk && (old.chk = a.chk);
      } else {
        have.push(a), n.add++;
        for (const x of [...k(a), "n" + a.n.trim().toLowerCase()]) by.set(x, a);
      }
    }
    return n;
  }
  const ASSET2 = { TY, HOLDS, SENS, SC, ST, YN, LEVEL, LOOK, empty, live, sens, guess, needs, level, clean, read, merge, kind };
  typeof module < "u" ? module.exports = { ASSET: ASSET2 } : root.ASSET = ASSET2;
})(this), (function(root) {
  const { TOOLS: T } = typeof module < "u" ? require("./tools") : root, str = (v, n = 300) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], KINDS = { cred: "IAM credential report", hub: "Security Hub findings", prow: "Prowler results", m365: "Microsoft 365" }, SV = ["critical", "high", "medium", "low"], SVN = { critical: "Critical", high: "High", medium: "Medium", low: "Low" }, CAT = {
    mfa: ["Sign-in", /mfa|multi-?factor|root (user|account)|\broot\b/i, ["mfa", "n_aa", "i_signin", "s_access", "c_access", "h_tech", "t_safe", "m_protect", "k_protect", "b0503"]],
    user: ["Accounts and keys", /\biam\b|access key|password|credential|\buser\b|\brole\b|privilege|polic(y|ies) .*(admin|full)/i, ["accounts", "access", "n_aa", "i_access", "s_access", "c_access", "h_tech", "t_safe", "b0101", "b0105"]],
    open: ["Open to the internet", /public|0\.0\.0\.0|::\/0|internet|unrestricted|security group|ingress|inbound|network acl|waf|exposed/i, ["boundary", "public", "n_ir", "i_network", "s_access", "c_network", "b1301", "b0122"]],
    enc: ["Encryption", /encrypt|kms|tls|ssl|https|certificate|in transit|at rest|secrets? manager/i, ["n_ds", "i_data", "c_data", "h_tech", "t_safe", "p_protect", "m_protect", "b1308", "v2_bcheck"]],
    log: ["Logging and alerts", /cloudtrail|log(s|ging|ged)?\b|cloudwatch|guardduty|\bconfig\b|monitor|alarm|security hub|detect/i, ["n_cm", "i_monitor", "s_ops", "c_watch", "h_tech", "b0301", "b1406"]],
    bak: ["Backup and recovery", /backup|snapshot|recovery|versioning|multi-az|deletion protection|replica/i, ["n_ds", "i_continuity", "s_more", "h_incident", "b0809"]],
    upd: ["Updates and weaknesses", /patch|update|upgrade|vulnerab|deprecated|end of (life|support)|\bversion\b|inspector|\bami\b/i, ["flaws", "n_ps", "i_harden", "c_software", "b1102", "b1401"]],
    oth: ["Other settings", /./, []]
  }, cat = (t) => Object.keys(CAT).find((k) => CAT[k][1].test(t)), sev = (v) => {
    const x = String(v).toLowerCase();
    if (/crit/.test(x)) return "critical";
    if (/high/.test(x)) return "high";
    if (/med|moder/.test(x)) return "medium";
    if (/low|info/.test(x)) return "low";
    const n = parseFloat(x);
    return isNaN(n) ? "medium" : n >= 90 ? "critical" : n >= 70 ? "high" : n >= 40 ? "medium" : "low";
  }, days = (a, day) => {
    const d = Date.parse(a);
    return isNaN(d) ? null : Math.floor((Date.parse(day + "T00:00:00Z") - d) / 864e5);
  };
  function group(l) {
    const m = /* @__PURE__ */ new Map();
    for (const x of l) {
      const g = m.get(x.t);
      g ? (g.n++, g.res.length < 100 && !g.res.includes(x.r) && g.res.push(x.r), SV.indexOf(x.s) < SV.indexOf(g.s) && (g.s = x.s)) : m.set(x.t, { t: x.t, s: x.s, c: x.c || cat(x.t + " " + (x.h || "")), fx: x.fx || "", n: 1, res: [x.r].filter(Boolean), tk: "" });
    }
    return [...m.values()].sort((a, b) => SV.indexOf(a.s) - SV.indexOf(b.s) || b.n - a.n || a.t.localeCompare(b.t));
  }
  const OLD = 90;
  function creds(rows, col, day) {
    const bad = [], g = (r, k) => String(r[col[k]] ?? "").trim(), yes = (r, k) => /^true$/i.test(g(r, k));
    let ok = 0, ac = "";
    for (const r of rows) {
      const u = g(r, "user");
      if (!u) continue;
      const was = bad.length, root1 = /root_account/.test(u), name = root1 ? "Root user" : u, m = /arn:aws[\w-]*:iam::(\d{12}):/.exec(g(r, "arn"));
      m && (ac = m[1]);
      const add = (t, s, c, fx) => bad.push({ t, s, c, fx, r: name });
      if (root1) {
        yes(r, "mfa_active") || add("The root user has no second sign-in step", "critical", "mfa", "Sign in as the root user and add a security key or authenticator app. If AWS Organizations removed the root sign-in, record that instead.");
        for (const n of [1, 2]) yes(r, `access_key_${n}_active`) && add("The root user has an access key", "critical", "user", "Delete the key. Use a role with only the rights it needs.");
        const d = days(g(r, "password_last_used"), day);
        d !== null && d < 30 && add("The root user was used in the last 30 days", "medium", "user", "Keep it for the few jobs that need it. Use named accounts for daily work.");
      } else {
        if (yes(r, "password_enabled") && !yes(r, "mfa_active") && add("People can sign in without a second step", "high", "mfa", "Turn on MFA for each person listed, or move them to IAM Identity Center."), yes(r, "password_enabled")) {
          const d = days(g(r, "password_last_used"), day), c = days(g(r, "user_creation_time"), day);
          (d !== null && d > OLD || d === null && c !== null && c > OLD) && add(`Sign-ins not used for ${OLD} days`, "medium", "user", "Ask whether the person still needs it. If not, remove the sign-in.");
        }
        for (const n of [1, 2]) if (yes(r, `access_key_${n}_active`)) {
          const a = days(g(r, `access_key_${n}_last_rotated`), day), k = days(g(r, `access_key_${n}_last_used_date`), day);
          a !== null && a > OLD && add(`Access keys older than ${OLD} days`, "medium", "user", "Replace the key with a role, or make a new key and delete the old one."), col[`access_key_${n}_last_used_date`] !== void 0 && a !== null && a > OLD && (k === null || k > OLD) && add(`Access keys not used for ${OLD} days`, "medium", "user", "Turn the key off for a week. If nothing breaks, delete it.");
        }
      }
      bad.length === was && ok++;
    }
    return { bad, ok, ac, what: "users" };
  }
  function read(rows, day) {
    const h = (rows[0] || []).map((c) => String(c ?? "").trim()), at = (...l) => {
      for (const x of l) {
        const i = h.findIndex((c) => x instanceof RegExp ? x.test(c) : c.toLowerCase() === x);
        if (i >= 0) return i;
      }
      return -1;
    }, body = rows.slice(1).filter((r) => r.some((c) => String(c ?? "").trim()));
    if (at("user") >= 0 && at("mfa_active") >= 0) {
      const col = Object.fromEntries(h.map((c, i) => [c.toLowerCase(), i])), o = creds(body, col, day);
      return { k: "cred", ac: o.ac, ok: o.ok, bad: o.bad.length, g: group(o.bad), what: o.what };
    }
    const pro = at("check_id", "checkid") >= 0, t = at("check_title", "checktitle", "finding title", "title", "finding", /title$/i), s = at("severity", "severity label", /severity/i), st = pro ? at("status") : at("compliance status", "compliance.status", "status", /status/i), id = at("resource_uid", "resource_arn", "resource id", "resource", "resource_id", "resources", /resource/i), ac = at("account_uid", "account_id", "account id", "finding account", "aws account id", "account", /account/i), more = at("service_name", "control id", "security control id", "finding type"), fx = at("remediation_recommendation_text"), mu = at("muted");
    if (t < 0 || s < 0 || st < 0 && !pro) return null;
    const bad = [];
    let ok = 0, acc = "";
    for (const r of body) {
      const v = String(r[st] ?? "").trim();
      if (ac >= 0 && !acc && (acc = (/\d{12}/.exec(String(r[ac])) || [""])[0]), mu >= 0 && /^true$/i.test(r[mu])) continue;
      if (/^(pass(ed)?|resolved|suppressed|closed)$/i.test(v)) {
        ok++;
        continue;
      }
      if (/^(manual|not.?available|unknown|warning|info)/i.test(v)) continue;
      const n = String(r[t] ?? "").replace(/\s+/g, " ").trim().slice(0, 300);
      n && bad.push({ t: n, s: sev(r[s]), h: more >= 0 ? String(r[more] ?? "") : "", r: id >= 0 ? String(r[id] ?? "").trim().slice(0, 300) : "", fx: fx >= 0 ? String(r[fx] ?? "").replace(/\s+/g, " ").trim().slice(0, 600) : "" });
    }
    return { k: pro ? "prow" : "hub", ac: acc, ok, bad: bad.length, g: group(bad).slice(0, 500), what: "checks" };
  }
  function keep(l, x, day, name, file) {
    const i = l.findIndex((y) => y.k === x.k), old = l[i], hs = [...old ? old.hs.filter((z) => z.d !== day) : [], { d: day, bad: x.bad, ok: x.ok }].slice(-60);
    for (const g of x.g) {
      const w = old && old.g.find((y) => y.t === g.t);
      w && (g.tk = w.tk);
    }
    const o = { ...x, on: day, n: name, fl: file ? [file] : [], hs };
    return i < 0 ? l.push(o) : l[i] = o, old ? old.fl : [];
  }
  const links = (F, s, c) => {
    const h = CAT[c][2];
    return F.ALL.filter((t) => h.includes(t.id) && F.inUse(s, t));
  };
  function clean(y) {
    return list(y, 4).filter((x) => x && Object.hasOwn(KINDS, x.k)).map((x) => ({ k: x.k, ac: /^\d{12}$/.test(x.ac) ? x.ac : "", ...x.k === "m365" ? { mi: list(x.mi, 9).filter((m) => /^[a-z]{2,6}$/.test(m)) } : {}, on: str(x.on, 10), n: str(x.n, 200), what: x.what === "users" ? "users" : "checks", ok: Math.max(0, x.ok | 0), bad: Math.max(0, x.bad | 0), fl: T.files(x.fl), hs: list(x.hs, 60).filter((h) => h && /^\d{4}-\d\d-\d\d$/.test(h.d)).map((h) => ({ d: h.d, bad: h.bad | 0, ok: h.ok | 0 })), g: list(x.g, 500).filter((g) => g && str(g.t)).map((g) => ({ t: str(g.t), s: SV.includes(g.s) ? g.s : "medium", c: Object.hasOwn(CAT, g.c) ? g.c : "oth", fx: str(g.fx, 600), n: Math.max(1, g.n | 0), res: list(g.res, 100).map((r) => str(r)), tk: /^[a-z0-9]{1,12}$/.test(g.tk) ? g.tk : "" })) }));
  }
  const CLOUD2 = { KINDS, SV, SVN, CAT, OLD, group, read, keep, links, clean };
  typeof module < "u" ? module.exports = { CLOUD: CLOUD2 } : root.CLOUD = CLOUD2;
})(this), (function(root) {
  const { TOOLS: T } = typeof module < "u" ? require("./tools") : root, str = (v, n = 300) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], id = () => Math.random().toString(36).slice(2, 10), TY = { mail: "Fake message or stolen password", mal: "Malware or ransomware", lost: "Lost or stolen device", sent: "Sent to the wrong person", in: "Someone looked or took without a reason", out: "Break-in to a system", ven: "Incident at a vendor", oth: "Something else" }, HIT = {
    cad: "Canadian defence contract information",
    per: "Personal information",
    biz: "Company information only"
  }, SEV = { low: "Low", medium: "Medium", high: "High" }, ST = { open: "Open", held: "Contained", done: "Closed" }, LOOK = { open: "high", held: "medium", done: "low" }, H = 36e5, D = 24 * H, at = (v) => {
    const m = /^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(v || "");
    return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null;
  }, two = (n) => String(n).padStart(2, "0"), stamp = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}T${two(d.getHours())}:${two(d.getMinutes())}`, endOf = (y, m, d) => new Date(y, m, d, 23, 59), small = (f) => endOf(f.getFullYear() + 1, 0, 60), inDays = (f, n) => endOf(f.getFullYear(), f.getMonth(), f.getDate() + n), HIP = (u) => u.includes("hipaa") || u.includes("hpr"), RULES = [
    { id: "csp", n: "Canada’s Contract Security Program", x: "Within 24 hours", due: (f) => new Date(+f + 24 * H), if: (i) => i.hit.includes("cad"), how: "Your company security officer sends the security incident report form. This applies if your company is registered in the program. Don’t put protected information in the report.", src: "Public Services and Procurement Canada", keep: "Keep the incident records for two years." },
    { id: "prime", n: "Your customer or prime contractor", x: "What your contract says", set: 72, due: (f, r) => new Date(+f + (r.h || 72) * H), if: (i) => i.hit.includes("us") || i.hit.includes("cad"), how: "Look for the incident clause in the contract. If it gives no time, call them today.", src: "Your contract" },
    { id: "ins", n: "Your insurance company", x: "What your policy says, often within days", set: 48, due: (f, r) => new Date(+f + (r.h || 48) * H), if: (i) => ["medium", "high"].includes(i.sv), how: "Call before you hire outside help. Some policies pay only for companies they chose.", src: "Your policy" },
    { id: "pol", n: "Police, and your country’s cyber centre", x: "Your choice", due: () => null, if: () => !1, how: "In Canada, the police and the Canadian Centre for Cyber Security. In the United States, the FBI and CISA.", src: "Voluntary for most companies" }
  ], RM = new Map(RULES.map((r) => [r.id, r])), STEPS = [["Stop it", ["Take affected devices off the network. Leave them on", "Turn off the accounts involved", "Block the sender, address or connection"]], ["Keep the proof", ["Take photos of the screens", "Save logs before they are overwritten", "Copy the drives before anything is wiped"]], ["Understand it", ["Find out what was reached, and since when", "Count the people or files affected", "Decide who must be told"]], ["Recover", ["Remove the cause", "Restore from a clean backup", "Change passwords and keys", "Watch closely for two weeks"]], ["Learn", ["Meet within two weeks", "Write down the cause", "Turn each lesson into a task"]]], DRILL = [
    {
      n: "Ransomware on a Friday",
      ty: "mal",
      hit: [
        "cad",
        "biz"
      ],
      sv: "high",
      x: "At 4:40 on Friday, the shop floor computers show a payment demand. The design server is slow, and nobody can open drawings. A delivery to a defence customer is due on Monday.",
      ask: [
        "Who decides to disconnect the server?",
        "Who calls the customer, and what do they say?",
        "Where is the last good backup, and who has tested it?",
        "Would you know by Saturday whether drawings were copied?"
      ]
    },
    {
      n: "A drawing sent to the wrong company",
      ty: "sent",
      hit: [
        "cad"
      ],
      sv: "medium",
      x: "An engineer picked the wrong name from the address list. A marked drawing went to a company in another country. They haven’t replied.",
      ask: [
        "Does it matter which country it went to?",
        "What do you ask the other company to do?",
        "Who has to be told today?",
        "What setting would have stopped it?"
      ]
    }
  ], empty = (now) => ({ id: id(), no: 0, n: "", ty: "", f: now, st: "open", sv: "", hit: [], c: 0, x: "", by: "", ld: "", as: [], ru: {}, ck: [], lg: [], cs: "", fx: "", end: "", dr: !1, ask: [], fl: [] }), view = (i) => ({ ...i, n: i.c });
  function rules(i, used) {
    return RULES.map((r) => {
      const o = i.ru[r.id] || {}, like = r.if(view(i), used), on = o.on === void 0 ? like : o.on;
      return { r, o, like, on, sure: o.on !== void 0, due: on && at(i.f) ? r.due(at(i.f), o, view(i)) : null, sent: o.d ? at(o.d) : null };
    });
  }
  const left = (x, now) => x.sent ? "sent" : x.due ? +x.due - +now : "soon";
  function span(ms) {
    const m = Math.floor(Math.abs(ms) / 6e4), d = Math.floor(m / 1440), h = Math.floor(m % 1440 / 60), k = m % 60;
    return d > 3 ? `${d} days` : d ? `${d} ${d === 1 ? "day" : "days"} ${h} h` : `${h} h ${two(k)} min`;
  }
  const heat = (x, now) => {
    const v = left(x, now);
    return v === "sent" ? "low" : v === "soon" ? "medium" : v < 0 || v < 12 * H ? "high" : v < 48 * H ? "medium" : "none";
  }, todo = (i, used) => rules(i, used).filter((x) => x.on && !x.sent);
  function needs(i, used, now) {
    const o = [];
    i.n.trim() || o.push("Give it a name"), at(i.f) || o.push("Say when you found out"), i.ty || o.push("Say what kind it is"), i.hit.length || o.push("Say what information was involved"), i.sv || o.push("Say how serious it is"), i.ld.trim() || o.push("Name who leads");
    const has = (l) => rules(i, used).some((x) => l.includes(x.r.id) && (x.on || x.sure));
    i.hit.includes("phi") && !has(["hp", "hs", "hb", "mb", "pv"]) && o.push("Choose which health privacy rule applies"), i.hit.includes("per") && !has(["pip", "qc", "eu", "ftc", "pv"]) && o.push("Choose which privacy law applies");
    const t = todo(i, used), late = t.filter((x) => x.due && x.due < now).length;
    return late && o.push(`${late} ${late === 1 ? "deadline has" : "deadlines have"} passed`), t.length - late && o.push(`Tell ${t.length - late} more`), i.st !== "done" && !t.length && i.hit.length && i.st === "held" && !i.cs.trim() && o.push("Write down the cause"), o;
  }
  const log = (i, x, who, now) => i.lg.push({ t: stamp(now), who, x: str(x, 1e3) }), first = (i, used, now) => rules(i, used).filter((x) => x.on && !x.sent && x.due).sort((a, b) => a.due - b.due)[0] || null, number = (l) => Math.max(0, ...l.map((x) => x.no)) + 1;
  function clean(y) {
    return list(y, 1e3).filter((i) => i && typeof i == "object").map((i) => {
      const o = empty("");
      /^[a-z0-9]{1,12}$/.test(i.id) && (o.id = i.id), o.no = Number.isInteger(i.no) && i.no > 0 ? i.no : 0;
      for (const [k, n] of [["n", 200], ["x", 6e3], ["by", 200], ["ld", 200], ["cs", 4e3], ["fx", 4e3]]) o[k] = str(i[k], n);
      Object.hasOwn(TY, i.ty) && (o.ty = i.ty);
      for (const k of ["f", "end"]) o[k] = at(i[k]) ? i[k] : "";
      Object.hasOwn(ST, i.st) && (o.st = i.st), Object.hasOwn(SEV, i.sv) && (o.sv = i.sv), o.hit = Object.keys(HIT).filter((h) => list(i.hit, 9).includes(h)), o.c = Number.isInteger(i.c) && i.c >= 0 && i.c < 1e9 ? i.c : 0, o.as = list(i.as, 500).filter((x) => /^[a-z0-9]{1,12}$/.test(x)), o.dr = i.dr === !0, o.ask = list(i.ask, 20).map((q) => ({ q: str(q && q.q, 300), a: str(q && q.a, 2e3) })).filter((q) => q.q);
      for (const [k, r] of Object.entries(i.ru && typeof i.ru == "object" ? i.ru : {})) if (RM.has(k) && r) {
        const z = {};
        typeof r.on == "boolean" && (z.on = r.on), at(r.d) && (z.d = r.d), r.ref && (z.ref = str(r.ref, 200)), Number.isFinite(r.h) && r.h > 0 && r.h < 9e3 && (z.h = r.h), o.ru[k] = z;
      }
      return o.ck = list(i.ck, 60).filter((x) => /^\d:\d$/.test(x)), o.lg = list(i.lg, 1e3).filter((x) => x && at(x.t) && str(x.x)).map((x) => ({ t: x.t, who: str(x.who, 200), x: str(x.x, 1e3) })), o.fl = T.files(i.fl), o;
    });
  }
  const INC2 = { TY, HIT, SEV, ST, LOOK, RULES, RM, STEPS, DRILL, H, at, stamp, empty, rules, left, span, heat, todo, needs, log, first, number, clean };
  typeof module < "u" ? module.exports = { INC: INC2 } : root.INC = INC2;
})(this), (function(root) {
  const { TOOLS: T } = typeof module < "u" ? require("./tools") : root, str = (v, n = 300) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], id = () => Math.random().toString(36).slice(2, 10), low = (x) => String(x || "").trim().toLowerCase(), ANS = { k: ["Keep", "They need it for their job today."], c: ["Change", "They need less, or something different."], r: ["Remove", "They don’t need it."] }, EVERY = { 0: "Once", 1: "Every month", 3: "Every 3 months", 6: "Every 6 months", 12: "Every year" }, empty = (day) => ({ id: id(), n: "", on: day, u: T.plus(day, 1), rp: 3, by: "", it: [], em: {}, lk: {}, sig: null }), line = () => ({ id: id(), p: "", ac: "", ro: "", mg: "", la: "", adm: !1, v: "", x: "", who: "", d: "", ok: "" }), open = (i) => !i.v || i.v === "c" && !i.x.trim(), act = (i) => i.v === "c" || i.v === "r", tally = (r) => {
    const n = (k) => r.it.filter((i) => i.v === k).length;
    return { all: r.it.length, k: n("k"), c: n("c"), r: n("r"), left: r.it.filter(open).length, act: r.it.filter((i) => act(i) && !i.ok).length };
  }, state = (r, day) => {
    const z = tally(r);
    return r.sig ? "done" : z.all ? z.left ? r.u && r.u < day ? "late" : "open" : z.act ? "act" : "sign" : "draft";
  }, STATE = { draft: "Not started", open: "Waiting for managers", late: "Late", act: "Removals to do", sign: "Ready to finish", done: "Finished" }, LOOK = { draft: "none", open: "medium", late: "high", act: "part", sign: "sentl", done: "low" };
  function needs(r, day) {
    const o = [], z = tally(r);
    if (r.n.trim() || o.push("Name the system"), !z.all) return [...o, "Add the accounts"];
    const n = r.it.filter((i) => !i.mg.trim()).length;
    return n && o.push(`Name a manager for ${n}`), z.left && o.push(`Get ${z.left} more ${z.left === 1 ? "answer" : "answers"}`), z.act && o.push(`Carry out ${z.act} ${z.act === 1 ? "change" : "changes"}`), !z.left && !z.act && !r.sig && o.push("Finish the review"), !r.sig && r.u && r.u < day && o.push("It is past the due date"), o;
  }
  const managers = (r) => {
    const m = /* @__PURE__ */ new Map();
    for (const i of r.it) {
      const k = low(i.mg);
      m.has(k) || m.set(k, { n: i.mg, it: [] }), m.get(k).it.push(i);
    }
    return [...m.values()].sort((a, b) => !a.n - !b.n || a.n.localeCompare(b.n));
  }, SHARED = /^(admin|administrator|root|shared|test|guest|temp|info|office|reception|scan|scanner|copier|backup|service|svc|user|shop|kiosk)([\W_\d]|$)/i;
  function flags(i, people, day) {
    const o = [];
    return i.adm && o.push("Administrator"), SHARED.test(i.ac || i.p) && o.push("Looks shared"), i.la && T.plus(i.la, 3) < day && o.push("Not used for 3 months"), people.length && i.p.trim() && !people.some((x) => low(x) === low(i.p)) && o.push("Not on your staff list"), o;
  }
  function answer(r, i, v, x, who, day) {
    return r.sig || !Object.hasOwn(ANS, v) ? !1 : (i.v = v, i.x = str(x, 1e3).trim(), i.who = str(who, 200), i.d = day, i.ok = "", !0);
  }
  function apply(r, mg, a, who, day) {
    const n = { ok: 0, act: 0 };
    for (const i of r.it) low(i.mg) === low(mg) && a[i.id] && !r.sig && (answer(r, i, a[i.id][0], a[i.id][1], who, day), n[a[i.id][0] === "k" ? "ok" : "act"]++);
    return n;
  }
  const next = (r) => r.rp ? T.plus(r.on, r.rp) : "", later = (s, r) => s.ar.some((x) => x !== r && x.on > r.on && low(x.n) === low(r.n)), HEAD = { p: /^(display ?name|name|full ?name|user|employee|person|account owner|nom( complet)?|utilisateur)$/i, ac: /^(user ?principal ?name|username|user ?name|login|account|email( address)?|sign-?in ?name|user ?id|upn|sam ?account ?name|compte|courriel|identifiant)$/i, ro: /^(role(s)?|permission(s)?|access( level)?|group(s)?|licen[cs]e(s)?|profile|privilege(s)?|rights|r[ôo]le(s)?|acc[èe]s|groupe(s)?)$/i, mg: /^(manager|supervisor|reports to|approver|line manager|gestionnaire|responsable)$/i, la: /^(last ?(sign-?in|log-?in|log-?on|seen|active|activity|used)( ?(date|time|datetime))*|password_last_used|derni[èe]re connexion)$/i, adm: /^(admin(istrator)?|is ?admin|privileged)$/i, off: /^(account ?enabled|enabled|active|status|actif)$/i };
  function read(rows, date) {
    const tx = (v) => String(v ?? "").replace(/\s+/g, " ").trim();
    let h = -1, best = 0;
    if (rows.slice(0, 20).forEach((r, i) => {
      const n = new Set(r.map((c) => Object.keys(HEAD).find((k) => HEAD[k].test(tx(c)))).filter(Boolean)).size;
      n > best && (best = n, h = i);
    }), h < 0) return null;
    const col = {};
    if (rows[h].forEach((c, i) => {
      const k = Object.keys(HEAD).find((x) => HEAD[x].test(tx(c)) && col[x] === void 0);
      k && (col[k] = i);
    }), col.p === void 0 && col.ac === void 0) return null;
    const out = [], seen = /* @__PURE__ */ new Set();
    let off = 0;
    for (const r of rows.slice(h + 1)) {
      const g = (k2) => (col[k2] === void 0 ? "" : tx(r[col[k2]])).replace(/^(n\/a|none|null|never|no_information|-)$/i, ""), i = line();
      if (i.p = g("p").slice(0, 200), i.ac = g("ac").slice(0, 200), !i.p && !i.ac) continue;
      if (/^(false|no|disabled|inactive|blocked|suspended|non)$/i.test(g("off"))) {
        off++;
        continue;
      }
      i.ro = g("ro").slice(0, 300), i.mg = g("mg").slice(0, 200), i.la = date(g("la").replace(/T.*$/, "")), i.adm = /^(y|yes|true|1|oui)/i.test(g("adm")) || /admin|owner|root|superuser|full (control|access)/i.test(i.ro) || /^<?root/i.test(i.p);
      const k = low(i.ac || i.p) + "|" + low(i.ro);
      seen.has(k) || (seen.add(k), out.push(i));
    }
    return { it: out, off };
  }
  const key = (k) => k && /^[a-f0-9]{16}$/.test(k.id) && /^[A-Za-z0-9+/=]{100,400}$/.test(k.key) ? { id: k.id, key: k.key } : null, map = (v, f) => Object.fromEntries(Object.entries(v && typeof v == "object" && !Array.isArray(v) ? v : {}).slice(0, 500).filter(([k]) => k !== "__proto__").map(([k, x]) => [k.slice(0, 200), f(x)]).filter((x) => x[1]));
  function clean(y) {
    return list(y, 300).filter((r) => r && typeof r == "object").map((r) => {
      const o = empty("");
      return /^[a-z0-9]{1,12}$/.test(r.id) && (o.id = r.id), { ...o, n: str(r.n), on: str(r.on, 10), u: str(r.u, 10), by: str(r.by), rp: Object.hasOwn(EVERY, r.rp) ? +r.rp : 0, it: list(r.it, 5e3).filter((i) => i && (str(i.p) || str(i.ac))).map((i) => ({ id: /^[a-z0-9]{1,12}$/.test(i.id) ? i.id : id(), p: str(i.p, 200), ac: str(i.ac, 200), ro: str(i.ro), mg: str(i.mg, 200), la: str(i.la, 10), adm: i.adm === !0, v: Object.hasOwn(ANS, i.v) ? i.v : "", x: str(i.x, 1e3), who: str(i.who, 200), d: str(i.d, 10), ok: str(i.ok, 10) })), em: map(r.em, (x) => str(x, 200)), lk: map(r.lk, key), sig: r.sig && str(r.sig.who).trim() ? { who: str(r.sig.who, 200), d: str(r.sig.d, 10) } : null };
    });
  }
  const ACC2 = { ANS, EVERY, STATE, LOOK, empty, line, open, act, tally, state, needs, managers, flags, answer, apply, next, later, read, clean };
  typeof module < "u" ? module.exports = { ACC: ACC2 } : root.ACC = ACC2;
})(this), (function(root) {
  const str = (v, n = 300) => typeof v == "string" ? v.slice(0, n) : "", list = (v, n) => Array.isArray(v) ? v.slice(0, n) : [], id = () => Math.random().toString(36).slice(2, 10), { ASSET: A } = typeof module < "u" ? require("./assets") : root, COL = ["Comes from", "Inside our company", "Services we use", "Goes to"], ROWS = 8, YN = { y: "Yes", n: "No" }, TY = { who: "People", sys: "System", cloud: "Cloud service", org: "Other company", pap: "Paper or place" }, WAY = ["Email", "Encrypted portal", "File transfer", "Website", "Phone or fax", "USB drive", "Paper or courier", "Network", "Backup"], empty = (day) => ({ id: id(), n: "", dt: [], nd: [], ed: [], on: day, by: "", x: "" }), spot = (m, c) => {
    for (let r = 0; r < ROWS; r++) if (!m.nd.some((n) => n.c === c && n.r === r)) return r;
    return -1;
  };
  function add(m, n, c, more = {}) {
    const r = spot(m, c);
    if (r < 0) return null;
    const o = { id: id(), n, ty: c === 1 ? "sys" : c === 2 ? "cloud" : c === 0 ? "who" : "org", c, r, ct: "", as: "", vd: "", ...more };
    return m.nd.push(o), o;
  }
  function move(m, n, c, r) {
    if (c < 0 || c > 3 || r < 0 || r >= ROWS) return !1;
    const o = m.nd.find((x) => x !== n && x.c === c && x.r === r);
    return o && (o.c = n.c, o.r = n.r), n.c = c, n.r = r, !0;
  }
  const join = (m, a, b) => {
    if (a === b || m.ed.some((e2) => e2.a === a && e2.b === b)) return null;
    const e = { id: id(), a, b, w: "", enc: "", dt: [...m.dt], x: "" };
    return m.ed.push(e), e;
  }, drop = (m, n) => {
    m.nd = m.nd.filter((x) => x !== n), m.ed = m.ed.filter((e) => e.a !== n.id && e.b !== n.id);
  }, sens = (d) => d.some((x) => A.SENS.includes(x)), PAPER = ["Paper or courier"];
  function finds(m, s, day) {
    const o = [], by = new Map(m.nd.map((n) => [n.id, n])), nm = (x) => (by.get(x) || { n: "?" }).n || "Unnamed";
    for (const e of m.ed) {
      const t = `${nm(e.a)} to ${nm(e.b)}`;
      sens(e.dt) && e.enc === "n" && !PAPER.includes(e.w) ? o.push(["high", `${t} isn’t encrypted`, "e", e.id]) : sens(e.dt) && !e.enc && !PAPER.includes(e.w) && o.push(["medium", `${t}: say whether it is encrypted`, "e", e.id]), e.w || o.push(["low", `${t}: say how it travels`, "e", e.id]), sens(e.dt) && e.w === "USB drive" && o.push(["medium", `${t} travels on a USB drive`, "e", e.id]);
    }
    for (const n of m.nd) {
      n.n.trim() || o.push(["medium", "Name this place", "n", n.id]);
      const l = m.ed.filter((e) => e.a === n.id || e.b === n.id), hot = l.some((e) => sens(e.dt));
      if (l.length || o.push(["low", `${n.n || "This place"} has no arrows`, "n", n.id]), (n.c >= 2 || n.ty === "org" || n.ty === "cloud") && hot && n.ty !== "who") {
        const v = s.vd.find((x) => x.n && x.n.toLowerCase() === (n.vd || n.n).toLowerCase());
        n.c === 2 && !v ? o.push(["medium", `${n.n} isn’t on your vendor list`, "n", n.id]) : v && !v.d && o.push(["medium", `${n.n} hasn’t been reviewed`, "n", n.id]), n.ct.trim() || o.push(["low", `${n.n}: say which country it is in`, "n", n.id]);
      }
      if (n.as) {
        const a = s.as.find((x) => x.id === n.as);
        a && hot && a.enc === "n" && o.push(["high", `${n.n} isn’t encrypted`, "n", n.id]);
      }
    }
    const R = { high: 0, medium: 1, low: 2 };
    return o.sort((a, b) => R[a[0]] - R[b[0]]);
  }
  const needs = (m, s, day) => {
    const o = [];
    m.n.trim() || o.push("Name the map"), m.dt.length || o.push("Say what information it follows"), m.nd.length < 2 ? o.push("Add at least two places") : m.ed.length || o.push("Draw the first arrow");
    const n = finds(m, s, day).filter((x) => x[0] !== "low").length;
    return n && o.push(`Look at ${n} ${n === 1 ? "problem" : "problems"}`), o;
  }, START = [
    { n: "Defence contract information", dt: ["def"], nd: [["Prime contractor", 0, "org"], ["Engineers", 1, "who"], ["Design server", 1, "sys"], ["Shop-floor machines", 1, "sys"], ["Backup service", 2, "cloud"], ["Machining partner", 3, "org"]], ed: [[0, 1, "Encrypted portal", "y"], [1, 2, "Network", ""], [2, 3, "Network", ""], [2, 4, "Backup", ""], [2, 5, "Email", ""]] }
  ];
  function start(i, day, g = (x) => x) {
    const t = START[i], m = { ...empty(day), n: g(t.n), dt: [...t.dt] }, l = t.nd.map(([n, c, ty]) => add(m, g(n), c, { ty }));
    for (const [a, b, w, enc] of t.ed) Object.assign(join(m, l[a].id, l[b].id), { w, enc });
    return m;
  }
  function clean(y) {
    const D = Object.keys(A.HOLDS), dt = (v) => D.filter((d) => list(v, 9).includes(d));
    return list(y, 100).filter((m) => m && typeof m == "object").map((m) => {
      const o = empty("");
      /^[a-z0-9]{1,12}$/.test(m.id) && (o.id = m.id), o.n = str(m.n), o.dt = dt(m.dt), o.on = str(m.on, 10), o.by = str(m.by), o.x = str(m.x, 2e3);
      const used = /* @__PURE__ */ new Set();
      for (const n of list(m.nd, 32))
        !n || !/^[a-z0-9]{1,12}$/.test(n.id) || o.nd.some((x) => x.id === n.id) || ![0, 1, 2, 3].includes(n.c) || !(Number.isInteger(n.r) && n.r >= 0 && n.r < ROWS) || used.has(n.c * 100 + n.r) || (used.add(n.c * 100 + n.r), o.nd.push({ id: n.id, n: str(n.n, 100), ty: Object.hasOwn(TY, n.ty) ? n.ty : "sys", c: n.c, r: n.r, ct: str(n.ct, 60), as: /^[a-z0-9]{1,12}$/.test(n.as) ? n.as : "", vd: str(n.vd, 300) }));
      const has = new Set(o.nd.map((n) => n.id));
      for (const e of list(m.ed, 200)) e && has.has(e.a) && has.has(e.b) && e.a !== e.b && !o.ed.some((x) => x.a === e.a && x.b === e.b) && o.ed.push({ id: /^[a-z0-9]{1,12}$/.test(e.id) ? e.id : id(), a: e.a, b: e.b, w: WAY.includes(e.w) ? e.w : "", enc: Object.hasOwn(YN, e.enc) ? e.enc : "", dt: dt(e.dt), x: str(e.x) });
      return o;
    });
  }
  const W = 176, HT = 64, GX = 108, GY = 36, TOP = 34, box = (n) => [n.c * (W + GX), TOP + n.r * (HT + GY)], size = (m) => {
    const r = Math.max(2, ...m.nd.map((n) => n.r + 1)), by = new Map(m.nd.map((n) => [n.id, n])), side = m.ed.some((e) => by.get(e.a).c === 3 && by.get(e.b).c === 3);
    return [4 * W + 3 * GX + (side ? 72 : 0), TOP + r * HT + r * GY - 6, r];
  };
  function routes(m) {
    const by = new Map(m.nd.map((n) => [n.id, n])), at = new Set(m.nd.map((n) => n.c * 100 + n.r)), ports = /* @__PURE__ */ new Map(), lanes = /* @__PURE__ */ new Map(), rows = /* @__PURE__ */ new Map(), put = (map, k, x) => {
      map.has(k) || map.set(k, []), map.get(k).push(x);
    }, l = m.ed.map((e) => {
      const a = by.get(e.a), b = by.get(e.b), d = Math.sign(b.c - a.c), far = Math.abs(b.c - a.c) > 1;
      let clear = far && a.r === b.r;
      for (let c = Math.min(a.c, b.c) + 1; clear && c < Math.max(a.c, b.c); c++) at.has(c * 100 + a.r) && (clear = !1);
      return { e, a, b, d, far: far && !clear, out: d < 0 ? "l" : "r", inn: d > 0 ? "l" : "r" };
    });
    for (const x of l)
      put(ports, x.a.id + x.out, [x, "y1", x.b.r]), put(ports, x.b.id + x.inn, [x, "y2", x.a.r]);
    for (const p of ports.values()) {
      p.sort((x, y) => x[2] - y[2]);
      const n = p.length, gap = Math.min(24, (HT - 16) / Math.max(1, n - 1));
      p.forEach(([x, k], i) => {
        x[k] = box(k === "y1" ? x.a : x.b)[1] + HT / 2 + (i - (n - 1) / 2) * gap;
      });
    }
    for (const x of l) {
      const g1 = x.d < 0 ? x.a.c - 1 : x.a.c, g2 = x.d > 0 ? x.b.c - 1 : x.b.c;
      x.far ? (x.row = x.b.r < x.a.r ? x.a.r - 1 : x.a.r, put(lanes, g1, [x, "x1"]), put(lanes, g2, [x, "x2"]), put(rows, x.row, x)) : put(lanes, g1, [x, "x1"]);
    }
    for (const [g, p] of lanes) {
      const n = p.length, gap = Math.min(12, 44 / Math.max(1, n - 1)), left = g * (W + GX) + W;
      p.forEach(([x, k], i) => {
        x[k] = x.d < 0 ? left + GX - 14 - i * gap : left + 14 + i * gap;
      });
    }
    for (const [r, p] of rows) p.forEach((x, i) => {
      x.yr = TOP + (r + 1) * (HT + GY) - GY / 2 + (i - (p.length - 1) / 2) * Math.min(12, 24 / p.length);
    });
    const o = /* @__PURE__ */ new Map();
    for (const x of l) {
      const s = box(x.a)[0] + (x.out === "r" ? W : 0), t = box(x.b)[0] + (x.inn === "r" ? W : 0), into = x.inn === "l" ? 1 : -1, end = t - 7 * into;
      let p, c;
      x.far ? (p = [[s, x.y1], [x.x1, x.y1], [x.x1, x.yr], [x.x2, x.yr], [x.x2, x.y2], [end, x.y2]], c = [(x.x1 + x.x2) / 2, x.yr]) : x.d ? Math.abs(x.y1 - x.y2) < 1 ? (p = [[s, x.y1], [end, x.y2]], c = [t - 30 * into, x.y2]) : (p = [[s, x.y1], [x.x1, x.y1], [x.x1, x.y2], [end, x.y2]], c = [t - 30 * into, x.y2]) : (p = [[s, x.y1], [x.x1, x.y1], [x.x1, x.y2], [end, x.y2]], c = [x.x1, (x.y1 + x.y2) / 2]), o.set(x.e.id, { d: round(p), x: c[0], y: c[1], end: [t, x.y2, into] });
    }
    return o;
  }
  const round = (p) => {
    let d = `M${p[0][0]} ${p[0][1]}`;
    for (let i = 1; i < p.length - 1; i++) {
      const [a, b, c] = [p[i - 1], p[i], p[i + 1]], u = Math.hypot(b[0] - a[0], b[1] - a[1]), v = Math.hypot(c[0] - b[0], c[1] - b[1]), r = Math.min(8, u / 2, v / 2);
      if (r < 0.5) {
        d += `L${b[0]} ${b[1]}`;
        continue;
      }
      d += `L${b[0] - (b[0] - a[0]) / u * r} ${b[1] - (b[1] - a[1]) / u * r}Q${b[0]} ${b[1]} ${b[0] + (c[0] - b[0]) / v * r} ${b[1] + (c[1] - b[1]) / v * r}`;
    }
    const z = p[p.length - 1];
    return `${d}L${z[0]} ${z[1]}`;
  }, FLOW2 = { COL, ROWS, TY, WAY, YN, START, empty, add, move, join, drop, sens, finds, needs, start, clean, W, HT, GX, GY, TOP, size, box, routes };
  typeof module < "u" ? module.exports = { FLOW: FLOW2 } : root.FLOW = FLOW2;
})(this), (function(root) {
  const PACKS5 = { l2: [], TEACH5: {}, FIVE: [], THREE: [], HALF: [], PLAN: "", NEVER: [], points: () => 1 };
  typeof module < "u" ? module.exports = PACKS5 : root.PACKS5 = PACKS5;
})(this), (function(root) {
  const node = typeof module < "u", P5 = node ? require("./packs5") : root.PACKS5, { TOOLS: T } = node ? require("./tools") : root, F = () => node ? require("./frameworks") : root.FW, str = (v, n = 4e3) => typeof v == "string" ? v.slice(0, n) : "", MODES2 = ["ca2", "us2", "both2"], is2 = (m) => MODES2.includes(m);
  function rows(s, p) {
    const f = F(), o = [];
    for (const t of P5.l2) t.q.forEach((q, i) => {
      for (const r of q.refs[p]) {
        const c = s.c[t.id], a = c.a[i], why = c.n.trim(), met = a === "y" || a === "x" && !!why, part = a === "p" && P5.HALF.includes(r);
        o.push({ r, t, i, a, met, part, off: p === "us2" ? met ? 0 : part ? 3 : P5.points(r) : met ? 0 : 1, max: p === "us2" ? P5.points(r) : 1, proof: f.proven(s, t), o: c.o.trim(), u: c.d, fix: q.fix, text: q.text, how: why });
      }
    });
    return o.sort((x, y) => {
      const a = x.r.split(".").map(Number), b = y.r.split(".").map(Number);
      return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
    });
  }
  const mayWait = (x) => !P5.NEVER.includes(x.r) && (x.max === 1 || x.r === "3.13.11" && x.part);
  function score(s) {
    const l = rows(s, "us2"), open = l.filter((x) => !x.met), done = l.filter((x) => x.a).length, plan2 = l.find((x) => x.r === P5.PLAN).met, n = 110 - open.reduce((a, x) => a + x.off, 0), stop = open.filter((x) => !mayWait(x));
    return { n, rows: l, open, met: l.length - open.length, done, plan: plan2, stop, wait: open.filter(mayWait), unproven: l.filter((x) => x.met && x.a === "y" && !x.proof), state: done ? open.length ? plan2 && n >= 88 && !stop.length ? "cond" : "no" : "final" : "new" };
  }
  function count(s) {
    const m = /* @__PURE__ */ new Map();
    for (const x of rows(s, "ca2")) {
      const g = m.get(x.r) || { r: x.r, t: x.t, all: [], proof: !0 };
      g.all.push(x), g.proof = g.proof && x.proof, m.set(x.r, g);
    }
    const l = [...m.values()].map((g) => ({ ...g, met: g.all.every((x) => x.met), done: g.all.every((x) => x.a) }));
    return { rows: l, met: l.filter((x) => x.met).length, all: l.length, done: l.filter((x) => x.done).length, unproven: l.filter((x) => x.met && !x.proof).length };
  }
  const first = (z) => [...z.open].sort((a, b) => b.off - a.off || mayWait(a) - mayWait(b) || (a.a === "p" ? 0 : 1) - (b.a === "p" ? 0 : 1)).filter((x) => x.r !== P5.PLAN), FROM1 = { accounts: "b0101", access: "b0102 b0105", external: "b0120", public: "b0122", users: "b0501", devices: "b0501 b0118", mfa: "b0503", media: "b0803", entrylist: "b1001", entry: "b1007", boundary: "b1301", flaws: "b1401", malware: "b1402" };
  function carry(s) {
    let n = 0;
    for (const [a, l] of Object.entries(FROM1)) for (const b of l.split(" ")) {
      const x = s.c[a], y = s.c[b];
      for (const k of ["o", "d"]) !y[k].trim() && x[k].trim() && (y[k] = x[k], n++);
      for (const e of s.ev) e.t.includes(a) && !e.t.includes(b) && (e.t.push(b), n++);
    }
    return n;
  }
  const canCarry = (s) => Object.entries(FROM1).some(([a, l]) => l.split(" ").some((b) => ["o", "d"].some((k) => !s.c[b][k].trim() && s.c[a][k].trim()) || s.ev.some((e) => e.t.includes(a) && !e.t.includes(b)))), PF = ["sys", "no", "ds", "en", "th", "ow", "so", "v", "by", "on", "nx"], blank = () => ({ ...Object.fromEntries(PF.map((k) => [k, ""])), v: "1.0" }), clean = (y) => {
    const o = blank();
    if (y && typeof y == "object") for (const k of PF) typeof y[k] == "string" && (o[k] = str(y[k]));
    return o;
  };
  function plan(s, mode, day) {
    const f = F(), d = s.d.l2, A = (node ? require("./assets") : root).ASSET, live = s.as.filter(A.live), scoped = live.filter((a) => a.sc && a.sc !== "out"), programs = f.MODES[mode].programs, l = programs.flatMap((p2) => rows(s, p2)), uniq = [...new Map(l.map((x) => [x.t.id + ":" + x.i, x])).values()], risks = s.rk.filter((r) => !r.done || r.d === "accept").map((r) => r.n).filter(Boolean), p = s.sp, parts = [
      ["sys", "What the system is", !!p.sys.trim() && !!p.ds.trim(), "Name the system and say what it is for"],
      ["info", "Information it holds", !!d.info.trim(), "Describe it under Details"],
      ["parts", "Its parts and boundary", !!scoped.length, "Give each asset a part in the scope"],
      ["env", "Where it runs and what it connects to", !!p.en.trim() && !!s.mp.length, s.mp.length ? "Describe where the system runs" : "Draw a data flow map"],
      ["threat", "Threats you worry about", !!p.th.trim() || !!risks.length, "Add risks, or write the threats"],
      ["who", "People and roles", !!p.ow.trim() && !!p.so.trim(), "Name the system owner and the security lead"],
      ["how", "How each requirement is met", uniq.every((x) => x.a) && uniq.every((x) => x.how), `Answer and describe ${uniq.filter((x) => !x.a || !x.how).length} more`],
      ["ok", "Approval and review", !!p.by.trim() && !!p.on && !!p.nx && p.nx >= day, p.nx && p.nx < day ? "Review it again" : "Have a leader approve it, and set a review date"]
    ];
    return { parts, scoped, risks, uniq, done: parts.filter((x) => x[2]).length, told: uniq.filter((x) => x.a && x.how).length };
  }
  const L22 = { MODES2, is2, rows, mayWait, score, count, first, FROM1, carry, canCarry, PF, blank, clean, plan, NEVER: P5.NEVER };
  node ? module.exports = { L2: L22 } : root.L2 = L22;
})(this), (function(root) {
  const PACKS6 = {};
  typeof module < "u" ? module.exports = PACKS6 : root.PACKS6 = PACKS6;
})(this), (function(root) {
  const { CLOUD: CLOUD2 } = typeof module < "u" ? require("./cloud") : root, GUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i, DOM = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i, CLOUDS = { com: "Microsoft 365", gov: "Microsoft 365 GCC High" }, blank = () => ({ t: "", c: "", g: "com" }), ready = (m) => (GUID.test(m.t) || DOM.test(m.t)) && GUID.test(m.c), clean = (y) => {
    const o = blank();
    if (y && typeof y == "object") {
      for (const k of ["t", "c"]) typeof y[k] == "string" && (o[k] = y[k].trim().slice(0, 200));
      Object.hasOwn(CLOUDS, y.g) && (o.g = y.g);
    }
    return o;
  }, PARTS = { users: "Accounts", seen: "Last sign-in dates", mfa: "Who has a second sign-in step", roles: "Administrators", rules: "Sign-in rules", sd: "Security defaults", dev: "Managed devices" }, OLD = 90, days = (a, day) => {
    const d = Date.parse(a || "");
    return isNaN(d) || d < 9e11 ? null : Math.floor((Date.parse(day + "T00:00:00Z") - d) / 864e5);
  }, low = (x) => String(x || "").toLowerCase();
  function judge(raw, day) {
    const bad = [], has = (k) => !raw.miss.includes(k);
    let ok = 0;
    const test = (list, t, s, c, fx) => {
      if (!list.length) {
        ok++;
        return;
      }
      for (const r of list) bad.push({ t, s, c, fx, r });
    }, on = (raw.users || []).filter((u) => u.accountEnabled), name = (u) => u.userPrincipalName || u.displayName || "", admins = new Set((raw.roles || []).map((r) => low(r.who))), mfa = new Map((raw.mfa || []).map((m) => [low(m.userPrincipalName), m])), live = new Set(on.map((u) => low(name(u))));
    if (has("mfa")) {
      const no = [...mfa.values()].filter((m) => !m.isMfaRegistered && live.has(low(m.userPrincipalName))), boss = (m) => m.isAdmin === !0 || admins.has(low(m.userPrincipalName));
      test(no.filter(boss).map((m) => m.userPrincipalName), "Administrators without a second sign-in step", "critical", "mfa", "Have each person set up an authenticator app or security key today. Then make it required."), test(no.filter((m) => !boss(m)).map((m) => m.userPrincipalName), "People without a second sign-in step", "high", "mfa", "Give people a date to set up an authenticator app. Remove accounts that nobody uses.");
    }
    if (has("rules") || has("sd")) {
      const ca = (raw.ca || []).filter((p) => p.state === "enabled"), every = (p) => ((p.conditions || {}).users || {}).includeUsers || [], grant = (p) => p.grantControls || {}, types = (p) => (p.conditions || {}).clientAppTypes || [], apps = (p) => ((p.conditions || {}).applications || {}).includeApplications || [], all = (p) => every(p).includes("All") && apps(p).includes("All"), sd = !!(raw.sd && raw.sd.isEnabled), must = sd || ca.some((p) => all(p) && ((grant(p).builtInControls || []).includes("mfa") && grant(p).operator !== "OR" || (grant(p).builtInControls || []).length === 1 && grant(p).builtInControls[0] === "mfa" || !!grant(p).authenticationStrength)), old = sd || ca.some((p) => all(p) && (grant(p).builtInControls || []).includes("block") && types(p).includes("other") && types(p).includes("exchangeActiveSync"));
      (sd || has("rules")) && (test(must ? [] : ["Sign-in settings"], "No rule makes everyone use a second sign-in step", "high", "mfa", "Turn on security defaults, or make a Conditional Access rule for all users and all apps that requires MFA. Check your own rules first, because GRC Workbench reads only the common patterns."), test(old ? [] : ["Sign-in settings"], "Old ways of signing in aren’t blocked", "medium", "mfa", "Old email programs skip the second step. Block legacy authentication with a Conditional Access rule or security defaults."));
    }
    if (has("seen") && test(on.filter((u) => {
      const s = u.signInActivity || {}, l = [s.lastSuccessfulSignInDateTime, s.lastSignInDateTime, s.lastNonInteractiveSignInDateTime].map((x) => days(x, day)).filter((x) => x !== null), made = days(u.createdDateTime, day);
      return l.length ? Math.min(...l) > OLD : made !== null && made > OLD;
    }).map(name), `Accounts not used for ${OLD} days`, "medium", "user", "Ask the manager whether the person still needs it. If not, turn the account off."), has("roles")) {
      const g = [...new Set(raw.roles.filter((r) => r.role === "Global Administrator" && live.has(low(r.who))).map((r) => r.who))];
      test(g.length > 4 ? g : [], "Too many global administrators", "medium", "user", "Microsoft suggests fewer than five. Give the others a smaller role."), test(g.length === 1 ? g : [], "Only one global administrator", "low", "user", "If this person can’t sign in, nobody can fix it. Add a second one, or an emergency account that you keep locked away.");
    }
    if (has("dev")) {
      const d = raw.dev, n = (x) => x.deviceName || x.serialNumber || "Device";
      d.length && (test(d.filter((x) => x.isEncrypted === !1).map(n), "Devices without encryption", "high", "enc", "Turn on BitLocker or FileVault with a device rule, and keep the recovery keys."), test(d.filter((x) => x.complianceState === "noncompliant").map(n), "Devices that don’t meet your own rules", "medium", "upd", "Open the device in Intune to see which rule it fails."), test(d.filter((x) => {
        const y = days(x.lastSyncDateTime, day);
        return y !== null && y > 30;
      }).map(n), "Devices not seen for 30 days", "low", "oth", "Find out where each one is. If it is lost, treat it as an incident."));
    }
    return { k: "m365", ac: "", ok, bad: bad.length, g: CLOUD2.group(bad), what: "checks", mi: raw.miss.filter((k) => Object.hasOwn(PARTS, k)) };
  }
  function rows(raw) {
    const m = new Map((raw.mfa || []).map((x) => [low(x.userPrincipalName), x])), ad = /* @__PURE__ */ new Map();
    for (const r of raw.roles || []) ad.set(low(r.who), [...ad.get(low(r.who)) || [], r.role]);
    const yn = (x) => x === !0 ? "Yes" : x === !1 ? "No" : "";
    return {
      users: (raw.users || []).map((u) => {
        const s = u.signInActivity || {}, x = m.get(low(u.userPrincipalName));
        return [u.displayName || "", u.userPrincipalName || "", yn(u.accountEnabled), u.userType || "", (ad.get(low(u.userPrincipalName)) || []).join("; ") || (raw.miss.includes("roles") ? "" : "User"), x ? yn(x.isMfaRegistered) : "", x ? (x.methodsRegistered || []).join("; ") : "", (s.lastSuccessfulSignInDateTime || s.lastSignInDateTime || "").slice(0, 10), (u.createdDateTime || "").slice(0, 10)];
      }),
      dev: (raw.dev || []).map((x) => [x.deviceName || "", x.operatingSystem || "", x.osVersion || "", x.serialNumber || "", x.userDisplayName || "", yn(x.isEncrypted), x.complianceState || "", (x.lastSyncDateTime || "").slice(0, 10)])
    };
  }
  const M3652 = { GUID, CLOUDS, PARTS, HEAD: { users: ["Name", "Email", "Enabled", "Type", "Role", "Second sign-in step", "Methods", "Last sign-in", "Created"], dev: ["Name", "System", "Version", "Serial number", "User", "Encrypted", "Compliance", "Last seen"] }, blank, ready, clean, judge, rows };
  typeof module < "u" ? module.exports = { M365: M3652 } : root.M365 = M3652;
})(this), (function(root) {
  const { TOOLS: T } = typeof module < "u" ? require("./tools") : root, str = (v, n = 200) => typeof v == "string" ? v.slice(0, n) : "", CK = {
    enc: ["Disk encryption", { mac: "Open System Settings, Privacy & Security, and turn on FileVault. Keep the recovery key somewhere safe.", win: "Open Settings, Privacy & security, Device encryption, or search for BitLocker. Turn it on and keep the recovery key somewhere safe." }, "high"],
    fw: ["Firewall", { mac: "Open System Settings, Network, Firewall, and turn it on.", win: "Open Windows Security, Firewall & network protection, and turn on all three." }, "medium"],
    av: ["Malware protection", { mac: "Turn Gatekeeper back on in Privacy & Security. Apple’s built-in protection updates by itself. Your contract may ask for more.", win: "Open Windows Security, Virus & threat protection, and turn on real-time protection." }, "high"],
    lock: ["Screen lock", { mac: "Open System Settings, Lock Screen, and require a password soon after the screen turns off.", win: 'Set a screen saver with "On resume, display logon screen", or ask IT to set an inactivity limit.' }, "medium"],
    upd: ["Updates", { mac: "Open System Settings, General, Software Update, and turn on automatic updates.", win: "Open Settings, Windows Update, and install what is waiting." }, "medium"]
  }, YN = { y: "On", n: "Off", q: "Couldn’t tell" }, LOOK = { y: "low", n: "high", q: "none" }, IDS = ["devices", "malware", "flaws", "b0110", "b1308", "b1401", "b1402", "n_ps", "n_ds", "i_harden", "i_device", "h_place", "h_tech", "v2_bcheck", "t_safe", "s_access", "c_software", "m_protect", "k_protect"], bad = (m) => Object.keys(CK).filter((k) => m.c[k] === "n"), key = (m) => (m.sn || m.n).trim().toLowerCase();
  function keep(list, m, day, who) {
    const i = list.findIndex((x) => key(x) === key(m)), o = { ...m, on: day, by: who };
    return i < 0 ? list.push(o) : list[i] = o, o;
  }
  const old = (m, day) => T.plus(m.on, 3) < day;
  function clean(y) {
    return (Array.isArray(y) ? y.slice(0, 1e3) : []).filter((m) => m && typeof m == "object" && str(m.n)).map((m) => ({ n: str(m.n), os: ["mac", "win"].includes(m.os) ? m.os : "", v: str(m.v), sn: str(m.sn), on: str(m.on, 10), by: str(m.by), c: Object.fromEntries(Object.keys(CK).map((k) => [k, Object.hasOwn(YN, (m.c || {})[k]) ? m.c[k] : "q"])), d: Object.fromEntries(Object.keys(CK).map((k) => [k, str((m.d || {})[k])])), fips: m.fips === "y" || m.fips === "n" ? m.fips : "" }));
  }
  const first = (re, t) => (re.exec(t || "") || [])[1] || "";
  function mac(o) {
    const c = {}, d = {}, set = (k, v, x = "") => {
      c[k] = v, d[k] = x;
    };
    set("enc", /FileVault is On/i.test(o.fv) ? "y" : /FileVault is Off/i.test(o.fv) ? "n" : "q", "FileVault");
    const s = first(/State = (\d)/, o.fw);
    set("fw", s ? s === "0" ? "n" : "y" : /enabled/i.test(o.fw) ? "y" : /disabled/i.test(o.fw) ? "n" : "q"), set("av", /assessments enabled/i.test(o.gk) ? "y" : /assessments disabled/i.test(o.gk) ? "n" : "q", "Gatekeeper");
    const w = first(/screenLock delay is (\d+)/i, o.lock);
    return set("lock", /screenLock is off/i.test(o.lock) ? "n" : /immediate/i.test(o.lock) ? "y" : w ? +w <= 900 ? "y" : "n" : "q", w ? `${w} s` : ""), set("upd", /^\s*1\s*$/.test(o.upd) ? "y" : /^\s*0\s*$/.test(o.upd) ? "n" : "q"), { os: "mac", v: `macOS ${(o.ver || "").trim()}`.trim(), sn: first(/IOPlatformSerialNumber"\s*=\s*"([^"]+)"/, o.sn), n: (o.name || "").trim() || "Mac", c, d, fips: "" };
  }
  function win(j, day) {
    const c = {}, d = {}, set = (k, v, x = "") => {
      c[k] = v, d[k] = String(x ?? "");
    }, num = (x) => x == null || x === "" ? NaN : +x;
    set("enc", [1, 6].includes(num(j.bl)) ? "y" : [2, 3, 4, 5].includes(num(j.bl)) ? "n" : "q", "BitLocker");
    const f = Array.isArray(j.fw) ? j.fw : j.fw == null ? [] : [j.fw];
    set("fw", f.length ? f.every((x) => x === !0 || x === 1) ? "y" : "n" : "q");
    const other = String(j.av || "").split("|").filter((x) => x && !/defender/i.test(x));
    j.rt === !0 ? set("av", num(j.age) > 7 ? "n" : "y", num(j.age) > 7 ? `Defender, ${j.age} days old` : "Microsoft Defender") : set("av", other.length ? "q" : j.rt === !1 ? "n" : "q", other.join(", "));
    const idle = num(j.idle), sv = num(j.ss);
    set("lock", idle > 0 && idle <= 900 || j.sec === "1" && j.act === "1" && sv > 0 && sv <= 900 ? "y" : idle > 900 || j.sec === "0" ? "n" : "q", idle > 0 ? `${idle} s` : j.sec === "1" && sv > 0 ? `${sv} s` : "");
    const h = String(j.fix || "").slice(0, 10);
    return set("upd", /^\d{4}-\d\d-\d\d$/.test(h) ? (Date.parse(day) - Date.parse(h)) / 864e5 <= 45 ? "y" : "n" : "q", h), { os: "win", v: str(`${j.os || "Windows"} ${j.ver || ""}`.trim()), sn: str(String(j.sn || "").trim()), n: str(j.name || "Windows PC"), c, d, fips: num(j.fips) === 1 ? "y" : "n" };
  }
  const PC2 = { CK, YN, LOOK, IDS, bad, key, keep, old, clean, mac, win };
  typeof module < "u" ? module.exports = { PC: PC2 } : root.PC = PC2;
})(this), (function(root) {
  const q = (text, fix, ca, us) => ({ text, fix, ca, us: us ? us.split(" ") : [] }), TOPICS = [
    { id: "accounts", ca: "03.01.01", title: "Account management", group: "Access control", ev: "Account list, last review note, leaver checklist", q: [
      q("Do you keep a current list of every user account?", "Build one list of all user accounts and name who maintains it", 1, "i"),
      q("Are accounts shut off promptly when someone leaves or changes jobs?", "Add account removal to the leaver checklist", 1, "i"),
      q("Does someone review the list on a set schedule?", "Schedule an account review and record the result", 1, "")
    ] },
    { id: "access", ca: "03.01.02", title: "Access enforcement", group: "Access control", ev: "Role and access table, administrator list", q: [
      q("Can people open only the files and systems their job needs?", "Map each role to the access it needs, then remove the rest", 1, "ii"),
      q("Are administrator rights limited to a few named people?", "Remove administrator rights from everyday accounts", 1, "ii")
    ] },
    { id: "external", ca: "03.01.20", title: "Use of external systems", group: "Access control", ev: "Approved systems list, signed staff rule", q: [
      q("Have you listed the outside systems staff use for this work, such as cloud apps and home computers?", "List outside systems used for contract work", 1, "iii"),
      q("Is there a rule on which ones are allowed, and are the others blocked?", "Write an approved systems rule and block the rest", 1, "iii")
    ] },
    { id: "public", ca: "03.01.22", title: "Publicly accessible content", group: "Access control", ev: "Approval record, date of last website check", q: [
      q("Does a named person approve what goes on your website and social pages?", "Name who approves public posts", 1, "iv"),
      q("Do you check public pages for contract information that should not be there?", "Check public pages and record the date", 1, "iv")
    ] },
    { id: "users", ca: "03.05.01", title: "User identification and authentication", group: "Identification", ev: "Account settings screen, password rule", q: [
      q("Does every person have their own login, with none shared?", "Replace shared logins with individual accounts", 1, "v"),
      q("Must every user sign in before reaching business systems?", "Turn on sign-in for every system in scope", 1, "vi")
    ] },
    { id: "devices", ca: "03.05.02", title: "Device identification and authentication", group: "Identification", ev: "Device list, network access settings", q: [
      q("Do you keep a list of approved devices?", "Build a list of approved devices", 1, "i v"),
      q("Are unknown devices kept off the business network?", "Block unknown devices and move guests to separate Wi-Fi", 1, "i vi")
    ] },
    { id: "mfa", ca: "03.05.03", title: "Multifactor authentication", group: "Identification", ev: "Multifactor settings screen, list of covered users", q: [
      q("Is a second sign-in step on for email and cloud systems?", "Turn on multifactor sign-in for email and cloud systems", 1, ""),
      q("Is it on for remote access and administrator accounts?", "Turn on multifactor sign-in for remote and administrator access", 1, "")
    ] },
    { id: "media", ca: "03.08.03", title: "Media sanitization", group: "Media protection", ev: "Disposal log, destruction certificate", q: [
      q("Are drives, phones and USB sticks wiped or destroyed before disposal or reuse?", "Set a wipe or destroy step for old media", 1, "vii"),
      q("Do you keep a record each time?", "Start a disposal log", 1, "")
    ] },
    { id: "entrylist", ca: "03.10.01", title: "Physical access authorizations", group: "Physical protection", ev: "Approved entry list with review date", q: [
      q("Do you have a list of who may enter areas with these systems?", "List who may enter secure areas", 1, "viii"),
      q("Is the list updated when people join or leave?", "Review the list at each staff change", 1, "viii")
    ] },
    { id: "entry", ca: "03.10.07", title: "Physical access control", group: "Physical protection", ev: "Visitor log, key and card register", q: [
      q("Are those areas locked or controlled at all times?", "Lock or control entry to areas in scope", 1, "viii"),
      q("Are visitors escorted and watched while on site?", "Start a visitor escort rule", 1, "ix"),
      q("Do you keep a log of who enters?", "Start an entry and visitor log", 1, "ix"),
      q("Are keys and access cards tracked?", "Record who holds each key and card", 1, "ix")
    ] },
    { id: "boundary", ca: "03.13.01", title: "Boundary protection", group: "System protection", ev: "Firewall settings, simple network diagram", q: [
      q("Is there a managed firewall between your network and the internet?", "Install or configure a managed firewall", 1, "x"),
      q("Does someone review firewall alerts or logs?", "Assign someone to review firewall alerts", 1, "x"),
      q("Are public-facing systems and guest Wi-Fi separate from internal systems?", "Separate guest and public systems from the internal network", 1, "xi")
    ] },
    { id: "flaws", ca: "03.14.01", title: "Flaw remediation", group: "System integrity", ev: "Update report, patching log", q: [
      q("Are security updates installed within a set time?", "Set a time limit for security updates and track it", 1, "xii"),
      q("Do you find and replace software that no longer gets updates?", "List unsupported software and plan replacements", 1, "xii")
    ] },
    { id: "malware", ca: "03.14.02", title: "Malicious code protection", group: "System integrity", ev: "Anti-malware coverage and scan report", q: [
      q("Is anti-malware running on every computer and server in scope?", "Install anti-malware on every device in scope", 1, "xiii"),
      q("Does it update itself?", "Turn on automatic anti-malware updates", 1, "xiv"),
      q("Does it scan on a schedule, and check downloaded files as they are opened?", "Turn on scheduled and real-time scans", 1, "xv")
    ] }
  ], US = {}, node = typeof module < "u", { EDITION: EDITION2 } = node ? require("./edition") : root, { NIST, ISO } = node ? require("./packs") : root.PACKS, { GUIDE } = node ? require("./guidance") : root, { RISK } = node ? require("./risks") : root, { TOOLS } = node ? require("./tools") : root, { REVIEW } = node ? require("./review") : root, { AFTER } = node ? require("./after") : root, { GUIDES } = node ? require("./answers") : root, { SAFE } = node ? require("./safe") : root, P2 = node ? require("./packs2") : root.PACKS2, P3 = node ? require("./packs3") : root.PACKS3, P4 = node ? require("./packs4") : root.PACKS4, { AI } = node ? require("./ai") : root, { TEACH } = node ? require("./teach") : root, { TERMS } = node ? require("./terms") : root, { AUD } = node ? require("./audit") : root, { TRUST } = node ? require("./trust") : root, { PRAC } = node ? require("./practice") : root, { GUEST } = node ? require("./guest") : root, { ATT: ATT2 } = node ? require("./attest") : root, { ASSET: ASSET2 } = node ? require("./assets") : root, { CLOUD: CLOUD2 } = node ? require("./cloud") : root, { COURSE } = node ? require("./course") : root, P5 = node ? require("./packs5") : root.PACKS5, { L2: L22 } = node ? require("./level2") : root, { INC: INC2 } = node ? require("./incident") : root, { ACC: ACC2 } = node ? require("./access") : root, { FLOW: FLOW2 } = node ? require("./flow") : root, P6 = node ? require("./packs6") : root.PACKS6, { M365: M3652 } = node ? require("./m365") : root, { PC: PC2 } = node ? require("./pc") : root;
  Object.assign(TEACH, P2.TEACH2, P5.TEACH5);
  const LISTS = { nist: NIST, iso: ISO, pipeda: P2.pipeda, phia: P2.phia, hipaa: P2.hipaa, ssdf: P2.ssdf, law25: P2.law25, gdpr: P2.gdpr, rmf: P2.rmf, soc2: P3.soc2, pci: P3.pci, ftc: P3.ftc, iso77: P3.iso77, hca: P3.hca, iso30: P3.iso30, hr: P3.hr, ...P4, l2: P5.l2, hpr: P6.hpr };
  for (const k of Object.keys(LISTS)) (!LISTS[k] || !LISTS[k].length) && delete LISTS[k];
  const PROVINCES = P3.PROVINCES;
  for (const t of TOPICS)
    t.pack = "def", t.tpl = t.id, t.why = GUIDE[t.id].why, t.q.forEach((x, i) => {
      x.refs = { ca: [t.ca], us: x.us }, x.help = GUIDE[t.id].help[i];
    });
  for (const [pack2, list2] of Object.entries(LISTS)) for (const t of list2)
    t.pack = pack2, pack2 !== "l2" && t.q.forEach((x) => {
      x.refs = { [pack2]: x.refs.split(" ") };
    });
  const ALL = [...TOPICS, ...Object.values(LISTS).flat()];
  TERMS.apply(ALL);
  const collect = (list2, p, label) => {
    const o = {};
    for (const t of list2) for (const x of t.q) for (const r of x.refs[p]) r in o || (o[r] = label(t, r));
    return o;
  }, order = (o) => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a.startsWith("A") - b.startsWith("A") || a.replace("A.", "").split(".").map(Number).reduce((d, n, i) => d || n - Number(b.replace("A.", "").split(".")[i]), 0))), PROGRAMS = {
    ca: { name: "CPCSC Level 1", short: "CPCSC", refs: collect(TOPICS, "ca", (t) => t.title), show: (r) => r },
    nist: { name: "NIST CSF 2.0", short: "NIST", refs: collect(NIST, "nist", (t) => t.title), show: (r) => r },
    iso: { name: "ISO 27001:2022", short: "ISO", refs: order(collect(ISO, "iso", (t, r) => t.q.find((x) => x.refs.iso.includes(r)).text)), show: (r) => r },
    ...Object.fromEntries([].map(([k, name, short, show]) => [k, { name, short, show, refs: collect(LISTS[k], k, (t, r) => t.q.find((x) => x.refs[k].includes(r)).text) }]))
  }, MODES = {
    ca: { name: "CPCSC Level 1", pack: "def", programs: ["ca"], what: "Canada’s cyber security certification for defence suppliers.", note: "You still complete the official self-assessment yourself." },
    nist: { name: "NIST CSF 2.0", pack: "nist", programs: ["nist"], what: "A flexible security framework for any organization, in six areas.", note: "Voluntary guidance. There is no NIST CSF certificate." },
    iso: { name: "ISO 27001:2022", pack: "iso", programs: ["iso"], what: "The international standard for managing information security.", note: "The questions are in my own words. Section numbers and some headings follow the standard. Read the official text in your own copy. GRC Workbench isn’t affiliated with ISO." }
  }, term = (mode) => {
    const [tab, one, many, area] = TERMS.TERM[mode];
    return { tab, one, many, area, n: (n) => `${n} ${n === 1 ? one : many}` };
  }, code = (t, mode) => TERMS.code(t, mode, PROGRAMS[MODES[mode].programs[0]].show), LABEL = { ready: "Ready", proof: "Needs evidence", part: "In progress", gap: "Gap", new: "Not started", na: "Not applicable" }, HOME = [
    [
      "Security and defence",
      [
        "iso",
        "nist",
        "ca"
      ]
    ]
  ], SHARED = [["name", EDITION2.id === "health" ? "Clinic name" : "Company name"], ["people", "Number of staff"], ["lead", "Person responsible"]], OWN = {
    def: [["date", "Target date", "date"], ["info", "What contract information do you handle, in general terms?", "area"], ["where", "Which systems and cloud services hold it?", "area"], ["who", "Which people and devices can reach it?", "area"], ["providers", "Which outside companies can reach it?", "area"], ["sites", "Which locations are in scope?", "area"], ["out", "What is left out, and why?", "area"]],
    nist: [["date", "Target date", "date"], ["info", "What does the business depend on most?", "area"], ["where", "Which systems and cloud services are covered?", "area"], ["who", "Which teams are covered?", "area"], ["providers", "Which outside companies can reach your systems or information?", "area"], ["sites", "Which locations are covered?", "area"], ["out", "What is left out, and why?", "area"]],
    iso: [["date", "Target certification date", "date"], ["info", "What information are you protecting?", "area"], ["where", "Which systems and services are in scope?", "area"], ["who", "Which teams are in scope?", "area"], ["providers", "Which outside companies can reach it?", "area"], ["sites", "Which locations are in scope?", "area"], ["out", "What is left out, and why?", "area"]]
  }, GENERAL = (info) => [["date", "Target date", "date"], ["info", info, "area"], ...OWN.iso.slice(2)];
  OWN.pipeda = GENERAL("What personal information do you hold?"), OWN.law25 = OWN.gdpr = OWN.pipeda, OWN.rmf = GENERAL("Which system is this, and what information does it hold?"), OWN.soc2 = OWN.ftc = OWN.iso, OWN.iso77 = OWN.pipeda, OWN.pci = GENERAL("How do you take card payments?"), OWN.l2 = OWN.def, OWN.hr = [["date", "Target date", "date"], ["info", "What staff information do you hold?", "area"], ["who", "Who works for you?", "area"], ["sites", "Where do people work?", "area"]], OWN.iso30 = OWN.hr, OWN.aic = OWN.a42 = OWN.aia = OWN.air = [["date", "Target date", "date"], ["info", "What do you use AI for?", "area"], ["where", "Which AI tools and features do you use?", "area"], ["who", "Who uses them, and who is affected?", "area"], ["providers", "Which outside companies provide the AI?", "area"], ["sites", "Where do the people affected live?", "area"], ["out", "What is left out, and why?", "area"]], OWN.hca = [["prov", "Which province or territory?", "prov"], ...GENERAL("What health information do you hold?")], OWN.phia = GENERAL("What health information do you hold?"), OWN.hipaa = GENERAL("What electronic health information do you hold?"), OWN.ssdf = GENERAL("What software do you build, and what information does it handle?");
  const pack = (mode) => MODES[mode].pack, fields = (mode) => [...SHARED.map((f) => ["s." + f[0], ...f.slice(1)]), ...OWN[pack(mode)].map((f) => ["d." + f[0], ...f.slice(1)])], scope = (s, mode) => ({ ...s.s, ...s.d[pack(mode)] }), questions = (t, mode) => t.q.map((_, i) => i).filter((i) => MODES[mode].programs.some((p) => (t.q[i].refs[p] || []).length)), topics = (mode) => ALL.filter((t) => t.pack === pack(mode) && questions(t, mode).length), rec = (s, t) => s.c[t.id], items = (s, t) => (s.ev || []).filter((x) => x.t.includes(t.id)), evidence = (s, t, i) => [...forQ(items(s, t), t, i).map((x) => x.n + (x.w ? ` (${x.w})` : x.fl && x.fl.length ? ` (attached: ${x.fl.map((g) => g.n).join(", ")})` : "") + (TOOLS.stale(x, TOOLS.day(/* @__PURE__ */ new Date())) ? " (out of date)" : "")), rec(s, t).e.trim()].filter(Boolean).join("; "), forQ = (l, t, i) => i === void 0 || !["phia", "pipeda"].includes(t.pack) ? l : l.filter((x) => !x.q.startsWith(t.id + ":") || x.q === `${t.id}:${i}`), proven = (s, t, i) => forQ(items(s, t), t, i).some((x) => !TOOLS.stale(x, TOOLS.day(/* @__PURE__ */ new Date()))) || !!rec(s, t).e.trim(), THEMES = [
    "i_assets n_am",
    "i_policy n_po external",
    "i_supplier external n_sc",
    "i_incident n_im",
    "n_ra i_risk",
    "i_support n_at",
    "i_check i_improve",
    "i_people n_at",
    "i_people n_at",
    "n_ra i_risk",
    "i_context i_policy i_lead n_oc n_po",
    "i_check i_improve n_im",
    "accounts access users n_aa i_access",
    "mfa users n_aa i_signin i_access",
    "devices n_am i_assets i_remote",
    "external n_sc i_supplier",
    "public i_assets",
    "media i_equipment n_ds",
    "entrylist entry n_aa i_building",
    "boundary n_ir i_network",
    "flaws n_ps i_harden",
    "malware n_ps n_cm i_harden",
    "n_oc i_context i_legal",
    "n_rm n_ra i_risk i_intel",
    "n_rr i_lead i_policy",
    "n_po i_lead i_policy",
    "n_ov i_check i_plan",
    "n_im i_improve",
    "n_at i_support i_people",
    "n_ds i_data",
    "n_rp i_continuity i_data",
    "n_cm n_ae i_monitor boundary",
    "n_ma n_an n_co n_mi n_rc i_incident",
    "i_develop n_ps"
  ].map((x) => x.split(" ")), ONE2 = Object.entries(L22.FROM1).flatMap(([a, l]) => l.split(" ").map((b) => [a, b])), related = (t) => {
    if (t.pack === "l2") {
      const one = ONE2.filter((x) => x[1] === t.id).map((x) => x[0]), l = ALL.filter((x) => x.pack !== "l2" && (one.includes(x.id) || x.pack !== "def" && x.tpl === t.tpl)).slice(0, 12);
      return l.length ? l : ALL.filter((x) => x.pack === "def" && x.tpl === t.tpl);
    }
    if (t.pack === "def") {
      const two = ONE2.filter((x) => x[0] === t.id).map((x) => x[1]), ids2 = new Set(THEMES.filter((x) => x.includes(t.id)).flat());
      return ALL.filter((x) => two.includes(x.id) || ids2.has(x.id) && x.pack !== "def");
    }
    const ids = new Set(THEMES.filter((x) => x.includes(t.id)).flat());
    return ALL.filter((x) => ids.has(x.id) && x.id !== t.id && x.pack !== t.pack);
  }, PACKS = {
    def: "CPCSC Level 1",
    nist: "NIST CSF",
    iso: "ISO 27001"
  }, list = (x) => x.split(`
`).map((y) => y.trim().replace(/[.,;]$/, "")).filter(Boolean).join(", "), lower = (x) => x.replace(/(^|, )([A-Z])(?=[a-z])/g, (m, a, b) => a + b.toLowerCase());
  function draft(s, mode) {
    const d = scope(s, mode), g = (k, hint) => (d[k] || "").trim() ? list(d[k]) : `[${hint}]`, none = /^(none|nothing|n\/a|no)$/i;
    return `This scope covers how ${g("name", "company name")} ${pack(mode) === "nist" ? "protects what it depends on" : "protects information"}: ${lower(g("info", "what you protect"))}. It includes these people: ${lower(g("who", "teams"))}. They work from: ${g("sites", "locations")}. The systems are: ${g("where", "systems")}. ${none.test(list(d.providers || "")) ? "No outside companies have access." : `Outside companies with access: ${g("providers", "outside companies, or None")}.`} ${none.test(list(d.out || "")) ? "Nothing is left out." : `Left out: ${g("out", "what is left out and why, or Nothing")}.`}`;
  }
  function status(answers, evidence2, reason) {
    return !answers.length || answers.every((a) => !a) ? "new" : answers.includes("n") ? "gap" : answers.every((a) => a === "x") ? reason ? "na" : "part" : answers.some((a) => a !== "y" && a !== "x") || answers.includes("x") && !reason ? "part" : evidence2 ? "ready" : "proof";
  }
  const why = (s, t, i) => (rec(s, t).w[i] || "").trim() || rec(s, t).n.trim(), allProven = (s, t, l) => l.filter((i) => rec(s, t).a[i] === "y").every((i) => proven(s, t, i)), topicStatus = (s, t, mode) => {
    const l = questions(t, mode);
    return status(l.map((i) => rec(s, t).a[i]), allProven(s, t, l), l.filter((i) => rec(s, t).a[i] === "x").every((i) => why(s, t, i)));
  }, parts = (r) => {
    const [, a, b] = /^([A-Za-z]*)_?(.*)$/.exec(r);
    return [a, ...b.split(".").map(Number)];
  }, bySection = (x, y) => {
    const a = parts(x), b = parts(y);
    if (a[0] !== b[0]) return a[0] < b[0] ? -1 : 1;
    for (let i = 1; i < 5; i++) {
      const d = (a[i] || 0) - (b[i] || 0);
      if (d) return d;
    }
    return 0;
  };
  function requirements(s, p) {
    const g = PROGRAMS[p];
    return Object.keys(g.refs).sort(["pipeda", "law25", "gdpr", "phia", "hpr"].includes(p) ? bySection : () => 0).map((k) => {
      const hit = ALL.filter((t) => t.q.some((x) => (x.refs[p] || []).includes(k))), qs = hit.flatMap((t) => t.q.flatMap((x, i) => (x.refs[p] || []).includes(k) ? [{ t, i, a: rec(s, t).a[i] }] : []));
      return { id: g.show(k), title: g.refs[k], group: hit[0].group, status: status(qs.map((x) => x.a), hit.every((t) => proven(s, t)), qs.filter((x) => x.a === "x").every((x) => why(s, x.t, x.i))), topics: hit, qs };
    });
  }
  const byQuestion = (s, programs) => ALL.flatMap((t) => t.q.flatMap((x, i) => {
    const n = programs.flatMap((p) => (x.refs[p] || []).map((r) => PROGRAMS[p].show(r)));
    return n.length ? [{ id: n.join(", "), title: x.text, group: t.group, status: status([rec(s, t).a[i]], proven(s, t, i), !!why(s, t, i)), topics: [t], qs: [{ t, i, a: rec(s, t).a[i] }] }] : [];
  })), NAMED = ["ca", "us", "ca2", "us2", "nist"], rows = (s, p) => NAMED.includes(p) ? requirements(s, p) : byQuestion(s, [p]), OFFICIAL = ["ca2", "us2"], unit = (mode) => OFFICIAL.includes(mode) ? ["requirement", "requirements"] : ["question", "questions"], units = (s, mode) => {
    const l = MODES[mode].programs;
    return OFFICIAL.includes(mode) ? requirements(s, l[0]) : byQuestion(s, l);
  }, total = (l) => ({ ready: l.filter((x) => x.status === "ready").length, total: l.filter((x) => x.status !== "na").length }), tally = (s, p) => {
    const u = units(s, p);
    return { rows: rows(s, p), units: u, ...total(u) };
  }, todo = (s, t, mode, only) => {
    const r = rec(s, t), a = questions(t, mode).filter((i) => !only || only.includes(i)), out = a.flatMap((i) => r.a[i] === "y" || r.a[i] === "x" ? [] : [r.a[i] ? t.q[i].fix : "Answer: " + t.q[i].text]);
    a.some((i) => r.a[i] === "x" && !why(s, t, i)) && out.push("Write why it doesn’t apply");
    const need = a.filter((i) => r.a[i] !== "x"), bare = need.filter((i) => !proven(s, t, i));
    return bare.length && (bare.length === need.length || bare.some((i) => r.a[i] === "y")) && out.push(bare.every((i) => forQ(items(s, t), t, i).length) ? "Renew the evidence that is out of date" : "Add your proof under Evidence"), out;
  }, SHOW = HOME.flatMap((x) => x[1]), on = (s, k) => !(s.off || []).includes(k), used = (s) => SHOW.filter((k) => !["both", "both2"].includes(k) && on(s, k)), modeFor = (s, t) => {
    const l = SHOW.filter((k) => pack(k) === t.pack && topics(k).includes(t));
    return l.includes(s.mode) ? s.mode : l.find((k) => on(s, k)) || l[0];
  }, DEF = ["def", "l2"], isDef = (mode) => DEF.includes(pack(mode)), inUse = (s, t) => used(s).some((k) => MODES[k].programs[0] && topics(k).includes(t)), gapTasks = (s, only) => ALL.filter((t) => only || inUse(s, t)).filter((t) => !only || topics(only).includes(t)).flatMap((t) => t.q.flatMap((x, i) => "pn".includes(rec(s, t).a[i] || "-") && (!only || questions(t, only).includes(i)) ? [{ n: x.fix, f: PACKS[t.pack], k: `${t.id}:${i}`, o: rec(s, t).o, u: rec(s, t).d, p: rec(s, t).a[i] === "n" ? "high" : "med", x: x.text }] : []));
  function dates(s) {
    const o = [], add = (d, what, kind, id) => {
      /^\d{4}-\d\d-\d\d$/.test(d || "") && o.push([d, what, kind, id]);
    };
    return s.vd.forEach((v, i) => {
      !v.ended && v.d !== "no" && add(v.nx, `Review vendor: ${v.n || "unnamed"}`, "vendor", i);
    }), s.pl.forEach((p, i) => add(p.nx, `Review policy: ${p.n || "unnamed"}`, "policy", i)), s.rk.forEach((r, i) => {
      !r.done && r.d !== "accept" && add(r.u, `Finish risk work: ${r.n || "unnamed"}`, "risk", i);
    }), add(s.sp.nx, "Review the security plan", "ssp", 0), s.ar.forEach((r, i) => {
      r.sig ? r.rp && !ACC2.later(s, r) && add(ACC2.next(r), `Start the next access review: ${r.n || "unnamed"}`, "review", i) : add(r.u, `Access review: ${r.n || "unnamed"}`, "review", i);
    }), s.sg.forEach((r, i) => {
      r.sig ? r.rp && !ATT2.later(s, r) && add(ATT2.next(r), `Start the next attestation: ${r.n || "unnamed"}`, "round", i) : add(r.u, `Attestation: ${r.n || "unnamed"}`, "round", i);
    }), s.as.forEach((a, i) => {
      ASSET2.live(a) && add(a.eol, `Updates end: ${a.n || "unnamed"}`, "asset", i);
    }), s.tc.c.forEach((c, i) => {
      c.st && c.st !== "work" && add(c.ex, `Certificate runs out: ${c.n || "unnamed"}`, "cert", i);
    }), s.tk.forEach((k, i) => {
      k.st !== "done" && TOOLS.leaf(s.tk, k) && add(k.u, `Task: ${k.n || "unnamed"}`, "task", i);
    }), s.ai.forEach((a, i) => {
      AI.live(a) && add(a.nx, `Review AI system: ${a.n || "unnamed"}`, "aisys", i);
    }), s.ev.forEach((x, i) => add(TOOLS.due(x), `Renew evidence: ${x.n}`, "evidence", i)), s.au.forEach((a, i) => {
      a.done || add(a.u, `Audit: ${a.n || "unnamed"}`, "audit", i);
    }), s.qs.forEach((q2, i) => {
      q2.sent || add(q2.u, `Customer questionnaire: ${q2.n || "unnamed"}`, "quest", i);
    }), add(s.ra.nx, "Review the risk matrix", "matrix", 0), o.sort((a, b) => a[0].localeCompare(b[0]));
  }
  const ORDER = { gap: 0, part: 1, new: 2, proof: 3 }, queue = (s, mode) => topics(mode).filter((t) => topicStatus(s, t, mode) in ORDER).sort((a, b) => ORDER[topicStatus(s, a, mode)] - ORDER[topicStatus(s, b, mode)] || (rec(s, a).d || "9").localeCompare(rec(s, b).d || "9")), empty = (list2) => Object.fromEntries(list2.map((f) => [f[0], ""])), blank = () => ({ version: 3, ev: [], f: {}, rk: [], rm: RISK.matrix(5, 5), rl: 12, rd: 6, ra: { by: "", on: "", nx: "" }, vd: [], pl: [], pp: [], tk: [], off: [], gs: [], sg: [], as: [], cl: [], ic: [], ar: [], sr: [], fu: [], nt: [], pf: [], mc: {}, rv: REVIEW.empty(), smp: !1, lo: "", mp: [], pc: [], ms: M3652.blank(), sp: L22.blank(), ai: [], au: [], qa: [], qs: [], vs: [], tc: TRUST.blank(), tr: { fw: [], rs: [], nd: {} }, fm: "", rp: "", em: { host: "", port: 465, user: "", pass: "", from: "", name: "" }, hs: [], sv: [], lg: "en", view: "home", mode: EDITION2.start, at: { ...TOPICS.length ? { def: TOPICS[0].id } : {}, ...Object.fromEntries(Object.entries(LISTS).map(([k, l]) => [k, l[0].id])) }, s: empty(SHARED), d: Object.fromEntries(Object.entries(OWN).map(([k, l]) => [k, empty(l)])), c: Object.fromEntries(ALL.map((t) => [t.id, { a: t.q.map(() => ""), w: t.q.map(() => ""), g: t.q.map(() => ""), e: "", o: "", d: "", n: "" }])) });
  function clean(x) {
    if (!x || x.version !== 3 && x.version !== 2 || !x.s || !x.c) return null;
    const b = blank(), str = (v) => typeof v == "string" ? v.slice(0, 4e3) : "", own = x.version === 2 ? { def: x.s } : x.d || {};
    Object.hasOwn(MODES, x.mode) && (b.mode = x.mode);
    for (const p of Object.keys(b.at)) x.at && ALL.some((t) => t.pack === p && t.id === x.at[p]) && (b.at[p] = x.at[p]);
    for (const k of Object.keys(b.s)) b.s[k] = str(x.s[k]);
    for (const p of Object.keys(b.d)) for (const k of Object.keys(b.d[p])) b.d[p][k] = str(own[p] && own[p][k]);
    for (const t of ALL) {
      const y = x.c[t.id] || {}, r = b.c[t.id], ok = t.na ? ["y", "p", "n", "x"] : ["y", "p", "n"];
      r.a = r.a.map((_, i) => y.a && ok.includes(y.a[i]) ? y.a[i] : "");
      for (const k of ["e", "o", "d", "n"]) r[k] = str(y[k]);
      r.w = r.w.map((_, i) => Array.isArray(y.w) ? str(y.w[i]).slice(0, 500) : ""), r.g = r.a.map((a, i) => {
        if (!Object.hasOwn(GUIDES.GATE, `${t.id}:${i}`)) return "";
        const g = Array.isArray(y.g) && ["y", "n"].includes(y.g[i]) ? y.g[i] : a === "x" ? "n" : a === "y" || a === "p" ? "y" : "";
        return !g && a === "n" && (r.a[i] = ""), g;
      });
    }
    for (const y of Array.isArray(x.ev) ? x.ev.slice(0, 2e3) : []) y && str(y.n).trim() && b.ev.push({ id: /^[a-z0-9]{1,12}$/.test(y.id) ? y.id : AUD.id(), r: [3, 6, 12, 24].includes(y.r) ? y.r : 0, n: str(y.n), w: str(y.w), d: str(y.d), fl: TOOLS.files(y.fl), q: /^[a-z0-9_]{1,40}:\d{1,2}$/i.test(y.q) ? y.q : "", t: [...new Set(Array.isArray(y.t) ? y.t : [])].filter((id) => ALL.some((t) => t.id === id)) });
    for (const t of ALL) {
      const r = b.c[t.id];
      r.e.trim() && (b.ev.push({ id: AUD.id(), r: 0, n: r.e.trim(), w: "", d: "", fl: [], q: "", t: [t.id] }), r.e = "");
    }
    const known = new Set(ALL.map((t) => t.id));
    b.rk = (Array.isArray(x.rk) ? x.rk.slice(0, 1e3) : []).map((y) => RISK.clean(y, known, RISK.matrixClean(x.rm))).filter(Boolean), b.rm = RISK.matrixClean(x.rm);
    {
      const sc = RISK.scores(b.rm.l.length, b.rm.i.length), d = RISK.cutoffs(b.rm.l.length, b.rm.i.length);
      b.rl = sc.includes(x.rl) && x.rl > 1 ? x.rl : d[0];
      const md = x.rd ?? sc.find((v) => v >= b.rl / 2);
      b.rd = sc.includes(md) && md <= b.rl ? md : sc.find((v) => v >= b.rl / 2);
    }
    for (const k of Object.keys(b.ra)) b.ra[k] = str(x.ra && x.ra[k]);
    if (b.vd = (Array.isArray(x.vd) ? x.vd.slice(0, 1e3) : []).map(TOOLS.vClean).filter(Boolean), b.tk = (Array.isArray(x.tk) ? x.tk.slice(0, 5e3) : []).map(TOOLS.kClean).filter(Boolean), TOOLS.kSync(b.tk, TOOLS.day(/* @__PURE__ */ new Date())), b.vs = (Array.isArray(x.vs) ? x.vs.slice(0, 200) : []).map(TOOLS.setClean).filter(Boolean), b.tr = { ...PRAC.clean(x.tr), nd: COURSE.needClean(x.tr && x.tr.nd) }, x.lg === "fr" && (b.lg = "fr"), b.ai = (Array.isArray(x.ai) ? x.ai.slice(0, 1e3) : []).map(AI.clean).filter(Boolean), AUD.clean(x, b), /^https:\/\/[^\s"'<>#?]{3,200}$/.test(x.fm) && (b.fm = x.fm), b.rp = str(x.rp).slice(0, 200), x.em && typeof x.em == "object") {
      for (const k of ["host", "user", "pass", "from", "name"]) b.em[k] = str(x.em[k]).slice(0, 500);
      Number.isInteger(x.em.port) && x.em.port > 0 && x.em.port < 65536 && (b.em.port = x.em.port);
    }
    b.hs = (Array.isArray(x.hs) ? x.hs.slice(-800) : []).filter((h) => h && /^\d{4}-\d\d-\d\d$/.test(h.d) && ["t", "r", "g", "h"].every((k) => Number.isInteger(h[k]))).map((h) => ({ d: h.d, t: h.t, r: h.r, g: h.g, h: h.h })), b.sv = (Array.isArray(x.sv) ? x.sv.slice(0, 100) : []).filter((v) => v && str(v.n).trim() && /^[a-z]{2,10}$/.test(v.k)).map((v) => ({ n: str(v.n).slice(0, 100), k: v.k, q: str(v.q).slice(0, 200), s: /^-?[a-z]{1,8}$/.test(v.s) ? v.s : "", f: Object.fromEntries(Object.entries(v.f || {}).slice(0, 12).filter(([k, l]) => /^[a-z]{1,8}$/.test(k) && Array.isArray(l)).map(([k, l]) => [k, l.slice(0, 50).map((y) => str(y).slice(0, 200))])) })), b.pp = TOOLS.peopleClean(x.pp), b.pl = (Array.isArray(x.pl) ? x.pl.slice(0, 500) : []).map((y) => TOOLS.pClean(y, b.pp)).filter(Boolean), b.rv = REVIEW.clean(x.rv), b.smp = x.smp === !0, typeof x.lo == "string" && x.lo.length < 1e6 && /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(x.lo) && (b.lo = x.lo), b.off = [...new Set(Array.isArray(x.off) ? x.off : [])].filter((k) => Object.hasOwn(MODES, k)), b.gs = GUEST.clean(x.gs, b), b.sg = ATT2.clean(x.sg, MODES, known), b.as = ASSET2.clean(x.as), b.cl = CLOUD2.clean(x.cl), b.ic = INC2.clean(x.ic), b.ar = ACC2.clean(x.ar), b.sr = SAFE.clean(x.sr), b.fu = AFTER.cleanFu(x.fu), b.nt = AFTER.cleanNt(x.nt), b.pf = AFTER.cleanPf(x.pf), b.mc = AFTER.cleanMc(x.mc), b.mp = FLOW2.clean(x.mp), b.sp = L22.clean(x.sp), b.pc = PC2.clean(x.pc), b.ms = M3652.clean(x.ms), b.tc = TRUST.clean(x.tc, b.pl, b.qa);
    for (const [k, v] of Object.entries(x.f && typeof x.f == "object" ? x.f : {})) /^[a-z]+:.{1,60}$/.test(k) && str(v).trim() && (b.f[k] = str(v).slice(0, 300));
    return b;
  }
  const attached = (s) => [...s.ev, ...s.vd, ...s.pl, ...s.ai, ...s.au.flatMap((a) => a.rq), ...s.tc.c, ...s.as, ...s.cl, ...s.ic].flatMap((x) => x.fl || []).map((x) => x.id), aiRisks = (s) => s.rk.filter((r) => r.t.some((t) => /^[xyzj]_/.test(t)));
  function renewals(s, today) {
    const have = new Set(s.tk.map((k) => k.k)), soon = TOOLS.plus(today, 1);
    return s.ev.filter((x) => {
      const u = TOOLS.due(x);
      return u && u <= soon && !have.has(`ev:${x.id}:${u}`);
    }).map((x) => ({ ...TOOLS.kEmpty(), n: `Renew evidence: ${x.n}`, x: 'Get a new copy or check that it is still right. Then open Evidence and press "I checked it today".', f: "Evidence", k: `ev:${x.id}:${TOOLS.due(x)}`, u: TOOLS.due(x), p: "high", c: today }));
  }
  const api = { why, modeFor, isDef, SHOW, on, used, inUse, term, code, proven, renewals, aiRisks, attached, ALL, TOPICS, NIST, ISO, US, PROGRAMS, MODES, LABEL, pack, fields, scope, questions, topics, topicStatus, requirements, rows, units, unit, total, tally, todo, queue, blank, clean, items, evidence, related, PACKS, draft, HOME, LISTS, PROVINCES, gapTasks, dates };
  node ? module.exports = api : root.FW = api;
})(this), (function(root) {
  const node = typeof module < "u", F = node ? require("./frameworks") : root.FW, { AUD } = node ? require("./audit") : root, FIELD = { n: "Request", ref: "Number", x: "Details", g: "Section", o: "Owner", u: "Due date" }, HEADS = {
    // column titles auditors use, in English and French
    ref: /^(no\.?|nr\.?|n[°o]\.?|#|id|ref(erence)?( ?(no|id|#|number))?\.?|number|item ?(no|#|number)?\.?|pbc ?(no|id|#|ref)?\.?|request ?(no|id|#|number)\.?|control ?(no|id|#|ref|number)\.?|num[ée]ro|r[ée]f[ée]rence)$/i,
    n: /^(request(s|ed)?( (item|title|name|description|details))?|items? requested|documents? ?(requested|required|name)?|evidence( (requested|required|request|needed))?|information requested|requirements?|artifacts?|title|question|control( (name|title|description|activity))?|demande|documents? demand[ée]s?|exigence|preuve( demand[ée]e)?|titre)$/i,
    x: /^(description|details?|notes?|comments?|guidance|instructions?|explanation|additional (info|information|details)|audit(or)? (notes?|comments?)|test procedure|pr[ée]cisions?|commentaires?|remarques?)$/i,
    g: /^(section|category|area|domain|group|type|topic|process|function|family|framework|cycle|workstream|cat[ée]gorie|domaine|groupe)$/i,
    o: /^(owner|assigned( to)?|assignee|responsible( (party|person))?|contact|poc|client (owner|contact)|who|control owner|provided by|responsable|assign[ée] [àa])$/i,
    u: /^(due( date| by)?|date (due|required|needed)|deadline|needed by|target( date)?|requested by date|[ée]ch[ée]ance|date limite)$/i
  }, txt = (v) => String(v ?? "").replace(/\s+/g, " ").trim(), two = (n) => String(n).padStart(2, "0"), real = (y, m, d) => {
    const t = new Date(Date.UTC(y, m - 1, d));
    return m >= 1 && m <= 12 && t.getUTCDate() === d && y > 1990 && y < 2100 ? `${y}-${two(m)}-${two(d)}` : "";
  }, MON = ["jan", "f[eé]v|feb", "mar", "a[vp]r", "ma[iy]", "jui?n", "jui?l", "ao[uû]|aug", "sep", "oct", "nov", "d[eé]c"].map((m) => new RegExp("^(" + m + ")", "i"));
  function date(v, dayFirst) {
    const s = txt(v);
    let m;
    if (!s) return "";
    if (/^\d{5}(\.\d+)?$/.test(s) && +s > 32874 && +s < 73050) return new Date(Date.UTC(1899, 11, 30) + Math.floor(+s) * 864e5).toISOString().slice(0, 10);
    if (m = /^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/.exec(s)) return real(+m[1], +m[2], +m[3]);
    if (m = /^(\d{1,2})[-/.](\d{1,2})[-/.](\d{2,4})/.exec(s)) {
      const y = +m[3] < 100 ? 2e3 + +m[3] : +m[3], a = +m[1], b = +m[2];
      return a > 12 || dayFirst && b <= 12 ? real(y, b, a) : real(y, a, b);
    }
    const w = s.replace(/^[a-z]+day,?\s+/i, ""), name2 = (x) => MON.findIndex((r) => r.test(x)) + 1;
    return (m = /^([a-zéû]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/i.exec(w)) && name2(m[1]) ? real(+m[3], name2(m[1]), +m[2]) : (m = /^(\d{1,2})(?:st|nd|rd|th|er)?[\s-]+([a-zéû]{3,9})\.?,?[\s-]+(\d{2,4})/i.exec(w)) && name2(m[2]) ? real(+m[3] < 100 ? 2e3 + +m[3] : +m[3], name2(m[2]), +m[1]) : "";
  }
  const CODE = /^(?=.*\d)[A-Za-z0-9][\w.\-/()]{0,17}$/;
  function detect(rows) {
    const R = rows.map((r) => r.map(txt)), W = Math.max(0, ...R.map((r) => r.length)), map = { n: -1, ref: -1, x: -1, g: -1, o: -1, u: -1 };
    let head = -1, best = 0;
    R.slice(0, 25).forEach((r, i) => {
      const hit = new Set(r.flatMap((c) => Object.keys(HEADS).filter((k) => HEADS[k].test(c)).slice(0, 1))).size, full = r.filter(Boolean).length;
      hit > best && (hit >= 2 || hit === 1 && full === 1 && r.some((c) => HEADS.n.test(c))) && (best = hit, head = i);
    });
    const body = R.slice(head + 1), col = (c) => body.map((r) => r[c] || "").filter(Boolean), stat = Array.from({ length: W }, (_, c) => {
      const v = col(c), n = v.length || 1;
      return { n: v.length, len: v.reduce((a, x) => a + x.length, 0) / n, code: v.filter((x) => CODE.test(x)).length / n, date: v.filter((x) => date(x)).length / n, uniq: new Set(v).size / n };
    });
    head >= 0 && R[head].forEach((c, i) => {
      for (const k of ["ref", "u", "o", "n", "x", "g"]) if (HEADS[k].test(c)) {
        map[k] < 0 ? map[k] = i : k === "n" && map.x < 0 && (map.x = i);
        break;
      }
    });
    const used = () => new Set(Object.values(map)), free = () => stat.map((s, i) => ({ ...s, i })).filter((s) => s.n && !used().has(s.i));
    if (map.n >= 0 && map.x >= 0 && stat[map.x].code < stat[map.n].code / 2 && (stat[map.n].code > 0.4 || stat[map.n].len < 9 && stat[map.x].len > 20)) {
      const a = map.n;
      map.n = map.x, map.x = -1, map.ref < 0 && (map.ref = a);
    }
    if (map.n < 0) {
      const l = free().filter((s) => s.date < 0.5 && s.code < 0.6).sort((a, b) => b.len * Math.min(1, b.n / 3) - a.len * Math.min(1, a.n / 3))[0];
      l && l.len > 5 ? map.n = l.i : map.x >= 0 && (map.n = map.x, map.x = -1);
    }
    if (map.ref < 0) {
      const l = free().filter((s) => s.i < map.n && s.code > 0.7 && s.uniq > 0.8 && s.date < 0.5)[0];
      l && (map.ref = l.i);
    }
    if (map.u < 0) {
      const l = free().filter((s) => s.date > 0.7)[0];
      l && (map.u = l.i);
    }
    const ds = map.u >= 0 ? col(map.u) : [], dayFirst = ds.some((x) => {
      const m = /^(\d{1,2})[-/.](\d{1,2})[-/.]\d{2,4}/.exec(x);
      return m && +m[1] > 12;
    });
    return { head, map, dayFirst };
  }
  function build(rows, { head, map, dayFirst }) {
    const items = [], left = [], seen = /* @__PURE__ */ new Set();
    let g = "";
    return map.n < 0 ? { items, left } : (rows.forEach((r0, i) => {
      const r = r0.map(txt), full = r.filter(Boolean), at = (k) => map[k] >= 0 && r[map[k]] || "";
      if (i <= head) {
        full.length && i < head && left.push({ row: i + 1, t: full.join(" | ").slice(0, 160), why: "Above the column titles" });
        return;
      }
      if (!full.length) return;
      let n = at("n"), ref = at("ref");
      const only = full.length === 1 || full.length === 2 && ref && n && !at("x") && !at("o") && !at("u") && /^\d+\.?$|^[A-Z]\.?$/.test(ref) && n.length < 60 && n === n.toUpperCase() && /[A-Z]{3}/.test(n);
      if (!n && !only) {
        left.push({ row: i + 1, t: full.join(" | ").slice(0, 160), why: "No request text" });
        return;
      }
      if (only && rows[0].length > 1 && (!n || r.length > 1) && Object.values(map).filter((x) => x >= 0).length > 1 && full[0].length < 90) {
        g = full[full.length - 1], left.push({ row: i + 1, t: g, why: "Used as a section title" });
        return;
      }
      if (HEADS.n.test(n) && (!ref || HEADS.ref.test(ref))) {
        left.push({ row: i + 1, t: full.join(" | ").slice(0, 160), why: "Repeated column titles" });
        return;
      }
      if (map.ref < 0) {
        const m = /^((?:[A-Za-z]{0,6}[-.]?\d[\w.\-]*|[A-Z]{1,6}-\d+))(?:[):]\s*|\.?\s+|\.(?=[A-Za-zÀ-ÿ]{2}))(\S.*)$/.exec(n);
        m && !/^\d{4}$/.test(m[1]) && (ref = m[1].replace(/[.):]+$/, ""), n = m[2]);
      }
      const u = at("u"), d = date(u, dayFirst), key = (ref + "|" + n).toLowerCase();
      items.push({ row: i + 1, ref: ref.slice(0, 60), n: n.slice(0, 2e3), x: [at("x"), u && !d ? `Due: ${u}` : ""].filter(Boolean).join(`
`).slice(0, 2e3), g: (at("g") || g).slice(0, 120), o: at("o").slice(0, 200), u: d, twin: seen.has(key) }), seen.add(key);
    }), { items, left });
  }
  const paste = (t) => {
    const l = String(t).slice(0, 4e5).split(/\r?\n/).filter((x) => x.trim()).slice(0, 2e3);
    return l.filter((x) => x.includes("	")).length > l.length / 2 ? l.map((x) => x.split("	")) : l.map((x) => [x.replace(/^[\s•*\-–]+/, "")]);
  }, norm = (r) => String(r).toUpperCase().replace(/\s+/g, "").replace(/^164\./, "").replace(/_/g, ".");
  let POOL = null;
  function pool() {
    if (POOL) return POOL;
    const docs = [], nums = /* @__PURE__ */ new Map();
    for (const mode of Object.keys(F.MODES)) {
      if (["both", "both2"].includes(mode)) continue;
      const p = F.MODES[mode].programs[0];
      for (const t of F.topics(mode)) {
        const id = `${mode}:${t.id}`;
        docs.push({ id, q: `${t.title} ${t.plain || ""} ${t.ev} ${t.q.map((x) => x.text).join(" ")}` });
        for (const r of new Set(t.q.flatMap((x) => x.refs[p] || []))) {
          const k = norm(r);
          (/[A-Z]/.test(k) || /^\d+\.\d+\.\d+/.test(k)) && (nums.get(k) || nums.set(k, []).get(k)).push(id);
        }
      }
    }
    const W = docs.map((d) => ({ id: d.id, w: new Set(AUD.words(d.q)), t: new Set(AUD.words(F.ALL.find((t) => t.id === d.id.split(":")[1]).title)) })), df = /* @__PURE__ */ new Map();
    for (const d of W) for (const w of d.w) df.set(w, (df.get(w) || 0) + 1);
    return POOL = { W, df, nums };
  }
  const NUMS = /\b(?:CC\d\.\d|A\.\d{1,2}\.\d{1,2}|(?:GV|ID|PR|DE|RS|RC)\.[A-Z]{2}|(?:PO|PS|PW|RV)\.\d|0?3\.\d{1,2}\.\d{1,2}|A1\.\d|C1\.\d|PI1\.\d)\b/gi;
  function match(item, prefer = []) {
    const { W, df, nums } = pool(), out = /* @__PURE__ */ new Map(), text = `${item.ref} ${item.n} ${item.x || ""}`, good = (id) => prefer.includes(id.split(":")[0]);
    for (const m of text.match(NUMS) || []) for (const id of nums.get(norm(m)) || nums.get(norm(m).replace(/^0?3\.(\d+)\.(\d+)$/, (_, a, b) => `03.${two(a)}.${two(b)}`)) || []) out.set(id, { id, s: 1, by: "number", num: m.toUpperCase() });
    const w = AUD.words(`${item.n} ${item.x || ""}`), v = (x) => Math.log(1 + W.length / (df.get(x) || W.length)), known = w.filter((x) => df.has(x)), all = Math.sqrt(known.reduce((a, x) => a + v(x) ** 2, 0)) || 1;
    if (known.length) for (const d of W) {
      const hit = known.filter((x) => d.w.has(x));
      if (!hit.length) continue;
      const s = Math.sqrt(hit.reduce((a, x) => a + v(x) ** 2, 0)) / all * 0.7 + hit.filter((x) => d.t.has(x)).length / Math.max(1, d.t.size) * 0.3;
      s >= 0.5 && (hit.length > 1 || known.length === 1 || d.t.has(hit[0])) && !out.has(d.id) && out.set(d.id, { id: d.id, s, by: "words" });
    }
    const l = [...out.values()].sort((a, b) => (b.by === "number") - (a.by === "number") || good(b.id) - good(a.id) || b.s - a.s), per = {};
    return l.filter((x) => {
      const m = x.id.split(":")[0];
      return per[m] = (per[m] || 0) + 1, per[m] <= (x.by === "number" ? 3 : 1);
    }).slice(0, 4);
  }
  const IMPORT2 = { FIELD, detect, build, paste, date, match, name: (id) => {
    const [m, t] = id.split(":"), x = F.ALL.find((y) => y.id === t);
    return F.MODES[m] && x ? { mode: m, t: x, fw: F.MODES[m].name, code: F.code(x, m) } : null;
  } };
  node ? module.exports = { IMPORT: IMPORT2 } : root.IMPORT = IMPORT2;
})(this), (function(root) {
  const node = typeof module < "u", { EDITION: EDITION2 } = node ? require("./edition") : root, { SAFE } = node ? require("./safe") : root, { REVIEW } = node ? require("./review") : root, { AFTER } = node ? require("./after") : root, F = node ? require("./frameworks") : root.FW, { RISK } = node ? require("./risks") : root, { TOOLS: T } = node ? require("./tools") : root, { AI } = node ? require("./ai") : root, { AUD } = node ? require("./audit") : root, { TRUST } = node ? require("./trust") : root, { ATT: ATT2 } = node ? require("./attest") : root, { ASSET: ASSET2 } = node ? require("./assets") : root, { L2: L22 } = node ? require("./level2") : root, { INC: INC2 } = node ? require("./incident") : root, { ACC: ACC2 } = node ? require("./access") : root, { FLOW: FLOW2 } = node ? require("./flow") : root, started = (s) => F.used(s).filter((k) => F.topics(k).some((t) => F.topicStatus(s, t, k) !== "new")), STAT = { ready: "low", proof: "medium", part: "part", gap: "high", new: "none", na: "na" }, none = "Not set", yes = (x) => x ? "Yes" : "No", dueIn = (d, day) => d ? d < day ? "Late" : d <= T.plus(day, 1) ? "Next 30 days" : "Later" : "No date", DUE = ["Late", "Next 30 days", "Later", "No date"], two = (s) => {
    const l = ["ca2", "us2"].filter((k) => started(s).includes(k));
    return l.length > 1 && ["ca2", "us2"].includes(s.mode) ? [s.mode] : l;
  }, l2row = (s, day, p, x) => {
    const c = s.c[x.t.id];
    return { id: `${p}:${x.t.id}`, st: x.met ? "Met" : x.a === "p" ? "Partly" : x.a ? "Not met" : "No answer", look: x.met ? "low" : x.a === "p" ? "medium" : x.a ? "high" : "none", ref: x.r, n: x.fix, fw: F.MODES[p].name, g: x.t.group, pt: p === "us2" ? String(x.off) : "", w: c.n.trim(), ev: F.items(s, x.t).map((e) => e.n).join("; "), has: yes(x.proof), o: x.o || none, u: c.d, due: x.met ? "No date" : dueIn(c.d, day) };
  }, LISTS = {
    reqs: {
      name: "Requirements",
      what: "Every requirement in the frameworks you started.",
      cols: [["Status", "st"], ["Number", "ref"], ["Requirement", "n"], ["Framework", "fw"], ["Section", "g"], ["Owner", "o"], ["Due", "u"], ["Evidence", "ev"]],
      filters: [["fw", "Framework"], ["st", "Status", Object.values(F.LABEL)], ["g", "Section"], ["o", "Owner"], ["due", "Due", DUE], ["has", "Has evidence", ["Yes", "No"]]],
      rows: (s, day, all) => (all === !0 ? F.used(s) : started(s)).flatMap((k) => F.units(s, k).map((u) => {
        const t = u.topics[0], r = s.c[t.id], x = u.status, ev = F.items(s, t).length;
        return { id: `${k}:${t.id}`, st: F.LABEL[x], look: STAT[x], ref: u.id, n: u.title, fw: F.MODES[k].name, g: t.title, o: r.o.trim() || none, u: r.d, ev: String(ev), has: yes(ev), due: dueIn(r.d, day) };
      }))
    },
    risks: {
      name: "Risks",
      what: "Scores, decisions, owners and dates.",
      cols: [["Level", "st"], ["Score", "sc"], ["Risk", "n"], ["Category", "g"], ["Decision", "dec"], ["Owner", "o"], ["Due", "u"], ["Work done", "done"], ["Next step", "q"]],
      filters: [["st", "Level", Object.values(RISK.BAND)], ["g", "Category", RISK.CATS], ["dec", "Decision"], ["o", "Owner"], ["due", "Due", DUE], ["done", "Work done", ["Yes", "No"]]],
      rows: (s, day) => s.rk.map((r, i) => {
        const v = RISK.now(r), b = RISK.band(v, s.rl, s.rd);
        return { id: i, st: RISK.BAND[b], look: b, sc: v ? String(v) : "", num: v, n: r.n || "Untitled risk", g: r.g || "Other", dec: r.d ? RISK.DECIDE[r.d][0] : "Not decided", o: r.o.trim() || none, u: r.u, due: r.done || r.d === "accept" ? "No date" : dueIn(r.u, day), done: yes(r.done), q: RISK.needs(r, s.rl)[0] || "Nothing" };
      })
    },
    vendors: {
      name: "Vendors",
      what: "Levels, decisions and review dates.",
      cols: [["Level", "st"], ["Vendor", "n"], ["What they do", "s"], ["Decision", "dec"], ["Managed by", "o"], ["Next review", "u"], ["Review", "rev"], ["Next step", "q"]],
      filters: [["st", "Level", Object.values(T.RANK)], ["dec", "Decision"], ["rev", "Review", ["Not started", "Waiting for answers", "In progress", "Reviewed", "Due soon", "Overdue", "No longer used"]], ["o", "Managed by"], ["due", "Next review", DUE]],
      rows: (s, day) => s.vd.map((v, i) => {
        const r = T.vRank(v);
        return { id: i, st: T.RANK[r], look: r, n: v.n || "New vendor", s: v.s, dec: v.d ? T.VERDICT[v.d][0] : "No decision", o: v.u.trim() || none, u: v.nx, due: dueIn(v.nx, day), rev: vReview(v, day), q: v.ended ? "Nothing" : T.vNeeds(v, day)[0] || "Nothing" };
      })
    },
    policies: {
      name: "Policies",
      what: "Approvals, owners, reviews and reading.",
      cols: [["Status", "st"], ["Document", "n"], ["Group", "g"], ["Version", "v"], ["Owner", "o"], ["Approver", "ap"], ["Approved on", "on"], ["Next review", "u"], ["Read by", "read"]],
      filters: [["st", "Status", Object.values(T.PSTATE)], ["g", "Group", T.PG], ["o", "Owner"], ["ap", "Approver"], ["due", "Next review", DUE]],
      rows: (s, day) => s.pl.map((p, i) => {
        const x = T.pState(p, day), m = T.pMust(p, s.pp).length;
        return { id: i, st: T.PSTATE[x], look: PLOOK[x], n: p.n || "New document", g: p.g, v: p.v, o: p.o.trim() || none, ap: (p.rv ? p.rv.to : p.by).trim() || none, on: p.on, u: p.nx, due: dueIn(p.nx, day), read: m ? `${T.pRead(p, s.pp)} of ${m}` : "" };
      })
    },
    tasks: {
      name: "Tasks",
      what: "Who is doing what, and by when.",
      cols: [["Status", "st"], ["Number", "ref"], ["Task", "n"], ["Type", "ty"], ["Epic", "ep"], ["Priority", "p"], ["Owner", "o"], ["Due", "u"], ["From", "f"]],
      filters: [["st", "Status", T.COLS.map((c) => c[1])], ["p", "Priority", Object.values(T.PRI)], ["ep", "Epic"], ["o", "Owner"], ["f", "From"], ["due", "Due", DUE]],
      rows: (s, day) => s.tk.map((k, i) => ({ id: i, leaf: T.leaf(s.tk, k), ref: `GW-${k.no}`, ty: T.TY[k.ty], ep: (k.ty === "epic" ? k.n : (T.epicOf(s.tk, k) || {}).n) || "No epic", st: T.COLS.find((c) => c[0] === k.st)[1], look: { todo: "none", doing: "part", blocked: "high", done: "low" }[k.st], n: k.n || "Untitled task", p: T.PRI[k.p], o: k.o.trim() || none, u: k.u, f: k.f || "Added by hand", due: k.st === "done" ? "No date" : dueIn(k.u, day) }))
    },
    evidence: {
      name: "Evidence",
      what: "What you keep as proof, and what is out of date.",
      cols: [["Status", "st"], ["Evidence", "n"], ["Kept", "w"], ["Files", "fl"], ["Checked", "d"], ["Good until", "u"], ["Used for", "use"]],
      filters: [["st", "Status", ["Good", "Due soon", "Out of date", "No reminder"]], ["fw", "Framework"], ["has", "Has a file", ["Yes", "No"]], ["used", "Linked", ["Yes", "No"]]],
      rows: (s, day) => s.ev.map((x, i) => {
        const u = T.due(x), st = u ? u < day ? "Out of date" : u <= T.plus(day, 1) ? "Due soon" : "Good" : "No reminder", on = x.t.map((id) => F.ALL.find((t) => t.id === id)).filter(Boolean);
        return { id: i, st, look: { Good: "low", "Due soon": "medium", "Out of date": "high", "No reminder": "none" }[st], n: x.n, w: x.w || (x.fl.length ? "In GRC Workbench" : ""), fl: String(x.fl.length), d: x.d, u, use: on.map((t) => `${F.PACKS[t.pack]}: ${t.title}`).join("; "), fw: [...new Set(on.map((t) => F.PACKS[t.pack]))], has: yes(x.fl.length), used: yes(on.length) };
      })
    },
    audits: {
      name: "Audit requests",
      what: "What auditors asked for, and what is left.",
      cols: [["Status", "st"], ["Audit", "a"], ["Section", "g"], ["Number", "ref"], ["Request", "n"], ["Our requirements", "lk"], ["Owner", "o"], ["Due", "u"], ["Next step", "q"]],
      filters: [["a", "Audit"], ["st", "Status", Object.values(AUD.RST)], ["o", "Owner"], ["due", "Due", DUE]],
      rows: (s, day) => s.au.flatMap((a, i) => a.rq.map((r, k) => ({ id: `${i}:${k}`, st: AUD.RST[r.st], look: { open: "none", ready: "medium", sent: "sentl", back: "high", ok: "low" }[r.st], a: a.n || "New audit", ref: r.ref, g: r.g, lk: r.lk.map((id) => {
        const [m, t] = id.split(":"), x = F.ALL.find((y) => y.id === t);
        return x && F.MODES[m] ? `${F.MODES[m].name}: ${[F.code(x, m), x.title].filter(Boolean).join(" ")}` : "";
      }).filter(Boolean).join("; "), n: r.n, o: r.o.trim() || none, u: r.u || a.u, due: ["ok", "sent"].includes(r.st) ? "No date" : dueIn(r.u || a.u, day), q: AUD.rNeeds(r, a, s.ev, day)[0] || "Nothing" })))
    },
    assets: {
      name: "Assets",
      what: "What you use, what it holds and who owns it.",
      cols: [["Status", "st"], ["Asset", "n"], ["Kind", "ty"], ["Holds", "dt"], ["group", "sc"], ["Owner", "o"], ["Location", "w"], ["Serial number", "sn"], ["Updates end", "u"], ["Next step", "q"]],
      filters: [["st", "Status", Object.values(ASSET2.LEVEL)], ["ty", "Kind", Object.values(ASSET2.TY)], ["hold", "Holds", Object.values(ASSET2.HOLDS)], ["sc", "group", Object.values(ASSET2.SC).map((x) => x[1])], ["use", "Use", Object.values(ASSET2.ST)], ["o", "Owner"]],
      rows: (s, day) => {
        const def = defence(s);
        return s.as.map((a, i) => {
          const v = ASSET2.level(a, day, def);
          return { id: i, st: ASSET2.LEVEL[v], look: ASSET2.LOOK[v], n: a.n || "New asset", ty: ASSET2.TY[a.ty] || none, dt: a.dt.map((d) => ASSET2.HOLDS[d]).join("; "), hold: a.dt.map((d) => ASSET2.HOLDS[d]), sc: a.sc ? ASSET2.SC[a.sc][1] : "", o: a.o.trim() || none, w: a.loc, sn: a.sn, use: ASSET2.ST[a.st], u: ASSET2.live(a) ? a.eol : "", due: a.eol && a.eol < day ? "Late" : "Later", q: (ASSET2.needs(a, day, def)[0] || [0, "Nothing"])[1] };
        });
      }
    },
    attest: {
      name: "Attestations",
      what: "What each owner confirmed, and when.",
      cols: [["Answer", "st"], ["Attestation", "a"], ["Number", "ref"], ["Requirement", "n"], ["Owner", "o"], ["Answered by", "who"], ["Date", "on"], ["Explanation", "w"], ["Signed by", "ap"]],
      filters: [["a", "Attestation"], ["st", "Answer", [...Object.values(ATT2.ANS).map((x) => x[0]), "No answer"]], ["o", "Owner"]],
      rows: (s) => s.sg.flatMap((r, i) => r.it.map((x, k) => ({ id: `${i}:${k}`, st: x.a ? ATT2.ANS[x.a][0] : "No answer", look: { y: "low", n: "high", x: "na", "": "none" }[x.a], a: r.n || "Attestation", ref: x.ref, n: x.n, o: x.o.trim() || none, who: x.who, on: x.d, w: x.x, ap: r.sig ? `${r.sig.who}, ${r.sig.d}` : "" })))
    },
    l2: { name: "Defence Level 2", what: "Each official requirement, its answer and its points.", cols: [["Answer", "st"], ["Number", "ref"], ["Requirement", "n"], ["Standard", "fw"], ["Family", "g"], ["Points lost", "pt"], ["How it is met", "w"], ["Evidence", "ev"], ["Owner", "o"], ["Due", "u"]], filters: [["st", "Answer", ["Met", "Partly", "Not met", "No answer"]], ["fw", "Standard"], ["g", "Family"], ["o", "Owner"], ["due", "Due", DUE], ["has", "Has evidence", ["Yes", "No"]]], rows: (s, day) => two(s).flatMap((p) => L22.rows(s, p).map((x) => l2row(s, day, p, x))) },
    poam: { name: "Plan of action", what: "Defence Level 2 gaps, with an owner and a date for each.", cols: [["Can it wait?", "st"], ["Number", "ref"], ["What to do", "n"], ["Standard", "fw"], ["Family", "g"], ["Points", "pt"], ["Owner", "o"], ["Due", "u"], ["Notes", "w"]], filters: [["st", "Can it wait?", ["Can’t wait", "Can wait 180 days", "Rules not published"]], ["fw", "Standard"], ["g", "Family"], ["o", "Owner"], ["due", "Due", DUE]], rows: (s, day) => two(s).flatMap((p) => L22.rows(s, p).filter((x) => !x.met).map((x) => ({ ...l2row(s, day, p, x), st: p === "ca2" ? "Rules not published" : L22.mayWait(x) ? "Can wait 180 days" : "Can’t wait", look: p === "ca2" ? "none" : L22.mayWait(x) ? "medium" : "high" }))) },
    incidents: { name: "Incidents", what: "What happened, who was told, and when.", cols: [["Status", "st"], ["Number", "ref"], ["Incident", "n"], ["Kind", "ty"], ["Seriousness", "p"], ["Found", "on"], ["Information", "dt"], ["Lead", "o"], ["Told", "use"], ["Still to tell", "q"], ["Next deadline", "u"], ["Closed", "d"]], filters: [["st", "Status", Object.values(INC2.ST)], ["ty", "Kind", Object.values(INC2.TY)], ["p", "Seriousness", Object.values(INC2.SEV)], ["o", "Lead"]], rows: (s, day) => {
      const u = started(s), now = /* @__PURE__ */ new Date(), t = (x) => String(x || "").replace("T", " ");
      return s.ic.map((r, i) => ({ r, i })).filter((x) => !x.r.dr).map(({ r, i }) => {
        const f = INC2.first(r, u, now), l = INC2.rules(r, u);
        return { id: i, st: INC2.ST[r.st], look: INC2.LOOK[r.st], ref: r.no ? `IN-${r.no}` : "", n: r.n || "New incident", ty: INC2.TY[r.ty] || none, p: INC2.SEV[r.sv] || none, on: t(r.f), dt: r.hit.map((h) => INC2.HIT[h]).join("; "), o: r.ld.trim() || none, use: l.filter((x) => x.sent).map((x) => `${x.r.n} (${t(x.o.d)}${x.o.ref ? ", " + x.o.ref : ""})`).join("; "), q: INC2.todo(r, u).map((x) => x.r.n).join("; "), u: f && r.st !== "done" ? t(INC2.stamp(f.due)) : "", due: f && f.due < now ? "Late" : "Later", d: t(r.end) };
      });
    } },
    access: { name: "Access reviews", what: "Who has access, and what each manager decided.", cols: [["Answer", "st"], ["System", "a"], ["Person", "n"], ["Account", "ref"], ["Access", "w"], ["Manager", "o"], ["Answered by", "who"], ["Date", "on"], ["Explanation", "s"], ["Carried out", "d"], ["Finished by", "ap"]], filters: [["a", "System"], ["st", "Answer", [...Object.values(ACC2.ANS).map((x) => x[0]), "No answer"]], ["o", "Manager"]], rows: (s) => s.ar.flatMap((r, i) => r.it.map((x) => ({ id: i, st: x.v ? ACC2.ANS[x.v][0] : "No answer", look: { k: "low", c: "medium", r: "high", "": "none" }[x.v], a: r.n || "New review", n: x.p || x.ac, ref: x.ac, w: x.ro, o: x.mg.trim() || none, who: x.who, on: x.d, s: x.x, d: x.ok, ap: r.sig ? `${r.sig.who}, ${r.sig.d}` : "" }))) },
    flows: { name: "Data flows", what: "How sensitive information travels.", cols: [["Encrypted", "st"], ["Map", "a"], ["From", "n"], ["To", "s"], ["How", "ty"], ["What travels", "dt"], ["Country", "w"], ["Note", "use"]], filters: [["a", "Map"], ["st", "Encrypted", ["Yes", "No", "Not known yet", "On paper"]], ["ty", "How", FLOW2.WAY]], rows: (s) => s.mp.flatMap((m, i) => m.ed.map((e) => {
      const g = (id) => m.nd.find((n) => n.id === id), pap = e.w === "Paper or courier";
      return { id: i, st: pap ? "On paper" : FLOW2.YN[e.enc] || "Not known yet", look: pap ? "na" : { y: "low", n: "high" }[e.enc] || "medium", a: m.n || "New map", n: g(e.a).n || "Unnamed", s: g(e.b).n || "Unnamed", ty: e.w || none, dt: e.dt.map((x) => ASSET2.HOLDS[x]).join("; "), w: g(e.b).ct, use: e.x };
    })) },
    log: {
      name: "Activity log",
      what: "Who changed what, and when. Administrators only.",
      cols: [["When", "on"], ["Who", "who"], ["Area", "kind"], ["What", "n"]],
      filters: [["who", "Who"], ["kind", "Area"], ["when", "When", ["Today", "Last 7 days", "Last 30 days", "Older"]]],
      rows: (s, day, log) => (log || []).map((x, i) => {
        const d = x.on.slice(0, 10), old = (Date.parse(day) - Date.parse(d)) / 864e5;
        return { id: i, on: x.on.replace("T", " "), who: x.who, kind: kindOf(x.what), n: x.what, when: old < 1 ? "Today" : old <= 7 ? "Last 7 days" : old <= 30 ? "Last 30 days" : "Older" };
      })
    }
  }, defence = (s) => started(s).some(F.isDef), PLOOK = { draft: "none", review: "medium", back: "high", late: "high", live: "low" }, KINDS = [[/^(Incident|Practice)/, "Incidents"], [/^Access review/, "Access reviews"], [/^Safeguards review/, "Safeguards reviews"], [/^Data flow/, "Data flow maps"], [/^Security plan/, "Security plan"], [/^Signed|sign-in|2FA|password/i, "Sign-in"], [/^(Added|Removed|Reset|.* access)|person|login/i, "People"], [/^Evidence/, "Evidence"], [/^Risk/, "Risks"], [/^Vendor/, "Vendors"], [/^(Policy|List of people)/, "Policies"], [/^AI system/, "AI systems"], [/^Task/, "Tasks"], [/^Audit/, "Audits"], [/^(Saved answer|Customer)/, "Answers"], [/^Email sent/, "Email"], [/^(Certificate|Trust center)/, "Trust center"], [/^(Practice|Training)/, "Training"], [/^Guest/, "Guest access"], [/^Attestation/, "Attestations"], [/^(Asset|AWS)/, "Assets"], [/question \d|owner|due date|notes/i, "Requirements"]], kindOf = (t) => (KINDS.find(([re]) => re.test(t)) || [0, "Other"])[1], vReview = (v, day) => v.ended ? "No longer used" : v.d && v.nx && v.nx < day ? "Overdue" : v.d && v.nx && v.nx <= T.plus(day, 1) ? "Due soon" : v.d ? "Reviewed" : Object.keys(v.a).length || v.back ? "In progress" : v.sent ? "Waiting for answers" : "Not started", has = (v, want) => Array.isArray(v) ? v.some((x) => want.includes(x)) : want.includes(v);
  function sieve(kind, rows, { f = {}, q = "", s = "" } = {}) {
    const L = LISTS[kind], ws = q.trim().toLowerCase().split(/\s+/).filter(Boolean), out = rows.filter((r) => Object.entries(f).every(([k, v]) => !v.length || has(r[k], v)) && (!ws.length || (() => {
      const t = L.cols.map((c) => r[c[1]]).join(" ").toLowerCase();
      return ws.every((w) => t.includes(w));
    })()));
    if (s) {
      const k = s.replace("-", ""), dir = s[0] === "-" ? -1 : 1, ord = (L.filters.find((x) => x[0] === k) || [])[2];
      out.sort((a, b) => (k === "sc" ? a.num - b.num : ord && ord !== DUE ? ord.indexOf(a[k]) - ord.indexOf(b[k]) : !a[k] - !b[k] || String(a[k]).localeCompare(String(b[k]), "en", { numeric: !0 })) * dir);
    }
    return out;
  }
  const choices = (kind, rows, key) => {
    const d = LISTS[kind].filters.find((x) => x[0] === key), used = new Set(rows.flatMap((r) => r[key]));
    return d[2] ? d[2].filter((x) => used.has(x)) : [...used].filter(Boolean).sort((a, b) => a.localeCompare(b, "en", { numeric: !0 }));
  }, NK = { approve: "Policies waiting for you", policy: "Policy news and reviews", task: "Tasks", evidence: "Evidence", vendor: "Vendors", risk: "Risks", audit: "Audits", cert: "Certificates", guest: "Guest access", attest: "Attestations", asset: "Assets", incident: "Incidents", review: "Access reviews", plan: "Security plan", answer: "Answers and questionnaires", due: "Audits, follow-ups and monthly checks" };
  function notices(s, day, who) {
    const o = [], soon = T.plus(day, 1).slice(0, 10), week = (() => {
      const [y, m, d] = day.split("-").map(Number);
      return T.day(new Date(y, m - 1, d + 7));
    })(), add = (k, kind, n, u, go, hot) => o.push({ k, kind, n, u, go, hot: !!hot }), me = (who || "").toLowerCase();
    if (s.pl.forEach((p, i) => {
      const n = p.n || "A policy";
      p.rv && (!me || p.rv.to.toLowerCase() === me) && add(`pa:${p.id}:${p.rv.on}`, "approve", `${n} is waiting for approval`, p.rv.on, ["policy", i], !0);
      const st = T.pState(p, day), last = p.cm[p.cm.length - 1];
      !p.rv && last && last.k !== "ask" && (!me || last.to.toLowerCase() === me) && add(`pr:${p.id}:${p.cm.length}`, "policy", last.k === "ok" ? `${n} was approved by ${last.who}` : `${last.who} asked for changes to ${n}`, last.on, ["policy", i], last.k === "back");
      const who1 = me && s.pp.find((x) => x.trim().toLowerCase() === me);
      who1 && ["live", "late"].includes(st) && p.tx.length && !p.ack[who1] && !(p.skip || []).includes(who1) && add(`pk:${p.id}:${p.v}`, "approve", `Please read and confirm: ${n}`, p.on, ["policy", i], !0), st === "late" && add(`pl:${p.id}:${p.nx}`, "policy", `${n} is due for review`, p.nx, ["policy", i], !0);
    }), s.tk.forEach((k, i) => {
      k.st === "done" || !k.u || !T.leaf(s.tk, k) || (k.u < day ? add(`tk:${k.id}:${k.u}`, "task", `Late: ${k.n}`, k.u, ["task", i], !0) : k.u <= week && add(`tk:${k.id}:${k.u}`, "task", `Due this week: ${k.n}`, k.u, ["task", i]));
    }), ["health", "work"].includes(EDITION2.id)) {
      const n = F.gapTasks(s).filter((g) => !s.tk.some((k) => k.k === g.k)).length;
      n && add(`gp:${n}`, "task", n === 1 ? "1 No or Partly answer isn’t on your task list" : `${n} No or Partly answers aren’t on your task list`, day, ["tasks", 0]);
    }
    s.ev.forEach((x) => {
      const u = T.due(x);
      u && u <= soon && add(`ev:${x.id}:${u}`, "evidence", u < day ? `Out of date: ${x.n}` : `Needs a new check soon: ${x.n}`, u, ["evidence", 0], u < day);
    }), s.vd.forEach((v, i) => {
      !v.ended && v.d && v.d !== "no" && v.nx && v.nx <= soon && add(`vd:${v.n}:${v.nx}`, "vendor", v.nx < day ? `Vendor review is overdue: ${v.n}` : `Vendor review coming up: ${v.n}`, v.nx, ["vendor", i], v.nx < day), !v.ended && v.back && !v.d && T.vQuestions(v).some((q) => v.t[q[0]] && !v.a[q[0]]) && add(`vb:${v.n}:${v.back}`, "vendor", `${v.n || "A vendor"} answered. Read and judge the answers`, v.back, ["vendor", i]);
    }), s.rk.forEach((r, i) => {
      !r.done && r.d && r.d !== "accept" && r.u && r.u < day && add(`rk:${r.n.slice(0, 40)}:${r.u}`, "risk", `Risk work is late: ${r.n}`, r.u, ["risk", i], !0);
    }), s.au.forEach((a, i) => {
      !a.done && a.u && a.u <= soon && AUD.left(a, day) && add(`au:${a.id}:${a.u}`, "audit", a.u < day ? `Audit is past due: ${a.n}` : `Audit due soon: ${a.n}`, a.u, ["audit", i], a.u < day);
    }), s.tc.c.forEach((c, i) => {
      c.st && c.st !== "work" && c.ex && c.ex <= T.plus(day, 3) && add(`ct:${c.id}:${c.ex}`, "cert", c.ex < day ? `Certificate has run out: ${c.n}` : `Certificate runs out soon: ${c.n}`, c.ex, ["cert", i], c.ex < day);
    }), s.sg.forEach((r, i) => {
      const z = ATT2.state(r, day);
      !!me && !r.sig && r.it.some((x) => x.o.trim().toLowerCase() === me && ATT2.open(x)) ? add(`sm:${r.id}`, "attest", `Your answers are needed: ${r.n || "Attestation"}`, r.u, ["round", i], !0) : z === "late" ? add(`sl:${r.id}:${r.u}`, "attest", `Attestation is late: ${r.n || "Attestation"}`, r.u, ["round", i], !0) : z === "sign" ? add(`ss:${r.id}`, "attest", `Ready to sign: ${r.n || "Attestation"}`, r.u, ["round", i], !0) : r.sig && r.rp && !ATT2.later(s, r) && ATT2.next(r) <= week && add(`sn:${r.id}`, "attest", `Time for the next attestation: ${r.n || "Attestation"}`, ATT2.next(r), ["round", i]);
    });
    {
      const u = started(s), now = /* @__PURE__ */ new Date();
      s.ic.forEach((r, i) => {
        if (!(r.dr || r.st === "done"))
          for (const x of INC2.todo(r, u)) x.due && x.due - now < 48 * INC2.H && add(`ic:${r.id}:${x.r.id}:${x.due < now ? 1 : 0}`, "incident", x.due < now ? `Deadline passed: tell ${x.r.n}` : `Deadline soon: tell ${x.r.n}`, INC2.stamp(x.due).slice(0, 10), ["incident", i], !0);
      });
    }
    return s.ar.forEach((r, i) => {
      const z = ACC2.state(r, day), n = r.n || "New review";
      !!me && !r.sig && r.it.some((x) => x.mg.trim().toLowerCase() === me && ACC2.open(x)) ? add(`rm:${r.id}`, "review", `Who still needs access? ${n}`, r.u, ["review", i], !0) : z === "late" ? add(`rl:${r.id}:${r.u}`, "review", `Access review is late: ${n}`, r.u, ["review", i], !0) : z === "sign" ? add(`rs:${r.id}`, "review", `Ready to finish: ${n}`, r.u, ["review", i]) : r.sig && r.rp && !ACC2.later(s, r) && ACC2.next(r) <= week && add(`rn:${r.id}`, "review", `Time for the next access review: ${n}`, ACC2.next(r), ["review", i]);
    }), s.sp.nx && s.sp.nx <= soon && add(`sp:${s.sp.nx}`, "plan", s.sp.nx < day ? "The security plan is past its review date" : "Review the security plan soon", s.sp.nx, ["ssp", 0], s.sp.nx < day), s.as.forEach((a, i) => {
      ASSET2.live(a) && a.eol && a.eol <= T.plus(day, 3) && add(`as:${a.id}:${a.eol}`, "asset", a.eol < day ? `No more updates: ${a.n}` : `Updates end soon: ${a.n}`, a.eol, ["asset", i], a.eol < day);
    }), s.gs.forEach((g, i) => {
      !g.ended && g.on && g.ex < day && add(`gs:${g.id}:${g.ex}`, "guest", `Guest access is past its date: ${g.who}`, g.ex, ["guest", i]);
    }), s.qa.forEach((q, i) => {
      AUD.qState(q, day) === "late" && add(`qa:${q.id}:${AUD.qDue(q)}`, "answer", `Check this answer again: ${q.q}`, AUD.qDue(q), ["answer", i]);
    }), s.qs.forEach((q, i) => {
      !q.sent && q.u && q.u <= week && add(`qs:${q.id}:${q.u}`, "answer", q.u < day ? `Customer questionnaire is late: ${q.n}` : `Customer questionnaire due this week: ${q.n}`, q.u, ["quest", i], q.u < day);
    }), o.sort((a, b) => b.hot - a.hot || a.u.localeCompare(b.u));
  }
  function today(s, day) {
    const l = started(s).flatMap((k) => F.units(s, k).map((u) => u.status)), n = (x) => l.filter((y) => y === x).length;
    return { d: day, t: l.length, r: n("ready") + n("na"), g: n("gap"), h: s.rk.filter((r) => RISK.band(RISK.now(r), s.rl, s.rd) === "high").length };
  }
  function record(s, day) {
    const x = today(s, day), l = s.hs[s.hs.length - 1];
    !x.t && !s.hs.length || (l && l.d === day ? Object.assign(l, x) : s.hs.push(x), s.hs.length > 800 && s.hs.splice(0, s.hs.length - 800));
  }
  const DATA = { defence, ALWAYS: ["approve"], LISTS, STAT, NK, DUE, started, sieve, choices, notices, today, record, ask: (p, to, email, by, note, day) => T.pHeld(p) ? !1 : (p.rv = { to, email, by, note, on: day }, p.cm.push({ on: day, who: by, to, t: note, k: "ask" }), !0), decide: (p, ok, who, note, day) => {
    if (ok && T.pHeld(p)) return !1;
    const by = p.rv ? p.rv.by : "";
    return p.rv = null, p.cm.push({ on: day, who, to: by, t: note, k: ok ? "ok" : "back" }), ok && (p.by = who, p.on = day, (!p.nx || p.nx <= day) && (p.nx = T.later(day, 1))), !0;
  }, vReview, kindOf };
  node ? module.exports = { DATA } : root.DATA = DATA;
})(this), (function(root) {
  const first = (ct, n) => {
    const x = String(ct || "").split(/[,;(\d]/)[0].trim();
    return x && x.length < 60 ? x : n ? `${n} team` : "there";
  }, svc = (s) => {
    const x = String(s || "").trim().replace(/[.]+$/, "");
    return x ? ` (${/^[A-Z][a-z]/.test(x) ? x[0].toLowerCase() + x.slice(1) : x})` : "";
  }, L = {
    vendor: ({ us, v, n, who, note }) => ({
      subject: `A few security questions from ${us}`,
      button: "Start the questions",
      text: `Hello ${first(v.ct, v.n)},

Thank you for the work you do with us${svc(v.s)}. We appreciate it.

We are doing our security vendor assessment. We do this with every company that holds our information or connects to our systems, so that together we keep our customers’ information safe. It’s a routine check. It doesn’t mean anything is wrong.

Could you help us by answering ${n} short ${n === 1 ? "question" : "questions"}?${note ? `

${note}` : ""}`,
      after: `You can stop at any time and come back later on the same computer. If something isn’t in place yet, that’s okay. Just tell us your plan.

If a question isn’t clear, reply to this email and we’ll be glad to help. Please don’t send passwords or customer records.

Thank you for your time,
${[who, us].filter(Boolean).join(`
`)}`
    }),
    nudge: ({ us, v, n, who }) => ({ subject: `A friendly reminder: security questions from ${us}`, button: "Open the questions", text: `Hello ${first(v.ct, v.n)},

We know you’re busy, so this is just a friendly reminder. We sent you ${n} short security ${n === 1 ? "question" : "questions"} as part of our security vendor assessment, and we’d love to have your answers.

Here is the link again. If you already replied, thank you, and please ignore this message.`, after: `Need more time, or is someone else the right person? Reply and let us know.

Thank you,
${[who, us].filter(Boolean).join(`
`)}` }),
    file: ({ us, v, n, who }) => {
      const x = L.vendor({ us, v, n, who });
      return { subject: x.subject, text: `${x.text.replace(/Could you help us by answering (.+?)\?/, "Could you help us by answering the $1 in the attached file?")}

${x.after.replace("You can stop at any time and come back later on the same computer. ", "When you’ve finished, save the file and reply with it attached. ")}` };
    },
    policy: ({ us, p, to, by, note, inside }) => ({ subject: `Please review: ${p.n || "a policy"}, version ${p.v}`, text: `Hello ${to},

${by || "A colleague"} has asked you to review and approve ${p.n || "a policy"}, version ${p.v}.${note ? `

Their note: ${note}` : ""}

${p.tx && p.tx.length && inside ? "GRC Workbench marks what was added and removed, and you can comment on any line." : p.fl.length ? "The document is attached." : p.w ? `You can read it here: ${p.w}` : "Ask them for the document."}

${inside ? "When you’re ready, open GRC Workbench, choose Policies, and press Approve or Ask for changes." : 'When you’re ready, reply with "I approve", or tell us what should change.'}

Thank you,
${[by, us].filter(Boolean).join(`
`)}` }),
    review: ({ us, p, to, by, note }) => ({ subject: `Please review: ${p.n || "a policy"}, version ${p.v}`, text: `Hello ${to},

${by || "A colleague"} has asked you to review ${p.n || "a policy"}, version ${p.v}.${note ? `

Their note: ${note}` : ""}

Please open the attached page in your browser. It marks what was added and removed, and you can comment on any line. Then choose Approve or Ask for changes, and send us the answer it gives you.

The page is locked. We will give you the passcode by phone or text.

Thank you,
${[by, us].filter(Boolean).join(`
`)}` }),
    attest: ({ us, r, to, n, by }) => ({ subject: `Please confirm your controls: ${r.n}`, text: `Hello ${to},

You look after ${n} of our security controls, and we need to know whether ${n === 1 ? "it is" : "they are"} working.${r.u ? ` Please answer by ${r.u}.` : ""}

Open the attached page in your browser. For each one, choose Working, Not fully or Doesn’t apply. If something isn’t working, please say so. That helps us fix it, and a leader signs based on your answers.

The page is locked. We will give you the passcode by phone or text.

Thank you,
${[by, us].filter(Boolean).join(`
`)}` }),
    access: ({ us, r, to, n, by }) => ({ subject: `Who still needs access? ${r.n}`, text: `Hello ${to},

We’re checking who can sign in to ${r.n || "one of our systems"}, and you manage ${n === 1 ? "one person" : `${n} people`} on the list.${r.u ? ` Please answer by ${r.u}.` : ""}

Open the attached page in your browser. For each one, choose Keep, Change or Remove. If you aren’t sure someone needs it, choose Remove. We can always give it back.

The page is locked. We will give you the passcode by phone or text.

Thank you,
${[by, us].filter(Boolean).join(`
`)}` }),
    test: ({ us }) => ({ subject: "GRC Workbench can send email", text: `Hello,

This is a test from GRC Workbench at ${us}. If you can read it, sending works, and there’s nothing else to do.` })
  };
  typeof module < "u" ? module.exports = { LETTERS: L } : root.LETTERS = L;
})(this), (function(root) {
  const E = (s) => String(s).replace(/[&<>"']/g, (m) => "&#" + m.charCodeAt() + ";"), C = { good: "var(--c-ok,#1d7a52)", warn: "var(--c-warn,#f2c14e)", part: "var(--c-part,#ffb48f)", bad: "var(--c-bad,#c0262d)", worst: "var(--c-worst,#7c1319)", none: "var(--off)", info: "var(--key)", na: "#8a918d" }, nothing = (t) => `<p class="dim sm">${t || "Nothing recorded yet."}</p>`, legend = (parts) => `<ul class="lg">${parts.map(([l, n, c]) => `<li><i style="background:${c}"></i><b>${n}</b> <span>${l}</span></li>`).join("")}</ul>`;
  function half(parts, unit) {
    const sum = parts.reduce((a, x) => a + x[1], 0);
    if (!sum) return nothing();
    let at = 0;
    const some = parts.filter((x) => x[1]), gap = some.length > 1 ? 0.9 : 0, arc = (a, b) => {
      const p = (t, r) => {
        const g = Math.PI * (1 - t / 100);
        return `${(100 + r * Math.cos(g)).toFixed(2)} ${(100 - r * Math.sin(g)).toFixed(2)}`;
      };
      return `M${p(a, 92)}A92 92 0 0 1 ${p(b, 92)}L${p(b, 66)}A66 66 0 0 0 ${p(a, 66)}Z`;
    };
    return `<div class="half"><svg viewBox="0 0 200 106" role="img" aria-label="${E(parts.map((x) => `${x[0]}: ${x[1]}`).join(", "))}">${some.map(([l, n, c]) => {
      const w = n / sum * 100, d = arc(at + gap / 2, Math.max(at + w - gap / 2, at + gap / 2 + 0.3));
      return at += w, `<path d="${d}" style="fill:${c}" data-tip="${E(l)}: ${n}"/>`;
    }).join("")}<text x="100" y="92" text-anchor="middle" font-size="34" font-weight="700">${sum}</text><text x="100" y="105" text-anchor="middle" font-size="9.5" class="s">${unit}</text></svg>${legend(some)}</div>`;
  }
  const ring = (pct, size = 58) => `<svg class="rg" viewBox="0 0 60 60" width="${size}" height="${size}" aria-hidden="true"><circle cx="30" cy="30" r="25" fill="none" stroke="var(--off)" stroke-width="5"/>${pct ? `<circle cx="30" cy="30" r="25" fill="none" stroke="var(--c-ok,#1d7a52)" stroke-width="5" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.max(pct, 1)} 200" transform="rotate(-90 30 30)"/>` : ""}<text x="30" y="34.5" text-anchor="middle" font-size="13" font-weight="600">${pct}%</text></svg>`;
  function line(h) {
    if (h.length < 2) return nothing(h.length ? "Your line starts today. Open GRC Workbench on another day to see it grow." : "Answer your first questions, and your progress shows here.");
    const W = 440, H = 190, L = 38, B = 24, t = (d) => Date.parse(d), a = t(h[0].d), z = t(h[h.length - 1].d), x = (d) => L + (t(d) - a) / (z - a || 1) * (W - L - 46), y = (v) => 10 + (100 - v) / 100 * (H - B - 10), pts = h.map((p) => `${x(p.d).toFixed(1)} ${y(p.v).toFixed(1)}`), e = h[h.length - 1];
    return `<svg class="ln" viewBox="0 0 ${W} ${H}" role="img" aria-label="Percent ready, from ${h[0].v} on ${h[0].d} to ${e.v} on ${e.d}">${[0, 50, 100].map((v) => `<line x1="${L}" x2="${W - 46}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" class="s">${v}%</text>`).join("")}<path d="M${pts.join("L")}L${x(e.d)} ${y(0)}L${L} ${y(0)}Z" style="fill:var(--key);opacity:.1"/><path d="M${pts.join("L")}" fill="none" style="stroke:var(--key)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>${h.map((p, i) => {
      const l = i ? (x(h[i - 1].d) + x(p.d)) / 2 : L - 6, r = h[i + 1] ? (x(h[i + 1].d) + x(p.d)) / 2 : W - 40;
      return `<g class="hv"><rect x="${l.toFixed(1)}" y="0" width="${(r - l).toFixed(1)}" height="${H - B}" fill="transparent" data-tip="${E(p.tip)}"/><circle cx="${x(p.d).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="4.5" style="fill:var(--key);stroke:var(--card)" stroke-width="2"/></g>`;
    }).join("")}<circle cx="${x(e.d)}" cy="${y(e.v)}" r="4.5" style="fill:var(--key);stroke:var(--card)" stroke-width="2"/><text x="${x(e.d) + 9}" y="${y(e.v) + 4}" font-size="13" font-weight="700">${e.v}%</text><text x="${L}" y="${H - 6}" font-size="11" class="s">${h[0].d}</text><text x="${W - 46}" y="${H - 6}" text-anchor="end" font-size="11" class="s">${e.d}</text></svg>`;
  }
  const bars = (rows, what) => rows.length ? `<div class="hb">${rows.map(([n, a, b]) => {
    const p = b ? Math.round(a / b * 100) : 0;
    return `<div data-tip="${E(n)}: ${a} of ${b} ${what}"><span translate="no">${E(n)}</span><span class="t"><i style="width:${p}%"></i></span><b>${a} of ${b}</b></div>`;
  }).join("")}</div>` : nothing();
  function shift(rows, max) {
    return rows.length ? `<div class="sh">${rows.map(([n, a, b, c]) => {
      const x = (v) => (v / max * 100).toFixed(1);
      return `<div data-tip="${E(n)}: ${a} before, ${b} now, across ${c} ${c === 1 ? "risk" : "risks"}"><span>${E(n)}</span><span class="t"><em style="left:${Math.min(x(a), x(b))}%;width:${Math.abs(x(a) - x(b))}%"></em><i class="a" style="left:${x(a)}%"></i><i style="left:${x(b)}%"></i></span><b>${b}</b></div>`;
    }).join("")}</div><ul class="lg"><li><i class="o"></i><span>Before the work</span></li><li><i style="background:var(--key)"></i><span>Now</span></li></ul>` : nothing("Score your risks, and the groups show here.");
  }
  const CHARTS = { C, half, ring, line, bars, shift, legend };
  typeof module < "u" ? module.exports = { CHARTS } : root.CHARTS = CHARTS;
})(this), (function(root) {
  const T = (title, purpose, rules, steps, log) => ({ title, purpose, rules, steps, log }), TEMPLATES2 = {
    accounts: T("User account policy and procedure", "Makes sure only current, approved people have accounts.", ["Every account belongs to one named person or one documented service.", "A manager approves each new account and each change in access.", "Accounts are turned off on a person’s last day, before they leave.", "All accounts are reviewed every [three] months."], ["The manager sends a request naming the person, their job and the access they need.", "[IT contact] creates the account and adds it to the account list.", "When someone leaves, the manager tells [IT contact] at least [one day] ahead.", "[IT contact] turns off the account, collects devices and updates the list.", "At each review, managers confirm every name and mark changes."], ["Person", "System", "Access approved by", "Date added", "Date removed", "Last reviewed"]),
    access: T("Access rights policy and procedure", "Gives each person only the access their job needs.", ["Access follows the job, not seniority.", "Contract information is open only to people who work on that contract.", "Administrator rights are limited to named people.", "Administrators use a normal account for email and everyday work."], ["List each job and the systems and folders it needs.", "Compare current access with that list.", "Remove anything that isn’t needed.", "Record who has administrator rights and why.", "Repeat when a job changes and at each account review."], ["Job or role", "Systems and folders", "Level of access", "Approved by", "Date"]),
    external: T("External systems policy", "Controls which outside systems and personal devices may be used for contract work.", ["Only systems on the approved list may hold or open contract information.", "Personal email and personal cloud storage are never used for contract work.", "Personal devices need written approval first.", "Partner portals are used only for the contract they belong to."], ["Staff tell [responsible person] about any outside system they use.", "[Responsible person] checks who runs it, what it holds and how it is protected.", "Approved systems go on the list. Others are blocked or stopped.", "Review the list every [six] months."], ["System", "Owner", "What it is used for", "Approved", "Review date"]),
    public: T("Public information procedure", "Keeps contract information off websites, social media and marketing.", ["[Responsible person] approves anything public before it is posted.", "Photos of the shop are checked for drawings, screens, part numbers and customer names.", "Customers and contracts are not named without permission."], ["Send the draft and images to [responsible person].", "Check them against the rules above and the contract terms.", "Approve, change or refuse, and record the decision.", "Check all public pages every [three] months.", "If something shouldn’t be there, take it down, record it and check whether the customer must be told."], ["Item", "Where posted", "Checked by", "Decision", "Date"]),
    users: T("Sign-in and password policy", "Makes sure every action can be traced to one person.", ["Everyone signs in with their own account. Logins are never shared.", "Passwords have at least [14] characters and are not reused elsewhere.", "Default passwords are changed before a device is used.", "Screens lock after [10] minutes without use.", "Suspected stolen passwords are reported and changed the same day."], ["Find every shared login, including shop floor computers.", "Create individual accounts to replace them.", "Turn on sign-in and screen lock on every device in scope.", "Turn off the old shared accounts."], ["Shared login found", "System", "Replaced by", "Date closed"]),
    devices: T("Approved devices procedure", "Keeps unknown devices off the business network.", ["Only devices on the approved list may join the business network.", "Guests and personal phones use the guest Wi-Fi.", "Every device has a named user or owner.", "Lost or stolen devices are reported right away."], ["Record the device, serial number and user before it is connected.", "Check that updates, anti-malware and screen lock are on.", "Connect it to the business network.", "Compare the network’s device list with this one every [month].", "Investigate and remove anything unknown."], ["Device", "Serial number", "User", "Approved by", "Date added", "Date retired"]),
    mfa: T("Multifactor sign-in policy and rollout", "Adds a second step to sign-in so a stolen password isn’t enough.", ["Multifactor sign-in is required for email, cloud systems, remote access and administrator accounts.", "An authenticator app or security key is preferred over text messages.", "Exceptions are written down, approved and given an end date.", "Nobody approves a sign-in prompt they didn’t start."], ["List every system in scope and whether it supports multifactor sign-in.", "Start with administrators, then email, then everyone else.", "Give staff a short guide and a date.", "Make it required, not optional.", "Save a screenshot of the setting and the list of covered users."], ["System", "Method", "Required for", "Date turned on", "Exceptions"]),
    media: T("Media disposal procedure", "Removes contract information from equipment before it is reused or thrown away.", ["Drives, phones, USB sticks, copiers and paper are all covered.", "Nothing leaves the building until it is wiped or destroyed.", "Items that can’t be wiped are physically destroyed.", "Every disposal is recorded."], ["Set the item aside in a locked place and label it.", "Wipe it with [approved tool], or send it to [disposal company].", "Check that the wipe worked.", "Fill in the log and file any certificate."], ["Item", "Serial number", "Method", "Done by", "Date", "Certificate"]),
    entrylist: T("Secure area access list", "Records who may enter areas that hold systems or contract information.", ["Each secure area has a named owner.", "Only people who need to be there are on the list.", "The list changes the same week a person joins, leaves or moves.", "The owner reviews the list every [three] months."], ["Walk the building and list the areas that hold systems or contract information.", "Name an owner for each area.", "Write down who may enter and why.", "Match keys, cards and codes to the list."], ["Area", "Person", "Reason", "Approved by", "Date added", "Date removed"]),
    entry: T("Visitor and entry procedure", "Controls who enters secure areas and keeps a record.", ["Secure areas stay locked when nobody approved is inside.", "Visitors sign in, wear a badge and stay with a staff member.", "Keys, cards and codes are issued to a named person and never lent.", "Lost keys and cards are reported the same day."], ["Greet the visitor, check who they are and have them sign in.", "Give them a badge and an escort.", "Collect the badge and record the time they leave.", "Collect keys and cards from staff on their last day, and change shared codes.", "Keep entry logs for at least [one year]."], ["Date", "Visitor and company", "Escort", "Area", "Time in", "Time out"]),
    boundary: T("Network protection standard", "Sets the basic rules for the firewall and network.", ["A maintained firewall sits between the business network and the internet.", "Anything not specifically allowed is blocked.", "Guest Wi-Fi and public systems can’t reach internal systems.", "Only [IT contact] may change firewall settings, and each change is recorded."], ["Draw a simple diagram showing the internet, firewall, internal network, guest Wi-Fi and any public systems.", "Review every open rule and remove what isn’t needed.", "Change the firewall’s default password and turn off remote administration unless it is needed.", "Decide who reviews alerts, and how often.", "Review the rules every [six] months."], ["Date", "Change or review", "Reason", "Done by", "Approved by"]),
    flaws: T("Update and patching procedure", "Fixes known weaknesses within a set time.", ["Serious security updates are installed within [14] days, and others within [30].", "Automatic updates are on wherever possible.", "Unsupported software is replaced, or kept off the network until it is.", "Exceptions are written down with a reason and an end date."], ["Check for updates every [week] for computers, servers, phones, the firewall and shop machines.", "Test on one machine first if production could be affected.", "Install the updates and confirm they worked.", "Record what couldn’t be updated and how it is protected."], ["System", "Update", "Released", "Installed", "Done by", "Exception"]),
    malware: T("Anti-malware standard", "Keeps protection running on every device.", ["Every computer and server in scope runs [product].", "It updates itself and checks files as they are opened.", "Full scans run every [week].", "Staff can’t switch it off.", "USB sticks are scanned before use, or blocked."], ["Compare the device list with the anti-malware console and fix anything missing.", "Turn on automatic updates, live checking and scheduled scans.", "Send alerts to [responsible person].", "If something is found, disconnect the device, record it and get help."], ["Date", "Device", "What was found", "Action taken", "Closed by"]),
    policy: T("Information security policy", "States what the company protects, who is responsible and what everyone must do.", ["Security supports the company’s goals: [list two or three].", "[Name] answers for security, and every manager answers for their own team.", "Staff protect company and customer information and report concerns right away.", "The company meets its legal and contract duties.", "Breaking this policy may lead to disciplinary action."], ["[Senior leader] approves this policy before it is used, and after each change.", "It is shared with all staff, and we record who has read it.", "New staff read it in their first week.", "We review it every year and after any major change."], ["Version", "Change", "Approved by", "Date", "Next review"]),
    risk: T("Risk assessment procedure", "Finds, ranks and deals with security risks the same way each time.", ["Likelihood and impact are each scored from 1 to 5, and multiplied.", "Scores of [12] or more need action. Leaders must approve accepting them.", "Every risk has one owner.", "The assessment is repeated yearly and after major changes."], ["List what matters: information, systems, people and suppliers.", "For each, write what could go wrong and why.", "Score it with the protections you have today.", "Decide whether to reduce, avoid, share or accept it.", "Record the action, owner and date, then score what remains."], ["Risk", "Likelihood", "Impact", "Score", "Decision", "Owner", "Due"]),
    incident: T("Incident response plan", "Guides the first hours of a security incident.", ["Anyone can report a concern. Nobody is punished for an honest report.", "[Incident lead] makes decisions, and [backup] takes over if they can’t.", "Evidence is kept before systems are wiped.", "Only [spokesperson] speaks to customers, media or regulators.", "A printed copy is kept at [location]."], ["Report: call [number], day or night.", "Assess: what is affected, and how serious is it?", "Contain: disconnect devices and turn off affected accounts.", "Notify: check legal, customer and insurance deadlines.", "Remove the cause, then restore from a clean backup.", "Within two weeks, record what happened and what will change."], ["Date and time", "What happened", "Severity", "Actions", "Notified", "Closed"]),
    supplier: T("Supplier security procedure", "Checks that suppliers protect your information.", ["Suppliers are ranked high, medium or low by access and importance.", "High-ranked suppliers are checked before signing and every year.", "Contracts cover protection, incident notice within [48] hours and return of data.", "Access ends the day the contract does."], ["List the supplier, service and information they can reach.", "Rank them and send security questions to high-ranked ones.", "Review the answers and record any concerns.", "Add security terms to the contract.", "Review yearly, and when the service changes."], ["Supplier", "Service", "Information", "Rank", "Last checked", "Issues"]),
    assets: T("Asset and information handling procedure", "Tracks what you have and how to treat it.", ["Every device, system and key set of information has an owner.", "Information is marked [Public], [Internal] or [Restricted].", "Restricted information is encrypted when stored or sent.", "Everything is returned on a person’s last day."], ["List devices, software, cloud services and key information.", "Name an owner for each.", "Mark the level and where it is kept.", "Update the list when something is bought, moved or retired.", "Check the whole list every [six] months."], ["Item", "Type", "Owner", "Level", "Location", "Last checked"]),
    backup: T("Backup and recovery plan", "Makes sure the business can get its information back.", ["There are three copies, on two kinds of storage, with one kept offline or off site.", "Backups are encrypted.", "A restore is tested every [six] months.", "Backups are checked for harmful software before a restore."], ["List systems in the order they must come back.", "Set how much data you can lose, and how long you can be down.", "Set backup schedules that meet those limits.", "Test a restore and time it.", "Fix anything that missed the target."], ["System", "Backup schedule", "Restore order", "Target time", "Last test", "Result"]),
    training: T("Security training plan", "Makes sure people know how to work safely.", ["New staff are trained in their first [30] days.", "Everyone repeats training yearly.", "People with higher access get extra training.", "Records are kept for [three] years."], ["List the roles and what each needs to know.", "Choose or write short sessions.", "Run them and record attendance.", "Check understanding with a quiz or practice message.", "Follow up with anyone who missed it."], ["Person", "Role", "Training", "Completed", "Result", "Next due"]),
    monitoring: T("Logging and monitoring procedure", "Helps you notice and investigate unusual activity.", ["Email, servers, the firewall and administrator accounts keep logs.", "Logs are kept for at least [90] days, and only [names] can delete them.", "All systems use the same time source.", "Serious alerts are looked at within [four] hours."], ["List the systems that must keep logs.", "Turn on logs and alerts, and send them to one place.", "Decide which alerts matter and who gets them.", "Review and record what was found.", "Move anything serious to the incident plan."], ["Date", "Alert", "Reviewed by", "Finding", "Action"]),
    review: T("Internal audit and management review", "Checks that security works, and that leaders act on the results.", ["An internal audit covers everything in scope at least yearly.", "Nobody audits their own work.", "Leaders review results at least yearly.", "Decisions and actions are recorded."], ["Plan the audit: what, when and who.", "Check records, talk to people and note findings.", "Report the findings and assign fixes.", "Hold the leadership review: results, incidents, risks, goals and resources.", "Record decisions, owners and dates."], ["Date", "Area or topic", "Finding or decision", "Owner", "Due", "Closed"]),
    corrective: T("Corrective action procedure", "Fixes the cause of a problem, not just the symptom.", ["Every audit finding, incident and failed test is recorded.", "Each has an owner and a date.", "It closes only after someone checks that the fix worked."], ["Record the problem and fix any immediate harm.", "Ask why until you reach the real cause.", "Agree the fix and who will do it.", "Do it and keep the proof.", "Check after [60] days that it hasn’t come back."], ["Problem", "Cause", "Fix", "Owner", "Due", "Checked by"]),
    people: T("Joining, moving and leaving checklist", "Covers security from the first day to the last.", ["Checks and signed agreements are complete before access is given.", "Access changes when a job changes.", "Access ends on the last day.", "Confidentiality duties continue after leaving."], ["Before joining: complete checks, contract and confidentiality agreement.", "First day: give access, equipment and training dates.", "Job change: remove old access and add new.", "Last day: turn off accounts and collect equipment, keys and cards.", "Remind the leaver of their continuing duties."], ["Person", "Event", "Checks done", "Access changed", "Items returned", "Date"]),
    change: T("Change and development procedure", "Keeps changes from breaking things or opening holes.", ["Every change to a live system is recorded and approved.", "Changes are tested away from the live system first.", "Every change has a way back.", "Real personal data isn’t used for testing.", "Urgent changes are reviewed within [two] days."], ["Describe the change, the reason and the risk.", "Test it, including security.", "Get approval and agree a time.", "Make the change and check the result.", "Undo it if something goes wrong, and record what happened."], ["Change", "Risk", "Tested by", "Approved by", "Date", "Result"]),
    procedures: T("Records and compliance procedure", "Tracks legal duties and keeps the records that prove you meet them.", ["Each law, contract duty and licence has an owner.", "Records are kept for the time stated, then destroyed.", "Personal information is collected only for a clear reason.", "Key tasks have written steps."], ["List the laws, contract terms and licences that apply.", "Name who watches each for changes.", "Set how long each kind of record is kept.", "List the personal information you hold and why.", "Review the list every year."], ["Duty or record", "Source", "Owner", "Keep for", "Last reviewed"])
  }, BLANK2 = {
    "it contact": [
      "The person or company that looks after your computers",
      "Sam Lee, Northern IT"
    ],
    "responsible person": [
      "Who looks after this task",
      "Priya Nair"
    ],
    name: [
      "The senior person who answers for security",
      "Tom Reid, operations director"
    ],
    names: [
      "The few people allowed to do this",
      "Sam Lee and Priya Nair"
    ],
    "senior leader": [
      "Who approves policies in your company, often the owner or CEO",
      "Ana Silva, CEO"
    ],
    "incident lead": [
      "Who makes decisions during an incident",
      "Tom Reid"
    ],
    backup: [
      "Who takes over if that person is away",
      "Priya Nair"
    ],
    spokesperson: [
      "The only person who speaks for the company",
      "Ana Silva"
    ],
    number: [
      "The phone number to call, day or night",
      "204-555-0100"
    ],
    location: [
      "Where the printed copy is",
      "the office safe"
    ],
    product: [
      "The name of your anti-malware program",
      "Microsoft Defender"
    ],
    "approved tool": [
      "The program you use to wipe drives. Ask your IT person",
      "the wiping tool our IT company uses"
    ],
    "disposal company": [
      "Who destroys old equipment for you",
      "City Shredding"
    ],
    "list two or three": [
      "What the business is trying to do",
      "deliver on time, win larger contracts and keep customer trust"
    ]
  }, SHARED_SLOTS = ["it contact", "name", "senior leader", "incident lead", "spokesperson", "product", "disposal company", "privacy lead", "privacy officer", "record system"], slotKey2 = (tpl, text) => {
    const x = text.toLowerCase();
    return (SHARED_SLOTS.includes(x) ? "all" : tpl) + ":" + x;
  }, SLOT2 = /\[([^\]]+)\]/g, eg = {
    accounts: [["Dana Fox", "Email, shared drive", "Tom Reid", "2026-02-02", "2027-03-12", "2027-01-15"], "Listing email accounts only, and forgetting accounting and shop software."],
    access: [["Estimator", "Quotes folder", "Read and change", "Tom Reid", "2027-01-15"], 'Giving a new person "the same access as" someone who has collected years of extra access.'],
    external: [["Customer portal", "Priya Nair", "Download drawings", "Yes", "2027-07-01"], "Forgetting personal phones and home computers."],
    public: [["Photo of new machine", "LinkedIn", "Priya Nair", "Refused, drawing visible", "2027-01-20"], "Checking the words but not what is in the background of the photo."],
    users: [["shop1", "Shop floor computer", "5 named accounts", "2027-02-01"], 'Leaving the shared login active "just in case".'],
    devices: [["Dell laptop", "7XK2", "Dana Fox", "Sam Lee", "2026-02-02", ""], "Listing laptops but not phones, tablets, printers or cameras."],
    mfa: [["Microsoft 365", "Authenticator app", "Everyone", "2027-01-10", "None"], "Turning it on but leaving it optional."],
    media: [["Dell laptop drive", "7XK2", "Destroyed", "City Shredding", "2027-05-14", "Yes, no. 881"], "Forgetting that copiers and phones store information too."],
    entrylist: [["Server closet", "Sam Lee", "Looks after the server", "Tom Reid", "2026-02-02", ""], "Listing people but not checking who really has a key."],
    entry: [["2027-01-20", "J. Roy, CopyFix", "Sam Lee", "Office", "09:10", "09:45"], "Letting regular visitors, such as cleaners, skip the log."],
    boundary: [["2027-01-20", "Closed remote desktop from the internet", "No longer used", "Sam Lee", "Tom Reid"], "Opening something for one job and never closing it again."],
    flaws: [["Office laptops", "January Windows update", "2027-01-12", "2027-01-19", "Sam Lee", "One laptop away until 1 Feb"], "Updating computers but not the firewall, phones or shop machines."],
    malware: [["2027-01-20", "Laptop 7XK2", "Harmful attachment", "Blocked and deleted", "Sam Lee"], "Assuming it is on everywhere without checking the device list."],
    policy: [["1.0", "First version", "Ana Silva", "2027-01-15", "2028-01-15"], "Copying a long policy nobody reads. Two pages people follow are better than forty they don’t."],
    risk: [["Fake invoice tricks accounting", "4", "3", "12", "Reduce: call to confirm new bank details", "Tom Reid", "2027-03-01"], 'Writing "hackers" as a risk. Say what happens, to what, and what it costs you.'],
    incident: [["2027-01-20 14:10", "Password typed into a fake page", "Medium", "Password changed, sign-ins checked", "Tom Reid", "2027-01-20"], "Keeping the only copy on a computer you may not be able to open."],
    supplier: [["Northern IT", "IT support", "All systems", "High", "2027-01-15", "No after-hours number"], "Checking big names only. A small IT company may have the most access of all."],
    assets: [["Customer database", "Information", "Sales manager", "Restricted", "SharePoint", "2027-01-15"], "Listing equipment but not information."],
    backup: [["File server", "Every night", "1", "1 day", "2027-01-15", "Restored in 40 minutes"], "Never testing a restore."],
    training: [["Dana Fox", "Estimator", "Fake emails and passwords", "2027-02-10", "Passed", "2028-02-10"], "Training office staff but not managers, temporary staff or the shop."],
    monitoring: [["2027-01-20", "Sign-in from a new country", "Sam Lee", "Leo on holiday, confirmed by phone", "Closed"], "Sending alerts to an inbox nobody opens."],
    review: [["2027-01-15", "Leavers", "2 of 9 still had logins", "Sam Lee", "2027-02-01", "2027-01-28"], "Asking people to audit their own work."],
    corrective: [["Leavers still had logins", "HR didn’t tell IT", "Automatic message from HR to IT", "Priya Nair", "2027-02-01", "Tom Reid"], "Fixing the one case and not asking why it happened."],
    people: [["Dana Fox", "Leaving", "Not needed", "All turned off 12 March", "Laptop, phone, key 4", "2027-03-12"], "Removing access when people leave, but not when they change jobs."],
    change: [["Update booking system", "Bookings may stop for an hour", "Leo Park", "Tom Reid", "2027-01-20", "Worked"], "Having no way to undo the change."],
    procedures: [["Tax records", "Tax law", "Accounting lead", "[Check the law that applies]", "2027-01-15"], "Keeping everything forever. The more you hold, the more you can lose."]
  };
  for (const [k, [row, slip]] of Object.entries(eg)) TEMPLATES2[k] && Object.assign(TEMPLATES2[k], { eg: row, slip });
  TEMPLATES2.policy.more = [
    ["What we protect", "Say it in plain words. Someone new should understand it on their first day.", ["We protect the information our customers, staff and partners trust us with, and the systems we need to do our work.", "We protect three things about it: only the right people see it, it stays correct, and it is there when we need it."]],
    ["Our goals", "Goals you can measure are easier to prove. Change these to fit your company.", ["All staff complete security training every year.", "Serious security updates are installed within 14 days.", "Everyone uses a second sign-in step for email and remote access.", "We test restoring a backup twice a year."]],
    ["Who does what", "One person may hold several of these. Write names in your role list, so the policy doesn’t change each time someone leaves.", ["Senior leader: approves this policy, provides money and time, and accepts serious risks.", "Information security manager: runs security from day to day and reports to leaders.", "Managers: make sure their teams follow the rules and approve their team’s access.", "IT contact or IT company: looks after systems, updates, backups and accounts.", "Everyone: follows the rules and reports anything strange right away."]],
    ["What everyone must do", "These are the rules staff need to remember. Remove any that you can’t enforce.", ["Use your own login and never share it.", "Lock your screen when you walk away.", "Use only approved systems for company work.", "Check before opening unexpected links or files, and before changing bank details.", "Report a lost device, strange email or mistake straight away."]],
    ["Keeping it working", "ISO 27001 and many customers look for a promise to meet duties and keep improving. Keep both sentences.", ["We will meet the laws, contracts and other requirements that apply to us.", "We will keep improving how we manage security."]]
  ], TEMPLATES2.risk.more = [
    ["How we score likelihood", "Change the words to fit your company, then use the same scale every time.", ["1: Very unlikely. Less than once in 10 years.", "2: Unlikely. Once in 5 to 10 years.", "3: Possible. Once in 2 to 5 years.", "4: Likely. About once a year.", "5: Very likely. Several times a year."]],
    ["How we score impact", "Agree the dollar amounts with a leader. These are only examples.", ["1: Minor. Less than $1,000, fixed the same day.", "2: Small. Up to $10,000, or a day of lost work.", "3: Serious. Up to $50,000, or an unhappy important customer.", "4: Major. Up to $250,000, a lost customer or a report to a regulator.", "5: Severe. The company might not survive."]],
    ["Questions to find your risks", 'Ask these in the meeting. Write each answer as "this could happen, because of this, and it would cost us this".', ["What if all our files were locked tomorrow?", "What if someone stole a manager’s email password?", "What if a laptop was lost?", "What if our IT company was attacked?", "What if the one person who knows a system left?", "What if we sent information to the wrong person?", "What if there was a fire or flood?"]]
  ], TEMPLATES2.incident.more = [
    ["How serious is it?", "Use examples from your own company. People choose faster when they recognize one.", ["Low: one person affected and no information lost. Example: a fake email was reported but not opened.", "Medium: one device or account affected. Example: a password was typed into a fake page.", "High: many people affected, information lost or work stopped. Example: files are locked and there is a ransom note."]],
    ["Who to call", "Add names and phone numbers. Your insurer may need to hear first, so check your insurance terms.", ["IT company or IT contact: [name and number]", "Cyber insurer: [policy number and phone]", "Lawyer: [name and number]", "Bank: [phone]", "Police: [phone]", "Privacy regulator: [name and deadline]", "Customers with notice terms: [names and deadlines]"]]
  ], TEMPLATES2.supplier.more = [
    ["How we rank suppliers", "If you aren’t sure, choose the higher rank.", ["High: they can reach our systems, hold sensitive information, or we would stop working without them.", "Medium: they hold some of our information, but not the sensitive kind.", "Low: they have no access to our information or systems."]],
    ["Questions to send", 'Copy these into an email. Look for clear answers. "We take security seriously" isn’t one.', ["What information of ours will you hold, and in which country?", "Who in your company can see it?", "Do you require a second sign-in step for your staff?", "Is our information encrypted when stored and sent?", "Which other companies do you use to provide this service?", "Have you had a security incident in the past two years?", "How quickly will you tell us about an incident?", "Do you have a current security report or certificate we can read?", "How often do you test your backups?", "What happens to our information when we leave?"]]
  ], typeof module < "u" ? module.exports = { TEMPLATES: TEMPLATES2, BLANK: BLANK2, SLOT: SLOT2, slotKey: slotKey2 } : Object.assign(root, { TEMPLATES: TEMPLATES2, BLANK: BLANK2, SLOT: SLOT2, slotKey: slotKey2 });
})(this), (function(root) {
  const FRENCH2 = { on: !1, french: () => null, draftFr: () => "", FR: {}, DICT: /* @__PURE__ */ new Map(), off() {
  }, set() {
  } };
  typeof module < "u" ? module.exports = { FRENCH: FRENCH2 } : root.FRENCH = FRENCH2;
})(this), (() => {
  const defs = document.querySelector("#lenses"), map = (w, h, r, band) => {
    const W = Math.ceil(w / 2), H = Math.ceil(h / 2), c = document.createElement("canvas");
    c.width = W, c.height = H;
    const g = c.getContext("2d"), d = g.createImageData(W, H);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const x = i * 2 + 1, y = j * 2 + 1, qx = Math.max(r - x, x - (w - r), 0), qy = Math.max(r - y, y - (h - r), 0), sx = x < w / 2 ? -1 : 1, sy = y < h / 2 ? -1 : 1, l = Math.hypot(qx, qy);
      let depth, nx = 0, ny = 0;
      if (qx && qy)
        depth = r - l, nx = sx * qx / l, ny = sy * qy / l;
      else {
        const ex = Math.min(x, w - x), ey = Math.min(y, h - y);
        depth = Math.min(ex, ey), ex < ey ? nx = sx : ny = sy;
      }
      const m = depth < band ? (1 - Math.max(depth, 0) / band) ** 2 : 0, k = (j * W + i) * 4;
      d.data[k] = 128 - nx * m * 127, d.data[k + 1] = 128 - ny * m * 127, d.data[k + 2] = 128, d.data[k + 3] = 255;
    }
    return g.putImageData(d, 0, 0), c.toDataURL();
  }, lens = (el, n) => {
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight), key = `${w}x${h}`;
    if (!w || !h || el.dataset.lz === key) return;
    el.dataset.lz = key;
    const id = "lz" + n;
    document.getElementById(id)?.remove();
    const NS = "http://www.w3.org/2000/svg", mk = (t, a) => {
      const e = document.createElementNS(NS, t);
      for (const [k, v] of Object.entries(a)) e.setAttribute(k, v);
      return e;
    }, f = mk("filter", { id, filterUnits: "userSpaceOnUse", "color-interpolation-filters": "sRGB", x: 0, y: 0, width: w, height: h });
    f.append(mk("feImage", { href: map(w, h, Math.min(parseFloat(getComputedStyle(el).borderRadius) || 20, h / 2, w / 2), Math.min(16, h / 2)), x: 0, y: 0, width: w, height: h, preserveAspectRatio: "none", result: "m" }), mk("feDisplacementMap", { in: "SourceGraphic", in2: "m", scale: 46, xChannelSelector: "R", yChannelSelector: "G" })), defs.append(f), el.style.setProperty("--l", `url(#${id})`);
  }, seen = new ResizeObserver((l) => l.forEach((x) => lens(x.target, x.target.id || "find")));
  for (const el of document.querySelectorAll("#top>.find,#caps")) seen.observe(el);
})(), (function(root) {
  const node = typeof module < "u", get = () => node ? { F: require("./frameworks"), L2: require("./level2").L2 } : { F: root.FW, L2: root.L2 };
  function steps(s, mode, day) {
    const { F, L2: L22 } = get(), list = F.topics(mode), st = list.map((t) => F.topicStatus(s, t, mode)), sc = F.scope(s, mode), fl = F.fields(mode).map((f) => String(sc[f[0].slice(2)] || "").trim()), full = fl.filter(Boolean).length;
    let q = 0, a = 0, ok = 0, need = 0, have = 0;
    for (const t of list) {
      const r = s.c[t.id].a, i = F.questions(t, mode);
      q += i.length;
      for (const k of i)
        r[k] && a++, (r[k] === "y" || r[k] === "x") && ok++;
      {
        const w = i.filter((k) => r[k] !== "x").length;
        need += w, F.proven(s, t) && (have += w);
      }
    }
    const part = (x, y) => y ? x / y : 1, gl = list.reduce((n, t) => n + F.questions(t, mode).filter((k) => "pn".includes(s.c[t.id].a[k] || "-")).length, 0), o = [["scope", "Details", part(full, fl.length), `${full} of ${fl.length}`, "filled in", "scope"], ["ask", "Questions", part(a, q), `${a} of ${q}`, "answered", "controls"], ["gap", "Gaps", part(ok, q), gl ? `${gl} left` : "None", "to fix", "gaps"], ["proof", "Proof", part(have, need), `${have} of ${need}`, "backed by proof", "evidence"]];
    if (L22.is2(mode)) {
      const p = L22.plan(s, mode, day);
      o.push(["plan", "Security plan", part(p.done, p.parts.length), `${p.done} of ${p.parts.length}`, "parts ready", "ssp"]);
    }
    const mine = s.sg.filter((r) => r.fw.includes(mode)), signed = mine.some((r) => r.sig);
    return o.push(["sign", "Sign-off", signed ? 1 : 0, signed ? "Signed" : "Not yet", "by a leader", "attest"]), o.map(([k, n, v, w, x, to]) => ({ k, n, v, w, x, to, done: v >= 1 }));
  }
  const PATH = { steps };
  node ? module.exports = { PATH } : root.PATH = PATH;
})(this), (function(root) {
  const NS = "http://www.w3.org/2000/svg", EASE = "cubic-bezier(.2,.7,.3,1)", LINES = ["M60.1 45.7L60.4 46.6L60.7 47.4L60.9 48.3L61.0 49.2L61.0 50.1L61.0 51.0L60.8 51.8L60.7 52.7L60.4 53.6L60.1 54.4L59.7 55.2L59.2 56.0L58.7 56.7L58.2 57.4L57.5 58.0L56.9 58.6L56.1 59.1L55.4 59.6L54.6 60.0L53.7 60.3L52.9 60.6L52.0 60.8L51.1 60.9L50.3 61.0L49.4 61.0L48.5 60.9L47.6 60.7L46.7 60.5L45.9 60.2L45.1 59.8L44.3 59.4L43.6 58.9L42.9 58.4L42.2 57.8L41.6 57.1L41.0 56.4L40.6 55.6L40.1 54.9L39.8 54.0L39.5 53.2L39.3 52.3L39.1 51.5L39.0 50.6L39.0 49.7L39.1 48.8L39.2 47.9L39.4 47.0L39.7 46.2L40.0 45.4L40.4 44.6L40.9 43.8L41.4 43.1L42.0 42.4L42.7 41.8L43.4 41.2L44.1 40.7L44.9 40.3L45.7 39.9L46.5 39.6L47.4 39.3", "M59.8 75.2L57.7 75.9L55.6 76.4L53.4 76.8L51.2 77.0L49.1 77.0L46.9 76.8L44.7 76.5L42.6 76.0L40.5 75.3L38.5 74.4L36.5 73.4L34.7 72.2L32.9 70.9L31.3 69.5L29.8 67.9L28.4 66.2L27.2 64.4L26.1 62.5L25.1 60.5L24.4 58.5L23.8 56.3L23.3 54.2L23.1 52.0L23.0 49.8L23.1 47.6L23.4 45.5L23.8 43.3L24.5 41.2L25.3 39.2L26.2 37.2L27.3 35.3L28.6 33.5L30.0 31.9L31.5 30.3L33.2 28.9L35.0 27.6L36.8 26.4L38.8 25.4L40.8 24.6L42.9 24.0L45.0 23.5L47.2 23.1L49.4 23.0L51.6 23.0L53.8 23.3L55.9 23.7L58.0 24.2L60.1 25.0L62.1 25.9L64.0 26.9L65.8 28.1L67.6 29.5L69.2 31.0L70.6 32.6L72.0 34.3L73.2 36.2L74.2 38.1L75.1 40.1L75.8 42.2L76.4 44.3", "M9.5 64.4L8.5 61.1L7.7 57.7L7.2 54.2L7.0 50.7L7.1 47.2L7.5 43.8L8.1 40.3L9.0 37.0L10.2 33.7L11.7 30.5L13.4 27.5L15.3 24.6L17.5 21.9L19.9 19.3L22.5 17.0L25.2 14.9L28.2 13.0L31.2 11.3L34.4 9.9L37.7 8.8L41.1 7.9L44.6 7.3L48.0 7.0L51.5 7.0L55.0 7.3L58.4 7.8L61.8 8.7L65.1 9.8L68.4 11.1L71.5 12.7L74.4 14.6L77.2 16.7L79.8 19.0L82.2 21.5L84.4 24.2L86.4 27.1L88.1 30.1L89.6 33.3L90.8 36.6L91.8 39.9L92.5 43.3L92.9 46.8L93.0 50.3L92.8 53.8L92.4 57.2L91.7 60.6L90.7 64.0L89.4 67.2L87.9 70.4L86.1 73.4L84.1 76.2L81.8 78.9L79.4 81.4L76.8 83.7L73.9 85.7L71.0 87.5L67.8 89.1L64.6 90.4L61.3 91.5L57.9 92.3"];
  let art = null, end = null;
  const draw = () => art || (art = document.createElementNS(NS, "svg"), art.setAttribute("viewBox", "100 100 824 824"), art.innerHTML = `<defs><linearGradient id="opt" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#2a2a2d"/><stop offset="1" stop-color="#0d0d0f"/></linearGradient></defs><rect x="100" y="100" width="824" height="824" rx="186" fill="url(#opt)"/><g transform="translate(212 212) scale(6)" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round">${LINES.map((d) => `<path pathLength="1" d="${d}"/>`).join("")}</g>`, art);
  function play() {
    if (end && end(), matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const box = document.getElementById("opening"), logo = document.querySelector("#logo img"), s = draw();
    if (!logo || !logo.offsetWidth) return;
    box.replaceChildren(s), box.hidden = !1;
    const to = logo.getBoundingClientRect(), size = 140, x = (innerWidth - size) / 2, y = Math.max(120, innerHeight * 0.36 - size / 2), all = [], go = (el, f, ms, wait, o = {}) => {
      if (el) {
        const a = el.animate(f, { duration: ms, delay: wait, easing: EASE, fill: "both", ...o });
        return all.push(a), a;
      }
    };
    Object.assign(s.style, { left: x + "px", top: y + "px", width: size + "px", height: size + "px" });
    const top = [document.querySelector("footer"), document.querySelector("#logo span"), document.getElementById("mainnav"), ...document.querySelectorAll("#caps>.ib")], page = [...document.querySelectorAll("#main section>*,#main .hero0>*")].slice(0, 14);
    go(s, [{ opacity: 0, transform: "scale(.86)" }, { opacity: 1, transform: "none" }], 300, 0), [...s.querySelectorAll("path")].forEach((p, i) => {
      p.style.strokeDasharray = "1 2", go(p, [{ strokeDashoffset: 1, opacity: 0 }, { opacity: 1, offset: 0.04 }, { strokeDashoffset: 0, opacity: 1 }], 620, 260 + i * 130, { easing: "cubic-bezier(.45,0,.2,1)" });
    });
    const glide = go(s, [{ left: x + "px", top: y + "px", width: size + "px", height: size + "px" }, { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px" }], 520, 1280, { easing: "cubic-bezier(.5,0,.15,1)" });
    go(logo, [{ opacity: 0 }, { opacity: 0 }], 1800, 0, { fill: "none" });
    for (const e of top) go(e, [{ opacity: 0 }, { opacity: 1 }], 300, 1700);
    page.forEach((e, i) => go(e, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], 380, 1740 + Math.min(i, 6) * 60));
    const bar = document.querySelector("#main .hbar i");
    bar && go(bar, [{ width: 0 }, { width: bar.style.width }], 500, 1980);
    const stop = (e) => {
      if (e && e.type === "pointerdown" && (e.preventDefault(), e.stopPropagation()), end === stop) {
        end = null, removeEventListener("pointerdown", stop, !0), removeEventListener("keydown", stop, !0);
        for (const a of all) a.cancel();
        box.hidden = !0, box.replaceChildren();
      }
    };
    end = stop, addEventListener("pointerdown", stop, !0), addEventListener("keydown", stop, !0), glide.finished.then(() => {
      end === stop && (box.hidden = !0);
    }).catch(() => {
    }), Promise.all(all.map((a) => a.finished)).then(() => stop()).catch(() => {
    });
  }
  root.OPEN = { play, end: () => end && end(), get on() {
    return !!end;
  } };
})(this), (function(root) {
  root.MORE = (X) => {
    const { $, E, T, F, D_, host, today, stay, look, go, say, note, why, save, press2, todoBox, attachBox, fbar, table, hits, rowsOf, post, sent, removing, folk, toast, proveBox, myTurn, ic } = X, RL = REDLINE;
    let pmode = "", pbase = "ok", cmAt = -1, key = null, extra = [], ri2 = 0, ai2 = 0, openO = /* @__PURE__ */ new Set(), ckind = "";
    const low = (x) => String(x || "").trim().toLowerCase(), S = () => X.S, P = () => X.S.pl[X.pi], inside = (n) => X.crew.some((u) => low(u.name) === low(n)), seg = (attr, cur2, l, dis) => `<div class="seg" role="group">${l.map(([k, t]) => `<button data-ed ${attr}="${k}" aria-pressed="${cur2 === k}" ${dis ? "disabled" : ""}>${t}</button>`).join("")}</div>`, inp = (attr, l, h, v, ph, type2, more = "") => `<label>${l}<span class="hint">${h}</span><input ${attr} ${type2 ? `type="${type2}"` : ""} maxlength="300" value="${E(v)}" ${ph ? `placeholder="${E(ph)}"` : ""} ${more}></label>`, passBox = (id, to, mail) => key && key.id === id ? `<div class="box pcb"><h3>${key.code ? "Give them this passcode" : "Your page is saved"}</h3>${key.code ? `<p class="code1" translate="no">${key.code}</p><p class="dim">Tell them by phone or text, never in the same email as the page. It is shown only now and is not kept.</p>` : ""}<p class="row" style="margin-top:16px">${mail ? `<button class="go" data-pgmail="${E(to)}">Write the email</button>` : ""}${key.code ? "<button data-pgcopy>Copy the passcode</button>" : ""}<button data-pgdone>Done</button></p></div>` : "", pasteBox = (id, one) => `<div class="box"><h3>${one ? "Add their answer" : "Add the answers"}</h3><p class="dim sm" style="margin:6px 0 14px">Paste the text they sent back, from ATTESDA1 to END.${one ? "" : " You can paste many at once."}</p><textarea id="ain" rows="2" aria-label="Paste the answer"></textarea><p class="row" style="margin-top:12px"><button data-ed data-ain="${id}" data-x="paste">Add</button><button data-ed data-ain="${id}" data-x="file">Open answer files</button></p></div>`, asWhy = (r) => r.error === "OTHER_REPLY" ? "This answer belongs to another page or an older version." : r.error === "BAD_REPLY" ? "This answer is damaged or incomplete. Ask them to send it again." : why(r), block = (l) => {
      let o = "", ul = !1;
      for (const x of l) {
        if (x.k === "li") {
          ul || (o += "<ul>"), ul = !0, o += `<li>${E(x.t)}</li>`;
          continue;
        }
        ul && (o += "</ul>", ul = !1), o += x.k === "h" ? `<h3>${E(x.t)}</h3>` : `<p>${E(x.t)}</p>`;
      }
      return o + (ul ? "</ul>" : "");
    }, BL = /^(P|DIV|H[1-6]|UL|OL|LI|BLOCKQUOTE|PRE)$/;
    function readEd(el) {
      const o = [], put = (k, t) => t.split(`
`).forEach((x) => o.push({ k, t: x })), walk = (n, k) => {
        let run = "";
        const end = () => {
          run.trim() && put(k, run), run = "";
        };
        for (const c of n.childNodes)
          c.nodeType === 3 ? run += c.nodeValue : c.nodeName === "BR" ? run += `
` : BL.test(c.nodeName) ? (end(), walk(c, /^H/.test(c.nodeName) ? "h" : c.nodeName === "LI" || /^(UL|OL)$/.test(c.nodeName) ? "li" : c.nodeName === "P" || c.nodeName === "DIV" ? k === "li" ? "li" : "p" : k)) : run += c.textContent;
        end();
      };
      return walk(el, "p"), RL.clean(o);
    }
    function sheet(rows, final, notes) {
      return `<div class="doc" translate="no">${rows.filter((r) => !final || r.op !== "del").map((r) => {
        const now = r.parts.filter((x) => x[0] >= 0).map((x) => x[1]).join(""), n = notes && r.i >= 0 ? P().nt.map((c, j) => ({ c, j })).filter(({ c }) => c.q && now.startsWith(c.q.slice(0, 200))) : [];
        return `<div class="ln ${r.k} ${final ? "" : r.op}">${r.parts.filter((x) => !final || x[0] >= 0).map(([s, t]) => final || !s ? E(t) : s > 0 ? `<ins>${E(t)}</ins>` : `<del>${E(t)}</del>`).join("")}${notes && r.i >= 0 ? `<button class="cmb" data-ed data-cma="${r.i}">${X.lang === "fr" ? "Commenter" : "Comment"}</button>` : ""}${n.map(({ c, j }) => comment(c, j)).join("")}${cmAt === r.i && notes ? `<div class="cmw"><textarea id="cmt" rows="2" maxlength="2000" aria-label="Your comment"></textarea><p class="row"><button class="go" data-ed data-cmo="${r.i}">${X.lang === "fr" ? "Ajouter" : "Add"}</button><button data-cma="-1">${X.lang === "fr" ? "Annuler" : "Cancel"}</button></p></div>` : ""}</div>`;
      }).join("")}</div>`;
    }
    const comment = (c, j) => `<div class="cmx" data-ok="${c.ok}"><span><b>${E(c.who || "Reviewer")}</b> <span class="dim sm">${c.on}</span><br>${E(c.t)}</span><button data-ed data-cmk="${j}">${c.ok ? X.lang === "fr" ? "Rouvrir" : "Open again" : X.lang === "fr" ? "Réglé" : "Done"}</button></div>`, bases = (p) => [...T.pBase(p).length ? [["ok", `Version ${p.hist[0].v}`, T.pBase(p)]] : [], ...p.was.length && T.pFree(p) ? [["sent", "What you last sent", p.was]] : []];
    function words(p) {
      const free = T.pFree(p);
      if (!p.tx.length && pmode !== "write") return free ? `<h3>1. Write it</h3><div class="cg pk">${p.k && TEMPLATES[p.k] ? `<button data-ed class="gc" data-ptpl><b>Start from our template</b><span class="dim sm">${TEMPLATES[p.k].title}</span></button>` : ""}<button data-ed class="gc" data-pin><b>Open a Word document</b><span class="dim sm">Bring in one you already have.</span></button><button data-ed class="gc" data-pblank><b>Start writing</b><span class="dim sm">A blank page.</span></button></div>` : "";
      const l = bases(p), b = l.find((x) => x[0] === pbase) || l[0], m = free ? ["write", "ch"].includes(pmode) ? pmode : p.nt.some((n2) => !n2.ok) ? "ch" : "write" : pmode === "read" ? "read" : b ? "ch" : "read", rows = RL.diff(b ? b[2] : m === "read" || !b ? p.tx : [], p.tx), n = RL.count(rows), loose = p.nt.map((c, j) => ({ c, j })).filter(({ c }) => !c.q || !p.tx.some((x) => x.t.startsWith(c.q.slice(0, 200))));
      return `<h3>1. ${free ? "Write it" : "The text"}</h3><div class="row edt"><div class="sub" role="group" aria-label="Show">${[free ? ["write", "Write"] : ["read", "Read"], ["ch", "What changed"]].map(([k, t]) => `<button data-pmo="${k}" aria-pressed="${m === k}">${t}</button>`).join("")}</div>${m === "write" ? '<div class="fmt" role="group" aria-label="Style"><button data-ed data-edf="h3">Heading</button><button data-ed data-edf="p">Text</button><button data-ed data-edf="ul">List</button></div>' : ""}<span class="sp"></span>${free ? "<button data-ed data-pin>Open a Word file</button>" : ""}<button data-pword="${b ? 1 : ""}">Save as Word</button></div>
${m === "write" ? `<div class="doc ed" ${X.busy ? "" : 'contenteditable="true"'} data-ptx role="textbox" aria-multiline="true" aria-label="Policy text" spellcheck="true" translate="no">${block(p.tx) || "<p><br></p>"}</div>` : ""}
${m === "ch" ? `${b ? `<div class="row key2"><label class="inl"><span>Compared with</span>${l.length > 1 ? `<select id="pbase">${l.map((x) => `<option value="${x[0]}" ${x === b ? "selected" : ""}>${x[1]}</option>`).join("")}</select>` : `<b>${b[1]}</b>`}</label><span class="dim sm">${n.all ? `${n.mod} changed, ${n.add} added, ${n.del} removed` : "Nothing has changed."}</span><span class="sp"></span><ins>Added</ins><del>Removed</del></div>` : '<p class="dim">This is the first version, so there is nothing to compare it with yet.</p>'}${sheet(rows, !1, !0)}` : ""}${m === "read" ? sheet(rows, !0, !0) : ""}
${loose.length ? `<div class="box"><h3>Other comments</h3>${loose.map(({ c, j }) => `${c.q ? `<p class="dim sm" translate="no" style="margin-top:12px">${E(c.q.slice(0, 160))}</p>` : ""}${comment(c, j)}`).join("")}</div>` : ""}${m === "write" ? '<p class="dim sm" style="margin-top:10px">Saved as you type. GRC Workbench marks every change for your approver, like tracked changes in Word.</p>' : ""}`;
    }
    function approve(p, d) {
      const old = X.approval(p, d);
      if (!p.tx.length) return old.replace(/<h3>2\. Approval<\/h3>/, "<h3>2. Get it approved</h3>");
      const others = X.crew.filter((u) => u.role !== "viewer" && u.name !== X.me.name), hist = /<details class="more" ?(?:open)?><summary>What was said[\s\S]*$/.exec(old), h = hist ? hist[0] : "", hold = T.pHeld(p) ? '<p class="sm" style="margin-top:14px"><strong class="late">Mark each comment from GRC Workbench as Done first. Part of the Word file isn’t in this text.</strong></p>' : "";
      if (p.rv) {
        const inn = inside(p.rv.to);
        return `<h3>2. Get it approved</h3>${passBox("r" + p.id, p.rv.to, !0)}<div class="box"><p><b><span>Waiting for</span> <span translate="no">${E(p.rv.to)}</span></b> <span class="dim">since ${p.rv.on}</span></p>${p.rv.note ? `<p class="dim" style="margin-top:6px" translate="no">${E(p.rv.note)}</p>` : ""}${inn || !X.me.name && !p.lk ? myTurn(p) ? `<p class="dim sm" style="margin-top:10px">Read what changed above, and comment on any line.</p><label style="margin-top:14px">Your message<textarea id="pnote" rows="2" placeholder="Optional if you approve"></textarea></label>${hold}<p class="row" style="margin-top:14px"><button class="go" data-pok ${T.pHeld(p) ? "disabled" : ""}>Approve</button><button data-pback>Ask for changes</button></p>` : '<p class="dim sm" style="margin-top:10px">Only the person named here can approve it. They need to sign in to GRC Workbench.</p>' : ""}<p class="row" style="margin-top:14px">${inn ? "<button data-premind>Send a reminder</button>" : `<button data-ed data-prev>${p.lk ? "Make a new review page" : "Make their review page"}</button>`}<button data-pcancel>Cancel the request</button></p></div>${!inn && p.lk ? pasteBox("r" + p.id, !0) : ""}${h}`;
      }
      return p.by.trim() && p.on ? `<h3>2. Get it approved</h3>${old.replace(/<h3>2\. Approval<\/h3>/, "")}` : `<h3>2. Get it approved</h3><div class="box"><p class="dim">Choose a leader, not the person who wrote it. They see each change marked, and can comment on any line.</p><div class="two" style="margin-top:14px"><label>Who should approve it?<input id="apw" maxlength="200" list="apl" placeholder="For example: Ana Silva"></label><datalist id="apl">${others.map((u) => `<option value="${E(u.name)}">`).join("")}</datalist><label>Their email<input id="ape" type="email" placeholder="ana@yourcompany.com"></label></div><label style="margin-top:14px">Message<textarea id="apt" rows="2" placeholder="For example: The password rules changed"></textarea></label>${hold}<p class="row" style="margin-top:14px"><button class="go" data-psend ${T.pHeld(p) ? "disabled" : ""}>Send for approval</button></p></div>${h}`;
    }
    function staff(p, d) {
      const s = S(), st = T.pState(p, d), must = T.pMust(p, s.pp), n = T.pRead(p, s.pp), id = "a" + p.id;
      if (!["live", "late"].includes(st)) return '<h3>3. Ask staff to confirm</h3><p class="dim">Get it approved first. Then you can ask people to read it.</p>';
      const mine = s.pp.find((x) => X.me.name && low(x) === low(X.me.name)), ask = mine && !p.ack[mine] && !(p.skip || []).includes(mine) && p.tx.length, us = s.s.name || "", msg = p.tx.length ? `Hello,

We have ${p.hist.length ? "updated" : "approved"} our ${p.n || "policy"} (version ${p.v}). It protects our customers, our work and you.

Please open the attached page in your browser${p.hist.length && T.pBase(p).length ? ". It shows what changed" : ""}. When you have read it, type your name, tick the box and send us the answer it gives you. It takes a few minutes.

If something isn’t clear, please ask me.

Thank you,
${[p.o || "[Your name]", us].filter(Boolean).join(`
`)}` : `Hello,

We have ${p.hist.length ? "updated" : "approved"} our ${p.n || "policy"} (version ${p.v}). It protects our customers, our work and you.

Please read it here: ${p.w || "[link]"}

It should take a few minutes. When you’ve finished, reply to this email with "I have read it and will follow it". If something isn’t clear, please ask me.

Thank you,
${p.o || "[Your name]"}`;
      return `<h3>3. Ask staff to confirm</h3>${ask ? `<div class="kg"><p><b>Have you read it?</b> <span class="dim">Your name and today’s date are recorded.</span></p><button class="go" data-ed data-pme="${E(mine)}">I have read it and will follow it</button></div>` : ""}
${s.pp.length ? `<div class="pgr"><div><b>${n} of ${must.length}</b> <span class="dim">have confirmed</span></div><span class="pb"><i style="width:${must.length ? n / must.length * 100 : 0}%"></i></span></div>` : ""}
${p.tx.length ? `<div class="box row" style="justify-content:space-between"><div style="flex:1 1 300px"><h3>${p.ak ? "The page for your staff" : "Make the page for your staff"}</h3><p class="dim sm" style="margin-top:6px">${p.ak ? `Made on ${p.aks}. Send the same page to everyone.` : "One page for everyone. It shows the policy and what changed, and asks them to confirm. No account needed."}</p></div><button class="${p.ak ? "" : "go"}" data-ed data-pstaff>${p.ak ? "Save it again" : "Make the page"}</button></div>` : ""}
${p.ak || !p.tx.length ? `<div class="box"><h3>The email to send</h3><p id="mail" style="margin:12px 0;white-space:pre-line">${E(msg)}</p><button data-pcopy>Copy the message</button></div>` : ""}${p.ak ? pasteBox(id, !1) : ""}${extra.length ? `<div class="why"><strong>Not on your list:</strong> <span translate="no">${E(extra.join(", "))}</span><p class="row" style="margin-top:12px"><button data-ed data-pextra>Add them to the list</button></p></div>` : ""}
${s.pp.length ? `<details class="more" ${n < must.length ? "open" : ""}><summary>Everyone on the list</summary><div class="ppl">${s.pp.map((x) => {
        const no = (p.skip || []).includes(x);
        return `<div><button class="ck" data-ack="${E(x)}" aria-pressed="${!!p.ack[x]}" ${no ? "disabled" : ""}>${p.ack[x] ? "✓ " : ""}${E(x)}</button><span class="dim sm">${no ? "Doesn’t need to read it" : p.ack[x] ? "Confirmed " + p.ack[x] : "Not yet"}</span><button class="mini" data-skip="${E(x)}">${no ? "Include" : "Not needed"}</button></div>`;
      }).join("")}</div></details>` : '<p class="dim">Add your people on the <button class="link" data-v="policies">Policies page</button>, or add the names that come back.</p>'}`;
    }
    const statsBar = (z) => `<div class="tiles t4">${[[z.y, "working", "low"], [z.n, "not fully working", "high"], [z.x, "don’t apply", "na"], [z.left, "still to answer", "none"]].map(([n, l, c]) => `<div class="tl2 ${n ? c : ""}"><b>${n}</b><span>${l}</span></div>`).join("")}</div>`, cur = () => {
      const l = S().cl, ms = S().view === "ms365", a = l.filter((y) => y.k === "m365" === ms);
      return a.find((y) => y.k === ckind) || a[0];
    };
    function found(x, l) {
      const s = S(), old = x && x.hs.length > 1 ? x.hs[x.hs.length - 2] : null, by = x ? Object.keys(CLOUD.CAT).map((c) => [c, x.g.filter((g) => g.c === c)]).filter((y) => y[1].length) : [], hot = x ? x.g.filter((g) => ["critical", "high"].includes(g.s) && !tkOf(g)).length : 0;
      return `${x ? `<div class="hd"><h3>${CLOUD.KINDS[x.k]}</h3>${l.length > 1 ? `<div class="sub" role="group" aria-label="Show">${l.map((y) => `<button data-ckk="${y.k}" aria-pressed="${y === x}">${CLOUD.KINDS[y.k]}</button>`).join("")}</div>` : ""}</div>
<div class="tiles t4">${[...CLOUD.SV.map((v) => [x.g.filter((g) => g.s === v).length, CLOUD.SVN[v].toLowerCase(), { critical: "high", high: "high", medium: "medium", low: "" }[v]])].map(([n, t, c]) => `<div class="tl2 ${n ? c : ""}"><b>${n}</b><span>${t}</span></div>`).join("")}</div>
<p class="dim sm" style="margin:14px 0 0"><span translate="no">${E(x.n)}</span>${x.ac ? `, account ${x.ac}` : ""}. ${x.ok} ${x.what === "users" ? x.ok === 1 ? "user with nothing to fix" : "users with nothing to fix" : x.ok === 1 ? "check passed" : "checks passed"}.${old ? ` ${x.bad < old.bad ? `${old.bad - x.bad} fewer problems than on ${old.d}.` : x.bad > old.bad ? `${x.bad - old.bad} more problems than on ${old.d}.` : `The same number of problems as on ${old.d}.`}` : ""}</p>
<p class="row" style="margin-top:18px">${hot ? `<button class="go" data-ed data-ctk1="hot">Make ${hot} ${hot === 1 ? "task" : "tasks"} for critical and high</button>` : ""}<button data-ed data-cev>Keep the file as evidence</button><button data-ed data-cdel>Remove this check</button></p>
${by.length ? by.map(([c, l2]) => {
        const lk = CLOUD.links(F, s, c);
        return `<div class="hd"><h4>${CLOUD.CAT[c][0]}</h4></div><div class="fnd">${l2.map((g) => {
          const i = x.g.indexOf(g), t = tkOf(g);
          return `<details class="fn1"><summary><span class="lv ${{ critical: "high", high: "high", medium: "medium", low: "none" }[g.s]}">${CLOUD.SVN[g.s]}</span><b>${E(g.t)}</b><span class="dim sm">${g.n}</span></summary><div>${g.fx ? `<p>${E(g.fx)}</p>` : ""}${g.res.length ? `<p class="dim sm res2" translate="no">${E(g.res.slice(0, 30).join(", "))}${g.res.length > 30 ? ` +${g.res.length - 30}` : ""}</p>` : ""}${lk.length ? `<p class="sm" style="margin-top:12px"><span class="dim">Helps with</span> ${lk.slice(0, 6).map((y) => `<button class="link" data-lkgo="${modeOf(y)}:${y.id}">${F.PACKS[y.pack]}: ${y.title}</button>`).join('<span class="dim">, </span>')}</p>` : ""}<p class="row" style="margin-top:14px">${t ? `<button data-ctg="${t.id}">Open its task</button>` : `<button data-ed data-ctk1="${i}">Make a task</button>`}</p></div></details>`;
        }).join("")}</div>`;
      }).join("") : '<p class="why" style="margin-top:18px"><strong>Nothing to fix in this file.</strong></p>'}` : ""}`;
    }
    let last = null, msb = !1;
    const PERMS = ["User.Read.All", "AuditLog.Read.All", "RoleManagement.Read.Directory", "Policy.Read.All", "DeviceManagementManagedDevices.Read.All"], VIEWS = {
      pcs() {
        return "";
      },
      ms365() {
        return "";
      },
      policy() {
        const p = P();
        if (!p)
          return S().view = "policies", X.V.policies();
        const d = today(), x = T.pState(p, d), txt = (k, l, h, eg, type2) => inp(`data-pk="${k}"`, l, h, p[k], eg && "For example: " + eg, type2), about = !p.n.trim() || !p.o.trim();
        return `<section class="rk pol"><p class="row"><button data-v="policies">Back to all policies</button></p><h2 class="h2s" id="rt" translate="no">${E(p.n || "New document")}</h2><p style="margin-bottom:18px"><span class="lv ${{ draft: "none", review: "medium", back: "high", late: "high", live: "low" }[x]}">${T.PSTATE[x]}</span> <span class="dim sm">Version ${E(p.v)}</span></p><div id="rn">${todoBox(T.pNeeds(p, S().pp, d), "Up to date")}</div><p id="msg" role="status"></p>
<details class="more" ${about ? "open" : ""}><summary>About this document</summary><div class="two" style="margin-top:14px">${txt("n", "Name", "What people call it.", "Information security policy")}${txt("v", "Version", "Start at 1.0.", "1.0")}${txt("o", "Owner", "Who keeps it current.", "Priya Nair")}${txt("who", "Who should read it?", "Everyone, or a group.", "Everyone")}</div><div class="two" style="margin-top:18px"><label>Group<span class="hint">For sorting your list.</span><select id="pg" ${X.busy ? "disabled" : ""}>${T.PG.map((g) => `<option ${g === p.g ? "selected" : ""}>${g}</option>`).join("")}</select></label>${txt("w", "Also kept at", "If there is a copy somewhere else.", "SharePoint > Policies")}</div></details>
${words(p)}${approve(p, d)}${staff(p, d)}
${["live", "late"].includes(x) ? '<h3>4. When it changes</h3><p class="dim" style="max-width:42em;margin-bottom:14px">Start a new version. You edit the text, your approver sees what is different, and people confirm again. The approved version is kept.</p><button data-pver>Start a new version</button>' : ""}
${p.hist.length ? `<div class="tw" style="margin-top:24px"><table class="lt"><thead><tr><th>Earlier version</th><th>Approved by</th><th>Date</th><th>Confirmed</th></tr></thead><tbody>${p.hist.map((h) => `<tr><td translate="no">${E(h.v)}</td><td translate="no">${E(h.by)}</td><td class="nw">${E(h.on)}</td><td>${E(h.read)}</td></tr>`).join("")}</tbody></table></div>` : ""}
<details class="more" ${p.fl.length && !p.tx.length ? "open" : ""}><summary>Attached files <span class="dim sm">${p.fl.length}</span></summary>${attachBox(p, "pl", X.pi, "A signed copy, or the approval email.")}</details>
<div class="row" style="margin-top:36px"><button class="go" data-v="policies">Done</button><button data-px>Delete</button></div></section>`;
      },
      attest() {
        return "";
      },
      round() {
        return "";
      },
      assets() {
        return "";
      },
      asset() {
        return "";
      },
      cloud() {
        return "";
      }
    }, sub = (on) => `<div class="sub noprint" role="group" aria-label="Asset pages">${[["assets", "Assets"], ["maps", "Data flow maps"], ["pcs", "Computers"], ["ms365", "Microsoft 365"], ["cloud", "AWS check"]].map(([k, t]) => `<button data-v="${k}" aria-pressed="${on === k}">${t}</button>`).join("")}</div>`, tkOf = (g) => g.tk && S().tk.find((k) => k.id === g.tk), modeOf = (t) => F.modeFor(S(), t), src = () => S().view === "ms365" ? "Microsoft 365" : "AWS", mkTask = (g) => {
      const k = { ...T.kEmpty(), n: `${src()}: ${g.t}`.slice(0, 300), x: [g.fx, g.res.slice(0, 40).join(`
`)].filter(Boolean).join(`

`).slice(0, 4e3), u: T.plus(today(), g.s === "critical" ? 0 : 1) || today(), p: ["critical", "high"].includes(g.s) ? "high" : "med", f: src() === "AWS" ? "AWS check" : "Microsoft 365", c: today() };
      if (g.s === "critical") {
        const [y, m, dd] = today().split("-").map(Number);
        k.u = T.day(new Date(y, m - 1, dd + 7));
      }
      S().tk.push(k), g.tk = k.id;
    };
    async function page(kind, want, id, keep) {
      await X.flush();
      const r = await host.askOut(kind, want, JSON.stringify(S()), X.lang);
      return r.ok ? r.value ? (keep(r.value.lk), key = { id, code: r.value.code, kind, want }, stay(), !0) : !1 : (say(why(r)), !1);
    }
    async function press(d, b) {
      const has = (k) => d[k] != null, s = S(), p = P(), day = today();
      if (X.busy && has("ed")) return !0;
      if (has("pmo"))
        return pmode = d.pmo, cmAt = -1, look(), !0;
      if (has("ptpl")) {
        const t = TEMPLATES[p.k], fill = (x) => x.replace(SLOT, (m, k) => (s.f[slotKey(p.k, k)] || "").trim() || (k.toLowerCase() in BLANK ? m : k));
        return p.tx = T.pFrom(t, fill), p.n || (p.n = t.title), pmode = "write", stay(), !0;
      }
      if (has("pblank"))
        return pmode = "write", look(), $(".ed").focus(), !0;
      if (has("pin")) {
        const r2 = await host.policyIn();
        if (!r2.ok)
          return say(why(r2)), !0;
        if (!r2.value) return !0;
        const v = r2.value, had = p.tx.length;
        return p.nt = p.nt.filter((n) => n.who !== "GRC Workbench" || n.ok), v.title && p.n && low(v.title) !== low(p.n) && v.warn.push(`The title in the Word file is “${v.title.slice(0, 200)}”.`), had && (p.was = p.was.length ? p.was : p.tx), p.tx = v.lines, p.n || (p.n = v.title || v.name.replace(/\.\w+$/, "")), p.nt.push(...v.notes.map((n) => ({ q: n.q, t: n.t, who: n.who, on: day, ok: !1 }))), p.nt.push(...(v.marks || []).map((m) => ({ ...m, who: "GRC Workbench", on: day, ok: !1 }))), v.warn && v.warn.length && p.nt.push({ q: v.lines[0].t.slice(0, 300), t: `Check the Word file against this text. ${v.warn.join(" ")}`, who: "GRC Workbench", on: day, ok: !1 }), pbase = p.was.length ? "sent" : "ok", pmode = had || T.pHeld(p) ? "ch" : "write", stay(), say(T.pHeld(p) ? "The Word file is in, but some of it couldn’t come along. Read the comment from GRC Workbench." : had ? "The Word file is in. Here is what it changes." : ""), !0;
      }
      if (has("pword")) {
        await X.flush();
        const r2 = await host.policyWord(p.id, JSON.stringify(s), !!d.pword);
        return say(r2.ok ? r2.value ? d.pword ? "Saved, with the changes marked. Your approver can edit it in Word and send it back." : "Saved." : "" : why(r2)), !0;
      }
      if (has("edf")) {
        const e = $(".ed");
        return e.focus(), d.edf === "ul" ? document.execCommand("insertUnorderedList") : (getSelection().anchorNode?.parentElement?.closest(".ed li") && document.execCommand("insertUnorderedList"), document.execCommand("formatBlock", !1, d.edf)), type({ ptx: "" }, "", e), save(), !0;
      }
      if (has("cma"))
        return cmAt = +d.cma === cmAt ? -1 : +d.cma, look(), $("#cmt")?.focus(), !0;
      if (has("cmo")) {
        const t = $("#cmt").value.trim(), l = p.tx[+d.cmo];
        return t && l && p.nt.push({ q: l.t.slice(0, 300), t, who: X.me.name || s.s.lead || "Reviewer", on: day, ok: !1 }), cmAt = -1, stay(), !0;
      }
      if (has("cmk"))
        return p.nt[d.cmk].ok = !p.nt[d.cmk].ok, stay(), !0;
      if (has("psend") && p.tx.length) {
        if (T.pHeld(p))
          return note(b, "First mark each comment from GRC Workbench as Done. Part of the Word file isn’t in this text."), !0;
        const to = $("#apw").value.trim(), email = $("#ape").value.trim(), msg = $("#apt").value.trim();
        if (!to)
          return note(b, "Choose who should approve it."), !0;
        if (!p.n.trim())
          return note(b, "Name the document first."), !0;
        if (low(to) === low(p.o) && X.armed !== "psend")
          return X.armed = "psend", note(b, "This person also owns the document. An auditor may question that. Press Send for approval again to go ahead."), !0;
        const nm = X.crew.find((u) => low(u.name) === low(to))?.name || to;
        if (p.was = p.tx, D_.ask(p, nm, email, X.me.name || s.s.lead, msg, day), pmode = "ch", inside(nm)) {
          let m = null;
          return email && (m = await post(email, LETTERS.policy({ us: s.s.name || "", p, to: nm, by: X.me.name || s.s.lead, note: msg, inside: !0 }), "", [])), stay(), say(m ? sent(m, nm) : `${nm} will see it in GRC Workbench.`), !0;
        }
        return await page("review", { id: p.id }, "r" + p.id, (k) => {
          p.lk = k;
        }) || stay(), !0;
      }
      if (has("prev"))
        return T.pHeld(p) ? (note(b, "First mark each comment from GRC Workbench as Done. Part of the Word file isn’t in this text."), !0) : (await page("review", { id: p.id }, "r" + p.id, (k) => {
          p.lk = k;
        }), !0);
      if (has("pstaff"))
        return extra = [], await page("ack", { id: p.id }, "a" + p.id, (k) => {
          p.ak = k, p.aks = day;
        }) && say("Page saved. Attach it to the email below."), !0;
      if (has("pme"))
        return p.ack[d.pme] = day, stay(), toast("Thank you. Your confirmation is recorded."), !0;
      if (has("pextra")) {
        const l = extra;
        extra = [];
        for (const n of l)
          s.pp.push(n), p.ack[n] = day;
        return stay(), !0;
      }
      if (has("pgcopy"))
        return await host.copy(key.code), say("Copied."), !0;
      if (has("pgdone"))
        return key = null, look(), !0;
      if (has("pgmail")) {
        const r2 = s.sg.find((x) => x.id === key.want.id), pol = key.kind === "review", e = pol ? p.rv.email : r2.em[key.want.who] || "";
        if (!e)
          return note(b, "Add their email address first, or send the page yourself."), !0;
        const l = pol ? LETTERS.review({ us: s.s.name || "", p, to: p.rv.to, by: X.me.name || s.s.lead, note: p.rv.note }) : LETTERS.attest({ us: s.s.name || "", r: r2, to: key.want.who, n: r2.it.filter((i) => low(i.o) === low(key.want.who)).length, by: X.me.name || s.s.lead }), m = await post(e, l, "", [], !0);
        return note(b, m.ok && m.mine ? "Your email program has the message ready. Attach the page, then press Send there." : sent(m, d.pgmail)), m.ok && !pol && (r2.sent[key.want.who] = day, save()), !0;
      }
      if (has("ain")) {
        const id = d.ain, k = id[0], r2 = k === "s" ? s.sg.find((x2) => "s" + x2.id === id) : null, keys = k === "r" ? [p.lk] : k === "a" ? [p.ak] : Object.values(r2.lk), x = await host.askIn(d.x === "file" ? null : $("#ain").value, keys);
        if (!x.ok)
          return note(b, asWhy(x)), !0;
        if (!x.value) return !0;
        const l = x.value.out;
        if (k === "r") {
          const o = l[0];
          return o.a === "ok" && T.pHeld(p) ? (note(b, "This approval can’t be recorded yet. Mark each comment from GRC Workbench as Done, then add the answer again."), !0) : (p.nt.push(...o.n.map(([q, t]) => ({ q, t, who: o.name, on: o.on || day, ok: !1 }))), D_.decide(p, o.a === "ok", o.name, o.t, day), p.lk = null, key = null, pmode = o.a === "ok" ? "read" : "ch", stay(), say(o.a === "ok" ? `${o.name} approved it.` : `${o.name} asked for changes.`), !0);
        }
        if (k === "a") {
          const n = T.pAck(p, s.pp, l, day);
          return extra = n.extra, stay(), say(`${n.ok} ${n.ok === 1 ? "confirmation" : "confirmations"} added.`), !0;
        }
        let ok = 0, bad = 0;
        for (const o of l) {
          const who = Object.keys(r2.lk).find((n2) => r2.lk[n2].id === o.id), n = ATT.apply(r2, who, o.a, o.name, o.on && o.on <= day ? o.on : day);
          ok += n.ok, bad += n.bad, delete r2.lk[who];
        }
        return key = null, stay(), say(`${ok + bad} ${ok + bad === 1 ? "answer" : "answers"} added.${bad ? ` ${bad} not fully working.` : ""}`), !0;
      }
      if (has("snew")) {
        const r2 = ATT.empty(day);
        r2.by = X.me.name || s.s.lead;
        const df = D_.started(s).filter((m) => F.isDef(m));
        return r2.fw = df.length ? [df.includes(s.mode) ? s.mode : df[0]] : [], r2.fw.length || (r2.fw = D_.started(s).slice(0, 1)), s.sg.push(r2), ri2 = s.sg.length - 1, openO = /* @__PURE__ */ new Set(), go("round"), !0;
      }
      if (has("sgo"))
        return ri2 = +d.sgo, key = null, openO = new Set(X.me.name ? [low(X.me.name)] : []), go("round"), !0;
      const r = s.sg[ri2];
      if (has("sfw")) {
        const i = r.fw.indexOf(d.sfw);
        return i < 0 ? r.fw.push(d.sfw) : r.fw.splice(i, 1), stay(), !0;
      }
      if (has("smake")) {
        r.it = ATT.lines(s, r.fw), r.n || (r.n = `${X.lang === "fr" ? "Attestation du" : "Attestation"} ${day}`);
        const o = ATT.owners(r)[0];
        return o && openO.add(low(o.n)), stay(), !0;
      }
      if (has("own"))
        return openO.has(d.own) ? openO.delete(d.own) : openO.add(d.own), look(), !0;
      if (has("sall")) {
        const n = $("#sall").value.trim();
        if (!n)
          return $("#sall").focus(), !0;
        for (const i of r.it) i.o.trim() || (i.o = n);
        return openO.add(low(n)), stay(), !0;
      }
      if (has("sax")) {
        const i = r.it.find((x) => x.id === d.sax);
        return i.a === d.a ? (i.a = "", i.who = "", i.d = "") : ATT.answer(r, i, d.a, i.x, X.me.name || i.o, day), stay(), i.a && i.a !== "y" && $(`[data-sno="${i.id}"]`)?.focus(), !0;
      }
      if (has("spage")) {
        const n = d.spage;
        return await page("attest", { id: r.id, who: n }, r.id + low(n), (k) => {
          r.lk[n] = k;
        }), !0;
      }
      if (has("stk")) {
        const n = ATT.tasks(s, r, day);
        return stay(), toast(`${n} ${n === 1 ? "task" : "tasks"} added.`), !0;
      }
      if (has("sagree"))
        return b.setAttribute("aria-checked", String(b.getAttribute("aria-checked") !== "true")), !0;
      if (has("ssign")) {
        const w = $("#sgw").value.trim(), t = $("#sgt").value.trim();
        return !w || !t ? (note(b, "Type the name and title."), !0) : $("[data-sagree]").getAttribute("aria-checked") !== "true" ? (note(b, "Tick the box first."), !0) : (ATT.tally(r).left || (r.sig = { who: w, ti: t, d: day, t: ATT.statement(r, s.s.name, r.fw.map((m) => F.MODES[m].name)) }, r.lk = {}, stay(), scrollTo(0, 0), toast("Signed.")), !0);
      }
      if (has("sopen"))
        return press2(b, "sopen", "This removes the signature. Press again") && (r.sig = null, stay()), !0;
      if (has("snext")) {
        const n = { ...ATT.empty(day), fw: [...r.fw], rp: r.rp, em: { ...r.em }, by: X.me.name || s.s.lead, n: `${X.lang === "fr" ? "Attestation du" : "Attestation"} ${day}` };
        n.it = ATT.lines(s, n.fw);
        for (const i of n.it) i.o || (i.o = (r.it.find((x) => x.t === i.t) || { o: "" }).o);
        return s.sg.push(n), ri2 = s.sg.length - 1, openO = /* @__PURE__ */ new Set(), go("round"), !0;
      }
      if (has("sword")) {
        await X.flush();
        const x = await host.attestDoc(r.id, JSON.stringify(s));
        return say(x.ok ? x.value ? "Saved." : "" : why(x)), !0;
      }
      if (has("sdel"))
        return press2(b, "sdel") && (s.sg.splice(ri2, 1), go("attest")), !0;
      if (has("anew"))
        return s.as.push(ASSET.empty()), ai2 = s.as.length - 1, go("asset"), !0;
      if (has("afile")) {
        const x = await host.tables("assets");
        if (!x.ok)
          return say(why(x)), !0;
        if (!x.value) return !0;
        let got = null;
        for (const t of x.value.sheets)
          if (got = ASSET.read(t.rows, (v) => IMPORT.date(v)), got && got.items.length) break;
        if (!got || !got.items.length)
          return say("GRC Workbench couldn’t find the columns. The first row needs titles such as Name, Type, Owner or Serial number."), !0;
        const n = ASSET.merge(s.as, got.items);
        return stay(), say(`${n.add} added.${n.same ? ` ${n.same} already on your list, with blanks filled in.` : ""} Next, say what each one holds.`), !0;
      }
      const a = s.as[ai2];
      if (has("adt")) {
        const i = a.dt.indexOf(d.adt);
        return i < 0 ? a.dt.push(d.adt) : a.dt.splice(i, 1), stay(), !0;
      }
      if (has("asc"))
        return a.sc = a.sc === d.asc ? "" : d.asc, stay(), !0;
      if (has("ay"))
        return a[d.ay] = a[d.ay] === d.a ? "" : d.a, stay(), !0;
      if (has("ast"))
        return a.st = d.ast, a.st === "gone" && !a.gone.on && (a.gone.on = day), stay(), !0;
      if (has("anow"))
        return a.chk = day, stay(), !0;
      if (has("acopy"))
        return s.as.push({ ...JSON.parse(JSON.stringify(a)), id: ASSET.empty().id, sn: "", tag: "", fl: [], n: a.n + " (2)" }), ai2 = s.as.length - 1, go("asset"), !0;
      if (has("adel"))
        return press2(b, "adel") && (await removing(() => s.as.splice(ai2, 1)), go("assets")), !0;
      if (has("wpc")) {
        b.disabled = !0, say("Reading the settings. This can take a moment.");
        const x = await host.pcCheck();
        if (b.disabled = !1, !x.ok)
          return say(why(x)), !0;
        const m = PC.keep(s.pc, x.value, day, X.me.name || "");
        stay();
        const n = PC.bad(m).length;
        return say(n ? `${n} ${n === 1 ? "thing" : "things"} to fix on this computer.` : "Nothing to fix on this computer."), !0;
      }
      if (has("wpcx"))
        return s.pc.splice(+d.wpcx, 1), stay(), !0;
      if (has("wpct")) {
        let n = 0;
        for (const [k, c2] of Object.entries(PC.CK)) {
          const l = s.pc.filter((m) => m.c[k] === "n"), t = `Fix on computers: ${c2[0]}`;
          !l.length || s.tk.some((y) => y.n === t && y.st !== "done") || (s.tk.push({ ...T.kEmpty(), n: t, x: [...[...new Set(l.map((m) => m.os))].map((o) => c2[1][o]), l.map((m) => m.n).join(`
`)].join(`

`).slice(0, 4e3), u: T.plus(day, 1), p: c2[2] === "high" ? "high" : "med", f: "Computer check", c: day }), n++);
        }
        return stay(), toast(`${n} ${n === 1 ? "task" : "tasks"} added.`), !0;
      }
      if (has("wpca")) {
        const n = ASSET.merge(s.as, s.pc.map((m) => ({ ...ASSET.empty(), n: m.n, ty: "pc", sn: m.sn, os: m.v, enc: m.c.enc === "q" ? "" : m.c.enc })));
        for (const m of s.pc) {
          const a2 = s.as.find((y) => m.sn && low(y.sn) === low(m.sn) || low(y.n) === low(m.n));
          a2 && m.c.enc !== "q" && (a2.enc = m.c.enc);
        }
        return stay(), say(`${n.add} added.${n.same ? ` ${n.same} already on your list, with blanks filled in.` : ""} Next, say what each one holds.`), !0;
      }
      if (has("wmsgo")) {
        msb = !0, look();
        const x = await host.msRead({ ...s.ms });
        if (msb = !1, !x.ok)
          return look(), say(x.error === "MS_STOP" ? "" : why(x)), !0;
        const v = x.value;
        return await removing(() => CLOUD.keep(s.cl, v.x, day, v.name, v.file)), last = { on: day, users: v.users, dev: v.dev }, ckind = "m365", s.view === "ms365" ? stay() : (save(), toast("Microsoft 365 was read.")), !0;
      }
      if (has("wmsx"))
        return await host.msStop(), !0;
      if (has("wmsar")) {
        const got = ACC.read(last.users, (y) => y), r2 = ACC.empty(day);
        return r2.n = "Microsoft 365", r2.by = X.me.name || s.s.lead, r2.it = got.it, s.ar.push(r2), X.openReview(s.ar.length - 1), !0;
      }
      if (has("wmsas")) {
        const l = last.dev.slice(1).map((r2) => ({ ...ASSET.empty(), n: r2[0] || r2[3], ty: /ios|android|ipados/i.test(r2[1]) ? "ph" : "pc", sn: r2[3], o: r2[4], os: `${r2[1]} ${r2[2]}`.trim(), enc: r2[5] === "Yes" ? "y" : r2[5] === "No" ? "n" : "" })), n = ASSET.merge(s.as, l);
        for (const y of l) {
          const a2 = s.as.find((z) => y.sn && low(z.sn) === low(y.sn) || low(z.n) === low(y.n));
          a2 && y.enc && (a2.enc = y.enc);
        }
        return stay(), say(`${n.add} added.${n.same ? ` ${n.same} already on your list, with blanks filled in.` : ""} Next, say what each one holds.`), !0;
      }
      if (has("wcry")) {
        await X.flush();
        const x = await host.cryptoDoc(JSON.stringify(s));
        return say(x.ok ? x.value ? "Saved." : "" : why(x)), !0;
      }
      if (has("cin")) {
        const x = await host.cloudIn();
        return x.ok ? (x.value && (await removing(() => CLOUD.keep(s.cl, x.value.x, day, x.value.name, x.value.file)), ckind = x.value.x.k, stay(), say("")), !0) : (say(x.error === "BAD_FILE" ? "GRC Workbench doesn’t recognize this file. Use the CSV from IAM, Security Hub or Prowler." : why(x)), !0);
      }
      if (has("ckk"))
        return ckind = d.ckk, look(), !0;
      const c = cur();
      if (has("ctk1")) {
        const l = d.ctk1 === "hot" ? c.g.filter((g) => ["critical", "high"].includes(g.s) && !tkOf(g)) : [c.g[d.ctk1]];
        return l.forEach(mkTask), stay(), toast(`${l.length} ${l.length === 1 ? "task" : "tasks"} added.`), !0;
      }
      if (has("ctg"))
        return X.openTask(d.ctg), !0;
      if (has("cev")) {
        const n = c.k === "m365" ? "Microsoft 365 check" : `AWS: ${CLOUD.KINDS[c.k]}`, t = [...new Set(c.g.map((g) => g.c).concat(c.k === "cred" ? ["mfa", "user"] : []).flatMap((y) => CLOUD.links(F, s, y).map((z) => z.id)))], e = s.ev.find((y) => y.n === n);
        return e ? (e.fl = [...c.fl], e.d = c.on, e.t = [.../* @__PURE__ */ new Set([...e.t, ...t])]) : s.ev.push({ id: ASSET.empty().id, r: 3, n, w: "", d: c.on, fl: [...c.fl], q: "", t }), stay(), say(`Kept under Evidence${t.length ? `, and linked to ${t.length} ${t.length === 1 ? "requirement" : "requirements"}. Unlink any that don’t fit` : ""}.`), !0;
      }
      return has("cdel") ? (press2(b, "cdel", "Press again to remove") && (await removing(() => s.cl.splice(s.cl.indexOf(c), 1)), stay()), !0) : !1;
    }
    function type(q, v, el) {
      const s = S(), d = today();
      if (q.wms) {
        const was = M365.ready(s.ms);
        if (s.ms[q.wms] = v.trim(), M365.ready(s.ms) !== was && !was) {
          const y = document.activeElement, k = y && y.dataset.wms;
          look(), k && $(`[data-wms="${k}"]`)?.focus();
        }
        return !0;
      }
      if (q.ptx != null) {
        const p = P();
        return T.pFree(p) && (p.tx = readEd(el), $("#rn").innerHTML = todoBox(T.pNeeds(p, s.pp, d), "Up to date")), !0;
      }
      if (q.sgk) {
        const r = s.sg[ri2];
        return r[q.sgk] = v, q.sgk === "n" && ($("#rt").textContent = v || "New attestation"), $("#rn").innerHTML = todoBox(ATT.needs(r, d), "Signed and complete"), !0;
      }
      if (q.sno) {
        const r = s.sg[ri2], i = r.it.find((x) => x.id === q.sno);
        return i.x = v, $("#rn").innerHTML = todoBox(ATT.needs(r, d), "Signed and complete"), !0;
      }
      if (q.sem)
        return s.sg[ri2].em[q.sem] = v.trim(), !0;
      if (q.ak || q.ag) {
        const a = s.as[ai2];
        return q.ak ? a[q.ak] = v : a.gone[q.ag] = v, q.ak === "n" && ($("#rt").textContent = v || "New asset"), $("#rn").innerHTML = todoBox(ASSET.needs(a, d, D_.defence(s) || a.dt.includes("def")).map((x) => x[1]), "Up to date"), !0;
      }
      return !1;
    }
    function pick(e) {
      const q = e.target.dataset, s = S();
      if (e.target.id === "pbase")
        return pbase = e.target.value, look(), !0;
      if (X.busy) return !1;
      if (q.wmsg != null)
        return s.ms.g = e.target.value, stay(), !0;
      if (q.srp != null)
        return s.sg[ri2].rp = +e.target.value, stay(), !0;
      if (q.sow) {
        const n = e.target.value.trim(), i = s.sg[ri2].it.find((x) => x.id === q.sow);
        return n && (i.o = n, stay()), !0;
      }
      return q.aty != null ? (s.as[ai2].ty = e.target.value, stay(), !0) : q.sno ? (stay(), !0) : !1;
    }
    return document.execCommand("defaultParagraphSeparator", !1, "p"), document.addEventListener("paste", (e) => {
      if (!e.target.closest?.(".ed")) return;
      e.preventDefault();
      const t = e.clipboardData.getData("text/plain"), l = RL.fromText(t);
      l.length > 1 ? document.execCommand("insertHTML", !1, block(l)) : document.execCommand("insertText", !1, t.replace(/\s+/g, " "));
    }), document.addEventListener("drop", (e) => {
      e.target.closest?.(".ed") && e.preventDefault();
    }, !0), document.addEventListener("pointerdown", (e) => {
      e.target.closest?.("[data-edf]") && e.preventDefault();
    }, !0), { VIEWS, press, type, pick, at: (k, i) => {
      k === "round" && (ri2 = i, key = null, openO = new Set(X.me.name ? [low(X.me.name)] : [])), k === "asset" && (ai2 = i);
    }, fresh: () => {
      pmode = "", pbase = "ok", cmAt = -1, key = null, extra = [];
    }, sub, PARENT: { round: "attest", asset: "assets", cloud: "assets" } };
  };
})(this), (function(root) {
  root.DESK = (X) => {
    const { $, E, T, F, D_, host, today, stay, look, go, say, note, why, save, press2, todoBox, attachBox, fbar, table, hits, folk, toast, proveBox, post, sent, removing } = X, P5 = root.PACKS5;
    let ii = 0, vi2 = 0, mi = 0, fam = "", openM = /* @__PURE__ */ new Set(), key = null, sel = null, link = !1;
    const S = () => X.S, fr = () => X.lang === "fr", low = (x) => String(x || "").trim().toLowerCase(), inside = (n) => X.crew.some((u) => low(u.name) === low(n)), used = () => D_.started(S()), me = () => X.me.name || S().s.lead || "", seg = (attr, cur, l, dis) => `<div class="seg" role="group">${l.map(([k, t]) => `<button data-ed ${attr}="${k}" aria-pressed="${cur === k}" ${dis ? "disabled" : ""}>${t}</button>`).join("")}</div>`, inp = (attr, l, h, v, ph, type2, more = "") => `<label>${l}<span class="hint">${h}</span><input ${attr} ${type2 ? `type="${type2}"` : ""} maxlength="300" value="${E(v)}" ${ph ? `placeholder="${E(ph)}"` : ""} ${more}></label>`, area = (attr, l, h, v, ph, rows = 3) => `<label class="ar1">${l}<span class="hint">${h}</span><textarea ${attr} rows="${rows}" maxlength="4000" ${ph ? `placeholder="${E(ph)}"` : ""}>${E(v)}</textarea></label>`, tiles = (l) => `<div class="tiles t4">${l.map(([n, t, c]) => `<div class="tl2 ${n && c ? c : ""}"><b>${n}</b><span>${t}</span></div>`).join("")}</div>`, own = () => `<datalist id="own">${folk().map((x) => `<option value="${E(x)}">`).join("")}</datalist>`, top = (back, bl, title, blank, lv, ll, more = "") => `<p class="row"><button data-v="${back}">${bl}</button></p><h2 class="h2s" id="rt" ${title ? 'translate="no"' : ""}>${E(title || blank)}</h2><p style="margin-bottom:18px"><span class="lv ${lv}">${ll}</span>${more}</p>`, addTask = (n, x, f, p, u, o) => {
      const k = { ...T.kEmpty(), n: n.slice(0, 300), x: x.slice(0, 4e3), f, p, u, o: o || "", c: today() };
      return S().tk.push(k), k;
    }, week = (n = 7) => {
      const [y, m, d] = today().split("-").map(Number);
      return T.day(new Date(y, m - 1, d + n));
    }, span = (ms) => {
      const t = INC.span(ms);
      return fr() ? t.replace(/days?/, (x) => x === "day" ? "jour" : "jours") : t;
    }, cdText = (ms) => ms < 0 ? fr() ? `${span(ms)} de retard` : `${span(ms)} late` : fr() ? `${span(ms)} restantes`.replace(/^(\d+ jours) restantes$/, "$1 restants") : `${span(ms)} left`, heatOf = (ms) => ms < 12 * INC.H ? "high" : ms < 48 * INC.H ? "medium" : "none", nice = (d) => {
      const s = INC.stamp(d);
      return `${s.slice(0, 10)}, ${s.slice(11)}`;
    };
    setInterval(() => {
      document.querySelectorAll("[data-zcd]").forEach((e) => {
        const ms = +e.dataset.zcd - Date.now();
        e.textContent = cdText(ms);
        const b = e.closest("[data-heat]");
        b && (b.dataset.heat = heatOf(ms));
      });
    }, 2e4);
    const count = (due) => `<span data-zcd="${+due}" translate="no">${cdText(+due - Date.now())}</span>`, passBox = (id, to) => key && key.id === id ? `<div class="box pcb"><h3>Give them this passcode</h3><p class="code1" translate="no">${key.code}</p><p class="dim">Tell them by phone or text, never in the same email as the page. It is shown only now and is not kept.</p><p class="row" style="margin-top:16px"><button class="go" data-zmail="${E(to)}">Write the email</button><button data-zcopy>Copy the passcode</button><button data-zdone>Done</button></p></div>` : "", asWhy = (r) => r.error === "OTHER_REPLY" ? "This answer belongs to another page or an older version." : r.error === "BAD_REPLY" ? "This answer is damaged or incomplete. Ask them to send it again." : why(r), mode2 = () => L2.is2(S().mode) ? S().mode : "us2", hasUs = (m) => F.MODES[m].programs.includes("us2"), hasCa = (m) => F.MODES[m].programs.includes("ca2"), carry = () => L2.canCarry(S()) ? '<div class="kg"><p><b>You already worked on Level 1.</b> <span class="dim">Bring its owners, dates and evidence here. You still answer each question, because Level 2 asks for more.</span></p><button data-ed data-zcarry>Bring them over</button></div>' : "", meter = (v, max, mark2) => `<div class="mtr" role="img" aria-label="${v} of ${max}"><i style="width:${Math.max(0, v) / max * 100}%"></i>${mark2 ? `<s style="inset-inline-start:${mark2 / max * 100}%"></s>` : ""}</div>`, doms = (rows, us) => {
      const m = /* @__PURE__ */ new Map();
      for (const x of rows) {
        const k = x.t.group, g = m.get(k) || { n: 0, met: 0, off: 0 };
        g.n++, g.met += x.met, g.off += x.off || 0, m.set(k, g);
      }
      return `<div class="tw"><table class="lt num3"><thead><tr><th>Family</th><th>Met</th>${us ? "<th>Points lost</th>" : ""}<th></th></tr></thead><tbody>${[...m].map(([k, g]) => `<tr><td>${k}</td><td>${g.met} of ${g.n}</td>${us ? `<td>${g.off}</td>` : ""}<td><span class="pb"><i style="width:${g.met / g.n * 100}%"></i></span></td></tr>`).join("")}</tbody></table></div>`;
    }, partsOf = (p) => p.parts.map(([, l, done, w]) => `<div data-ok="${done}"><i aria-hidden="true">${done ? "✓" : ""}</i><span><b>${l}</b>${done ? "" : `<br><span class="dim sm">${w}</span>`}</span></div>`).join(""), rule = (x, D, now) => {
      const k = x.r.id, ms = x.due && x.due - now, late = x.sent && x.due && x.sent > x.due;
      return `<div class="rul" data-heat="${x.sent ? "low" : x.due ? heatOf(ms) : "medium"}"><div class="rh"><div><h4>${x.r.n}</h4><p class="dim sm">${x.r.x}</p></div><div class="rt1">${x.sent ? `<b>${late ? "Told late" : "Told"}</b><span class="dim sm">${nice(x.sent)}</span>` : x.due ? `<b>${count(x.due)}</b><span class="dim sm">${nice(x.due)}</span>` : "<b>As soon as you can</b>"}</div></div><p class="sm" style="margin-top:10px">${x.r.how}</p>${x.r.keep ? `<p class="sm dim" style="margin-top:6px">${x.r.keep}</p>` : ""}<p class="dim sm" style="margin-top:6px"><span>Source</span>: <span>${x.r.src}</span></p>
${x.r.set && !x.sent ? `<label class="inl" style="margin-top:12px"><span>Hours your agreement gives</span><input type="number" min="1" max="8760" data-zhr="${k}" value="${x.o.h || x.r.set}" ${D}></label>` : ""}<p class="row" style="margin-top:14px">${x.sent ? `<label class="inl"><span>Report number</span><input data-zref="${k}" value="${E(x.o.ref || "")}" maxlength="200" ${D}></label><button data-ed data-zundo="${k}" ${D}>Not told yet</button>` : `<button class="go" data-ed data-ztold="${k}" ${D}>Mark as told now</button><button data-ed data-zno="${k}" ${D}>Doesn’t apply</button>`}</p></div>`;
    }, okText = (i) => `<b translate="no">${E(i.p || i.ac)}</b> <span>${i.v === "r" ? "Remove" : "Change"}</span>${i.x ? `: <span translate="no">${E(i.x)}</span>` : ""}`, nextOf = (r, now) => {
      const f = r.st === "done" ? null : INC.first(r, used(), now);
      return f ? `<div class="first" data-heat="${heatOf(f.due - now)}"><span class="dim">Next deadline</span><b>${count(f.due)}</b><span>${f.r.n}</span></div>` : "";
    }, noticed = (f) => f.length ? `<h3>What GRC Workbench noticed</h3><div class="ups">${f.slice(0, 40).map(([l, t, k, id]) => `<div class="up1"><span class="lv ${l === "low" ? "none" : l}">${{ high: "High", medium: "Medium", low: "Small" }[l]}</span><button class="link" data-zpick="${k}:${id}">${E(t)}</button></div>`).join("")}</div>${f.some((x) => x[0] !== "low") ? '<p class="row" style="margin-top:14px"><button data-ed data-zmtk>Make tasks for the problems</button></p>' : ""}` : "", VIEWS = {
      score() {
        return "";
      },
      // The system security plan
      ssp() {
        return "";
      },
      // ---------- Incidents
      incidents() {
        const s = S(), l = s.ic.map((r, i) => ({ r, i })).reverse(), real = l.filter((x) => !x.r.dr), op = real.filter((x) => x.r.st !== "done"), U = used(), now = /* @__PURE__ */ new Date(), due = op.flatMap((x) => INC.todo(x.r, U)), late = due.filter((x) => x.due && x.due < now).length, card = ({ r, i }) => {
          const f = INC.first(r, U, now), n = INC.todo(r, U).length;
          return `<button class="gc" data-zinc="${i}"><span class="row"><span class="lv ${INC.LOOK[r.st]}">${INC.ST[r.st]}</span>${r.dr ? '<span class="lv na">Practice</span>' : r.sv ? `<span class="dim sm">${INC.SEV[r.sv]}</span>` : ""}</span><b translate="no">${E(r.n || "New incident")}</b>${f && r.st !== "done" ? `<span class="sm cd1" data-heat="${heatOf(f.due - now)}">${count(f.due)}</span>` : `<span class="dim sm">${r.st === "done" ? `Closed ${r.end.slice(0, 10)}` : n ? n === 1 ? "1 still to tell" : `${n} still to tell` : "Nobody left to tell"}</span>`}</button>`;
        };
        return `<section class="wide"><h2>Incidents</h2><p class="lead">When something goes wrong, open this first. It shows what to do, who to tell and how much time is left.</p><p class="row" style="margin-top:24px"><button class="go" data-ed data-znew>Report an incident</button>${real.length ? '<button data-tout="incidents|xlsx">Save the list as Excel</button>' : ""}</p><p id="msg" role="status"></p>
${real.length ? tiles([[op.length, "open", ""], [due.length, "still to tell", "medium"], [late, "past the deadline", "high"], [real.length, "in total", ""]]) : ""}${l.length ? `<div class="cg">${l.map(card).join("")}</div>` : ""}
<div class="hd"><h3>Practise</h3></div><p class="dim" style="max-width:42em;margin-bottom:16px">Sit down together for an hour. GRC Workbench tells the story and asks the questions. Nothing here counts as a real incident.</p><div class="cg">${INC.DRILL.map((d, i) => `<button class="gc" data-ed data-zdrill="${i}"><b>${d.n}</b><span class="dim sm">${INC.TY[d.ty]}</span></button>`).join("")}</div>
<details class="more"><summary>The deadlines GRC Workbench knows</summary><div class="tw" style="margin-top:14px"><table class="lt"><thead><tr><th>Who</th><th>Deadline</th><th>Source</th></tr></thead><tbody>${INC.RULES.map((r) => `<tr><td><b>${r.n}</b></td><td>${r.x}</td><td class="dim">${r.src}</td></tr>`).join("")}</tbody></table></div><p class="dim sm" style="margin-top:12px">Read from official sources in December 2026. This isn’t legal advice, and it isn’t every law. Your contract, insurance and local law can ask for more.</p></details>${proveBox("Incident records", "Incidents", ["b0601", "b0602", "n_im", "n_rs", "i_incident", "h_incident", "s_ops", "c_watch", "t_respond", "m_breach", "k_breach", "p_breach", "q_incident", "g_breach"].filter((x) => F.ALL.some((t) => t.id === x && F.inUse(s, t))), "Link this page to the requirements that ask how you handle incidents.")}</section>`;
      },
      incident() {
        const s = S(), r = s.ic[ii];
        if (!r)
          return s.view = "incidents", VIEWS.incidents();
        const U = used(), now = /* @__PURE__ */ new Date(), l = INC.rules(r, U), on = l.filter((x) => x.on), off = l.filter((x) => !x.on), fl = r.f, done = new Set(r.ck), shut = r.st === "done", D = shut ? "disabled" : "";
        return `<section class="rk inc">${top("incidents", "Back to incidents", r.n, r.dr ? "New practice" : "New incident", INC.LOOK[r.st], INC.ST[r.st], r.dr ? ' <span class="lv na">Practice</span>' : r.no ? ` <span class="dim sm" translate="no">IN-${r.no}</span>` : "")}<div id="rn">${todoBox(INC.needs(r, U, now), shut ? "Closed" : "Nothing is waiting")}</div><p id="msg" role="status"></p>
<div id="znx">${nextOf(r, now)}</div>
${r.dr ? `<div class="box"><h3>The story</h3><p style="margin-top:8px">${E(r.x)}</p></div><h3>Talk about it</h3><div class="ask1">${r.ask.map((q, i) => `<label><span>${E(q.q)}</span><textarea rows="2" data-zask="${i}" maxlength="2000" placeholder="What did you decide?" ${D}>${E(q.a)}</textarea></label>`).join("")}</div>` : ""}
<h3>1. What happened</h3><div class="g3">${inp('data-zi="n"', "Name", "Short and plain.", r.n, "For example: Stolen laptop", "", D)}<label>Kind<span class="hint">The closest one.</span><select data-zsel="ty" ${X.busy || shut ? "disabled" : ""}><option value="">Choose</option>${Object.entries(INC.TY).map(([k, t]) => `<option value="${k}" ${k === r.ty ? "selected" : ""}>${t}</option>`).join("")}</select></label>${inp('data-zi="f"', "When did you find out?", "Most deadlines start here.", fl, "", "datetime-local", `${D} max="${INC.stamp(now)}"`)}</div><div class="g3" style="margin-top:18px">${inp('data-zi="by"', "Found by", "Who noticed it?", r.by, "For example: Dana Roy", "", D)}${inp('data-zi="ld"', "Lead", "One person decides.", r.ld, "For example: Priya Nair", "", `list="own" ${D}`)}${inp('data-zi="c"', "People affected", "Your best count. 0 if none.", String(r.c), "", "number", `min="0" ${D}`)}</div>${own()}
<h4 class="lb1">What information was involved?</h4><div class="ticks">${Object.entries(INC.HIT).map(([k, t]) => `<button data-ed data-zhit="${k}" aria-pressed="${r.hit.includes(k)}" ${D}>${t}</button>`).join("")}</div>
<h4 class="lb1">How serious is it?</h4>${seg("data-zsv", r.sv, Object.entries(INC.SEV), shut)}
${r.dr ? "" : area('data-zi="x"', "What do you know so far?", "Facts, not guesses. Leave out names and protected details.", r.x, "For example: A laptop was taken from a car on Main Street between 6 and 7 p.m.")}
${s.as.length && !r.dr ? `<label style="margin-top:18px">Assets involved<span class="hint">From your asset list.</span><select data-zas ${X.busy || shut ? "disabled" : ""}><option value="">Add one</option>${s.as.filter((a) => ASSET.live(a) && !r.as.includes(a.id)).map((a) => `<option value="${a.id}">${E(a.n || "Asset")}</option>`).join("")}</select></label>${r.as.length ? `<div class="chipr" style="margin-top:12px">${r.as.map((id) => s.as.find((a) => a.id === id)).filter(Boolean).map((a) => `<button data-ed data-zasx="${a.id}" ${D} aria-label="Remove ${E(a.n)}"><b translate="no">${E(a.n)}</b><span>×</span></button>`).join("")}</div>` : ""}` : ""}
<h3>2. Who has to know</h3><p class="dim" style="max-width:42em">${r.hit.length ? "GRC Workbench suggests these from the information involved and the frameworks you use. You decide. Check your contracts too." : "Choose the information involved above, and GRC Workbench suggests who to tell."}</p><div class="ruls">${on.map((x) => rule(x, D, now)).join("")}</div>${off.length ? `<details class="more"><summary>Others to think about <span class="dim sm">${off.length}</span></summary><div class="ruls2">${off.map((x) => `<div class="q3"><div><h4>${x.r.n}</h4><p class="dim sm">${x.r.x}</p></div><button data-ed data-zyes="${x.r.id}" ${D}>It applies</button></div>`).join("")}</div></details>` : ""}
<h3>3. What to do</h3><div class="stp">${INC.STEPS.map(([t, k], i) => `<div><h4>${t}</h4>${k.map((x, j) => `<button class="tk1" role="checkbox" data-ed data-zck="${i}:${j}" aria-checked="${done.has(`${i}:${j}`)}" ${D}><i aria-hidden="true"></i><span>${x}</span></button>`).join("")}</div>`).join("")}</div>
<h3>4. The log</h3><p class="dim" style="margin-bottom:14px">Write down what you did and when. You will be asked later.</p>${shut ? "" : '<div class="row logi"><input id="zlog" maxlength="1000" placeholder="For example: Called the insurance company" aria-label="What happened"><button data-ed data-zlog>Add</button></div>'}<ol class="lgl">${[...r.lg].reverse().map((x) => `<li><span class="dim sm nw">${x.t.replace("T", ", ")}</span><span>${E(x.x)}</span><span class="dim sm" translate="no">${E(x.who)}</span></li>`).join("")}</ol>
<h3>5. Afterward</h3><div class="two">${area('data-zi="cs"', "What caused it?", "The real reason, not a person’s name.", r.cs, "For example: Laptops could leave without encryption")}${area('data-zi="fx"', "What will you change?", "One idea on each line.", r.fx, "For example: Turn on encryption for every laptop")}</div>${shut ? "" : '<p class="row" style="margin-top:14px"><button data-ed data-zfix>Make a task for each line</button></p>'}
${attachBox(r, "ic", ii, "Screenshots, letters and reports you sent.")}
<div class="row" style="margin-top:30px">${shut ? '<button data-ed data-zst="open">Open it again</button>' : `${r.st === "open" ? '<button data-ed data-zst="held">It is contained</button>' : ""}<button class="go" data-ed data-zst="done">Close it</button>`}<button data-zsave="inc">Save as Word</button><button data-ed data-zdel>Delete</button></div></section>`;
      },
      // ---------- Access reviews
      reviews() {
        const s = S(), d = today(), l = s.ar.map((r, i) => ({ r, i, st: ACC.state(r, d), z: ACC.tally(r) })).reverse();
        return `<section class="wide"><h2>Access reviews</h2><p class="lead">Managers say who still needs access. You remove the rest, and keep the proof.</p><p class="row" style="margin-top:24px"><button class="go" data-ed data-zrnew>Start a review</button>${l.length ? '<button data-tout="access|xlsx">Save all as Excel</button>' : ""}</p><p id="msg" role="status"></p>
${l.length ? `<div class="cg">${l.map(({ r, i, st, z }) => `<button class="gc" data-zrgo="${i}"><span class="lv ${ACC.LOOK[st]}">${ACC.STATE[st]}</span><b translate="no">${E(r.n || "New review")}</b><span class="dim sm">${z.all ? `${z.all - z.left} of ${z.all} answered` : "Add the accounts"}</span>${z.all ? `<span class="pb"><i style="width:${(z.all - z.left) / z.all * 100}%"></i></span>` : ""}</button>`).join("")}</div>` : ""}
<div class="hd"><h3>How it works</h3></div><ol class="steps"><li><b>Bring in the accounts</b><span class="dim">Save the user list from Microsoft 365, Google, AWS or your health record system, and open it here.</span></li><li><b>Managers answer</b><span class="dim">Keep, change or remove. In GRC Workbench, or on a locked page you send them.</span></li><li><b>Take the access away</b><span class="dim">Each change becomes a task. The review closes only when they are all done.</span></li></ol>
${proveBox("Access reviews", "Access reviews", ["access", "accounts", "b0101", "b0105", "n_aa", "i_access", "h_people", "h_tech", "s_access", "c_access", "t_safe", "m_protect", "k_protect"].filter((x) => F.ALL.some((t) => t.id === x && F.inUse(s, t))), "Link these reviews to the requirements that ask who has access.")}</section>`;
      },
      review() {
        const s = S(), r = s.ar[vi2];
        if (!r)
          return s.view = "reviews", VIEWS.reviews();
        const d = today(), st = ACC.state(r, d), z = ACC.tally(r), done = !!r.sig, act = r.it.filter(ACC.act), none = r.it.filter((i) => !i.mg.trim()).length, about = `<div class="g3">${inp('data-zr="n"', "System", "What the accounts are for.", r.n, "For example: Microsoft 365", "", done ? "disabled" : "")}${inp('data-zr="u"', "Answers due by", "Managers see this date.", r.u, "", "date", done ? "disabled" : "")}<label>Repeat<span class="hint">GRC Workbench reminds you.</span><select data-zsel="rp" ${X.busy ? "disabled" : ""}>${Object.entries(ACC.EVERY).map(([k, l]) => `<option value="${k}" ${+k === r.rp ? "selected" : ""}>${l}</option>`).join("")}</select></label></div>`, head = `<section class="rk">${top("reviews", "Back to access reviews", r.n, "New review", ACC.LOOK[st], ACC.STATE[st])}<div id="rn">${todoBox(ACC.needs(r, d), "Finished")}</div><p id="msg" role="status"></p>`, addBox = `<details class="more" ${z.all ? "" : "open"}><summary>Add accounts</summary><p class="row" style="margin:14px 0"><button class="${z.all ? "" : "go"}" data-ed data-zrfile>Open a user list</button><span class="dim sm">Excel or CSV. GRC Workbench finds the columns and leaves out accounts that are already off.</span></p><div class="row adl"><input id="zap" placeholder="Name" aria-label="Name" list="own"><input id="zar" placeholder="Access" aria-label="Access"><input id="zam" placeholder="Manager" aria-label="Manager" list="own"><button data-ed data-zradd>Add</button></div></details>`;
        if (!z.all) return `${head}<h3>1. What are you reviewing?</h3>${about}<h3>2. Who has access?</h3>${addBox.replace('<details class="more" open><summary>Add accounts</summary>', "<div>").replace("</details>", "</div>")}${own()}<p class="row" style="margin-top:26px"><button data-ed data-zrdel>Delete</button></p></section>`;
        const card = (g) => {
          const k = low(g.n), left = g.it.filter(ACC.open).length, opn = openM.has(k), inn = g.n && inside(g.n), can = !done && g.n && (!inn || low(X.me.name) === k), order = [...g.it].sort((a, b) => ACC.flags(b, s.pp, d).length - ACC.flags(a, s.pp, d).length);
          return `<div class="own"><button class="ownh" data-zown="${E(k)}" aria-expanded="${opn}"><span class="av2">${E((g.n || "?").split(/\s+/).map((x) => x[0]).slice(0, 2).join("").toUpperCase())}</span><b ${g.n ? 'translate="no"' : ""}>${E(g.n || "No manager yet")}</b><span class="dim sm">${g.it.length - left} of ${g.it.length} answered</span><span class="pb"><i style="width:${(g.it.length - left) / g.it.length * 100}%"></i></span></button>${opn ? `<div class="ownb">${g.n && !done ? inn ? low(X.me.name) === k ? "" : `<p class="dim sm">${E(g.n)} sees this in GRC Workbench when they sign in. Only they can answer.</p>` : `${passBox(r.id + k, g.n)}${left ? `<div class="kg"><p><b>They don’t have a login?</b> <span class="dim">Send them a page to answer in their browser.</span></p><span class="row"><input type="email" data-zem="${E(g.n)}" value="${E(r.em[g.n] || "")}" placeholder="Their email" aria-label="Their email"><button class="go" data-ed data-zpage="${E(g.n)}">${r.lk[g.n] ? "Make a new page" : "Make their page"}</button></span></div>` : ""}` : ""}
${order.slice(0, 300).map((i) => {
            const fl = ACC.flags(i, s.pp, d);
            return `<div class="ac1"><div class="ac2"><b translate="no">${E(i.p || i.ac)}</b><span class="dim sm" translate="no">${E([i.p ? i.ac : "", i.ro].filter(Boolean).join(", "))}</span>${fl.length || i.la ? `<span class="fl1">${fl.map((x) => `<span class="bdg soon1">${x}</span>`).join("")}${i.la ? `<span class="dim sm">Last used ${i.la}</span>` : ""}</span>` : ""}</div>${done ? `<span class="lv ${{ k: "low", c: "medium", r: "high" }[i.v]}">${ACC.ANS[i.v][0]}</span>` : g.n ? seg(`data-zan="${i.id}" data-a2`, i.v, Object.entries(ACC.ANS).map(([a, x]) => [a, x[0]]), !can) : `<input class="sown" data-zmg="${i.id}" list="own" placeholder="Manager" aria-label="Manager">`}${ACC.act(i) ? done ? i.x ? `<p class="dim sm wd" translate="no">${E(i.x)}</p>` : "" : `<input class="wd" data-zwhy="${i.id}" value="${E(i.x)}" maxlength="1000" placeholder="${i.v === "c" ? "What should change?" : "Why? You can leave this empty."}" aria-label="Explanation" ${can ? "" : "disabled"}>` : ""}</div>`;
          }).join("")}</div>` : ""}</div>`;
        }, pages = Object.keys(r.lk).length && !done;
        return `${head}${tiles([[z.k, "keep", "low"], [z.c, "change", "medium"], [z.r, "remove", "high"], [z.left, "no answer yet", ""]])}<details class="more"><summary>System, date and repeat</summary><div style="margin-top:14px">${about}</div></details>${done ? "" : addBox}
<h3>${done ? "Answers" : "1. Managers answer"}</h3>${none && !done ? `<div class="kg"><p><b>${none} without a manager.</b> <span class="dim">Give them all to one person, or choose one by one below.</span></p><span class="row"><input id="zall" list="own" placeholder="Name" aria-label="Name"><button data-ed data-zall>Give to them</button></span></div>` : ""}${own()}<div class="owns">${ACC.managers(r).map(card).join("")}</div>${pages ? '<div class="box"><h3>Add the answers</h3><p class="dim sm" style="margin:6px 0 14px">Paste the text they sent back, from ATTESDA1 to END. You can paste many at once.</p><textarea id="zain" rows="2" aria-label="Paste the answer"></textarea><p class="row" style="margin-top:12px"><button data-ed data-zain="paste">Add</button><button data-ed data-zain="file">Open answer files</button></p></div>' : ""}
<h3>${done ? "What was changed" : "2. Carry out the changes"}</h3>${act.length ? `<div class="stp one">${act.map((i) => `<button class="tk1" role="checkbox" data-ed data-zok="${i.id}" aria-checked="${!!i.ok}" ${done || i.v === "c" && !i.x.trim() ? "disabled" : ""}><i aria-hidden="true"></i><span>${okText(i)}</span>${i.ok ? `<span class="dim sm">Done ${i.ok}</span>` : ""}</button>`).join("")}</div>${done ? "" : '<p class="row" style="margin-top:14px"><button data-ed data-zrtk>Make tasks for these</button></p>'}` : `<p class="dim">${z.left ? "Changes appear here as managers answer." : "Nothing to change."}</p>`}
<h3>${done ? "Finished" : "3. Finish"}</h3>${done ? `<div class="box sgn"><p class="sg1" translate="no" style="margin:0">${E(r.sig.who)}</p><p class="dim">${r.sig.d}</p></div>` : `<div class="box"><p class="dim">${z.left ? "This opens when every account has an answer." : z.act ? "This opens when every change is done." : "Everyone answered, and the changes are done."}</p>${z.left || z.act ? "" : `<div class="two" style="margin-top:18px"><label>Your name<input id="zsw" maxlength="200" value="${E(X.me.name || "")}" ${X.me.name ? "readonly" : ""} placeholder="For example: Priya Nair"></label></div><p class="row" style="margin-top:18px"><button class="go" data-ed data-zsign>Finish the review</button></p>`}</div>`}
<div class="row" style="margin-top:32px">${done && !ACC.later(s, r) ? `<button class="go" data-ed data-zrnext>${r.rp ? `Start the next one, due ${ACC.next(r)}` : "Start another one"}</button>` : ""}<button data-zsave="acc">Save as Word</button>${done ? "<button data-ed data-zropen>Open it again</button>" : ""}<button data-ed data-zrdel>Delete</button></div></section>`;
      },
      // ---------- Data flow maps
      maps() {
        return "";
      },
      map() {
        return "";
      }
    }, sub = X.sub, COLS = { y: "#1d7a52", n: "#c0262d", q: "#f2c14e", p: "#6b717a" }, GLY = { y: "M-4 -1h8v6h-8ZM-2.500 -1v-2a2.500 2.500 0 0 1 5 0v2", n: "M-3.500 -3.500l7 7M3.500 -3.500l-7 7", q: "M-2.200 -2.200a2.300 2.300 0 1 1 3.300 2.100q-1.100 .6 -1.100 1.700M0 4.400v.1", p: "M-3.500 -4.500h5l2 2v7h-7Z" }, kindOf = (e) => e.w === "Paper or courier" ? "p" : e.enc || "q", mark = (k) => `<circle r="11" fill="${COLS[k]}"/><path d="${GLY[k]}" fill="none" stroke="${k === "q" ? "#141414" : "#fff"}" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round"/>`, wrap = (t, n = 19) => {
      const o = [""];
      for (const w of String(t).split(/\s+/))
        o[o.length - 1] && (o[o.length - 1] + " " + w).length > n ? o.push(w) : o[o.length - 1] = (o[o.length - 1] + " " + w).trim();
      const l = o.slice(0, 2).map((x) => x.length > n + 2 ? x.slice(0, n + 1) + "…" : x);
      return o.length > 2 && (l[1] = l[1].slice(0, n - 1) + "…"), l;
    }, tr = (t) => fr() && FRENCH.french(t) || t;
    function parts(m) {
      const [w, h] = FLOW.size(m), rt = FLOW.routes(m);
      return { w, h, cols: FLOW.COL.map((c, i) => [i * (FLOW.W + FLOW.GX), tr(c)]), boxes: m.nd.map((n) => ({ n, x: FLOW.box(n)[0], y: FLOW.box(n)[1], t: wrap(n.n || tr("Unnamed")), k: tr(FLOW.TY[n.ty]) + (n.ct ? `, ${n.ct}` : "") })), lines: m.ed.map((e) => ({ e, p: rt.get(e.id), k: kindOf(e) })) };
    }
    function draw(m, s) {
      const g = parts(m);
      return m.nd.length ? `<svg viewBox="-2 0 ${g.w + 4} ${g.h}" role="group" aria-label="Data flow map" translate="no">${g.cols.map(([x, t]) => `<text class="fc" x="${x}" y="14">${E(t)}</text>`).join("")}${g.lines.map(({ e, p }) => `<path class="fe ${sel && sel[1] === e.id ? "on" : ""}" d="${p.d}"/><path class="fa ${sel && sel[1] === e.id ? "on" : ""}" d="M${p.end[0]} ${p.end[1]}l${-9 * p.end[2]} -5v10Z"/><path class="fp ${sel && sel[1] === e.id ? "on" : ""}" pathLength="100" d="${p.d}"/>`).join("")}
${g.boxes.map(({ n, x, y, t, k }) => `<g class="fnb ${sel && sel[1] === n.id ? "on" : ""}" data-zpick="n:${n.id}" tabindex="0" role="button" aria-label="${E(n.n || "Unnamed")}"><rect x="${x}" y="${y}" width="${FLOW.W}" height="${FLOW.HT}" rx="14"/><text class="ft" x="${x + 16}" y="${y + (t.length > 1 ? 22 : 29)}">${t.map((l, i) => `<tspan x="${x + 16}" dy="${i ? 16 : 0}">${E(l)}</tspan>`).join("")}</text><text class="fk" x="${x + 16}" y="${y + (t.length > 1 ? 54 : 47)}">${E(k.slice(0, 30))}</text></g>`).join("")}
${g.lines.map(({ e, p, k }) => `<g class="fm1 ${sel && sel[1] === e.id ? "on" : ""}" data-zpick="e:${e.id}" tabindex="0" role="button" aria-label="${E((m.nd.find((n) => n.id === e.a) || {}).n)} → ${E((m.nd.find((n) => n.id === e.b) || {}).n)}" transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})"><circle class="fh" r="18"/>${mark(k)}</g>`).join("")}</svg>` : '<p class="dim emp">Add the first place below.</p>';
    }
    function picture(m) {
      const g = parts(m), z = 2, c = document.createElement("canvas"), pad = 20;
      c.width = (g.w + pad) * z, c.height = (g.h + pad + 34) * z;
      const x = c.getContext("2d"), font = (w, n) => {
        x.font = `${w} ${n}px -apple-system,"Segoe UI",Roboto,Arial,sans-serif`;
      };
      x.scale(z, z), x.fillStyle = "#fff", x.fillRect(0, 0, c.width, c.height), x.translate(pad / 2, pad / 2), font(600, 13), x.fillStyle = "#6e6e73";
      for (const [a, t] of g.cols) x.fillText(t, a, 14);
      for (const { p } of g.lines)
        x.strokeStyle = "#8e8e93", x.lineWidth = 1.5, x.stroke(new Path2D(p.d)), x.fillStyle = "#8e8e93", x.fill(new Path2D(`M${p.end[0]} ${p.end[1]}l${-9 * p.end[2]} -5v10Z`));
      for (const b of g.boxes)
        x.beginPath(), x.roundRect(b.x, b.y, FLOW.W, FLOW.HT, 14), x.fillStyle = "#f5f5f7", x.fill(), x.fillStyle = "#1d1d1f", font(600, 14), b.t.forEach((t, i) => x.fillText(t, b.x + 16, b.y + (b.t.length > 1 ? 22 : 29) + i * 16)), font(400, 12), x.fillStyle = "#6e6e73", x.fillText(b.k.slice(0, 30), b.x + 16, b.y + (b.t.length > 1 ? 54 : 47));
      const dot = (k, a, b, r = 1) => {
        x.save(), x.translate(a, b), x.scale(r, r), x.beginPath(), x.arc(0, 0, 11, 0, 7), x.fillStyle = COLS[k], x.fill(), x.strokeStyle = k === "q" ? "#141414" : "#fff", x.lineWidth = 1.6, x.lineCap = x.lineJoin = "round", x.stroke(new Path2D(GLY[k])), x.restore();
      };
      for (const { p, k } of g.lines) dot(k, p.x, p.y);
      let at2 = 10;
      font(400, 13);
      for (const [k, t] of [["y", "Encrypted"], ["n", "Not encrypted"], ["q", "Not known yet"], ["p", "On paper"]]) {
        dot(k, at2, g.h + 24, 0.8), x.fillStyle = "#1d1d1f";
        const l = tr(t);
        x.fillText(l, at2 + 15, g.h + 28.5), at2 += 44 + x.measureText(l).width;
      }
      return { n: m.n || "Map", d: c.toDataURL("image/png"), w: c.width, h: c.height };
    }
    async function press(d, b) {
      const has = (k) => d[k] != null, s = S(), day = today(), now = /* @__PURE__ */ new Date();
      if (X.busy && has("ed")) return !0;
      if (has("zgo")) {
        const [m2, t] = d.zgo.split(":");
        return F.MODES[s.mode].pack !== "l2" && (s.mode = m2), F.topics(s.mode).some((x) => x.id === t) || (s.mode = m2), go("controls", t), !0;
      }
      if (has("zcarry")) {
        const n = L2.carry(s);
        return stay(), toast(`${n} ${n === 1 ? "thing" : "things"} brought over.`), !0;
      }
      if (has("zfam"))
        return fam = fam === d.zfam ? "" : d.zfam, look(), !0;
      if (has("zsave")) {
        await X.flush();
        const t = JSON.stringify(s), k = d.zsave, r2 = k === "ssp" ? await host.sspDoc(t, mode2(), s.mp.filter((m2) => m2.nd.length).slice(0, 12).map(picture)) : k === "inc" ? await host.incDoc(s.ic[ii].id, t) : await host.accDoc(s.ar[vi2].id, t);
        return say(r2.ok ? r2.value ? "Saved." : "" : why(r2)), !0;
      }
      if (has("znew")) {
        const r2 = INC.empty(INC.stamp(now));
        return r2.no = INC.number(s.ic), r2.by = me(), INC.log(r2, fr() ? "Incident signalé dans GRC Workbench" : "Reported in GRC Workbench", me(), now), s.ic.push(r2), ii = s.ic.length - 1, go("incident"), !0;
      }
      if (has("zdrill")) {
        const x = INC.DRILL[d.zdrill], r2 = INC.empty(INC.stamp(now));
        return Object.assign(r2, { dr: !0, n: `${tr("Practice")}: ${tr(x.n)}`, ty: x.ty, hit: [...x.hit], sv: x.sv, c: x.n2 || 0, x: tr(x.x), ask: x.ask.map((q) => ({ q: tr(q), a: "" })), ld: s.s.lead }), !used().some((k) => F.isDef(k)) && r2.hit.includes("us") && (r2.hit = r2.hit.filter((h) => !["us", "cad"].includes(h)).concat(r2.hit.includes("biz") ? [] : ["biz"])), s.ic.push(r2), ii = s.ic.length - 1, go("incident"), !0;
      }
      if (has("zinc"))
        return ii = +d.zinc, go("incident"), !0;
      const r = s.ic[ii];
      if (has("zhit")) {
        const i = r.hit.indexOf(d.zhit);
        return i < 0 ? r.hit.push(d.zhit) : r.hit.splice(i, 1), stay(), !0;
      }
      if (has("zsv"))
        return r.sv = r.sv === d.zsv ? "" : d.zsv, stay(), !0;
      if (has("zasx"))
        return r.as = r.as.filter((x) => x !== d.zasx), stay(), !0;
      if (has("ztold")) {
        const x = INC.RM.get(d.ztold);
        return r.ru[x.id] = { ...r.ru[x.id], on: !0, d: INC.stamp(now) }, INC.log(r, `${fr() ? "Avisé" : "Told"}: ${tr(x.n)}`, me(), now), stay(), !0;
      }
      if (has("zundo"))
        return delete r.ru[d.zundo].d, stay(), !0;
      if (has("zno") || has("zyes")) {
        const k = d.zno || d.zyes;
        return r.ru[k] = { ...r.ru[k], on: has("zyes") }, has("zno") && INC.log(r, `${fr() ? "Jugé sans objet" : "Decided it doesn’t apply"}: ${tr(INC.RM.get(k).n)}`, me(), now), stay(), !0;
      }
      if (has("zck")) {
        const i = r.ck.indexOf(d.zck);
        if (i < 0) {
          r.ck.push(d.zck);
          const [a, c] = d.zck.split(":");
          INC.log(r, tr(INC.STEPS[a][1][c]), me(), now);
        } else r.ck.splice(i, 1);
        return stay(), !0;
      }
      if (has("zlog")) {
        const t = $("#zlog").value.trim();
        return t && (INC.log(r, t, me(), now), stay()), $("#zlog").focus(), !0;
      }
      if (has("zfix")) {
        const l = r.fx.split(`
`).map((x) => x.trim()).filter(Boolean), f = `Incident${r.no ? ` IN-${r.no}` : ""}`;
        let n = 0;
        for (const x of l) s.tk.some((k) => k.n === x && k.f === f) || (addTask(x, r.n, f, r.sv === "high" ? "high" : "med", T.plus(day, 1), r.ld), n++);
        return stay(), toast(`${n} ${n === 1 ? "task" : "tasks"} added.`), !0;
      }
      if (has("zst")) {
        if (d.zst === "done") {
          const n = INC.todo(r, used()).length;
          if (n && !r.dr && !press2(b, "zst", n === 1 ? "One is still not told. Press again to close" : `${n} are still not told. Press again to close`)) return !0;
          r.end = INC.stamp(now);
        } else r.end = "";
        return r.st = d.zst, INC.log(r, tr({ held: "Contained", done: "Closed", open: "Opened again" }[d.zst]), me(), now), stay(), scrollTo(0, 0), !0;
      }
      if (has("zdel"))
        return press2(b, "zdel") && (await removing(() => s.ic.splice(ii, 1)), go("incidents")), !0;
      if (has("zrnew")) {
        const v2 = ACC.empty(day);
        return v2.by = me(), s.ar.push(v2), vi2 = s.ar.length - 1, openM = /* @__PURE__ */ new Set(), key = null, go("review"), !0;
      }
      if (has("zrgo"))
        return at("review", +d.zrgo), go("review"), !0;
      const v = s.ar[vi2], line = (id) => v.it.find((i) => i.id === id);
      if (has("zrfile")) {
        const x = await host.tables("access");
        if (!x.ok)
          return say(why(x)), !0;
        if (!x.value) return !0;
        let got = null;
        for (const t of x.value.sheets)
          if (got = ACC.read(t.rows, (y) => IMPORT.date(y)), got && got.it.length) break;
        if (!got || !got.it.length)
          return say("GRC Workbench couldn’t find the columns. The first row needs titles such as Name, Email, Role or Manager."), !0;
        const k = (i) => low(i.ac || i.p) + "|" + low(i.ro), had = new Set(v.it.map(k)), add = got.it.filter((i) => !had.has(k(i)));
        v.it.push(...add);
        {
          const nm = x.value.name.replace(/\.\w+$/, "");
          !v.n && !/^(users?|export|accounts?|list|report|credential)/i.test(nm) && (v.n = nm);
        }
        return stay(), say(`${add.length} ${add.length === 1 ? "account" : "accounts"} added.${got.off ? ` ${got.off} already turned off, so left out.` : ""}`), !0;
      }
      if (has("zradd")) {
        const p = $("#zap").value.trim();
        if (!p)
          return $("#zap").focus(), !0;
        const i = { ...ACC.line(), p, ro: $("#zar").value.trim(), mg: $("#zam").value.trim() };
        return i.adm = /admin|owner|root/i.test(i.ro), v.it.push(i), openM.add(low(i.mg)), stay(), $("#zap").focus(), !0;
      }
      if (has("zown"))
        return openM.has(d.zown) ? openM.delete(d.zown) : openM.add(d.zown), look(), !0;
      if (has("zall")) {
        const n = $("#zall").value.trim();
        if (!n)
          return $("#zall").focus(), !0;
        for (const i of v.it) i.mg.trim() || (i.mg = n);
        return openM.add(low(n)), stay(), !0;
      }
      if (has("zan")) {
        const i = line(d.zan);
        return i.v === d.a2 ? Object.assign(i, { v: "", who: "", d: "", ok: "" }) : ACC.answer(v, i, d.a2, i.x, X.me.name || i.mg, day), stay(), i.v === "c" && $(`[data-zwhy="${i.id}"]`)?.focus(), !0;
      }
      if (has("zok")) {
        const i = line(d.zok);
        return i.ok = i.ok ? "" : day, stay(), !0;
      }
      if (has("zrtk")) {
        let n = 0;
        for (const i of v.it.filter((y) => ACC.act(y) && !y.ok)) {
          const t = `${i.v === "r" ? fr() ? "Retirer l’accès" : "Remove access" : fr() ? "Modifier l’accès" : "Change access"}: ${i.p || i.ac} (${v.n || "system"})`;
          s.tk.some((k) => k.n === t && k.st !== "done") || (addTask(t, [i.ac, i.ro, i.x].filter(Boolean).join(`
`), "Access review", i.v === "r" ? "high" : "med", week(), ""), n++);
        }
        return stay(), toast(`${n} ${n === 1 ? "task" : "tasks"} added.`), !0;
      }
      if (has("zpage")) {
        const n = d.zpage;
        await X.flush();
        const x = await host.askOut("access", { id: v.id, who: n }, JSON.stringify(s), X.lang);
        return x.ok ? (x.value && (v.lk[n] = x.value.lk, key = { id: v.id + low(n), code: x.value.code, who: n }, stay()), !0) : (say(why(x)), !0);
      }
      if (has("zcopy"))
        return await host.copy(key.code), say("Copied."), !0;
      if (has("zdone"))
        return key = null, look(), !0;
      if (has("zmail")) {
        const e2 = v.em[key.who] || "";
        if (!e2)
          return note(b, "Add their email address first, or send the page yourself."), !0;
        const m2 = await post(e2, LETTERS.access({ us: s.s.name || "", r: v, to: key.who, n: v.it.filter((i) => low(i.mg) === low(key.who)).length, by: me() }), "", [], !0);
        return note(b, m2.ok && m2.mine ? "Your email program has the message ready. Attach the page, then press Send there." : sent(m2, key.who)), !0;
      }
      if (has("zain")) {
        const x = await host.askIn(d.zain === "file" ? null : $("#zain").value, Object.values(v.lk));
        if (!x.ok)
          return note(b, asWhy(x)), !0;
        if (!x.value) return !0;
        let ok = 0, act = 0;
        for (const o of x.value.out) {
          const who = Object.keys(v.lk).find((n2) => v.lk[n2].id === o.id);
          if (o.k !== "access" || !who) continue;
          const n = ACC.apply(v, who, o.a, o.name, o.on && o.on <= day ? o.on : day);
          ok += n.ok, act += n.act, delete v.lk[who];
        }
        return key = null, stay(), say(`${ok + act} ${ok + act === 1 ? "answer" : "answers"} added.${act ? ` ${act} to change or remove.` : ""}`), !0;
      }
      if (has("zsign")) {
        const w = $("#zsw").value.trim(), z = ACC.tally(v);
        return w ? (z.left || z.act || (v.sig = { who: w, d: day }, v.lk = {}, stay(), scrollTo(0, 0), toast("The review is finished.")), !0) : ($("#zsw").focus(), !0);
      }
      if (has("zropen"))
        return press2(b, "zropen", "This removes the sign-off. Press again") && (v.sig = null, stay()), !0;
      if (has("zrnext")) {
        const gone = (i) => i.v === "r", n = { ...ACC.empty(day), n: v.n, rp: v.rp, by: me(), em: { ...v.em }, it: v.it.filter((i) => !gone(i)).map((i) => ({ ...i, id: ACC.line().id, v: "", x: "", who: "", d: "", ok: "" })) };
        return s.ar.push(n), at("review", s.ar.length - 1), go("review"), say("It starts with last time’s list. Open a new user list to bring it up to date."), !0;
      }
      if (has("zrdel"))
        return press2(b, "zrdel") && (s.ar.splice(vi2, 1), go("reviews")), !0;
      if (has("zmnew"))
        return s.mp.push(d.zmnew === "" ? FLOW.empty(day) : FLOW.start(+d.zmnew, day, tr)), at("map", s.mp.length - 1), go("map"), !0;
      if (has("zmgo"))
        return at("map", +d.zmgo), go("map"), !0;
      const m = s.mp[mi];
      if (has("zpick")) {
        const [k, id] = d.zpick.split(":");
        if (link && k === "n" && sel && !X.busy) {
          const e2 = FLOW.join(m, sel[1], id);
          return link = !1, e2 && (sel = ["e", e2.id]), m.on = day, stay(), !0;
        }
        return link = !1, sel = sel && sel[1] === id ? null : [k, id], look(), sel && $(".pan")?.scrollIntoView({ block: "nearest" }), !0;
      }
      if (has("zsel0"))
        return sel = null, link = !1, look(), !0;
      if (has("zadd")) {
        const n = FLOW.add(m, "", +d.zadd);
        return n ? (sel = ["n", n.id], stay(), $("[data-zn=n]")?.focus(), !0) : (say("This column is full."), !0);
      }
      if (has("zjoin"))
        return link = !link, look(), !0;
      if (has("zmv")) {
        const n = m.nd.find((x) => x.id === sel[1]), [c, q] = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[d.zmv];
        return FLOW.move(m, n, n.c + c, n.r + q) && stay(), !0;
      }
      if (has("zdrop"))
        return sel[0] === "n" ? FLOW.drop(m, m.nd.find((x) => x.id === sel[1])) : m.ed = m.ed.filter((x) => x.id !== sel[1]), sel = null, link = !1, stay(), !0;
      const e = m && sel && m.ed.find((x) => x.id === sel[1]);
      if (has("zenc"))
        return e.enc = e.enc === d.zenc ? "" : d.zenc, stay(), !0;
      if (has("zedt")) {
        const i = e.dt.indexOf(d.zedt);
        return i < 0 ? e.dt.push(d.zedt) : e.dt.splice(i, 1), stay(), !0;
      }
      if (has("zturn"))
        return m.ed.some((x) => x.a === e.b && x.b === e.a) || ([e.a, e.b] = [e.b, e.a]), stay(), !0;
      if (has("zmdt")) {
        const k = d.zmdt, i = m.dt.indexOf(k);
        i < 0 ? m.dt.push(k) : m.dt.splice(i, 1);
        for (const x of m.ed) {
          const j = x.dt.indexOf(k);
          i < 0 && j < 0 && x.dt.push(k), i >= 0 && j >= 0 && x.dt.splice(j, 1);
        }
        return stay(), !0;
      }
      if (has("zmtk")) {
        let n = 0;
        for (const [l, t] of FLOW.finds(m, s, day).filter((x) => x[0] !== "low")) s.tk.some((k) => k.n === t && k.st !== "done") || (addTask(t, m.n, "Data flow map", l === "high" ? "high" : "med", T.plus(day, 1), ""), n++);
        return stay(), toast(`${n} ${n === 1 ? "task" : "tasks"} added.`), !0;
      }
      if (has("zpng")) {
        if (!m.nd.length) return !0;
        const x = await host.mapPng(picture(m));
        return say(x.ok ? x.value ? "Saved." : "" : why(x)), !0;
      }
      return has("zmdel") ? (press2(b, "zmdel") && (s.mp.splice(mi, 1), go("maps")), !0) : !1;
    }
    const still = (l, done) => {
      const e = $("#rn");
      e && (e.innerHTML = todoBox(l, done));
    };
    function type(q, v, el) {
      const s = S(), d = today();
      if (q.zsp)
        return s.sp[q.zsp] = v, $(".prt").innerHTML = partsOf(L2.plan(s, mode2(), d)), !0;
      if (q.zhow) {
        s.c[q.zhow].n = v;
        const l = [...el.closest(".ownb").querySelectorAll("textarea")], n = l.filter((x) => x.value.trim()).length, h = el.closest(".own").querySelector(".ownh");
        return h.querySelector(".dim").textContent = `${n} of ${l.length} described`, h.querySelector("i").style.width = `${n / l.length * 100}%`, !0;
      }
      if (q.zi) {
        const r = s.ic[ii];
        if (q.zi === "c") r.c = Math.max(0, Math.min(999999999, parseInt(v, 10) || 0));
        else if (q.zi === "f") {
          if (!INC.at(v) || INC.at(v) > /* @__PURE__ */ new Date()) return !0;
          r.f = v;
        } else r[q.zi] = v;
        if (q.zi === "n" && ($("#rt").textContent = v || "New incident"), q.zi === "f" || q.zi === "c") {
          const now = /* @__PURE__ */ new Date();
          $(".ruls").innerHTML = INC.rules(r, used()).filter((x) => x.on).map((x) => rule(x, "", now)).join(""), $("#znx").innerHTML = nextOf(r, now);
        }
        return still(INC.needs(r, used(), /* @__PURE__ */ new Date()), "Nothing is waiting"), !0;
      }
      if (q.zask)
        return s.ic[ii].ask[q.zask].a = v, !0;
      if (q.zref)
        return s.ic[ii].ru[q.zref].ref = v, !0;
      if (q.zhr) {
        const n = parseFloat(v), r = s.ic[ii];
        if (n > 0 && n < 9e3) {
          r.ru[q.zhr] = { ...r.ru[q.zhr], h: n };
          const now = /* @__PURE__ */ new Date(), x = INC.rules(r, used()).find((y) => y.r.id === q.zhr), b = el.closest(".rul");
          $("#znx").innerHTML = nextOf(r, now), x.due && (b.dataset.heat = heatOf(x.due - now), b.querySelector(".rt1").innerHTML = `<b>${count(x.due)}</b><span class="dim sm">${nice(x.due)}</span>`);
        }
        return !0;
      }
      if (q.zr) {
        const r = s.ar[vi2];
        return r[q.zr] = v, q.zr === "n" && ($("#rt").textContent = v || "New review"), still(ACC.needs(r, d), "Finished"), !0;
      }
      if (q.zem)
        return s.ar[vi2].em[q.zem] = v.trim(), !0;
      if (q.zwhy) {
        const r = s.ar[vi2], i = r.it.find((x) => x.id === q.zwhy), b = $(`[data-zok="${i.id}"]`);
        return i.x = v, b && (b.disabled = i.v === "c" && !v.trim(), b.querySelector("span").innerHTML = okText(i)), still(ACC.needs(r, d), "Finished"), !0;
      }
      if (q.zm) {
        const m = s.mp[mi];
        return m[q.zm] = v, q.zm === "n" && ($("#rt").textContent = v || "New map"), still(FLOW.needs(m, s, d), "Up to date"), !0;
      }
      if (q.zn || q.ze) {
        const m = s.mp[mi], x = (q.zn ? m.nd : m.ed).find((y) => y.id === sel[1]);
        return x[q.zn || q.ze] = v, q.zn === "n" && ($(".pan h3").textContent = v || "New place"), $(".flow").innerHTML = draw(m, s), $("#zfd").innerHTML = noticed(FLOW.finds(m, s, d)), !0;
      }
      return !1;
    }
    function pick(e) {
      const q = e.target.dataset, s = S(), v = e.target.value;
      if (X.busy) return !1;
      if (q.zsel) {
        const k = q.zsel, m = s.mp[mi], n = m && sel && (m.nd.find((x) => x.id === sel[1]) || m.ed.find((x) => x.id === sel[1]));
        return k === "ty" ? s.ic[ii].ty = v : k === "rp" ? s.ar[vi2].rp = +v : k === "ew" ? (n.w = v, v === "Encrypted portal" && !n.enc && (n.enc = "y")) : n[{ nty: "ty", nas: "as", nvd: "vd" }[k]] = v, stay(), !0;
      }
      if (q.zas != null && v)
        return s.ic[ii].as.push(v), stay(), !0;
      if (q.zmg) {
        const i = s.ar[vi2].it.find((x) => x.id === q.zmg);
        return v.trim() && (i.mg = v.trim(), stay()), !0;
      }
      return !1;
    }
    document.addEventListener("click", (e) => {
      const g = e.target.closest?.("svg [data-zpick]");
      g && S() && press(g.dataset, g);
    }), document.addEventListener("keydown", (e) => {
      const g = e.target.closest?.("svg [data-zpick]");
      g && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), press(g.dataset, g)), e.key === "Enter" && e.target.id === "zlog" && $("[data-zlog]").click();
    });
    const at = (k, i) => {
      k === "incident" && (ii = i), k === "review" && (vi2 = i, key = null, openM = new Set(X.me.name ? [low(X.me.name)] : [])), k === "map" && (mi = i, sel = null, link = !1);
    };
    return { VIEWS, press, type, pick, at, PARENT: { incident: "incidents", review: "reviews", maps: "assets", map: "assets" } };
  };
})(this), (function(root) {
  const AFTERUI = () => ({ VIEWS: {}, press: () => !1, type: () => !1 });
  typeof module < "u" ? module.exports = { AFTERUI } : root.AFTERUI = AFTERUI;
})(this);
const NOTES = "<h2>Why it’s built this way</h2><p>GRC Workbench is a working demo of how I run a compliance program. The company in it, Northfen Components, is made up. So are its people, answers and risks.</p><h3>The problem I picked</h3><p>A small manufacturer wants defence work, and a big customer has asked for ISO 27001. It has one IT person and no compliance team. It needs to know three things: where it stands, what to fix first, and what to tell the board.</p><h3>Why these three frameworks</h3><ul><li><b>ISO 27001:2022</b> is what customers ask for by name. It covers how security is managed, as well as the controls.</li><li><b>NIST CSF 2.0</b> is the easiest one to explain to a board. It is free, and its six functions follow the life of an incident.</li><li><b>CPCSC Level 1</b> is new. Canadian defence suppliers will need it, and I found little plain-language help for it.</li></ul><p>They overlap a lot. That is the point. One access review can count toward all three, so the summary puts the gaps that touch the most frameworks first.</p><h3>How scoring works</h3><ul><li><b>Ready</b> means the answer is yes and there is current proof. A yes without proof shows as “Needs proof”.</li><li><b>Partly</b> never rounds up. It shows as “In progress”.</li><li><b>No</b> is a gap, whatever else is true in that area.</li><li><b>Doesn’t apply</b> needs a written reason. With one, it leaves the total. Without one, it stays open.</li><li><b>Proof goes out of date.</b> When its review date passes, the question stops being ready.</li><li><b>Proof is linked to a section, not to each question.</b> That keeps the demo short. An auditor would ask for more.</li><li><b>There is no overall percentage across frameworks.</b> Adding ISO 27001 to CPCSC gives a number nobody can act on.</li></ul><p>Risks are scored as likelihood times impact, from 1 to 25. The limit is 12. A risk at or above it needs a plan, an owner and a date. The score drops only when the work is done, not when it is planned.</p><h3>What I left out, and why</h3><ul><li><b>CMMC Level 2 and NIST RMF.</b> CMMC Level 2 alone has 110 requirements. I would rather show three frameworks that work than five with thin spots.</li><li><b>PCI DSS, SOC 2 and privacy laws.</b> This company doesn’t need them for the problem above.</li><li><b>Logins and saved data.</b> It runs in your browser. Nothing you type is sent anywhere, and it resets when you reload.</li><li><b>Automatic evidence collection.</b> A real program should pull proof from its systems. A demo can’t do that honestly.</li><li><b>The official ISO text.</b> It is copyrighted. The questions are written in plain words, with clause and control numbers so you can check them against the standard.</li></ul><h3>What this isn’t</h3><p>It isn’t legal advice, a certification or an official assessment tool. The questions are my reading of each framework. An auditor would go deeper.</p><h3>How I built it</h3><p>I decided what it should do, how it scores and what each screen has to answer. I built it with AI help, and I tested it myself. I treat AI the way I would ask a company to: a person owns the decisions and checks the work.</p>";
(function(root) {
  const FWS = EDITION.map, BOARD = (X) => {
    const { E, F, RISK, sum, segs, tallyOf, areasOf, nextUp, news, ringSvg, rkey, head2, count2, shortDate, longDate, today, LAB, D_ } = X, M = F.MODES, plural = (n, a, b = a + "s") => `${n} ${n === 1 ? a : b}`, WORD = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"], lines = (t) => String(t || "").split(`
`).filter(Boolean), fixes = (plus) => {
      const s = X.S, l = FWS.flatMap((k) => F.topics(k).flatMap((t) => F.questions(t, k).filter((i) => s.c[t.id].a[i] === "n" || `${t.id}:${i}` === plus).map((i) => ({ k, t, i })))), out = [], near = (a, b) => a.t.id === b.t.id || F.related(a.t).some((r) => r.id === b.t.id) || F.related(b.t).some((r) => r.id === a.t.id);
      for (const x of l) {
        const hit = out.filter((g2) => g2.l.some((y) => near(x, y))), g = { l: [...hit.flatMap((h) => h.l), x] };
        for (const h of hit) out.splice(out.indexOf(h), 1);
        out.push(g);
      }
      for (const g of out) g.l.sort((a, b) => FWS.indexOf(a.k) - FWS.indexOf(b.k));
      for (const g of out) {
        g.fw = [...new Set(g.l.map((x) => x.k))];
        const c = g.l.map((x) => s.c[x.t.id]);
        g.o = (c.find((y) => y.o) || { o: "" }).o, g.d = c.map((y) => y.d).filter(Boolean).sort()[0] || "";
      }
      return { all: l.length, out: out.sort((a, b) => b.fw.length - a.fw.length || b.l.length - a.l.length) };
    }, heat = () => {
      const s = X.S, at = {};
      for (const r of s.rk) {
        const [l, i] = r.done && r.l2 ? [r.l2, r.i2] : [r.l, r.i];
        l && i && (at[`${l}:${i}`] ||= []).push(r);
      }
      return `<div class="hmx" role="img" aria-label="${s.rk.length} risks by likelihood and impact. ${s.rk.filter((r) => RISK.now(r) >= s.rl).length} are above the limit."><span class="hy">Likelihood</span><div class="hg">${[5, 4, 3, 2, 1].map((l) => [1, 2, 3, 4, 5].map((i) => {
        const n = (at[`${l}:${i}`] || []).length;
        return `<i class="${RISK.band(l * i, s.rl, s.rd)} ${n ? "has" : ""}">${n || ""}</i>`;
      }).join("")).join("")}</div><span class="hx">Impact</span></div>`;
    }, kin = (t, i) => {
      const g = fixes().out.find((o) => o.l.some((x) => x.t.id === t.id && x.i === i)) || fixes(`${t.id}:${i}`).out.find((o) => o.l.some((x) => x.t.id === t.id && x.i === i));
      return g ? g.l.filter((x) => x.t.id !== t.id || x.i !== i) : [];
    };
    return { board: () => {
      const s = X.S, d = today(), z = FWS.map((k) => ({ k, z: sum(k) })), { all: g, out: gaps } = fixes(), high = s.rk.map((r, i) => ({ r, i, n: RISK.now(r) })).filter((x) => x.n >= s.rl).sort((a, b) => b.n - a.n), best = [...z].sort((a, b) => b.z.ready / b.z.total - a.z.ready / a.z.total)[0];
      return `<section class="bd"><p class="eyb"><span translate="no">${E(s.s.name)}</span><span>, board summary, ${longDate(d)}</span></p>
<h2>${g ? `${WORD[g] || g} ${g === 1 ? "gap" : "gaps"}, ${(WORD[gaps.length] || String(gaps.length)).toLowerCase()} ${gaps.length === 1 ? "fix" : "fixes"}.` : "No open gaps."} <span class="h2b">${high.length ? `${WORD[high.length] || high.length} ${high.length === 1 ? "risk" : "risks"} above our limit.` : "Every risk is within our limit."}</span></h2>
<p class="lead">${M[best.k].name} is furthest along, with ${best.z.ready} of ${best.z.total} questions ready. Ready means we answered yes and can prove it.</p>
<div class="sh" role="navigation" aria-label="Start here"><p><b>Start here.</b> <span class="dim">Two minutes is enough.</span></p><ol><li><a href="#bd-risk">See what worries us most</a></li><li><button class="link" data-v="atlas">See where each framework stands</button></li><li><button class="link" ${gaps[0] ? `data-nq="${gaps[0].l[0].k}|${gaps[0].l[0].t.id}|${gaps[0].l[0].i}"` : 'data-v="frameworks"'}>Change an answer and watch the numbers move</button></li><li><button class="link" data-v="notes">Read why it’s built this way</button></li></ol></div>
<div class="bf">${z.map(({ k, z: w }) => {
        const n = tallyOf(w.u);
        return `<button class="crd" data-fw="${k}"><span class="mt"><b>${M[k].name}</b></span><strong>${w.ready} <span class="dim">of ${w.total} ready</span></strong>${segs(n)}<span class="dim sm">${[n.gap && plural(n.gap, "gap"), n.proof && `${n.proof} without proof`, n.new && `${n.new} not answered`].filter(Boolean).join(", ") || "Nothing left to fix"}</span></button>`;
      }).join("")}</div>
<div class="b2" id="bd-risk"><div class="crd bx"><h3>Risks above our limit</h3><p class="dim sm">Our limit is ${s.rl} out of 25. Anything at or above it needs a plan, an owner and a date.</p>${high.map(({ r, i, n }) => `<button class="br" data-risk="${i}"><i class="bsc">${n}</i><span><b translate="no">${E(r.n)}</b><span class="dim sm">${E(lines(r.p)[0] || "No plan yet")}</span><span class="sm by"><span translate="no">${E(r.o || "No owner")}</span>${r.u ? `<span class="${r.u < d ? "hotx" : ""}">${r.u < d ? "Late, was due" : "By"} ${shortDate(r.u)}</span>` : ""}</span></span></button>`).join("") || "<p>None right now.</p>"}</div>
<div class="crd bx"><h3>All ${s.rk.length} risks</h3><p class="dim sm">How likely each one is, against how much it would hurt.</p>${heat()}<button class="link" data-v="risks">Open the risk register ›</button></div></div>
<div class="crd bx"><h3>What to fix first</h3><p class="dim sm">The frameworks overlap, so one fix can cover gaps in several. Those come first.</p>${gaps.slice(0, 6).map((x) => {
        const f = x.l[0];
        return `<button class="br" data-nq="${f.k}|${f.t.id}|${f.i}"><i class="bsc n">${x.l.length}</i><span><b>${f.t.q[f.i].fix}</b><span class="dim sm">Covers ${plural(x.l.length, "gap")}</span><span class="tg">${x.fw.map((k) => `<span>${M[k].name}</span>`).join("")}</span><span class="sm by"><span translate="no">${E(x.o || "No owner yet")}</span>${x.d ? `<span class="${x.d < d ? "hotx" : ""}">${x.d < d ? "Late, was due" : "By"} ${shortDate(x.d)}</span>` : ""}</span></span></button>`;
      }).join("") || "<p>Nothing right now.</p>"}</div></section>`;
    }, atlas: () => {
      const s = X.S, k = FWS.includes(s.mode) ? s.mode : FWS[0], j = FWS.indexOf(k), z = sum(k), gs = areasOf(k), nw = news(), [x, y] = count2(z), nx = nextUp(k), name = s.s.name.trim() || "Your company", d = today(), card = (q) => {
        const w = sum(q);
        return `<button class="ml ${q === k ? "on" : ""}" data-mapat="${q}" aria-pressed="${q === k}"><span class="mt"><b>${M[q].name}</b></span><span class="dim sm">${w.ready} of ${w.total} ready</span>${segs(tallyOf(w.u))}</button>`;
      }, open1 = (g) => {
        const l = g.u.flatMap((u) => u.qs), q = l.find((e) => e.a === "n") || l.find((e) => !e.a) || l.find((e) => e.a === "p") || l.find((e) => e.a === "y" && !F.proven(s, e.t, e.i)) || l[0];
        return `${k}|${q.t.id}|${q.i}`;
      }, wires = (n, at) => `<div class="w2" style="--n:${n};--u:${at}" aria-hidden="true"><i class="up"></i>${Array(n).fill("<i></i>").join("")}</div>`, high = s.rk.filter((e) => RISK.now(e) >= s.rl).length, open = s.tk.filter((t) => t.st !== "done"), late = open.filter((t) => t.u && t.u < d).length;
      return `<section class="map wb"><h2 class="vis">Map</h2><div class="mp"><div class="tree"><div class="mr"><span class="ava2" aria-hidden="true">${E(name.split(/\s+/).map((e) => e[0]).slice(0, 2).join("").toUpperCase())}</span><span><b translate="no">${E(name)}</b><span class="dim sm">${FWS.length} frameworks</span></span></div>
${wires(FWS.length, "50%")}<div class="mls">${FWS.map(card).join("")}</div>${wires(gs.length, `${((j + 0.5) / FWS.length * 100).toFixed(3)}%`)}
<div class="mas" style="--n:${gs.length}">${gs.map((g) => `<button data-nq="${open1(g)}"><b>${g.name}</b><span class="dim sm">${g.t ? `${g.r} of ${g.t}` : LAB.na}</span>${segs(g.n)}</button>`).join("")}</div>
<div class="mlow"><button class="crd big" data-fwq="${k}">${ringSvg(tallyOf(z.u), z.u.length, z.ready, z.total, z.of)}<span><span class="mh">${head2(x, y)}</span>${rkey(tallyOf(z.u))}</span></button>
<div class="mc"><button class="crd" data-v="risks"><span class="dim sm">Risks above our limit</span><strong>${high}</strong><span class="dim sm">of ${s.rk.length} on the register</span></button><button class="crd" data-v="tasks"><span class="dim sm">Open tasks</span><strong>${open.length}</strong><span class="sm ${late ? "hotx" : "dim"}">${late ? `${late} overdue` : "Nothing overdue"}</span></button></div></div></div>
<aside class="rail" aria-label="Needs you"><div class="rlt"><b>Needs you</b><span class="dim sm">${nw.length + (nx ? 1 : 0)} to do</span></div><div class="rnx"><p>Do this next</p><h3>${nx ? nx.t.title : "Save your report"}</h3><p class="dim">${nx ? nx.w : "Everything is ready. Keep the proof up to date."}</p><button class="go" ${nx ? `data-nq="${k}|${nx.t.id}|${nx.i}"` : `data-fwr="${k}"`}>${nx ? "Continue" : "Open it"}</button></div>
${nw.slice(0, 4).map((e) => `<button class="rit" data-note="${E(e.k)}" data-to="${e.go.join(":")}"><b>${E(e.n)}</b><span class="dim sm"><span>${D_.NK[e.kind].split(",")[0]}</span><span>${e.u ? shortDate(e.u) : ""}</span></span></button>`).join("")}${nw.length > 4 ? `<button class="link" data-v="notices">See all ${nw.length} ›</button>` : ""}</aside></div></section>`;
    }, notes: () => `<section class="nts">${NOTES}</section>`, also: (t, i) => {
      const l = kin(t, i);
      return l.length ? `<div class="alo"><p><b>The same work may close ${plural(l.length, "more gap")}.</b></p><ul>${l.map((x) => `<li><span class="tg"><span>${M[x.k].name}</span></span>${x.t.q[x.i].text}</li>`).join("")}</ul><button data-alsoyes="${l.map((x) => `${x.t.id}:${x.i}`).join(" ")}">Say yes to ${l.length === 1 ? "this one" : "these"} too</button><p class="hint">Yes without proof shows as “Needs proof”, not “Ready”.</p></div>` : "";
    } };
  };
  root.BOARD = BOARD;
})(this);
