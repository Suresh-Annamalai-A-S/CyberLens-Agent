import type {
  ComplaintSegment,
  EvidenceRecord,
  ExtractedIndicator,
  FindingRecord,
  GraphEdge,
  GraphNode,
  OperationHistoryEntry,
  ReferenceRecord,
  TimelineEvent,
} from '../types/investigation';

/**
 * Single centrally defined synthetic investigation dataset.
 * All screens read exclusively from this module to guarantee consistency.
 * Every entity, domain (.test), account reference, hash, and timestamp is fictional.
 */
export const CASE_INFO = {
  reference: 'TNCCW-DEMO-001',
  title: 'Suspected Phishing & Financial Cyber Fraud',
  classification: 'Suspected Phishing / Financial Cyber Fraud',
  status: 'Active — Prototype Investigation Support',
  complainantName: 'Ravi Kumar (Fictional)',
  complainantContact: 'REDACTED-DEMO-CONTACT',
  incidentDate: '14 May 2026',
  filedAt: '15 May 2026, 10:15 IST',
  receivedAt: '15 May 2026, 10:30 IST',
  dossierDate: '15 May 2026, 11:45 IST',
  impersonatedEntity: 'ACME Bank (Fictional)',
  legitimateDomain: 'acme-bank.test',
  candidateUrl: 'acme-bank-support.test',
  reportedAmount: '₹50,000',
  reportedAmountNumeric: 50000,
  sourceAccount: 'ACC-DEMO-001',
  beneficiaryAccount: 'ACC-DEMO-002',
  transactionRef: 'TXN-DEMO-88412',
  transactionTimestamp: '14 May 2026, 18:42 IST',
  suspiciousReferenceId: 'SYN-REF-204',
  priorCaseReference: 'PRIOR-SYN-089',
  priorReferenceDate: '09 May 2026',
  officerObservations:
    'Complainant submitted a written account alleging impersonation of ACME Bank (fictional) via an external link, followed by a ₹50,000 transfer. Supporting screenshot and transaction ledger extract attached for structured assessment. No external network probing or account action has been authorised.',
  summary:
    'Fictional complainant Ravi Kumar reports receiving a message purporting to be from ACME Bank directing him to acme-bank-support.test. Following interaction with the page, a transaction of ₹50,000 (TXN-DEMO-88412) was recorded from ACC-DEMO-001 to ACC-DEMO-002 on 14 May 2026 at 18:42 IST.',
};

export const COMPLAINT_SEGMENTS: ComplaintSegment[] = [
  {
    id: 'SEG-1',
    paragraphLabel: 'EVD-001 §1',
    text: 'On 14 May 2026 at approximately 18:25 IST, I (Ravi Kumar, fictional complainant) received an electronic message claiming urgent KYC verification was required for my ACME Bank account.',
    linkedIndicatorId: 'IND-BANK',
  },
  {
    id: 'SEG-2',
    paragraphLabel: 'EVD-001 §2',
    text: 'The message instructed me to open the link acme-bank-support.test and sign in to prevent temporary suspension of banking access. I captured a screenshot of the login screen (submitted as EVD-002).',
    linkedIndicatorId: 'IND-URL',
  },
  {
    id: 'SEG-3',
    paragraphLabel: 'EVD-001 §3',
    text: 'Shortly after interacting with the page, at 18:42 IST on 14 May 2026, an amount of ₹50,000 was transferred out of my account reference ACC-DEMO-001.',
    linkedIndicatorId: 'IND-AMOUNT',
  },
  {
    id: 'SEG-4',
    paragraphLabel: 'EVD-001 §4',
    text: 'My submitted transaction extract (EVD-003) records transaction reference TXN-DEMO-88412 showing ₹50,000 moved from ACC-DEMO-001 to beneficiary account reference ACC-DEMO-002.',
    linkedIndicatorId: 'IND-BEN-ACC',
  },
  {
    id: 'SEG-5',
    paragraphLabel: 'EVD-001 §5',
    text: 'I do not recognise ACC-DEMO-002 and did not intend to authorise a transfer to an unknown recipient. I request appropriate cybercrime investigation support.',
  },
];

export const TRANSACTION_LEDGER_ROWS = [
  {
    txnRef: 'TXN-DEMO-88409',
    timestamp: '14 May 2026, 11:04 IST',
    sourceAccount: 'ACC-DEMO-001',
    beneficiaryAccount: 'ACC-MERCHANT-DEMO',
    amount: '₹1,240',
    channel: 'UPI-DEMO',
    status: 'Settled (Baseline)',
    highlighted: false,
  },
  {
    txnRef: 'TXN-DEMO-88412',
    timestamp: '14 May 2026, 18:42 IST',
    sourceAccount: 'ACC-DEMO-001',
    beneficiaryAccount: 'ACC-DEMO-002',
    amount: '₹50,000',
    channel: 'IMPS-DEMO',
    status: 'Settled (Reported)',
    highlighted: true,
  },
  {
    txnRef: 'TXN-DEMO-88418',
    timestamp: '14 May 2026, 20:15 IST',
    sourceAccount: 'ACC-DEMO-001',
    beneficiaryAccount: 'ACC-UTIL-DEMO',
    amount: '₹650',
    channel: 'UPI-DEMO',
    status: 'Settled (Baseline)',
    highlighted: false,
  },
];

