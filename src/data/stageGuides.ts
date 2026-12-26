import type { ScreenId } from '../types/investigation';

export interface StageGuideEntry {
  oneLine: string;
  examined: string;
  why: string;
  operation: string;
  result: string;
  takeaway: string;
  limitations?: string;
  nextStep: string;
  terms?: { term: string; meaning: string }[];
}

/**
 * Central plain-English guide for every operational screen in CyberLens AI.
 * Supports progressive disclosure: concise 1-line summary by default,
 * expandable 7-point operational brief + essential term definitions on demand.
 */
export const STAGE_GUIDES: Record<ScreenId, StageGuideEntry> = {
  risk_scoring: {
    oneLine:
      'Explainable factor-by-factor risk breakdown prioritising candidate websites for review while marking unavailable data honestly.',
    examined:
      'Candidate websites acme-bank-support.test and reward-claim-demo.test across approved passive indicators.',
    why:
      'Officers need transparent prioritisation explaining WHY a site warrants review instead of an opaque single number.',
    operation:
      'Rule-based scoring separating Observed Facts, Inferred Risk Signals, and Unavailable Data (e.g. offline WHOIS).',
    result:
      'acme-bank-support.test receives 68/80 evaluable pts (20 unavailable); reward-claim-demo.test receives 12/55 (45 unavailable).',
    takeaway:
      'Supports triage priority ONLY — not proof of criminal activity. CAPTCHA/Cloudflare restrictions are logged, never bypassed.',
    limitations:
      'Live WHOIS registration recency and real-time threat-intelligence APIs are disconnected in this offline synthetic demo.',
    nextStep:
      'Inspect individual factors, then click Open Scam Network Map to inspect documented cross-record links.',
    terms: [
      { term: 'Access Restriction', meaning: 'A CAPTCHA, Cloudflare challenge, or login wall that prevents inspection; recorded honestly and never bypassed.' },
    ],
  },
  concept_overview: {
    oneLine:
      'Full project abstract, 6-step workflow, 4 guiding principles, and exact separation of implemented, simulated, and proposed capabilities.',
    examined:
      'Platform architecture, privacy boundaries, and operational prohibitions.',
    why:
      'Evaluators and officers must clearly distinguish what works in this prototype from future controlled-local production architecture.',
    operation:
      'Read-only reference documentation.',
    result:
      'Transparent maturity matrix separating Implemented, Simulated, Proposed Future, and Explicitly Excluded items.',
    takeaway:
      'This hosted web prototype uses synthetic data only — it does not claim to be local-only or guarantee zero leakage.',
    limitations:
      'Concept overview only; live police-system integrations and local air-gapped inference are future roadmap capabilities.',
    nextStep:
      'Return to Operations Desk or open Website Risk Scoring to explore the connected investigation.',
  },
  scam_network: {
    oneLine:
      'Evidence-driven map connecting only records that share verified source references — keeping unlinked alerts visibly separate.',
    examined:
      'TNCCW-DEMO-001, PRIOR-SYN-089, DIGEST-SYN-221, candidate sites, baseline acme-bank.test, and payment reference ACC-DEMO-002.',
    why:
      'Visualising verified links helps officers spot repeated payment or domain references quickly without inventing unsupported connections.',
    operation:
      'Interactive relationship graph distinguishing Exact Key Matches, Domain Mismatches, and Unlinked Mentions.',
    result:
      'ACC-DEMO-002 connects TNCCW-DEMO-001 and PRIOR-SYN-089; DIGEST-SYN-221 stays visibly disconnected.',
    takeaway:
      'A shared indicator is an investigative lead ONLY — never proof of common ownership, coordination, or guilt.',
    limitations:
      'Does not connect acme-bank-support.test operator identity to ACC-DEMO-002 because supporting evidence is absent.',
    nextStep:
      'Click any node or edge to inspect supporting records, then click Open Duplicate Detection.',
  },
  duplicate_detection: {
    oneLine:
      'Compares incoming complaint TNCCW-DEMO-001 against prior synthetic complaints across URLs, phones, UPI, emails, and transactions.',
    examined:
      'Prior records PRIOR-SYN-089, DIGEST-SYN-221, and BULL-SYN-044.',
    why:
      'Spotting exact overlaps saves effort while preventing erroneous merging of unrelated complaints that merely use similar words.',
    operation:
      'Field-by-field comparison with explicit officer verification controls (never auto-merges complaints).',
    result:
      'PRIOR-SYN-089 shows 1 exact match (ACC-DEMO-002); DIGEST-SYN-221 is thematic only; BULL-SYN-044 has zero overlap.',
    takeaway:
      'Duplicate flagging requires human review and does not declare two incidents share the same perpetrator.',
    limitations:
      'Missing KYC, email headers, and UPI identifiers prevent confirming whether incidents involve the same actor.',
    nextStep:
      'Assign a disposition to each prior record, then proceed to Correlation & Lead Review.',
  },
  ops_desk: {
    oneLine:
      'Starting hub showing approved intelligence records, key digital clues, and your assigned case (TNCCW-DEMO-001).',
    examined:
      'Five approved synthetic intelligence records, eight extracted digital indicators, three cross-record leads, and active case TNCCW-DEMO-001.',
    why:
      'To give an authorised officer one clear picture of incoming cyber-patrolling alerts before opening a specific investigation.',
    operation:
      'Overview & triage launchpad (read-only summary; no automated scanning or surveillance runs here).',
    result:
      'Structured queues ready for human review, highlighting items linked to TNCCW-DEMO-001.',
    takeaway:
      'All displayed records are approved synthetic examples. No item is treated as proof of guilt or wrongdoing.',
    nextStep:
      'Open the Intelligence Queue to review alerts, or select Open Active Case (TNCCW-DEMO-001) to walk through the investigation.',
    terms: [
      { term: 'Cyber Patrolling', meaning: 'Reviewing approved, lawful intelligence feeds for emerging fraud clues — not spying on private messages.' },
      { term: 'Digital Indicator', meaning: 'A specific clue such as a website link, domain, email address, phone reference, or account reference.' },
    ],
  },
  intel_queue: {
    oneLine:
      'Review and sort approved intelligence alerts, then record whether each alert needs follow-up or should be held.',
    examined:
      'Individual synthetic intelligence records (INT-2026-101 to INT-2026-105) from approved banking, citizen-digest, and inter-unit feeds.',
    why:
      'Not every alert deserves full investigation. Officers must separate high-priority clues from unverified or incomplete mentions.',
    operation:
      'Manual officer triage — inspecting record excerpts, caveats, and assigning a review status logged to the Audit Log.',
    result:
      'Updated triage status (Pending Review, Flagged for Correlation, Linked to Case, or Held).',
    takeaway:
      'An alert alone never proves a crime or identifies a suspect; caveats remain attached to every record.',
    nextStep:
      'Inspect a record, update its status if desired, then open the Digital Indicator Register to view extracted clues across records.',
    terms: [
      { term: 'Triage', meaning: 'Sorting alerts by urgency and evidence strength so officers focus time where it matters most.' },
    ],
  },
  indicator_register: {
    oneLine:
      'Master list of every website link, domain, email, phone reference, account reference, and case ID collected across records.',
    examined:
      'Eight standardised digital indicators (DIR-001 to DIR-008) linked back to their original intelligence or evidence records.',
    why:
      'Grouping clues in one consistent register makes it easy to spot when the same identifier appears in more than one place.',
    operation:
      'Structured registry filtering by indicator type and inspecting source provenance.',
    result:
      'Clear view of which indicators are validated baselines, unverified clues, or potential cross-record matches.',
    takeaway:
      'Only indicators tied to reliable source records are carried into case analysis; placeholder references are clearly labelled.',
    nextStep:
      'Filter by type (URL, Domain, Email, etc.) or click Open Correlation & Lead Review to see how records relate.',
    terms: [
      { term: 'Baseline Domain', meaning: 'A confirmed official website address (e.g. acme-bank.test) used to spot look-alike sites.' },
    ],
  },
  correlation_review: {
    oneLine:
      'Shows potential links found when comparing indicators across separate records — explaining why each match is only a lead.',
    examined:
      'Three cross-record comparisons (CORR-001 to CORR-003), including one exact account-reference match, one domain mismatch, and one weak keyword overlap.',
    why:
      'To distinguish meaningful technical matches from coincidental wording similarity before committing investigative effort.',
    operation:
      'Deterministic comparison (checking exact equality of identifiers and dates rather than guessing intent).',
    result:
      'CORR-001 flags a potential financial lead (ACC-DEMO-002); CORR-002 confirms a domain mismatch; CORR-003 is held as insufficiently supported.',
    takeaway:
      'A matching reference never proves ownership, identity, intent, or guilt — it only highlights a lead worth verifying formally.',
    nextStep:
      'Select Open Case Intake (TNCCW-DEMO-001) to follow the complete step-by-step adaptive investigation.',
    terms: [
      { term: 'Correlation', meaning: 'Noticing that the same clue appears in two separate records, signalling a lead to verify.' },
      { term: 'Deterministic Check', meaning: 'An exact, rule-based comparison (like matching two IDs character-for-character) whose result is always explainable.' },
    ],
  },
  intake: {
    oneLine:
      'Initial case file showing the fictional complaint and the three submitted evidence records before automated extraction begins.',
    examined:
      'Case TNCCW-DEMO-001 metadata, complainant statement (EVD-001), suspicious login screenshot (EVD-002), and transaction extract (EVD-003).',
    why:
      'Every analysis must start from preserved, clearly labelled original records supplied by the investigating officer.',
    operation:
      'Case registration and simulated intake processing to prepare records for structured extraction.',
    result:
      'Three registered synthetic evidence items ready to be inspected or parsed.',
    takeaway:
      'Inspecting records here does not contact any external website, bank, or real system.',
    nextStep:
      'Click Inspect Record to preview EVD-001, EVD-002, or EVD-003, then click Begin Document Processing.',
  },
  extraction: {
    oneLine:
      'Turns plain-text complaint details into structured, clickable clues linked straight back to the exact sentence they came from.',
    examined:
      'Written complaint paragraphs (EVD-001 §1–§5) and structured CSV ledger rows (EVD-003).',
    why:
      'Investigators need clean, searchable fields (URL, amount, account IDs, dates) without losing sight of the original wording.',
    operation:
      'Simulated extraction mapping each structured item back to its exact source paragraph or spreadsheet row.',
    result:
      'Seven extracted items — clearly distinguishing unverified candidate clues from cross-checked transaction details.',
    takeaway:
      'Extracted clues are not automatically proven facts; they must be reviewed and confirmed by the officer.',
    nextStep:
      'Click any row to highlight its source text, then select Confirm Extraction & Continue.',
    terms: [
      { term: 'Source Anchor', meaning: 'The exact paragraph, row, or image region inside an original record where a clue was found.' },
    ],
  },
  assessment: {
    oneLine:
      'Organises what is directly documented, what is only a working theory, and what key questions remain unanswered before running any check.',
    examined:
      'Confirmed extracted clues, original evidence records (EVD-001 to EVD-003), and baseline facts available before analysis.',
    why:
      'Good investigations avoid jumping to conclusions. Separating facts from unknowns prevents bias in the next step.',
    operation:
      'Pre-analysis case assessment and chronological timeline assembly (future correlation hits are intentionally hidden here).',
    result:
      'Three clear buckets: Established from Records, Hypotheses & Candidates, and Unresolved Questions.',
    takeaway:
      'Important facts — such as who owns the website or beneficiary account — are explicitly marked unresolved.',
    nextStep:
      'Click Proceed to Adaptive Planning to choose which permitted check to run first.',
  },
  planning: {
    oneLine:
      'Key innovation screen: the system recommends one logical first check and waits for the officer to Approve it or Reject & switch strategy.',
    examined:
      'Current open questions, available digital indicators (acme-bank-support.test and ACC-DEMO-002), and permitted analysis options.',
    why:
      'CyberLens AI adapts to context and officer judgment rather than forcing every case through the same rigid script.',
    operation:
      'Human-in-the-loop planning gate proposing OP-URL-001 (URL Correlation Analysis) with visible reasons, expected value, and limitations.',
    result:
      'Awaiting your decision: Approve to run OP-URL-001, or Reject to trigger an immediate reassessment.',
    takeaway:
      'No analysis executes without officer approval. Rejecting a strategy does not stop the investigation.',
    nextStep:
      'Choose Approve Proposed Analysis to test the URL check, or Reject / Request Alternative Strategy to see immediate replanning.',
    terms: [
      { term: 'Adaptive Planning', meaning: 'Re-evaluating the best permitted next step whenever an approach is rejected or returns no useful lead.' },
      { term: 'Human-in-the-Loop', meaning: 'The officer reviews and authorises each step; AI supports decisions rather than replacing authority.' },
    ],
  },
  url_analysis: {
    oneLine:
      'Checks the suspicious link against a simulated watchlist — finding zero exact matches, which proves it is inconclusive rather than safe.',
    examined:
      'Candidate URL acme-bank-support.test compared against synthetic watchlist REF-URL-SET-01 and official registry REF-ENT-SET-03.',
    why:
      'To test whether the reported website already appears in approved threat lists or matches ACME Bank’s official domain.',
    operation:
      'Simulated exact-string comparison (OP-URL-001) — no live website is opened or scanned.',
    result:
      'Zero exact matches in REF-URL-SET-01; domain mismatch confirmed against official baseline acme-bank.test.',
    takeaway:
      'Absence from a watchlist never proves a website is safe or legitimate — new scam sites are frequently unlisted.',
    nextStep:
      'Click Continue to Adaptive Reassessment to see how CyberLens AI pivots using the remaining transaction clue.',
  },
  reassessment_alt: {
    oneLine:
      'Explains why the system changed direction after the first check was rejected or inconclusive, and proposes an alternative financial check.',
    examined:
      'Outcome of OP-URL-001 (rejected or zero match) alongside the unexplored transaction record EVD-003.',
    why:
      'When one lead stalls, investigators inspect other lawful, available records instead of halting the case.',
    operation:
      'Adaptive replanning comparing candidate options — including marking website blocking as outside tool authority.',
    result:
      'Recommended alternative OP-TXN-001 (Transaction Relationship Analysis) using beneficiary account ACC-DEMO-002.',
    takeaway:
      'The system clearly distinguishes permitted checks from actions that require separate legal authority (such as Sec. 69A blocking orders).',
    nextStep:
      'Click Approve Alternative Strategy (Run OP-TXN-001) to execute the simulated transaction comparison.',
  },
  txn_analysis: {
    oneLine:
      'Checks the reported transfer recipient (ACC-DEMO-002) against simulated financial alerts and finds a potential match worth formal follow-up.',
    examined:
      'Transfer TXN-DEMO-88412 (ACC-DEMO-001 → ACC-DEMO-002, ₹50,000) compared against REF-FIN-SET-02.',
    why:
      'To determine whether the unknown recipient account reference appears in any prior authorised suspicious-transaction record.',
    operation:
      'Simulated exact identifier matching and date ordering check (OP-TXN-001).',
    result:
      'Potential key match: ACC-DEMO-002 appears in prior synthetic alert SYN-REF-204 (PRIOR-SYN-089, dated 5 days earlier).',
    takeaway:
      'This match is an investigative lead only — it does NOT prove account ownership, identity, intent, or guilt.',
    nextStep:
      'Inspect EVD-003 or REF-FIN-SET-02 if desired, then click Continue to Investigation Reassessment.',
  },
  reassessment_final: {
    oneLine:
      'Combines everything learned from both checks into one honest summary separating facts, potential leads, theories, and open gaps.',
    examined:
      'Combined outputs from OP-URL-001 and OP-TXN-001 plus unresolved questions from the initial assessment.',
    why:
      'So the officer can judge whether the analytical work is ready to be organised for formal review and next-step planning.',
    operation:
      'State consolidation grouped across five distinct reliability categories.',
    result:
      'Case TNCCW-DEMO-001 analytical demo is ready for officer review, with three explicit evidence gaps still open.',
    takeaway:
      'Readiness for officer review does NOT mean the real-world police investigation is finished.',
    nextStep:
      'Click Open Evidence Register to verify the original source records behind each finding.',
  },
  evidence_register: {
    oneLine:
      'Central catalog of the original submitted records, ensuring AI-assisted summaries never replace the primary source files.',
    examined:
      'EVD-001 (complaint text), EVD-002 (screenshot mockup), and EVD-003 (synthetic CSV transaction ledger).',
    why:
      'Digital forensics requires preserving original source metadata, receipt details, and handling history.',
    operation:
      'Evidence catalog inspection with illustrative integrity hashes and handling logs.',
    result:
      'Full visibility into which findings rely on each source record.',
    takeaway:
      'A file hash only checks whether a file changed after recording — it does not prove the contents are true or authentic.',
    nextStep:
      'Open any source record to inspect it, then click Open Relationship Analysis to trace findings visually.',
    terms: [
      { term: 'Cryptographic Hash', meaning: 'A digital fingerprint used to spot if a file was altered after a specific timestamp.' },
    ],
  },
  relationships: {
    oneLine:
      'Interactive map tracing every finding back to its exact evidence, indicators, and reference datasets — with limitations attached.',
    examined:
      'Four findings (FND-001 to FND-004), three evidence files, three extracted indicators, and three reference datasets.',
    why:
      'Officers and supervisors must be able to verify exactly why the system reached each statement.',
    operation:
      'Claim → Evidence → Reasoning → Limitations provenance inspection (Graph or Linked Matrix view).',
    result:
      'Complete traceable chain showing both solid checks and dashed amber potential leads — omitting unsupported links.',
    takeaway:
      'Repeating the same complainant claim in two files is internal consistency, NOT independent corroboration.',
    nextStep:
      'Click any box or line in the diagram to inspect its explanation, then click Generate Draft Investigation Dossier.',
  },
  dossier: {
    oneLine:
      'Organises all 12 investigation sections into a single printable draft report for authorised officer review and reference.',
    examined:
      'Case summary, chronology, evidence & indicator registers, findings, methods, limitations, hashes, legal references, and recommendations.',
    why:
      'To reduce manual report-drafting effort while keeping every claim tied to its original evidence and legal boundaries.',
    operation:
      'Structured draft dossier generation (supports browser print and plain-text draft download).',
    result:
      'A clearly labelled simulated draft dossier reflecting your latest officer review decisions live.',
    takeaway:
      'Not a court order, police charge sheet, or statutory certificate. Supports human review under BNSS 2023 Sec. 193 and BSA 2023 Sec. 61–63.',
    nextStep:
      'Review sections 1–12, optionally Print or Export Draft, then click Proceed to Officer Review.',
  },
  officer_review: {
    oneLine:
      'Final accountability gate: the officer accepts, flags, or rejects every finding and records notes before completing the draft session.',
    examined:
      'Each draft finding (FND-001 to FND-004) with its claim, limitation, and supporting evidence links.',
    why:
      'Law-enforcement accountability stays strictly with the Investigating Officer — never with an automated tool.',
    operation:
      'Human disposition recording with live updates reflected immediately in the draft dossier.',
    result:
      'Recorded draft review summary displaying accepted, flagged, rejected, and pending counts.',
    takeaway:
      'No external filing, website blocking, arrest decision, or notification is triggered by completing this screen.',
    nextStep:
      'Set a disposition for findings, click Record Officer Review (Draft Only), or open Session & Audit to inspect the full log.',
  },
  security_audit: {
    oneLine:
      'Shows who is signed in, which cases are allowed or blocked, and the full chronological record of every simulated action.',
    examined:
      'Active session details, failed sign-in/MFA attempts, case-level access policies, and the unified Audit Log.',
    why:
      'Transparency and traceability ensure every access attempt, denial, triage choice, and analysis can be audited later.',
    operation:
      'Read-only audit log inspection plus controls to simulate session timeout, re-check the policy gate, or log out.',
    result:
      'Filterable record across Access, Security, Patrolling, Analysis, Dossier, and Review events.',
    takeaway:
      'In a real deployment, all security checks and audit logs must be enforced on a protected backend server.',
    nextStep:
      'Filter by event category, test Simulate Session Expiry to see session locking, or click Logout Session to end the demo.',
    terms: [
      { term: 'RBAC (Role-Based Access)', meaning: 'A rule set deciding which screens and cases a user may open based on their assigned role.' },
      { term: 'Audit Log', meaning: 'A time-stamped record of actions (sign-ins, denials, reviews) kept for oversight and accountability.' },
    ],
  },
};