export const TRANSACTION_RAW_CSV = [
  'txn_ref,timestamp_ist,source_account_ref,beneficiary_account_ref,amount_inr,channel,status',
  'TXN-DEMO-88409,2026-05-14 11:04,ACC-DEMO-001,ACC-MERCHANT-DEMO,1240,UPI-DEMO,SETTLED_BASELINE',
  'TXN-DEMO-88412,2026-05-14 18:42,ACC-DEMO-001,ACC-DEMO-002,50000,IMPS-DEMO,SETTLED_REPORTED',
  'TXN-DEMO-88418,2026-05-14 20:15,ACC-DEMO-001,ACC-UTIL-DEMO,650,UPI-DEMO,SETTLED_BASELINE',
].join('\n');

export const EVIDENCE_RECORDS: EvidenceRecord[] = [
  {
    id: 'EVD-001',
    filename: 'complaint_tnccw_demo_001.txt',
    title: 'Complaint Document',
    type: 'Document',
    source: 'Complainant Submission (Officer Intake)',
    receivedAt: '15 May 2026, 10:15 IST',
    sizeLabel: '4.2 KB (synthetic)',
    processingStatus: 'Parsed — Simulated Extraction',
    illustrativeHash: 'DEMO-SHA256-0001-a94f3c8e...d21b7e04',
    summary:
      'Written narrative from fictional complainant Ravi Kumar describing an impersonation message, URL acme-bank-support.test, and a reported ₹50,000 transfer.',
    accessHistory: [
      {
        timestamp: '15 May 2026, 10:15 IST',
        actor: 'IO-DEMO-041',
        action: 'Registered in synthetic case workspace',
      },
      {
        timestamp: '15 May 2026, 10:32 IST',
        actor: 'CyberLens AI (Sim)',
        action: 'Structured indicator extraction executed',
      },
    ],
    relevantFindingIds: ['FND-001', 'FND-002'],
    rawText: COMPLAINT_SEGMENTS.map((s) => `[${s.paragraphLabel}] ${s.text}`).join('\n\n'),
  },
  {
    id: 'EVD-002',
    filename: 'acme_login_capture_demo.png',
    title: 'Suspicious Website Screenshot',
    type: 'Screenshot',
    source: 'Complainant Submission',
    receivedAt: '15 May 2026, 10:22 IST',
    sizeLabel: '318 KB (synthetic mockup)',
    processingStatus: 'Registered — Visual Review Ready',
    illustrativeHash: 'DEMO-SHA256-0002-71b8d421...50f9a2c3',
    summary:
      'Illustrative capture depicting a login prompt displaying the fictional ACME Bank brand while hosted on the non-official address acme-bank-support.test.',
    accessHistory: [
      {
        timestamp: '15 May 2026, 10:22 IST',
        actor: 'IO-DEMO-041',
        action: 'Uploaded to synthetic evidence register',
      },
    ],
    relevantFindingIds: ['FND-001'],
  },
  {
    id: 'EVD-003',
    filename: 'txn_record_demo_001.csv',
    title: 'Synthetic Transaction Record',
    type: 'Transaction Ledger',
    source: 'Complainant Submission (Account Extract)',
    receivedAt: '15 May 2026, 10:30 IST',
    sizeLabel: '1.1 KB (synthetic CSV)',
    processingStatus: 'Parsed — Structured Ledger Verified',
    illustrativeHash: 'DEMO-SHA256-0003-c4e29b10...88af4d69',
    summary:
      'Synthetic transaction ledger showing transfer TXN-DEMO-88412 of ₹50,000 from ACC-DEMO-001 to ACC-DEMO-002 on 14 May 2026 at 18:42 IST.',
    accessHistory: [
      {
        timestamp: '15 May 2026, 10:30 IST',
        actor: 'IO-DEMO-041',
        action: 'Registered in synthetic evidence register',
      },
      {
        timestamp: '15 May 2026, 11:02 IST',
        actor: 'CyberLens AI (Sim)',
        action: 'Cross-referenced against REF-FIN-SET-02 (upon approval)',
      },
    ],
    relevantFindingIds: ['FND-002', 'FND-003'],
    rawText: TRANSACTION_RAW_CSV,
  },
];

export const EXTRACTED_INDICATORS: ExtractedIndicator[] = [
  {
    id: 'IND-URL',
    label: 'Candidate URL',
    value: 'acme-bank-support.test',
    fieldType: 'Domain / URL',
    sourceEvidenceId: 'EVD-001',
    sourceAnchor: 'EVD-001 §2 (also visible in EVD-002)',
    extractionMethod: 'Simulated Pattern & Context Extraction',
    category: 'candidate_indicator',
    note: 'Reserved .test domain used exclusively for this demonstration. Requires correlation before drawing conclusions.',
    relatedSegmentId: 'SEG-2',
  },
  {
    id: 'IND-BANK',
    label: 'Reported Brand Impersonation',
    value: 'ACME Bank (Fictional)',
    fieldType: 'Entity Reference',
    sourceEvidenceId: 'EVD-001',
    sourceAnchor: 'EVD-001 §1',
    extractionMethod: 'Simulated Entity Extraction',
    category: 'source_information',
    note: 'Entity referenced by complainant as the institution allegedly impersonated. Legitimate synthetic domain: acme-bank.test.',
    relatedSegmentId: 'SEG-1',
  },
  {
    id: 'IND-AMOUNT',
    label: 'Reported Transaction Amount',
    value: '₹50,000',
    fieldType: 'Currency Amount',
    sourceEvidenceId: 'EVD-001',
    sourceAnchor: 'EVD-001 §3 (cross-present in EVD-003)',
    extractionMethod: 'Simulated Value Extraction',
    category: 'deterministically_validated',
    note: 'Matches amount field (50000 INR) in structured synthetic ledger EVD-003 (TXN-DEMO-88412).',
    relatedSegmentId: 'SEG-3',
  },
  {
    id: 'IND-SRC-ACC',
    label: 'Source Account Reference',
    value: 'ACC-DEMO-001',
    fieldType: 'Synthetic Account Ref',
    sourceEvidenceId: 'EVD-001',
    sourceAnchor: 'EVD-001 §3–§4 (EVD-003)',
    extractionMethod: 'Simulated Identifier Extraction',
    category: 'deterministically_validated',
    note: 'Synthetic reference identifier. Consistent between EVD-001 narrative and EVD-003 debit record.',
    relatedSegmentId: 'SEG-3',
  },
  {
    id: 'IND-BEN-ACC',
    label: 'Beneficiary Account Reference',
    value: 'ACC-DEMO-002',
    fieldType: 'Synthetic Account Ref',
    sourceEvidenceId: 'EVD-001',
    sourceAnchor: 'EVD-001 §4 (EVD-003)',
    extractionMethod: 'Simulated Identifier Extraction',
    category: 'candidate_indicator',
    note: 'Unknown recipient account reference identified by complainant. Candidate for authorised financial correlation.',
    relatedSegmentId: 'SEG-4',
  },
  {
    id: 'IND-TXN-REF',
    label: 'Transaction Reference',
    value: 'TXN-DEMO-88412',
    fieldType: 'Transaction ID',
    sourceEvidenceId: 'EVD-003',
    sourceAnchor: 'EVD-003 Row 2 (also EVD-001 §4)',
    extractionMethod: 'Structured CSV Field Parsing',
    category: 'deterministically_validated',
    note: 'Exact identifier shared across EVD-001 text and EVD-003 row TXN-DEMO-88412.',
    relatedSegmentId: 'SEG-4',
  },
  {
    id: 'IND-DATE',
    label: 'Incident & Transfer Timestamp',
    value: '14 May 2026, 18:25–18:42 IST',
    fieldType: 'Date / Time',
    sourceEvidenceId: 'EVD-001',
    sourceAnchor: 'EVD-001 §1, §3 & EVD-003 Row 2',
    extractionMethod: 'Temporal Parsing',
    category: 'deterministically_validated',
    note: 'Chronological sequence consistent: reported message ~18:25 IST, ledger transfer at 18:42 IST.',
    relatedSegmentId: 'SEG-1',
  },
];

export const REFERENCE_DATASETS: Record<string, ReferenceRecord> = {
  'REF-URL-SET-01': {
    id: 'REF-URL-SET-01',
    datasetId: 'REF-URL-SET-01',
    datasetName: 'Authorised Synthetic URL Threat Reference Dataset',
    recordType: 'URL Watchlist',
    summary:
      'Local hard-coded watchlist simulating a permitted cyber-threat URL intelligence lookup. No external APIs or network scans performed.',
    entries: [
      {
        key: 'secure-login-verify.test',
        value: 'Previously reported credential-harvesting lure',
        status: 'Exact Entry (No Match to Case)',
        date: '02 May 2026',
      },
      {
        key: 'kyc-update-alert.test',
        value: 'Previously reported KYC SMS impersonation link',
        status: 'Exact Entry (No Match to Case)',
        date: '06 May 2026',
      },
      {
        key: 'bank-reward-claim.test',
        value: 'Previously reported reward-redemption lure',
        status: 'Exact Entry (No Match to Case)',
        date: '11 May 2026',
      },
      {
        key: 'netbank-helpdesk.test',
        value: 'Previously reported support-impersonation link',
        status: 'Exact Entry (No Match to Case)',
        date: '12 May 2026',
      },
    ],
    caveat:
      'Absence of an exact match in REF-URL-SET-01 does NOT establish that acme-bank-support.test is legitimate, safe, or uninvolved in phishing.',
  },
  'REF-ENT-SET-03': {
    id: 'REF-ENT-SET-03',
    datasetId: 'REF-ENT-SET-03',
    datasetName: 'Synthetic Verified Institution Domain Registry',
    recordType: 'Legitimate Domain Registry',
    summary:
      'Reference listing recording the official synthetic domain for fictional ACME Bank.',
    entries: [
      {
        key: 'ACME Bank (Fictional)',
        value: 'acme-bank.test',
        status: 'Official Synthetic Domain',
        date: 'Updated 01 Jan 2026',
        note: 'Candidate URL acme-bank-support.test is NOT listed as an official domain.',
      },
    ],
    caveat:
      'Non-inclusion in this synthetic registry indicates a domain mismatch relative to acme-bank.test, but does not independently identify the domain operator.',
  },
  'REF-FIN-SET-02': {
    id: 'REF-FIN-SET-02',
    datasetId: 'REF-FIN-SET-02',
    datasetName: 'Authorised Synthetic Financial Reference Dataset',
    recordType: 'Financial Reference',
    summary:
      'Local simulated financial reference dataset containing prior reported suspicious transaction references accessible under authorised process.',
    entries: [
      {
        key: 'SYN-REF-204',
        value: 'ACC-DEMO-002',
        status: 'Prior Suspicious Transaction Report',
        date: '09 May 2026',
        note: 'Associated with prior synthetic reference PRIOR-SYN-089 (5 days prior to TXN-DEMO-88412).',
      },
      {
        key: 'SYN-REF-188',
        value: 'ACC-DEMO-905',
        status: 'Prior Suspicious Transaction Report (Unrelated)',
        date: '28 Apr 2026',
        note: 'No match to current case references.',
      },
    ],
    caveat:
      'A prior reference record associating ACC-DEMO-002 with a reported suspicious transaction is an investigative lead only. It does NOT establish account ownership, operator identity, intent, guilt, or responsibility for TNCCW-DEMO-001.',
  },
};

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'TL-1',
    timestamp: '09 May 2026',
    title: 'Prior Synthetic Financial Reference Logged',
    description:
      'Reference SYN-REF-204 recorded ACC-DEMO-002 in connection with a separate reported suspicious transaction (PRIOR-SYN-089). Surfaced only after Transaction Analysis.',
    sourceRef: 'REF-FIN-SET-02 / SYN-REF-204',
    category: 'potential_correlation',
  },
  {
    id: 'TL-2',
    timestamp: '14 May 2026, ~18:25 IST',
    title: 'Fraudulent Communication Reported',
    description:
      'Complainant reports receiving an electronic message impersonating ACME Bank directing access to acme-bank-support.test.',
    sourceRef: 'EVD-001 §1–§2 · EVD-002',
    category: 'source_information',
  },
  {
    id: 'TL-3',
    timestamp: '14 May 2026, 18:42 IST',
    title: '₹50,000 Transfer Recorded',
    description:
      'Transaction TXN-DEMO-88412 transferred ₹50,000 from ACC-DEMO-001 to ACC-DEMO-002 via IMPS-DEMO.',
    sourceRef: 'EVD-003 Row 2 · EVD-001 §3–§4',
    category: 'deterministically_validated',
  },
  {
    id: 'TL-4',
    timestamp: '15 May 2026, 10:15–10:30 IST',
    title: 'Complaint & Initial Records Submitted',
    description:
      'EVD-001 (complaint), EVD-002 (screenshot), and EVD-003 (transaction extract) registered in the workbench.',
    sourceRef: 'EVD-001, EVD-002, EVD-003',
    category: 'source_information',
  },
];

export const INITIAL_ASSESSMENT = {
  established: [
    {
      id: 'EST-1',
      text: 'Complaint EVD-001 documents a reported impersonation of ACME Bank (fictional) referencing URL acme-bank-support.test.',
      sourceRef: 'EVD-001 §1–§2',
      category: 'source_information' as const,
    },
    {
      id: 'EST-2',
      text: 'Submitted screenshot EVD-002 visually depicts a login form bearing ACME Bank branding under address acme-bank-support.test.',
      sourceRef: 'EVD-002',
      category: 'source_information' as const,
    },
    {
      id: 'EST-3',
      text: 'Transaction record EVD-003 documents TXN-DEMO-88412 transferring ₹50,000 from ACC-DEMO-001 to ACC-DEMO-002 on 14 May 2026 at 18:42 IST.',
      sourceRef: 'EVD-003 Row 2',
      category: 'deterministically_validated' as const,
    },
  ],
  hypotheses: [
    {
      id: 'HYP-1',
      text: 'Candidate URL acme-bank-support.test may be a newly deployed or unlisted impersonation site given the domain mismatch with acme-bank.test.',
      sourceRef: 'EVD-001 §2, EVD-002, REF-ENT-SET-03',
      category: 'analytical_hypothesis' as const,
    },
    {
      id: 'HYP-2',
      text: 'Beneficiary account reference ACC-DEMO-002 may have relevance to other reported financial cyber fraud incidents and warrants authorised correlation.',
      sourceRef: 'EVD-003 Row 2',
      category: 'candidate_indicator' as const,
    },
  ],
  unresolved: [
    {
      id: 'UNR-1',
      text: 'No direct confirmation of who registered, hosted, or operated acme-bank-support.test.',
      sourceRef: 'Missing: Registrar / Hosting Records',
      category: 'unresolved_information' as const,
    },
    {
      id: 'UNR-2',
      text: 'No KYC or account-control information establishing who holds or controls ACC-DEMO-002.',
      sourceRef: 'Missing: Authorised Bank KYC Return',
      category: 'unresolved_information' as const,
    },
    {
      id: 'UNR-3',
      text: 'No technical proof linking the operator of acme-bank-support.test to the beneficiary of TXN-DEMO-88412.',
      sourceRef: 'Missing: IP / Session / Downstream Trail',
      category: 'unresolved_information' as const,
    },
  ],
};

export const FINDINGS_DATA: FindingRecord[] = [
  {
    id: 'FND-001',
    title: 'Domain Mismatch & Reported Brand Impersonation',
    category: 'deterministically_validated',
    claim:
      'The submitted screenshot (EVD-002) and complaint narrative (EVD-001) reference acme-bank-support.test displaying ACME Bank branding, which does not match ACME Bank’s official synthetic domain acme-bank.test recorded in REF-ENT-SET-03.',
    evidenceIds: ['EVD-001', 'EVD-002'],
    referenceIds: ['REF-ENT-SET-03'],
    operationCode: 'OP-EXT-001 / OP-URL-001',
    validationStatus: 'Deterministically Validated (String Mismatch)',
    sourceLocations: ['EVD-001 §2', 'EVD-002 (browser address bar & login panel)', 'REF-ENT-SET-03'],
    reasoning:
      'Direct string comparison between the extracted candidate domain (acme-bank-support.test) and the synthetic institution domain registry (acme-bank.test) confirms a domain mismatch. Visual inspection of EVD-002 shows ACME Bank visual branding presented at that mismatched address.',
    contradictions:
      'No direct contradiction among submitted items. However, EVD-001 and EVD-002 originate from the same complainant submission and are not independent server-side confirmations.',
    alternativeExplanations:
      'A third-party vendor subdomain or test page could theoretically exist outside an outdated registry; registry completeness should be verified with the institution.',
    missingInfo: 'Registrar WHOIS history, DNS records, hosting logs, and original message headers.',
    limitations:
      'This comparison does not verify the authenticity of the submitted screenshot against original server logs, nor does it identify who created, registered, or operated acme-bank-support.test.',
  },
  {
    id: 'FND-002',
    title: 'Documented Financial Transfer of ₹50,000',
    category: 'deterministically_validated',
    claim:
      'A financial transfer of ₹50,000 from ACC-DEMO-001 to ACC-DEMO-002 on 14 May 2026 at 18:42 IST (TXN-DEMO-88412) is documented in the submitted synthetic transaction record EVD-003 and is consistent with the complaint narrative in EVD-001.',
    evidenceIds: ['EVD-001', 'EVD-003'],
    referenceIds: [],
    operationCode: 'OP-EXT-001',
    validationStatus: 'Cross-Field Consistent (Submitted Extract)',
    sourceLocations: ['EVD-001 §3–§4', 'EVD-003 Row 2 (TXN-DEMO-88412)'],
    reasoning:
      'Deterministic cross-checking confirms exact consistency across four fields: source account reference (ACC-DEMO-001), beneficiary account reference (ACC-DEMO-002), transfer amount (₹50,000), and transaction reference (TXN-DEMO-88412).',
    contradictions:
      'No field conflict found. Note: EVD-001 restating details from EVD-003 reflects internal consistency, NOT independent bank-side corroboration.',
    alternativeExplanations:
      'Submitted CSV extracts can omit subsequent reversals, disputes, or authorisation context available only in certified core-banking statements.',
    missingInfo: 'Official bank-certified ledger statement, device/IP session log, and reversal status.',
    limitations:
      'The submitted record alone does not verify bank-side settlement finality, who initiated or controlled either account, or the underlying purpose of the transfer.',
  },
  {
    id: 'FND-003',
    title: 'Potential Correlation with Prior Financial Reference (SYN-REF-204)',
    category: 'potential_correlation',
    isCorrelation: true,
    claim:
      'Beneficiary account reference ACC-DEMO-002 appears in the authorised synthetic financial reference dataset (REF-FIN-SET-02) under record SYN-REF-204, dated 09 May 2026, associating the reference with a prior reported suspicious transaction (PRIOR-SYN-089).',
    evidenceIds: ['EVD-003'],
    referenceIds: ['REF-FIN-SET-02'],
    operationCode: 'OP-TXN-001',
    validationStatus: 'Exact Key Match — Uncorroborated Lead',
    sourceLocations: ['EVD-003 Row 2 (beneficiary_account_ref)', 'REF-FIN-SET-02 / SYN-REF-204'],
    reasoning:
      'Exact identifier matching between the beneficiary account reference extracted from EVD-003 (ACC-DEMO-002) and reference dataset entry SYN-REF-204 yields a deterministic key match. Date ordering is consistent: SYN-REF-204 predates TXN-DEMO-88412 by 5 calendar days (09 May 2026 vs. 14 May 2026).',
    contradictions:
      'Unresolved gap: no technical evidence connects ACC-DEMO-002 to acme-bank-support.test or establishes identical actors across both incidents.',
    alternativeExplanations:
      'Account reference could belong to a compromised intermediary, mule account, recycled identifier, or unrelated dispute where the named holder was unaware.',
    missingInfo: 'KYC ownership verification, downstream fund-flow trail, and disposition of PRIOR-SYN-089.',
    limitations:
      'This correlation is strictly a potential investigative lead. It does NOT establish account ownership, operator identity, intent, guilt, common control across incidents, or responsibility for the phishing URL acme-bank-support.test.',
  },
  {
    id: 'FND-004',
    title: 'No Exact Watchlist Match for Candidate URL',
    category: 'unresolved_information',
    claim:
      'No exact match for acme-bank-support.test was found within the configured synthetic URL reference dataset (REF-URL-SET-01).',
    evidenceIds: ['EVD-001', 'EVD-002'],
    referenceIds: ['REF-URL-SET-01'],
    operationCode: 'OP-URL-001',
    validationStatus: 'Inconclusive — Zero Exact Matches',
    sourceLocations: ['EVD-001 §2', 'REF-URL-SET-01 (4 reference entries)'],
    reasoning:
      'Simulated exact-string correlation compared acme-bank-support.test against all four entries in REF-URL-SET-01 and returned zero matches. Accordingly, the URL status remains inconclusive rather than resolved.',
    contradictions:
      'Watchlist absence contrasts with advisory mention INT-2026-101 and brand mismatch FND-001, illustrating watchlist lag rather than safety.',
    alternativeExplanations:
      'Newly created, short-lived, or targeted domains commonly avoid static watchlists during early campaign stages.',
    missingInfo: 'Up-to-date registrar records, passive threat telemetry via lawful channels, and hosting logs.',
    limitations:
      'Absence of a match in a bounded watchlist never proves a URL is legitimate or harmless. Newly created or unlisted domains frequently avoid initial threat-list matches.',
  },
];

export const GRAPH_NODES: GraphNode[] = [
  // Column 1: Original Evidence
  {
    id: 'EVD-001',
    label: 'EVD-001',
    sublabel: 'Complaint Doc',
    kind: 'evidence',
    x: 90,
    y: 95,
    description:
      'Submitted complaint narrative by Ravi Kumar (fictional) describing impersonation message, URL, and ₹50,000 transfer.',
    category: 'source_information',
    sourceRef: 'complaint_tnccw_demo_001.txt',
  },
  {
    id: 'EVD-002',
    label: 'EVD-002',
    sublabel: 'Website Capture',
    kind: 'evidence',
    x: 90,
    y: 230,
    description:
      'Synthetic screenshot showing fictional ACME Bank branding under acme-bank-support.test.',
    category: 'source_information',
    sourceRef: 'acme_login_capture_demo.png',
  },
  {
    id: 'EVD-003',
    label: 'EVD-003',
    sublabel: 'Txn Record CSV',
    kind: 'evidence',
    x: 90,
    y: 365,
    description:
      'Synthetic ledger extract documenting TXN-DEMO-88412 (ACC-DEMO-001 → ACC-DEMO-002, ₹50,000).',
    category: 'source_information',
    sourceRef: 'txn_record_demo_001.csv',
  },
  // Column 2: Extracted Indicators
  {
    id: 'NODE-URL',
    label: 'acme-bank-support.test',
    sublabel: 'Candidate URL',
    kind: 'indicator',
    x: 340,
    y: 135,
    description:
      'Candidate phishing URL extracted from EVD-001 §2 and visually represented in EVD-002.',
    category: 'candidate_indicator',
    sourceRef: 'IND-URL',
  },
  {
    id: 'NODE-TXN',
    label: 'TXN-DEMO-88412',
    sublabel: '₹50,000 · 14 May',
    kind: 'indicator',
    x: 340,
    y: 290,
    description:
      'Transfer record linking ACC-DEMO-001 to ACC-DEMO-002 for ₹50,000 at 18:42 IST.',
    category: 'deterministically_validated',
    sourceRef: 'IND-TXN-REF',
  },
  {
    id: 'NODE-ACC',
    label: 'ACC-DEMO-002',
    sublabel: 'Beneficiary Ref',
    kind: 'indicator',
    x: 340,
    y: 410,
    description:
      'Unknown beneficiary account reference cited in EVD-001 §4 and EVD-003 Row 2.',
    category: 'candidate_indicator',
    sourceRef: 'IND-BEN-ACC',
  },
  // Column 3: Reference Datasets
  {
    id: 'REF-ENT-SET-03',
    label: 'REF-ENT-SET-03',
    sublabel: 'Official: acme-bank.test',
    kind: 'reference',
    x: 605,
    y: 80,
    description:
      'Synthetic registry confirming ACME Bank’s legitimate domain is acme-bank.test.',
    category: 'deterministically_validated',
    sourceRef: 'REF-ENT-SET-03',
  },
  {
    id: 'REF-URL-SET-01',
    label: 'REF-URL-SET-01',
    sublabel: 'URL List (0 Match)',
    kind: 'reference',
    x: 605,
    y: 205,
    description:
      'Synthetic threat-list dataset returning no exact match for acme-bank-support.test.',
    category: 'unresolved_information',
    sourceRef: 'REF-URL-SET-01',
  },
  {
    id: 'SYN-REF-204',
    label: 'SYN-REF-204',
    sublabel: 'REF-FIN-SET-02',
    kind: 'reference',
    x: 605,
    y: 380,
    description:
      'Prior synthetic financial report dated 09 May 2026 referencing ACC-DEMO-002 (PRIOR-SYN-089).',
    category: 'potential_correlation',
    sourceRef: 'REF-FIN-SET-02 / SYN-REF-204',
  },
  // Column 4: Findings
  {
    id: 'FND-001',
    label: 'FND-001',
    sublabel: 'Domain Mismatch',
    kind: 'finding',
    x: 855,
    y: 95,
    description: 'Brand impersonation & domain mismatch relative to acme-bank.test.',
    category: 'deterministically_validated',
  },
  {
    id: 'FND-004',
    label: 'FND-004',
    sublabel: 'URL Inconclusive',
    kind: 'finding',
    x: 855,
    y: 205,
    description: 'No exact match in REF-URL-SET-01; absence of match is not proof of safety.',
    category: 'unresolved_information',
  },
  {
    id: 'FND-002',
    label: 'FND-002',
    sublabel: '₹50,000 Transfer',
    kind: 'finding',
    x: 855,
    y: 310,
    description: 'Documented ₹50,000 transfer TXN-DEMO-88412 consistent across EVD-001 & EVD-003.',
    category: 'deterministically_validated',
  },
  {
    id: 'FND-003',
    label: 'FND-003',
    sublabel: 'Potential Lead',
    kind: 'finding',
    x: 855,
    y: 415,
    description: 'ACC-DEMO-002 matches prior synthetic report SYN-REF-204 (not proof of guilt).',
    category: 'potential_correlation',
  },
];

export const GRAPH_EDGES: GraphEdge[] = [
  {
    id: 'E1',
    from: 'EVD-001',
    to: 'NODE-URL',
    label: 'Extracts',
    kind: 'extracts',
    explanation: 'Candidate URL extracted from complaint paragraph EVD-001 §2.',
    operationCode: 'OP-EXT-001',
  },
  {
    id: 'E2',
    from: 'EVD-002',
    to: 'NODE-URL',
    label: 'Displays',
    kind: 'documents',
    explanation: 'Screenshot EVD-002 depicts the login page at acme-bank-support.test.',
    operationCode: 'OP-EXT-001',
  },
  {
    id: 'E3',
    from: 'EVD-001',
    to: 'NODE-TXN',
    label: 'Cites',
    kind: 'documents',
    explanation: 'Complaint EVD-001 §3–§4 cites ₹50,000 transfer TXN-DEMO-88412.',
    operationCode: 'OP-EXT-001',
  },
  {
    id: 'E4',
    from: 'EVD-003',
    to: 'NODE-TXN',
    label: 'Documents',
    kind: 'documents',
    explanation: 'Ledger CSV EVD-003 Row 2 contains structured fields for TXN-DEMO-88412.',
    operationCode: 'OP-EXT-001',
  },
  {
    id: 'E5',
    from: 'EVD-003',
    to: 'NODE-ACC',
    label: 'Extracts',
    kind: 'extracts',
    explanation: 'Beneficiary account reference ACC-DEMO-002 extracted from EVD-003 Row 2.',
    operationCode: 'OP-EXT-001',
  },
  {
    id: 'E6',
    from: 'NODE-URL',
    to: 'REF-ENT-SET-03',
    label: 'Compares ≠',
    kind: 'compares',
    explanation: 'Domain mismatch detected when compared against legitimate domain acme-bank.test.',
    operationCode: 'OP-URL-001',
  },
  {
    id: 'E7',
    from: 'NODE-URL',
    to: 'REF-URL-SET-01',
    label: '0 Exact Match',
    kind: 'compares',
    explanation: 'Exact lookup against REF-URL-SET-01 returned no match.',
    operationCode: 'OP-URL-001',
    caution: 'No match does not imply the domain is legitimate or safe.',
  },
  {
    id: 'E8',
    from: 'NODE-ACC',
    to: 'SYN-REF-204',
    label: 'Key Match (Lead)',
    kind: 'correlates',
    explanation: 'Exact identifier match on ACC-DEMO-002 with prior synthetic report SYN-REF-204 (09 May 2026).',
    operationCode: 'OP-TXN-001',
    caution: 'Potential correlation only — does not prove ownership, identity, or guilt.',
  },
  {
    id: 'E9',
    from: 'REF-ENT-SET-03',
    to: 'FND-001',
    label: 'Supports',
    kind: 'supports',
    explanation: 'Official domain mismatch supports Finding FND-001.',
    operationCode: 'OP-URL-001',
  },
  {
    id: 'E10',
    from: 'EVD-002',
    to: 'FND-001',
    label: 'Supports',
    kind: 'supports',
    explanation: 'Visual capture of ACME Bank branding under mismatched URL supports FND-001.',
    operationCode: 'OP-EXT-001',
  },
  {
    id: 'E11',
    from: 'REF-URL-SET-01',
    to: 'FND-004',
    label: 'Supports',
    kind: 'supports',
    explanation: 'Zero-match lookup result directly supports inconclusive finding FND-004.',
    operationCode: 'OP-URL-001',
  },
  {
    id: 'E12',
    from: 'NODE-TXN',
    to: 'FND-002',
    label: 'Supports',
    kind: 'supports',
    explanation: 'Consistent cross-record transaction details support Finding FND-002.',
    operationCode: 'OP-EXT-001',
  },
  {
    id: 'E13',
    from: 'SYN-REF-204',
    to: 'FND-003',
    label: 'Lead Link',
    kind: 'correlates',
    explanation: 'Prior reference record supports FND-003 as a potential investigative lead.',
    operationCode: 'OP-TXN-001',
    caution: 'Does not establish responsibility for phishing or common ownership.',
  },
];

export const INITIAL_OPERATION_HISTORY: OperationHistoryEntry[] = [
  {
    id: 'LOG-001',
    operationCode: 'OP-SYS-001',
    title: 'Synthetic Patrol & Case Workspace Ready',
    timestamp: '15 May 2026, 09:40 IST',
    actor: 'CyberLens AI (Sim)',
    category: 'Patrolling',
    status: 'Completed — Intake',
    summary:
      'Loaded 5 approved synthetic intelligence records (INT-2026-101..105) and case file TNCCW-DEMO-001 for prototype review.',
    sourceRef: 'INT-2026-101..105',
  },
];

export const FURTHER_RECOMMENDATIONS = [
  {
    id: 'REC-1',
    priority: 'High',
    title: 'Authorised Financial Record & KYC Request',
    rationale:
      'To resolve ownership and downstream flow of funds related to ACC-DEMO-002 (TXN-DEMO-88412 and SYN-REF-204), the Investigating Officer may seek verified bank statements and KYC records through formal authorised channels.',
    legalBoundary: 'Requires Investigating Officer authorisation and appropriate statutory process.',
  },
  {
    id: 'REC-2',
    priority: 'Medium',
    title: 'Domain Registrar & Hosting Log Preservation',
    rationale:
      'Because REF-URL-SET-01 returned no exact match for acme-bank-support.test, lawful registrar/hosting log preservation can help establish registration timing and operator infrastructure.',
    legalBoundary: 'Outside prototype scope — no live network probing or website takedown performed.',
  },
  {
    id: 'REC-3',
    priority: 'Medium',
    title: 'Cross-Case Assessment of PRIOR-SYN-089',
    rationale:
      'Review underlying verified case documentation for PRIOR-SYN-089 (09 May 2026) to assess whether modus operandi or beneficiary patterns warrant linked investigation.',
    legalBoundary: 'Access subject to role-based permissions and case-level authorisation.',
  },
  {
    id: 'REC-4',
    priority: 'Standard',
    title: 'Electronic Record Certificate Preparation (BSA 2023 Sec. 63)',
    rationale:
      'If original electronic files are relied upon in formal proceedings, obtain the required electronic-record certificates from the appropriate custodian/responsible person.',
    legalBoundary: 'CyberLens AI cannot generate, authenticate, or sign statutory certificates.',
  },
];

export const REJECTION_REASONS = [
  'Prioritise financial trail before external URL checks',
  'Limited confidence in current URL watchlist coverage',
  'Prefer investigating direct monetary loss first',
  'Officer discretion — explore alternate analytical path',
];

export const ALTERNATIVE_STRATEGY_OPTIONS = [
  {
    id: 'OPT-TXN',
    title: 'Transaction Relationship Analysis (Recommended)',
    status: 'Available in Prototype',
    rationale:
      'EVD-003 provides a structured transfer (ACC-DEMO-001 → ACC-DEMO-002, ₹50,000) that can be deterministically cross-checked against authorised synthetic financial reference dataset REF-FIN-SET-02.',
    recommended: true,
  },
  {
    id: 'OPT-HOSTING',
    title: 'Domain Registration & Hosting Log Review',
    status: 'Outside Prototype Scope',
    rationale:
      'Would require querying external registrar/WHOIS/hosting logs via lawful process. Excluded from this offline concept prototype — flagged as a downstream recommendation for the officer.',
    recommended: false,
  },
  {
    id: 'OPT-TAKEDOWN',
    title: 'Website Blocking / Takedown Action',
    status: 'Not Permitted in Tool',
    rationale:
      'CyberLens AI does not block or take down websites. Blocking/takedown requires applicable legal authority and authorised orders (e.g. Section 69A IT Act process where applicable).',
    recommended: false,
  },
];

export const SECURITY_PRINCIPLES = [
  { label: 'Role-Based Access', note: 'Proposed design control (simulated role: IO-DEMO-041)' },
  { label: 'Case-Level Isolation', note: 'Proposed design control (single isolated case view)' },
  { label: 'Least Privilege', note: 'External tool execution requires explicit approval' },
  { label: 'Audit Logging', note: 'Operation history tracked within client-side session' },
  { label: 'Encryption & Retention', note: 'Target architecture principle — not implemented in UI demo' },
];
