const SECTIONS = [
  { id: 1, title: "Ownership, Approvals & Version Control" },
  { id: 2, title: "Policy Objectives, Scope, Purpose & Review" },
  { id: 3, title: "Bank's Business, Risk Culture & Products" },
  { id: 4, title: "Organization Structure, Roles & Responsibilities" },
  { id: 5, title: "Credit Risk Management (Lists, Insiders & Limits)" },
  { id: 6, title: "Credit Risk Management Process & Approval Grids" },
  { id: 7, title: "Credit Risk Mitigation & Collateral Management" },
  { id: 8, title: "Delinquency Management & Loan Workout" },
  { id: 9, title: "Portfolio Management & Risk Reporting" },
  { id: 10, title: "Specialized Lending Policy" },
  { id: 11, title: "ESRM, Appendices & Risk Identification Matrix" },
  { id: 12, title: "Digital Lending, Risk Appetite & Abbreviations" }
];

const QUESTIONS = [
  // ==================== SECTION 1 ====================
  {
    id: "s1-q1",
    section: 1,
    diff: "EXPERT",
    q: "Under ABP.CRM.1113.019 (July 2023), how is policy ownership divided between Section 1.2 and the Document Information table?",
    o: [
      "The Chief Risk Officer (CRO) is Policy Owner; Gregory Jobome (ED, Risk Management Division) is Document Owner",
      "Gregory Jobome is Policy Owner; Adeola Orimoloye is Document Owner",
      "The Board Credit Committee is Policy Owner; Roosevelt Ogbonna is Document Owner",
      "The Management Credit Committee is Policy Owner; Adesoji Olasoko is Document Owner"
    ],
    a: 0,
    e: "Section 1.2 (p. 12) vests CPG ownership in the Chief Risk Officer (CRO), whereas the Document Information table (p. 13) lists Gregory Jobome (ED, Risk Management Division) as Document Owner."
  },
  {
    id: "s1-q2",
    section: 1,
    diff: "HARD",
    q: "Which version of the Policy Guide consolidated the Access Bank and Diamond Bank credit policies, and who prepared it?",
    o: [
      "Version 5.0 in June 2018, prepared by Samuel Oladimeji",
      "Version 6.0 in February 2019, prepared by Jumoke Akande",
      "Version 8.0 in August 2020, prepared by Benjamin Uzoka",
      "Version 7.0 in September 2019, prepared by Inyang Nsikan"
    ],
    a: 1,
    e: "The Revision History table (p. 13) records Version 6.0 (February 2019), prepared by Jumoke Akande, as the consolidation of Access and Diamond Credit policies."
  },
  {
    id: "s1-q3",
    section: 1,
    diff: "HARD",
    q: "Which two structural/regulatory updates occurred in Version 10.0 (October 2021) and Version 11.0 (May 2022) respectively?",
    o: [
      "BOFIA 2020 alignment (v10.0) and IFRS 9 impairment update (v11.0)",
      "Basel 3 requirements (v10.0) and changes arising from the new Holding Company structure (v11.0)",
      "Basel 2 IRB transition (v10.0) and CBN Prudential Guidelines consolidation (v11.0)",
      "Digital Lending framework addition (v10.0) and ESRM Equator Principles adoption (v11.0)"
    ],
    a: 1,
    e: "Page 13 shows Version 10.0 (Oct 2021, Benjamin Uzoka) updated the policy with Basel 3 requirements, while Version 11.0 (May 2022, Adeola Orimoloye) incorporated changes from the new Holding Company structure."
  },
  {
    id: "s1-q4",
    section: 1,
    diff: "EXPERT",
    q: "Among the Document Reviewers listed on page 14, which pairing of Name and exact Designation is accurate?",
    o: [
      "Babatunde Aro — Unit Head, Global Advisory Compliance",
      "Joseph Osogbue — Head, Head Office Compliance",
      "Paul Asiemo — Group Head, Market Risk & Analytics",
      "Femi Jaiyeola — Head, Credit Governance"
    ],
    a: 2,
    e: "On page 14, Paul Asiemo is Group Head, Market Risk & Analytics. Joseph Osogbue is Unit Head, Global Advisory Compliance; Babatunde Aro is Head, Head Office Compliance; Femi Jaiyeola is Group Head, Conduct & Compliance; Edmund Otaigbe is Head, Credit Governance."
  },
  {
    id: "s1-q5",
    section: 1,
    diff: "HARD",
    q: "What was the exact title assigned to Volume 4.0 in October 2015, and who prepared it?",
    o: [
      "'Credit Risk Management Policy Guide', prepared by Samuel Oladimeji",
      "'Credit Risk Management Policy and Portfolio Plan', prepared by Inyang Nsikan",
      "'Enterprise Credit Risk Framework', prepared by Jumoke Akande",
      "'Consolidated Credit Policy Manual', prepared by Benjamin Uzoka"
    ],
    a: 1,
    e: "The Revision History (p. 13) lists Volume 4.0 (October 2015) as 'Credit Risk Management Policy and Portfolio Plan', prepared by Inyang Nsikan."
  },
  {
    id: "s1-q6",
    section: 1,
    diff: "EXPERT",
    q: "In the Policy Approval Log (p. 301), what function did Gregory Jobome perform on 2023-08-17 before Roosevelt Ogbonna signed off?",
    o: [
      "Reviewed By",
      "Unit Head Approval",
      "Concurred By",
      "Requested By"
    ],
    a: 2,
    e: "Page 301 records Gregory Jobome (ED, Risk Management) as 'Concurred By' on 2023-08-17 10:29:15, immediately before Roosevelt Ogbonna (MD/CEO) under 'Approved By'."
  },
  {
    id: "s1-q7",
    section: 1,
    diff: "HARD",
    q: "Under Section 1.1, personnel with lending responsibilities must acquaint themselves with the Bank's Credit Policy and which three Nigerian regulatory domains?",
    o: [
      "Nigerian banking, accounting, and tax regulations",
      "Nigerian corporate, securities, and labour regulations",
      "Basel III, IFRS, and CBN foreign exchange regulations",
      "BOFIA 2020, CAMA, and EFCC anti-money laundering regulations"
    ],
    a: 0,
    e: "Section 1.1 (p. 12) states personnel with lending responsibilities must acquaint themselves with the Credit Policy as well as 'the Nigerian banking, accounting and tax regulations.'"
  },
  {
    id: "s1-q8",
    section: 1,
    diff: "EXPERT",
    q: "Which combination accurately matches the Document Reviewer with their exact title on page 14?",
    o: [
      "Virginie Nowak — Group Head, Corporate Counsel",
      "Robert Imowo — Group Head, Customer Experience",
      "Adesoji Olasoko — Group Head, Credit Risk Management",
      "Christiana Akinde — Head, Group Internal Audit"
    ],
    a: 2,
    e: "Page 14 lists Adesoji Olasoko as Group Head, Credit Risk Management (Virginie Nowak = Customer Experience; Robert Imowo = Corporate Counsel; Christiana Akinde = Operational Risk Management; Omobola Faleye = Group Internal Audit)."
  },
  {
    id: "s1-q9",
    section: 1,
    diff: "HARD",
    q: "Which two individuals appear in the Policy Approval Log (p. 300) as 'Unit Head Approval' and 'Reviewed By' respectively in August 2023?",
    o: [
      "Adeyinka Jones (Unit Head Approval) and Kazeem Mohammed (Reviewed By)",
      "Adeola Orimoloye (Unit Head Approval) and Edmund Otaigbe (Reviewed By)",
      "David Enilolobo (Unit Head Approval) and Omobola Faleye (Reviewed By)",
      "Adesoji Olasoko (Unit Head Approval) and Femi Jaiyeola (Reviewed By)"
    ],
    a: 0,
    e: "Page 300 lists Requested By: Adeola Orimoloye (2023-08-04), Unit Head Approval: Adeyinka Jones (2023-08-09), and Reviewed By: Kazeem Mohammed (2023-08-10)."
  },
  {
    id: "s1-q10",
    section: 1,
    diff: "HARD",
    q: "Who prepared Versions 8.0, 9.0, and 10.0 consecutively, and what Risk Rating is assigned to the policy on page 299?",
    o: [
      "Jumoke Akande; Risk Rating: Medium",
      "Benjamin Uzoka; Risk Rating: High",
      "Adeola Orimoloye; Risk Rating: Critical",
      "Samuel Oladimeji; Risk Rating: Moderate"
    ],
    a: 1,
    e: "Page 13 shows Benjamin Uzoka prepared Versions 8.0, 9.0, and 10.0 (2020–2021). Page 299 assigns the Credit Risk Management Policy a Risk Rating of 'High'."
  },

  // ==================== SECTION 2 ====================
  {
    id: "s2-q1",
    section: 2,
    diff: "HARD",
    q: "How does Section 2.1 define the Core Objective of the Credit Risk Management Policy Guide?",
    o: [
      "Eliminating all NPLs across both the Banking Book and Trading Book",
      "Enabling maximization of returns on the credit risk portfolio from a risk-adjusted perspective in the Banking Book",
      "Standardizing loan pricing across subsidiaries for uniform net interest margin",
      "Ensuring zero regulatory breaches across CBN, Basel, and SEC frameworks"
    ],
    a: 1,
    e: "Section 2.1 (p. 15) defines the core objective as maximizing returns on the bank's credit risk portfolio from a risk-adjusted perspective through robust CRM systems in the Banking Book."
  },
  {
    id: "s2-q2",
    section: 2,
    diff: "EXPERT",
    q: "Which category of exposures is explicitly EXCLUDED from Credit Risk Policy coverage under Section 2.4?",
    o: [
      "Off-balance sheet contingent exposures to sovereign entities",
      "Counterparty credit risk exposures in the Banking Book",
      "Exposures in the Trading Book subject to market risk capital charge under the Market Risk Policy",
      "Specialized lending exposures originated by Corporate & Investment Banking"
    ],
    a: 2,
    e: "Section 2.4 (p. 16) explicitly excludes exposures in the Trading Book that are subject to market risk capital charge under the Market Risk Policy of the Bank."
  },
  {
    id: "s2-q3",
    section: 2,
    diff: "HARD",
    q: "Which four Strategic Business Units (SBUs) are explicitly listed under Coverage in Section 2.4?",
    o: [
      "Corporate Banking, Institutional Banking, Commercial Banking, and Private Banking",
      "Corporate & Investment Banking, Commercial Banking, Retail Banking North, and Retail Banking South",
      "Treasury, Corporate Banking, SME Banking, and African Subsidiaries",
      "Wholesale Banking, Public Sector, Digital Banking, and Retail Banking"
    ],
    a: 1,
    e: "Section 2.4 (p. 15) enumerates Corporate & Investment Banking, Commercial Banking, Retail Banking North, and Retail Banking South."
  },
  {
    id: "s2-q4",
    section: 2,
    diff: "EXPERT",
    q: "Under Section 2.6, what dual written evidence is required to validate BOD approval of risk management policies?",
    o: [
      "MCC minutes and endorsement by the Chief Risk Officer",
      "A Board Extract and the signature of the Managing Director",
      "A resolution signed by the BCC Chairman and Company Secretary",
      "A Board Extract countersigned by Head, Risk Quality Assurance and External Auditors"
    ],
    a: 1,
    e: "Section 2.6 (p. 17) mandates that Board approval be evidenced in writing through a Board Extract and by the signature of the Managing Director."
  },
  {
    id: "s2-q5",
    section: 2,
    diff: "EXPERT",
    q: "If a subsidiary country institutes a local policy AT VARIANCE with Head Office policies, what approval rule applies under Section 2.6?",
    o: [
      "Country MD and Regional Head of Risk approval suffices with local regulator consent",
      "Variance from Head Office policy is strictly prohibited under all circumstances",
      "It must be approved at the same level required for Head Office policies",
      "It requires Country Board endorsement and annual MCC ratification"
    ],
    a: 2,
    e: "Section 2.6 (p. 17) states: 'Any local policy that is at variance to Head Office policies must be approved at the same level for the Head Office policies.'"
  },
  {
    id: "s2-q6",
    section: 2,
    diff: "EXPERT",
    q: "For an independent local policy in a subsidiary (addressing issues NOT in Head Office policies), what full approval chain applies?",
    o: [
      "Country Head of CRM and Country MD approval only",
      "Country Head of CRM + Country MD approval, endorsement by Credit Risk Management (Group Office), and approval by the MD",
      "Endorsement by MCC and final approval by the Country Board Credit Committee",
      "Approval by Head, Risk Quality Assurance and ratification by Subsidiary Audit Committee"
    ],
    a: 1,
    e: "Section 2.6 (p. 17) requires approval by the Country Head of CRM and Country MD, endorsement by Credit Risk Management (Group Office), and approval by the MD."
  },
  {
    id: "s2-q7",
    section: 2,
    diff: "HARD",
    q: "Under Section 2.8, written proposals for policy additions or modifications must first be presented by the initiating officer to whom?",
    o: [
      "The Group Head, Corporate Counsel",
      "The Head, Risk Quality Assurance",
      "The Chairman of the Board Credit Committee",
      "The Head, Group Internal Audit"
    ],
    a: 1,
    e: "Section 2.8 (p. 18) stipulates written proposals be presented to the Head, Risk Quality Assurance to ensure due process and evaluate proposed revisions before going to MCC, BCC, and BOD."
  },
  {
    id: "s2-q8",
    section: 2,
    diff: "HARD",
    q: "What is the minimum mandatory review frequency for the Credit Risk Management Policy Guide under Sections 2.7 and 2.8?",
    o: [
      "Semi-annually",
      "Quarterly",
      "At least on an annual basis",
      "Every two years unless triggered by CBN circular"
    ],
    a: 2,
    e: "Sections 2.7 and 2.8 (pp. 17–18) mandate reviewing credit risk management policies at least on an annual basis."
  },
  {
    id: "s2-q9",
    section: 2,
    diff: "HARD",
    q: "Unless stated otherwise, how must any reference to 'Head of Credit Risk Management' in the Guide be interpreted (Section 2.6)?",
    o: [
      "The Group Head, Credit Risk Management at the relevant SBU",
      "The Chief Risk Officer at the Head Office",
      "The Executive Director supervising Credit Administration",
      "The Chairman of the Management Credit Committee"
    ],
    a: 1,
    e: "Section 2.6 (p. 17) clarifies that any reference to the Head of Credit Risk Management means the Chief Risk Officer at the Head Office unless stated otherwise."
  },
  {
    id: "s2-q10",
    section: 2,
    diff: "HARD",
    q: "Under Section 2.8.1, what formal requirement applies whenever approval is given by a designee instead of the primary authority?",
    o: [
      "Verbal confirmation in MCC minutes suffices if ratified within 30 days",
      "The designation must be in writing stating terms such as period covered and any restrictions on the designee's powers",
      "Only Executive Directors may appoint designees, and only below N100 million",
      "A designee may act only if the primary authority is absent for >14 days"
    ],
    a: 1,
    e: "Section 2.8.1 (p. 18) requires written designation stating the terms, including period covered and any restrictions on the designee's powers."
  },

  // ==================== SECTION 3 ====================
  {
    id: "s3-q1",
    section: 3,
    diff: "HARD",
    q: "In Section 3.1–3.2, what Top Corporates market share target and Risk Management philosophy are stated?",
    o: [
      "30% market share; 'aggressive yet hedged risk appetite'",
      "25% market share; 'moderate and guarded risk attitude'",
      "20% market share; 'zero-tolerance risk posture'",
      "35% market share; 'opportunistic risk-return balance'"
    ],
    a: 1,
    e: "Section 3.1 (p. 19) sets a 25% market share target for Top Corporates, and Section 3.2 (p. 19) states a 'moderate and guarded risk attitude'."
  },
  {
    id: "s3-q2",
    section: 3,
    diff: "EXPERT",
    q: "How is the Credit Officer Risk Rating (CORR) derived in Section 3.4, and which component carries a higher weight?",
    o: [
      "Credit Origination and Collateral Perfection; Origination carries higher weight",
      "Administration (including Limit Management) and Monitoring; Monitoring carries a higher weight",
      "Portfolio Yield and NPL Ratio; NPL Ratio carries higher weight",
      "Documentation Completeness and Recovery Rate; Documentation carries higher weight"
    ],
    a: 1,
    e: "Pages 21–22 derive CORR from Credit Administration (with Limit Management) and Monitoring, assigning Monitoring a higher weight to reduce impairment charges and preserve profitability."
  },
  {
    id: "s3-q3",
    section: 3,
    diff: "EXPERT",
    q: "Which CORR Grid threshold and risk grading mapping is accurate under Section 3.4?",
    o: [
      "CORR 1: 10% (Low); CORR 2: 25% (Moderate); CORR 3: 50% (High)",
      "CORR 1: 5% (Low Risk); CORR 2: 20% (Moderate Risk); CORR 3: 45% (Above average Risk); CORR 4: >45% (High Risk)",
      "CORR 1: 5% (Low); CORR 2: 15% (Moderate); CORR 3: 35% (Above average); CORR 4: >35% (High)",
      "CORR 1: <10% (Low); CORR 2: 20% (Moderate); CORR 3: 40% (High); CORR 4: >60% (Critical)"
    ],
    a: 1,
    e: "The CORR Grid (p. 22) defines CORR 1 = 5% (Low Risk), CORR 2 = 20% (Moderate Risk), CORR 3 = 45% (Above average Risk), and CORR 4 = >45% (High Risk)."
  },
  {
    id: "s3-q4",
    section: 3,
    diff: "EXPERT",
    q: "Who are the target participants and faculty for the Risk Appreciation Programme (RAP) under Section 3.4.1?",
    o: [
      "Only RMs with CORR 4; Faculty consists solely of External Consultants",
      "All Group Heads, Senior Lending Officers with 'Above Average' or 'High' CORR, Senior Officers running 'Complex' products/processes, Subsidiary MDs; Faculty = ED Risk, Head Group HR, MD, and External Resource",
      "All Credit Analysts below AGM; Faculty = CRO and Head of Internal Audit",
      "Only Subsidiary MDs and Zonal Heads; held semi-annually on a fixed calendar"
    ],
    a: 1,
    e: "Section 3.4.1 (p. 23) lists those target participants, sets Faculty as ED Risk, Head Group HR, Managing Director, and External Resource, and states RAP is held on a need basis."
  },
  {
    id: "s3-q5",
    section: 3,
    diff: "HARD",
    q: "What minimum Leverage Ratio (Section 3.5.4) and Liquidity Coverage Ratio (Section 3.5.9) must Access Bank maintain at all times?",
    o: [
      "Minimum Leverage Ratio of 3% and LCR of at least 80%",
      "Minimum Leverage Ratio of 4% and LCR of at least 100%",
      "Minimum Leverage Ratio of 5% and LCR of at least 110%",
      "Minimum Leverage Ratio of 6% and LCR of at least 120%"
    ],
    a: 1,
    e: "Section 3.5.4 (p. 25) mandates a minimum 4% leverage ratio at all times; Section 3.5.9 (p. 25) requires HQLA at least equal to net cash outflows (LCR ≥ 100%)."
  },
  {
    id: "s3-q6",
    section: 3,
    diff: "EXPERT",
    q: "How does Section 3.5 distinguish Settlement Risk (3.5.5) from Clearing Risk (3.5.6)?",
    o: [
      "Settlement risk occurs only in FX forwards; Clearing risk occurs only in securities lending",
      "Settlement risk is simultaneous exchange of value on same value date before verifying payment receipt; Clearing risk is transferring funds on customer instructions before receiving reimbursement/account funding",
      "Settlement risk is borne by the clearing house; Clearing risk is borne by the counterparty bank",
      "Settlement risk lasts 30 days post-maturity; Clearing risk occurs strictly pre-settlement"
    ],
    a: 1,
    e: "Page 25 defines Settlement Risk as paying/delivering in a simultaneous value-date exchange before verifying receipt, and Clearing Risk as transferring funds per customer instructions before reimbursement/funding."
  },
  {
    id: "s3-q7",
    section: 3,
    diff: "HARD",
    q: "Which product tenor limits are accurately stated in Section 3.6?",
    o: [
      "Time Loan ≤ 1 year; Revolving Credit ≤ 3 years; Overdraft max 12 months; Temporary Overdraft max 30 days per request",
      "Time Loan ≤ 2 years; Revolving Credit ≤ 5 years; Overdraft max 24 months; Temporary Overdraft max 60 days",
      "Time Loan ≤ 6 months; Revolving Credit ≤ 2 years; Overdraft max 12 months; Temporary Overdraft max 15 days",
      "Time Loan ≤ 1 year; Revolving Credit ≤ 3 years; Overdraft max 18 months; Temporary Overdraft max 45 days"
    ],
    a: 0,
    e: "Sections 3.6.1–3.6.3 (pp. 28–29): Time loan ≤ 1 yr (Term loan > 1 yr); Revolving credit ≤ 3 yrs; Overdraft max 12 mos; Temporary Overdraft ≤ 30 days per request."
  },
  {
    id: "s3-q8",
    section: 3,
    diff: "EXPERT",
    q: "Under Section 3.6.5 (Warehouse Financing), which governance and operational conditions are mandatory?",
    o: [
      "Agent approved by Head of Credit Admin; capital goods; max 24 months; LIFO release",
      "Agent approved by MCC on CRO/ED Risk recommendation; fast-moving consumer goods; max tenor 12 months; FIFO stock release",
      "Agent approved by Business ED; any industrial goods; max 18 months; annual stock-take",
      "Agent approved by BCC; 50% forced sale value; max 12 months; FIFO release"
    ],
    a: 1,
    e: "Section 3.6.5 (p. 30) mandates MCC approval of warehousing agent (recommended by CRO/ED Risk), FMCGs only, max tenor 12 months, FIFO release, periodic stock-taking, and adequate forced sale value."
  },
  {
    id: "s3-q9",
    section: 3,
    diff: "EXPERT",
    q: "Which rules govern Federal Government MDA contingents and offshore guarantees under Section 3.6.12?",
    o: [
      "FGN/MDA contingents require fixed 12-month expiry; offshore guarantees use normal grid",
      "FGN/MDA contingent exposures may be open-ended until returned/discharged; guarantees supporting offshore facilities are strongly discouraged and require approval at the next higher level above the Credit Facilities Approval grid",
      "Backup direct facilities are waived for FGN contingents; offshore guarantees need CBN Governor sign-off",
      "FGN/MDA guarantees require 100% cash cover; offshore guarantees approved by RM + Head of Risk"
    ],
    a: 1,
    e: "Section 3.6.12 (pp. 33–34) allows open-ended contingent exposures for FGN/MDAs, requires a simultaneous backup direct facility, and escalates offshore facility guarantees to the next higher approval level."
  },
  {
    id: "s3-q10",
    section: 3,
    diff: "HARD",
    q: "When Access Bank intermediates Commercial Papers (CP) WITHOUT a bank guarantee (Section 3.6.13), what is its tenor and risk profile?",
    o: [
      "Tenors 180–365 days; 50% contingent credit exposure",
      "Typical CP tenors are 30–180 days; without a guarantee, the Bank acts in an agency role earning a fee without direct exposure, though exposed to reputation risk",
      "Tenors 90–270 days; 100% issuer risk",
      "Tenors 30–180 days; zero reputation or operational risk"
    ],
    a: 1,
    e: "Section 3.6.13 (p. 35) states CPs typically run 30–180 days; unguaranteed CPs carry no direct credit exposure (fee-based agency role), but expose the bank to reputation risk."
  },

  // ==================== SECTION 4 ====================
  {
    id: "s4-q1",
    section: 4,
    diff: "HARD",
    q: "How are Credit Risk Roles and Responsibilities divided across the three organizational levels in Section 4.2?",
    o: [
      "Strategic (BCC), Tactical (CRO), Execution (Relationship Managers)",
      "Policy (BOD), Monitoring (MCC & Criticized Assets Committee), Operational (Credit Risk Management department)",
      "Governance (Internal Audit), Underwriting (MCC), Recovery (Remedial Assets Unit)",
      "Oversight (CBN), Approval (MD/CEO), Origination (Market-Facing SBUs)"
    ],
    a: 1,
    e: "Section 4.2 (p. 36) specifies Policy (BOD), Monitoring (MCC and Criticized Assets Committee), and Operational (Credit Risk Management department)."
  },
  {
    id: "s4-q2",
    section: 4,
    diff: "EXPERT",
    q: "Under Section 4.2.1.1, how often must the BOD review (1) credit risk strategy/policy and (2) overall credit risk exposure against available capital?",
    o: [
      "Both semi-annually",
      "Strategy/policy at least annually; overall credit risk exposure against available capital quarterly",
      "Strategy/policy every two years; exposure against capital monthly",
      "Both quarterly at BCC meetings"
    ],
    a: 1,
    e: "Page 37 mandates at least annual review of credit risk strategy/policy and quarterly review of overall credit risk exposure relative to available capital."
  },
  {
    id: "s4-q3",
    section: 4,
    diff: "EXPERT",
    q: "When may the Board Credit Committee (BCC) approve changes to credit risk policy guidelines during the currency of a BOD-approved policy (Section 4.2.1.2)?",
    o: [
      "Whenever an SBU requests higher yield targets",
      "Only for genuine reasons: regulatory changes and unexpected changes in business scenario",
      "Only for Retail Credit Product Programs below N5 million",
      "Whenever MCC lacks quorum"
    ],
    a: 1,
    e: "Section 4.2.1.2 (p. 38) restricts mid-cycle BCC policy guideline changes to genuine reasons: regulatory changes and unexpected changes in business scenario."
  },
  {
    id: "s4-q4",
    section: 4,
    diff: "HARD",
    q: "What are the meeting frequencies of the Management Credit Committee (MCC) for (a) CPG policy review and (b) facility requests (Section 4.2.1.4)?",
    o: [
      "Quarterly for policy review; weekly for facility requests",
      "At least once a year for CPG policy review/direction setting; bi-weekly for facility requests",
      "Semi-annually for policy review; monthly for facility requests",
      "Bi-annually for policy review; daily by circulation for facility requests"
    ],
    a: 1,
    e: "Section 4.2.1.4 (p. 41) requires MCC to meet at least annually for CPG policy review and bi-weekly to consider facility requests."
  },
  {
    id: "s4-q5",
    section: 4,
    diff: "EXPERT",
    q: "Which combination accurately defines a valid quorum for an MCC meeting under Section 4.2.1.4?",
    o: [
      "Chairman/Vice Chairman, Head of Internal Audit, and any three Group Heads",
      "Chairman/Vice Chairman, Secretary (Credit Governance Team), Legal Dept representative, at least two other Group/Zonal/Sector Heads not below AGM, and a Group Head/Head of Risk in CRM",
      "MD/CEO, ED Risk Management, Group Treasurer, and all SBU Executive Directors",
      "Chairman/Vice Chairman, Chief Compliance Officer, and one Senior Manager from CRM"
    ],
    a: 1,
    e: "Page 41 defines MCC quorum as: Chairman or Vice Chairman, Secretary (Credit Governance), Legal Dept rep, at least two Group/Zonal/Sector Heads not below AGM, and a Group Head/Head of Risk in CRM."
  },
  {
    id: "s4-q6",
    section: 4,
    diff: "EXPERT",
    q: "What arrears window defines Criticized Assets reviewed by CAC, what early-warning trigger applies, and how often does CAC convene (Sections 4.2.1.5–4.2.1.6)?",
    o: [
      "Arrears >60 to <180 days; 15 days no movement; meets monthly",
      "Arrears >90 days but <360 days; little/no movement within 30 days reviewed for early warning signs; convenes at least once every quarter",
      "Arrears >30 to <90 days; 60 days no movement; meets bi-weekly",
      "Arrears >=360 days only; 90 days no movement; meets semi-annually"
    ],
    a: 1,
    e: "Pages 41–42 define Criticized Assets as arrears >90 to <360 days (with ≤30 days inactivity flagged for early warning) and mandate quarterly CAC meetings."
  },
  {
    id: "s4-q7",
    section: 4,
    diff: "EXPERT",
    q: "Under Credit Admin & Documentation (Section 4.2.2.2), how often are collateral policy breaches reported to MCC, and who audits custody of security records at least semi-annually?",
    o: [
      "Reported quarterly to BCC; audited annually by Group Internal Audit",
      "Reported monthly to MCC; audited at least semi-annually by the Conduct and Compliance function",
      "Reported weekly to CRO; audited quarterly by Legal Department",
      "Reported monthly to CAC; audited semi-annually by External Auditors"
    ],
    a: 1,
    e: "Page 44 requires monthly collateral breach reporting to MCC and at least semi-annual audits of security document custody by Conduct and Compliance."
  },
  {
    id: "s4-q8",
    section: 4,
    diff: "HARD",
    q: "Which daily monitoring cadence is mandated for Loan Monitoring under Section 4.2.2.4?",
    o: [
      "Weekly review of sanctioned transactions and monthly review of overdrawn OD accounts",
      "Daily review of all sanctioned transactions and review of over-line/status of overdrawn accounts every morning",
      "Monthly review of sanctioned transactions and quarterly review of OD swings",
      "Bi-weekly review of restructured accounts only"
    ],
    a: 1,
    e: "Section 4.2.2.4 (p. 45) mandates daily review of all sanctioned transactions and morning review of over-line/status of overdrawn OD accounts."
  },
  {
    id: "s4-q9",
    section: 4,
    diff: "HARD",
    q: "What role does the Project Monitoring Unit play for challenged project/object facilities where the borrower lacks competence (Section 4.2.2.7)?",
    o: [
      "Immediate transfer to Remedial Assets Management Unit for liquidation",
      "Providing a structured project management approach where repayment is premised on expected asset cash flows",
      "Requiring the Relationship Manager to assume direct SPV management",
      "Converting debt into equity without MCC approval"
    ],
    a: 1,
    e: "Section 4.2.2.7 (p. 47) requires Project Monitoring Unit to provide a structured project management approach for challenged facilities reliant on asset cash flows."
  },
  {
    id: "s4-q10",
    section: 4,
    diff: "HARD",
    q: "Which unit monitors CBN and DFI-sourced on-lending facilities and handles their regulatory reporting (Section 4.2.2.8)?",
    o: [
      "Credit Portfolio Management Unit",
      "On-Lending Schemes Risk Management Unit",
      "Remedial Assets Management Unit",
      "Global Advisory Compliance Unit"
    ],
    a: 1,
    e: "Section 4.2.2.8 (p. 47) assigns portfolio surveillance, covenant monitoring, and regulatory reporting for on-lending schemes to the On-Lending Schemes Risk Management Unit."
  },
{
    id: "s4-q11",
    section: 4,
    diff: "HARD",
    q: "In the Credit Risk Organization Structure diagram (Section 4.1, p. 36), which two entities sit directly under 'Credit Risk Monitoring and Control' and report upward to the Board Credit Committee / BOD?",
    o: [
      "Risk Quality Assurance and Internal Audit",
      "Management Credit Committee and Criticized Assets Committee",
      "Credit Portfolio Management and Remedial Assets Management Unit",
      "Chief Risk Officer and Group Head, Corporate Counsel"
    ],
    a: 1,
    e: "The organizational chart in Section 4.1 (p. 36) places the Management Credit Committee and Criticized Assets Committee side-by-side under 'Credit Risk Monitoring and Control', sitting above 'Credit Risk Implementation' (Chief Risk Officer and Credit Risk Management Groups) and below 'Credit Risk Policy and Strategy' (BOD and BCC)."
  },
  {
    id: "s4-q12",
    section: 4,
    diff: "HARD",
    q: "Under Section 4.2 (pp. 36–37), who oversees the implementation of credit risk policy guidelines across all credit risk-taking functions in the bank, and who handles the operational aspects of implementing them?",
    o: [
      "The Managing Director oversees implementation; SBU Executive Directors handle operational aspects",
      "The Chief Risk Officer oversees implementation across all credit risk-taking functions; the Credit Risk Management department handles operational aspects",
      "The Board Credit Committee oversees implementation; Credit Administration handles operational aspects",
      "The Head of Internal Audit oversees implementation; Relationship Managers handle operational aspects"
    ],
    a: 1,
    e: "Pages 36–37 state that the Credit Risk Management department is responsible for operational aspects of implementing credit risk policy guidelines, while the Chief Risk Officer (head of Credit Risk Management function) oversees implementation throughout all credit risk-taking functions in the bank."
  },
  {
    id: "s4-q13",
    section: 4,
    diff: "EXPERT",
    q: "Under Section 4.2.1.1, on whose recommendation does the Board of Directors approve the Bank's overall risk tolerance for credit risk, and how is ongoing compliance with CBN prudential limits and internal concentration policies verified?",
    o: [
      "On the recommendation of the BCC Chairman; verified via semi-annual management self-assessments",
      "On the recommendation of the Chief Risk Officer; verified through regular independent reviews",
      "On the recommendation of the Managing Director; verified solely through external statutory audits",
      "On the recommendation of the Group Treasurer; verified via quarterly RM attestations"
    ],
    a: 1,
    e: "Page 37 mandates that the Board approves the Bank's overall credit risk tolerance consistent with business strategy based on the recommendation of the Chief Risk Officer, and that independent reviews be conducted regularly to verify ongoing compliance with CBN prudential limits/standards and established internal policies."
  },
  {
    id: "s4-q14",
    section: 4,
    diff: "EXPERT",
    q: "How does Section 4.2.1 divide authority regarding Credit Approval Officers and the assignment of credit approval authority (pp. 38)?",
    o: [
      "The CRO appoints Credit Approval Officers unilaterally without Board or MCC involvement",
      "The Board of Directors appoints Credit Approval Officers and delegates approval authorities; the Board Credit Committee approves the assignment of credit approval authority on the recommendation of the Management Credit Committee (MCC)",
      "The Managing Director appoints Credit Approval Officers on the recommendation of Business Unit Group Heads",
      "The MCC appoints Credit Approval Officers directly and reports them annually to Internal Audit"
    ],
    a: 1,
    e: "Page 38 states under BOD responsibilities (4.2.1.1) that the Board appoints Credit Approval Officers and delegates approval authorities to individuals and committees, while under BCC responsibilities (4.2.1.2) the BCC approves assignment of credit approval authority on the recommendation of the MCC."
  },
  {
    id: "s4-q15",
    section: 4,
    diff: "EXPERT",
    q: "Which two oversight functions are explicitly assigned to the Board Credit Committee (BCC) on page 39 regarding capital adequacy and Internal Audit?",
    o: [
      "Approving CBN capital-raising issuances and auditing branch security vaults annually",
      "Regularly monitoring the adequacy of Credit Risk capital maintained by the Bank based on its capital policy, and reviewing Internal Audit issues impacting Credit Risk Management to make suitable recommendations to the BOD",
      "Setting the Bank's overall Leverage Ratio target and appointing the Head of Group Internal Audit",
      "Approving daily liquidity ratios and writing off audit-flagged loans without BOD involvement"
    ],
    a: 1,
    e: "Page 39 explicitly tasks BCC with regularly monitoring the adequacy of Credit Risk capital maintained by the Bank based on the capital policy, and reviewing issues raised by Internal Audit that impact Credit Risk Management to make suitable recommendations to the BOD."
  },
  {
    id: "s4-q16",
    section: 4,
    diff: "HARD",
    q: "What document governs the composition and meeting frequency of the BCC, and who is empowered to convene a special BCC meeting (Section 4.2.1.2.1, p. 39)?",
    o: [
      "The Credit Policy Guide Appendix; convened by the Chief Risk Officer",
      "The Charter for Board Credit Committee; special meetings may be convened at the instance of the Chairman of the Committee",
      "BOFIA 2020 Section 19; convened at the instance of the Managing Director",
      "The Enterprise Risk Management Framework; convened by the Company Secretary"
    ],
    a: 1,
    e: "Section 4.2.1.2.1 (p. 39) states BCC composition and meeting frequency are governed by the Charter for Board Credit Committee, and that while BCC meets at least once quarterly, special meetings may be convened at the instance of the Chairman of the Committee."
  },
  {
    id: "s4-q17",
    section: 4,
    diff: "HARD",
    q: "How does Section 4.2.1.3 (p. 39) define the Management Credit Committee's (MCC) institutional status and dual role?",
    o: [
      "It is an advisory sub-committee of CAC performing audit review and loan recovery",
      "It is the highest management approval body for credits in Access Bank and performs the dual role of credit policy articulation and credit approval",
      "It is the highest Board committee performing capital allocation and regulatory reporting",
      "It is an operational desk performing daily transaction monitoring and collateral valuation"
    ],
    a: 1,
    e: "Section 4.2.1.3 (p. 39) defines MCC as the highest management approval body for credits in Access Bank, performing the dual role of credit policy articulation and credit approval."
  },
  {
    id: "s4-q18",
    section: 4,
    diff: "EXPERT",
    q: "Under Section 4.2.1.3 (p. 40), who provides the inputs upon which the MCC selects, evaluates, validates, and upgrades credit risk rating models?",
    o: [
      "External Rating Agencies (Agusto / Fitch / GCR)",
      "Credit Risk Management Department",
      "Group Internal Audit and Conduct & Compliance",
      "Market-Facing Business Unit Group Heads"
    ],
    a: 1,
    e: "Page 40 explicitly assigns MCC the function to 'Select, evaluate, validate and upgrade credit risk rating models based on the inputs given by Credit Risk Management Department.'"
  },
  {
    id: "s4-q19",
    section: 4,
    diff: "EXPERT",
    q: "Which of the following is NOT listed among the nine areas for which MCC provides guidelines under Section 4.2.1.3 (p. 40)?",
    o: [
      "Formulation of Approval Matrix for credit approving powers and Prudential limits on large credit exposures",
      "Standards for collateral, Credit review mechanism, and Risk concentrations",
      "Pricing of facilities, Provisioning, and Portfolio management",
      "Appointment of external statutory auditors and determination of staff bonus pools"
    ],
    a: 3,
    e: "Page 40 lists exactly nine areas for MCC guidelines: Formulation of Approval Matrix, Prudential limits on large credit exposures, Standards for collateral, Credit review mechanism, Risk concentrations, Portfolio management, Risk monitoring and evaluation, Pricing of facilities, and Provisioning."
  },
  {
    id: "s4-q20",
    section: 4,
    diff: "EXPERT",
    q: "In the composition of the MCC (Section 4.2.1.4, p. 40), who serves as Chairman and Vice Chairman, and who must approve a nominee if the Head of Legal sits via a nominee?",
    o: [
      "Executive Director Risk Management is Chairman; CRO is Vice Chairman; Legal nominee approved by Company Secretary",
      "Managing Director/CEO is Chairman; Deputy Managing Directors are Vice Chairman; Head of Legal's nominee must be approved by the MD/CEO",
      "Board Credit Committee Chairman chairs MCC; MD/CEO is Vice Chairman; Legal nominee approved by General Counsel",
      "SBU Executive Director is Chairman; Group Head CRM is Vice Chairman; Legal nominee approved by MCC Secretary"
    ],
    a: 1,
    e: "Section 4.2.1.4 (p. 40) establishes MD/CEO as Chairman, Deputy Managing Directors as Vice Chairman, and specifies 'Head of Legal (or his/her nominee as approved by the MD/CEO)'."
  },
  {
    id: "s4-q21",
    section: 4,
    diff: "EXPERT",
    q: "Which officers 'sit in attendance' at MCC meetings (distinct from core voting members), and which team acts as the MCC Secretariat (Section 4.2.1.4, pp. 40–41)?",
    o: [
      "Only External Auditors sit in attendance; Legal Department acts as Secretariat",
      "Head Group Conduct & Compliance, Group Head Internal Audit, CRM Team Leads/Unit Heads, one Legal Dept officer, Other Group/Zonal/Sector Heads, All other Lending Officers, and the Credit Governance Team (which acts as Secretariat)",
      "Only SBU Executive Directors sit in attendance; Portfolio Management acts as Secretariat",
      "CBN examiners and Subsidiary MDs sit in attendance; Risk Quality Assurance acts as Secretariat"
    ],
    a: 1,
    e: "Pages 40–41 list all officers sitting in attendance at MCC meetings—Head Group Conduct & Compliance, Group Head Internal Audit, CRM Team leads/Unit Heads, one Legal officer nominated by Group Head, the Credit Governance Team (Secretariat), other Group/Zonal/Sector Heads, and all other Lending Officers."
  },
  {
    id: "s4-q22",
    section: 4,
    diff: "EXPERT",
    q: "If both the MCC Chairman and Vice Chairman are absent, how may an acting Chairman be appointed, and how may urgent MCC approvals be obtained in exceptional circumstances (Section 4.2.1.4, p. 41)?",
    o: [
      "The oldest Group Head automatically chairs; written or video approvals are strictly prohibited",
      "The Chairman may delegate any committee member to act as Chairman; in exceptional circumstances approvals may be obtained via telephone/video conference or written comments, with formal approval properly captured in MCC minutes",
      "The Head of Internal Audit chairs the meeting; approvals may be given verbally without minuting",
      "Only the BCC Chairman may appoint an acting MCC chair; urgent requests must wait for the next bi-weekly sitting"
    ],
    a: 1,
    e: "Page 41 states that in the absence of Chairman and Vice Chairman, the Chairman may delegate any committee member to act as Chairman; special meetings may be convened at the MD's instance, and in exceptional circumstances approvals may be obtained by telephone/video conference or written comments captured in MCC minutes."
  },
  {
    id: "s4-q23",
    section: 4,
    diff: "EXPERT",
    q: "Which statement accurately captures the composition, Secretariat, and quarterly mandate of the Criticized Assets Committee (CAC) under Section 4.2.1.6 (pp. 41–42)?",
    o: [
      "Chaired by Head of Internal Audit; Legal Dept is Secretariat; meets monthly solely to approve write-offs",
      "Comprises MD (or designate) as Chairman, DMDs, ED Risk Management, SBU EDs, Credit Risk Management Groups (Secretariat), and Group Heads of units with criticized assets; convened at least quarterly to decide on remedial actions and/or provisioning",
      "Comprises only CRO and Remedial Assets Unit; meets semi-annually solely for Watch List accounts",
      "Chaired by BCC Chairman; Credit Governance Team is Secretariat; meets bi-weekly to originate new loans"
    ],
    a: 1,
    e: "Sections 4.2.1.6 (pp. 41–42) lists those exact CAC members, designates Credit Risk Management Groups as Secretariat, allows the Chairman to nominate a designee to chair, and mandates quarterly meetings to review qualifying assets and decide on remedial actions and/or provisioning."
  },
  {
    id: "s4-q24",
    section: 4,
    diff: "HARD",
    q: "Under Section 4.2.2.1 (p. 42), toward which advanced Basel methodology must Credit Risk Management Groups undertake necessary groundwork and prepare the Bank?",
    o: [
      "Standardized Approach for Operational Risk",
      "Advanced Internal Ratings Based (AIRB) approach on Basel requirements",
      "Basic Indicator Approach for Market Risk",
      "Simplified Standardized Approach for Credit Risk"
    ],
    a: 1,
    e: "Page 42 tasks Credit Risk Management Groups with 'Undertaking necessary groundwork and preparing the bank to move towards Advanced Internal Ratings Based on Basel requirements.'"
  },
  {
    id: "s4-q25",
    section: 4,
    diff: "HARD",
    q: "To which governance bodies must Credit Risk Management Groups provide regular and ad-hoc credit risk management information reports, and what committee role do they play (Section 4.2.2.1, p. 43)?",
    o: [
      "Reports solely to CBN and External Auditors; act as voting chairs",
      "Provide regular and ad-hoc reports to members of MCC, BCC, and BOD, and serve as Secretariat for the various credit committees",
      "Provide reports solely to Business EDs; act as loan originators",
      "Provide reports solely to CAC; act as internal auditors"
    ],
    a: 1,
    e: "Page 43 requires Credit Risk Management Groups to provide regular credit risk MIS reports and ad-hoc reports to members of MCC, BCC, and BOD, and to serve as Secretariat for the various credit committees."
  },
  {
    id: "s4-q26",
    section: 4,
    diff: "EXPERT",
    q: "Under Section 4.2.2.2 (Credit Risk Review & Credit Administration, p. 44), which pair of duties is accurately assigned?",
    o: [
      "Credit Risk Review sets interest rates; Credit Admin grants waivers on pre-availment security",
      "Credit Risk Review conducts anniversary reviews for renewal/performance assessment; Credit Administration & Documentation liaises with Legal Dept to confirm document adequacy and facilitate perfection of securities, and conducts independent borrower inquiries (e.g., from CBN credit bureau)",
      "Credit Risk Review takes custody of title deeds; Credit Admin conducts site visits for new term loans",
      "Credit Risk Review audits Conduct & Compliance; Credit Admin approves facility ratings"
    ],
    a: 1,
    e: "Page 44 assigns anniversary reviews to Credit Risk Review, and tasks Credit Admin & Documentation with liaising with Legal to confirm adequacy and facilitate security perfection, maintaining custody of security documents, submitting external agency reports, and conducting independent inquiries (e.g., CBN credit bureau)."
  },
  {
    id: "s4-q27",
    section: 4,
    diff: "EXPERT",
    q: "Which reporting and escalation responsibilities belong specifically to Credit Portfolio Management under Section 4.2.2.3 (pp. 44–45)?",
    o: [
      "Reviewing morning OD swings and issuing demand notices on classified facilities",
      "Developing MIS, monitoring exposure/risk limits continuously, ensuring asset classification and provisioning per policy with reports to MCC and BCC, and sounding alerts to business units/functions on breaches or deviations",
      "Pre-qualifying project consultants and conducting E&S due diligence audits",
      "Negotiating out-of-court settlements and enforcing court judgements"
    ],
    a: 1,
    e: "Pages 44–45 assign Credit Portfolio Management responsibility for risk assessment systems, MIS, continuous limit monitoring, asset classification and provisioning reports to MCC and BCC, and alerting business units/relevant functions for corrective action on breaches/deviations."
  },
  {
    id: "s4-q28",
    section: 4,
    diff: "EXPERT",
    q: "Which specific analytical tasks are mandated for Loan Monitoring under Section 4.2.2.4 (p. 45)?",
    o: [
      "Drafting legal loan agreements and registering mortgages at the Land Registry",
      "Analyzing restructured accounts to expose weaknesses, reviewing financial/non-financial covenants of approved FAMs for compliance, verifying collections are transaction/project-specific, and tracking/escalating Early Warning Signals (EWS)",
      "Approving collateral substitutions and appointing independent warehousing agents",
      "Reporting regulatory returns on CBN on-lending schemes and auditing security custody"
    ],
    a: 1,
    e: "Section 4.2.2.4 (p. 45) includes reviewing end use of loan proceeds, confirming collections are transaction/project specific, tracking and escalating EWS, analyzing restructured accounts to expose weaknesses, and reviewing FAM financial and non-financial covenants for compliance."
  },
  {
    id: "s4-q29",
    section: 4,
    diff: "EXPERT",
    q: "Which combination accurately reflects the duties of the Remedial Assets Management Unit under Section 4.2.2.5 (pp. 45–46)?",
    o: [
      "Originating new corporate credits and reviewing daily OD swings",
      "Working with relationship teams to restructure delinquent facilities, exploring out-of-court settlements, realizing perfected collaterals of recalcitrant borrowers, enforcing court judgements, and regularly reviewing recovery agents/lawyers",
      "Issuing Clean Legal Opinions and conducting title searches at Corporate Affairs Commission",
      "Validating PD/LGD rating models and reviewing quarterly stress tests"
    ],
    a: 1,
    e: "Pages 45–46 list all nine duties of the Remedial Assets Management Unit, including working with RMs on delinquent restructures, providing quality info to solicitors during litigation, exploring out-of-court settlements, selling perfected collaterals of recalcitrant borrowers, enforcing court judgements, and reviewing recovery agents/lawyers."
  },
  {
    id: "s4-q30",
    section: 4,
    diff: "EXPERT",
    q: "Which of the following is a specific duty of the Legal Department in the credit creation and approval process under Section 4.2.2.6 (p. 46)?",
    o: [
      "Assigning initial Obligor Risk Ratings and calculating Expected Credit Loss",
      "Assessing suitability of title deeds and arranging formal searches, preparing execution documentation for Customer/Surety Company Secretary, supervising external solicitors in perfection/up-stamping, and issuing demand notices to call in classified facilities",
      "Monitoring end use of funds on a monthly basis and preparing FAM financial spreads",
      "Approving Temporary Overdrafts up to 30 days and conducting farm visitations"
    ],
    a: 1,
    e: "Section 4.2.2.6 (p. 46) assigns Legal Department duties including assessing perfection/up-stamping documents, title deed suitability and formal searches, preparing documentation for execution by Customer/Surety Company Secretary, supervising external solicitors, monitoring solicitor performance, issuing demand notices/calling in classified facilities, and assisting with complex transactions."
  },
  {
    id: "s4-q31",
    section: 4,
    diff: "EXPERT",
    q: "Under Section 4.2.2.7 (pp. 46–47), what specific project-constraint and consultant-oversight functions does the Project Monitoring Unit perform?",
    o: [
      "Monitoring only direct term loans above N10bn without involvement in contingent facilities",
      "Evaluating project risks across cost, time, and scope constraints (pre- and post-disbursement), monitoring both project-related direct facilities and contingent facilities (Bonds & Guarantees), and pre-qualifying, selecting, and partnering with consultants (including interpreting/transcribing their technical reports)",
      "Replacing external valuers for all retail residential mortgages",
      "Approving waivers of pre-availment conditions in place of MCC"
    ],
    a: 1,
    e: "Pages 46–47 mandate Project Monitoring Unit to monitor project-related direct facilities AND contingent facilities (Bonds & Guarantees), evaluate cost/time/scope constraints pre- and post-disbursement, track milestones, and pre-qualify/select/partner with consultants (interpreting/transcribing technical reports)."
  },
  {
    id: "s4-q32",
    section: 4,
    diff: "EXPERT",
    q: "Under Section 4.2.2.9 (Environmental and Social Risk Management, pp. 47–48), which risk tiers require independent E&S audits/due diligence, what triggers escalation, and what must ESRM confirm before availment?",
    o: [
      "High E&S risks only; escalates only upon loan default; confirms tax clearance certificates",
      "High and moderate E&S risks require independent audits/due diligence; breaches of prescribed E&S action plans trigger timely escalation to senior management/committees; ESRM must assess and confirm suitability and completeness of all E&S due diligence documentation before sign-off for availment",
      "Low E&S risks only; escalates annually to External Auditors; confirms title perfection",
      "All retail consumer loans; escalates only to the Relationship Manager; confirms GSI mandate"
    ],
    a: 1,
    e: "Pages 47–48 require ESRM to ensure IFC/regulatory compliance, conduct independent audits/due diligence on high and moderate E&S risks, escalate breaches of E&S action plans promptly to senior management/committees, and confirm suitability and completeness of all E&S due diligence documentation before sign-off for availment."
  },
  {
    id: "s4-q33",
    section: 4,
    diff: "HARD",
    q: "Under Section 4.2.3.1 (Specific Responsibilities of Customer-facing Business Units, p. 48), with whose concurrence must each customer-facing unit define and articulate its target market, risk acceptance criteria, and portfolio mix?",
    o: [
      "With concurrence from Group Internal Audit",
      "With concurrence from Credit Risk Management",
      "With concurrence from the Company Secretary",
      "With concurrence from the Central Bank of Nigeria"
    ],
    a: 1,
    e: "Section 4.2.3.1 (p. 48) explicitly states each customer-facing unit shall 'Define and articulate target market, risk acceptance criteria and portfolio mix, with concurrence from Credit Risk Management.'"
  },
  {
    id: "s4-q34",
    section: 4,
    diff: "EXPERT",
    q: "Which credit approval power is directly granted to Customer-facing Business Units under Section 4.2.3.1 (p. 49), and what delinquency responsibility do they retain?",
    o: [
      "They may approve all corporate loans up to N1bn unilaterally and transfer NPLs without CAC",
      "They may approve credit facility requests in accordance with the Bank's preapproved credit programs, while proactively identifying potential delinquency and developing case-by-case responses to manage delinquency and support credit recovery",
      "They may approve Negative List requests and waive pre-availment conditions",
      "They have zero approval authority under preapproved credit programs and no role in delinquency management"
    ],
    a: 1,
    e: "Page 49 lists among Customer-facing unit responsibilities: approving credit facility requests in accordance with the Bank's preapproved credit programs, developing case-by-case responses to manage delinquency, and proactively identifying potential delinquency to support recovery."
  },
  {
    id: "s4-q35",
    section: 4,
    diff: "EXPERT",
    q: "Under Section 4.2.3.1 (p. 49), what end-to-end documentation and specialist-coordination responsibilities rest specifically on each Relationship Manager?",
    o: [
      "Drafting board extracts and conducting semi-annual compliance audits of the vault",
      "Serving as primary client interface, bringing in Industry/Product/Legal/Tax specialists when required, ensuring approval documentation is complete, and ensuring legal documentation is complete, consistent with internal approvals, and properly executed and filed",
      "Approving drawdowns independently without Credit Admin or Legal sign-off",
      "Conducting statutory reserve audits for RBL oil and gas facilities"
    ],
    a: 1,
    e: "Page 49 specifies nine duties for each Relationship Manager from early consultation through maturity, including serving as primary client interface, ensuring balanced risk assessment in presentations, bringing in Industry/Product/Legal/Tax specialists when required, and ensuring both approval documentation and legal documentation (consistent with internal approvals) are complete, executed, and filed."
  },
  
  // ==================== SECTION 5 ====================
  {
    id: "s5-q1",
    section: 5,
    diff: "EXPERT",
    q: "Which approval combination correctly matches (1) Negative List exceptions, (2) Restricted List loans, and (3) Policy Loans (Sections 5.2.2–5.2.4)?",
    o: [
      "Negative List: BCC; Restricted List: CRO + MD; Policy Loans: Business ED",
      "Negative List: CRO and MD (+ grid); Restricted List: Board of Directors; Policy Loans: MD irrespective of amount and tenor (+ grid)",
      "Negative List: MCC; Restricted List: MD + CRO; Policy Loans: BCC",
      "Negative List: Prohibited outright; Restricted List: MCC; Policy Loans: CRO"
    ],
    a: 1,
    e: "Pages 51–52 require: Negative List = CRO + MD (+ grid); Restricted List = Board of Directors; Policy Loans = MD irrespective of amount and tenor (+ MCC/BCC/Board per grid)."
  },
  {
    id: "s5-q2",
    section: 5,
    diff: "EXPERT",
    q: "Which PEP/FEP Tier and minimum risk concurrence mapping is accurate under Section 5.2.5?",
    o: [
      "Tier 1 (≥ N1B): CRO; Tier 2 (N100m to N1B): DGM in Risk Management Division; Tier 3 (≤ N100m): CRM, Head of Risk",
      "Tier 1 (≥ N5B): MD/CEO; Tier 2 (N500m to N5B): CRO; Tier 3 (≤ N500m): Business Group Head",
      "Tier 1 (≥ N1B): BCC; Tier 2 (N100m to N1B): Head of Risk; Tier 3 (≤ N100m): Senior Manager CRM",
      "Tier 1 (≥ N2B): CRO; Tier 2 (N250m to N2B): ED Risk; Tier 3 (≤ N250m): Unit Head CRM"
    ],
    a: 0,
    e: "Pages 52–53 set: Tier 1 (≥N1B / Top Execs) = CRO; Tier 2 (N100m–N1B / Federal officials) = DGM in Risk Management Division; Tier 3 (≤N100m / State officials) = CRM, Head of Risk."
  },
  {
    id: "s5-q3",
    section: 5,
    diff: "EXPERT",
    q: "Under Insider Related Exposures (Section 5.2.6), what are the significant shareholder threshold, BOFIA unsecured director limit, and total insider cap (% of paid-up capital)?",
    o: [
      "10% shareholding; N5,000,000 unsecured limit; 50% of paid-up capital",
      "5% shareholding; N1,000,000 unsecured limit; 60% of paid-up capital",
      "5% shareholding; N2,000,000 unsecured limit; 40% of paid-up capital",
      "3% shareholding; N1,000,000 unsecured limit; 20% of paid-up capital"
    ],
    a: 1,
    e: "Pages 53, 56, and 58 establish: ≥5% shareholding = significant shareholder; N1,000,000 aggregate unsecured director cap without prior written CBN approval; and 60% of paid-up capital max for all insiders combined."
  },
  {
    id: "s5-q4",
    section: 5,
    diff: "EXPERT",
    q: "What Board quorum approves Insider-Related credits (5.2.6.11), and what happens if a Director's facility stays non-performing >12 months (5.2.6.7)?",
    o: [
      "Simple majority of directors; director suspended for 6 months",
      "Not less than three-quarters (3/4) of all directors present (approved by all other directors); director must vacate office or cease to be a Director",
      "Two-thirds (2/3) of all directors present; director pays 5% penal fine",
      "100% of all directors present; director forfeits 50% of sitting fees"
    ],
    a: 1,
    e: "Section 5.2.6.11 (p. 61) requires ≥3/4 of all directors present (approved by all other directors), and Section 5.2.6.7 IV (p. 58) requires a related Director with a facility non-performing >12 months to vacate office."
  },
  {
    id: "s5-q5",
    section: 5,
    diff: "HARD",
    q: "Which conditions must ALL be met to write off a fully provided Insider-Related credit (Section 5.2.6.10)?",
    o: [
      "6 months after full provision, MCC approval, and external auditor notice",
      "In bank's book ≥1 year after full provision, Board approval, CBN approval, and disclosure in audited financial statement",
      "In bank's book 2 years after full provision, BCC approval only, and internal register logging",
      "Immediate write-off upon full provision if approved by MD and CRO"
    ],
    a: 1,
    e: "Section 5.2.6.10 (p. 61) requires: full provision + ≥1 year in book post-provision, Board approval, CBN approval, and audited financial statement disclosure."
  },
  {
    id: "s5-q6",
    section: 5,
    diff: "HARD",
    q: "How are Guidance Limits (Section 5.2.7) defined and capped?",
    o: [
      "Advised standby lines capped at 25% of Total Facilities",
      "Preapproved exposure limits NOT advised to the customer, designated as Direct exposure unless specified, exercisable up to max 10% of approved advised credit facility",
      "Unsecured emergency overdrafts capped at N50m and excluded from Total Facilities",
      "Contingent guarantees advised in writing up to 15% of annual turnover"
    ],
    a: 1,
    e: "Section 5.2.7 (p. 62) defines guidance limits as unadvised preapproved limits included in Total Facilities as Direct exposure, exercisable up to 10% of the approved advised facility."
  },
  {
    id: "s5-q7",
    section: 5,
    diff: "EXPERT",
    q: "Which approval escalation applies to Temporary Extensions under Section 5.2.10?",
    o: [
      "Up to 30 days: Business ED + Head of Risk; Up to 60 days: DMD; >60 to 180 days: Approval grid up to ED, others by MD; max 2 consecutive extensions encouraged",
      "Up to 30 days: Group Head + CRM; Up to 90 days: CRO; >90 to 180 days: BCC; max 3 consecutive extensions",
      "Up to 15 days: RM + Unit Head; Up to 45 days: Business ED; >45 to 120 days: MCC; unlimited extensions",
      "Up to 30 days: DMD; Up to 60 days: MD; >60 to 180 days: BOD; max 1 extension"
    ],
    a: 0,
    e: "Section 5.2.10 (p. 63): ≤30 days = Business ED + Head of Risk; ≤60 days = DMD; >60–180 days = credit approval grid up to ED, others by MD; >2 consecutive extensions discouraged."
  },
  {
    id: "s5-q8",
    section: 5,
    diff: "EXPERT",
    q: "Under Prudential and Large Exposure Limits (Sections 5.3.3.2–5.3.3.7), which set of limits is accurate?",
    o: [
      "Single obligor ≤20% of shareholders' funds (with 33⅓% of OBS applied); All tiers of government ≤10% of total credit portfolio; Large exposure ≥10% of shareholders' funds; Aggregate Large Exposure ≤8x Shareholders' Fund",
      "Single obligor ≤25% of shareholders' funds (with 50% of OBS); Government ≤15% of portfolio; Large exposure ≥5% of shareholders' funds; Aggregate Large Exposure ≤6x Shareholders' Fund",
      "Single obligor ≤20% of total assets; Government ≤20% of portfolio; Large exposure ≥10% of paid-up capital; Aggregate Large Exposure ≤10x Shareholders' Fund",
      "Single obligor ≤15% of shareholders' funds (with 25% of OBS); Government ≤10% of shareholders' funds; Large exposure ≥15% of shareholders' funds; Aggregate Large Exposure ≤4x Shareholders' Fund"
    ],
    a: 0,
    e: "Pages 67–68 set: single obligor ≤20% of unimpaired shareholders' funds (33⅓% of OBS applied), government exposure ≤10% of total credit portfolio, large exposure ≥10% of shareholders' funds, and aggregate large exposure ≤8x Shareholders' Fund."
  },
  {
    id: "s5-q9",
    section: 5,
    diff: "EXPERT",
    q: "How are Risk Rating Limit Exceptions (RRLEs) classified and approved under Sections 5.3.5.3–5.3.5.6?",
    o: [
      "Immaterial (up to 15% overage) and Passive exceptions require preapproval by MCC",
      "Immaterial (overages up to 10% of Risk Rating Limit), Cash, and Passive exceptions (valuation changes/rating downgrade) require Line ED + CRO approval; Passive exceptions need not be preapproved; all other ('Long Term and Continuing') RRLEs require MCC approval",
      "Only Cash exceptions are approved by Line ED + CRO; Passive and Immaterial require BCC approval",
      "All RRLEs must be preapproved by the Board Credit Committee"
    ],
    a: 1,
    e: "Page 74 defines Immaterial (≤10% overage), Passive (valuation change or downgrade; flagged rather than preapproved), and assigns Cash/Immaterial/Passive to Line ED + CRO and Long Term & Continuing to MCC."
  },
  {
    id: "s5-q10",
    section: 5,
    diff: "HARD",
    q: "When establishing Total Facilities (Section 5.3.6), which affiliates must be included, and who approves marketing letters disclaiming commitment?",
    o: [
      "Only ≥50% subsidiaries; marketing letters approved solely by RM",
      "Majority-owned/controlled entities plus affiliates (up to 20% but <50% owned) with effective control, support, or material economic link; marketing letters jointly approved by business head or ED and Head of Risk",
      "Only 100%-owned subsidiaries; marketing letters approved by MCC",
      "Affiliates ≥10% owned regardless of link; marketing letters approved by Corporate Counsel"
    ],
    a: 1,
    e: "Section 5.3.6 (p. 75) includes affiliates (20% to <50% owned) with effective control/support/material economic relationship, and requires joint marketing letter approval by business head/ED and Head of Risk."
  },
{
    id: "s5-q11",
    section: 5,
    diff: "EXPERT",
    q: "Under Section 5.1.1.1 (Dimensions for Identification of Risks, p. 50), how are 'Pre-settlement and Settlement Exposures' distinguished from 'Settled Exposures'?",
    o: [
      "Pre-settlement/Settlement exposures exist only in the Trading Book; Settled exposures include only funded term loans",
      "Pre-settlement/Settlement exposures apply to Banking and Trading Books where settlement date falls on or after the cut-off date; Settled exposures apply to the Banking Book where the exposure creates a performance obligation or is an Equity investment without issuer performance obligation",
      "Pre-settlement/Settlement exposures exclude off-balance sheet items; Settled exposures exclude equity investments",
      "Pre-settlement/Settlement exposures have settlement dates strictly before the cut-off date"
    ],
    a: 1,
    e: "Section 5.1.1.1 (p. 50) classifies Pre-settlement and Settlement exposures across Banking and Trading Books when settlement falls on or after the cut-off date, whereas Settled exposures are classified in the Banking Book and either create an obligor performance obligation or represent Equity investments where the issuer has no performance obligation."
  },
  {
    id: "s5-q12",
    section: 5,
    diff: "EXPERT",
    q: "Which set of transactions is explicitly listed on Access Bank's Negative List under Section 5.2.2 (pp. 51–52)?",
    o: [
      "Upstream oil exploration, telecom infrastructure, and agricultural equipment leasing",
      "Credit to companies for buy-back of their securities, hostile company acquisitions, lending to supply equity in a start-up business, and finance of used items either as stock or Asset Finance",
      "Syndicated project finance, government treasury bills, and export finance facilities",
      "Commercial real estate for retail malls and contractor mobilization advances"
    ],
    a: 1,
    e: "Pages 51–52 list 15 Negative List items including credit for securities buy-backs, production of ozone-depleting materials, supplying equity in a start-up business, hostile company acquisitions, speculative investments, bailing out NPL/watch-listed loans in other banks, and finance of used items either as stock or Asset Finance."
  },
  {
    id: "s5-q13",
    section: 5,
    diff: "EXPERT",
    q: "Under Sections 5.2.3–5.2.4 (p. 52), who identifies lines of business for the Restricted List, and what dual Board requirement applies to unsecured credit to bank directors (or companies controlled by their close associates/relatives)?",
    o: [
      "CRO identifies Restricted List; unsecured director credit requires only post-drawdown BCC ratification",
      "MCC identifies Restricted List lines of business (BOD approves loans to them); unsecured credit to bank directors must be approved by the Board prior to drawdown AND mentioned at Board Meetings for ratification",
      "BOD identifies Restricted List; unsecured director credit requires only MD approval prior to drawdown",
      "Conduct & Compliance identifies Restricted List; unsecured director credit is banned even with Board approval"
    ],
    a: 1,
    e: "Section 5.2.3 (p. 52) states MCC may identify Undesirable Lines of Business on the Restricted List (requiring BOD approval to lend), while Section 5.2.4 (p. 52) requires unsecured credit to bank directors/associates/relatives to be approved by the Board prior to drawdown and mentioned at Board Meetings for ratification."
  },
  {
    id: "s5-q14",
    section: 5,
    diff: "EXPERT",
    q: "Under Section 5.2.5 (Exposures to Politically Exposed Entities, pp. 52–53), which subtle office-holder placement and auditor restriction are accurately stated?",
    o: [
      "Deputy Governors are in Tier 1 alongside Governors; the Bank may lend to its principal accounting firm if fully cash-collateralized",
      "Speaker of a State House of Assembly and a Tier 1 executive's Personal Assistant fall under Tier 1, while Deputy Governors fall under Tier 2; Access Bank shall NOT extend credit to its principal independent accounting firm/partners or any accounting firm regularly engaged to audit the bank/subsidiaries",
      "State Commissioners fall under Tier 2; the Bank may lend to audit partners personally if below N10 million",
      "Ambassadors and Ministers fall under Tier 3; external audit firms require MCC approval to borrow"
    ],
    a: 1,
    e: "Pages 52–53 place President, VP, Governor, Senate President, Speaker Federal House, and Speaker State House of Assembly (including wives, close relatives, and Personal Assistant) in Tier 1, while Deputy Governors, Ministers, Ambassadors, and Federal lawmakers are in Tier 2. Page 53 strictly prohibits extending credit to the Bank's principal independent accounting firm or any regular audit firm/partners."
  },
  {
    id: "s5-q15",
    section: 5,
    diff: "EXPERT",
    q: "Under Section 5.2.6.1 (p. 53), which relatives are included in the term 'director', and which three categories are exempted from the Insider Related policy?",
    o: [
      "Includes spouse and children only; exempts all loans under N5 million",
      "Includes director's wife, husband, father, mother, brother, sister, son, daughter, and their spouses; exempts employee credits under employment scheme of service, shareholders with <5% paid-up capital interest, and public limited liability companies where a director holds <5%",
      "Includes spouse, parents, and siblings (excluding in-laws); exempts private companies where a director holds <10%",
      "Includes cousins, nieces, and nephews; exempts only staff housing loans"
    ],
    a: 1,
    e: "Section 5.2.6.1 (p. 53, citing Prudential Guidelines Sec 3.4) includes wife, husband, father, mother, brother, sister, son, daughter, and their spouses, and exempts credits under employee scheme of service, <5% shareholders, and PLCs where a director's interest is <5%."
  },
  {
    id: "s5-q16",
    section: 5,
    diff: "EXPERT",
    q: "Which two rules apply under Scope of the Policy (5.2.6.2) and Definition of Related Parties (5.2.6.3) on page 55?",
    o: [
      "Correspondent bank credits to bank directors are exempt; Related Party enterprise threshold is ≥10% voting rights",
      "Extensions of credit to an executive officer, director, or principal shareholder (or related interest) by a correspondent bank are ALSO subject to this policy's restrictions; a Related Party enterprise includes any enterprise where covered persons hold ≥5% of shares or voting rights (BOFIA 2020 Sec 6)",
      "Only domestic subsidiary loans are covered; Related Party threshold is >50% shareholding",
      "Political or campaign committees controlled by an insider are excluded from the policy"
    ],
    a: 1,
    e: "Page 55 item 4 explicitly subjects correspondent bank credit extensions to executive officers, directors, or principal shareholders to the policy's restrictions (item 2 also covers insider-controlled political/campaign committees), and Section 5.2.6.3 item 5 sets the Related Party enterprise threshold at ≥5% of shares or voting rights per BOFIA 2020 Sec 6."
  },
  {
    id: "s5-q17",
    section: 5,
    diff: "EXPERT",
    q: "Under BOFIA 2020 Section 17 as incorporated in Section 5.2.6.4 (pp. 56–57), how must a director declare an interest if absent from the initial Board meeting or when submitting a general notice?",
    o: [
      "An email to the Company Secretary within 30 days suffices in both cases",
      "If absent, the director must state his interest at the next BOD meeting held after becoming interested; a general notice has no effect unless given at a BOD meeting and the director ensures it is brought up and read at the next BOD meeting after it is given",
      "A general notice remains valid indefinitely without being read at a subsequent BOD meeting",
      "Declaration is only required if the facility exceeds N100 million"
    ],
    a: 1,
    e: "Section 5.2.6.4 points 4–6 (pp. 56–57) require an absent director to declare interest at the next BOD meeting after becoming interested, and specify a general notice has no effect unless given at a BOD meeting and brought up and read at the next BOD meeting (with interest neither different in nature nor greater in extent)."
  },
  {
    id: "s5-q18",
    section: 5,
    diff: "EXPERT",
    q: "How do the two regulatory insider exposure ceilings in Sections 5.2.6.4 (p. 57) and 5.2.6.5 (p. 58) differ?",
    o: [
      "Both set an absolute 20% cap on paid-up capital with no exceptions",
      "Section 5.2.6.4 (Prudential Guidelines 3.2a) prohibits granting an insider/group of related parties >20% of unimpaired shareholders' funds, whereas Section 5.2.6.5 point 8 caps lending to a director or significant shareholder at a maximum of 10% of paid-up capital except with prior CBN approval",
      "10% applies to shareholders' funds while 20% applies to total deposits",
      "20% applies to individual directors while 10% applies to all insiders combined"
    ],
    a: 1,
    e: "Page 57 point 8 bars granting an insider (or group of related parties) >20% of shareholders' fund unimpaired by losses (Prudential Guidelines 3.2a), whereas page 58 point 8 caps lending to a director or significant shareholder at 10% of the bank's paid-up capital unless prior CBN approval is obtained."
  },
  {
    id: "s5-q19",
    section: 5,
    diff: "HARD",
    q: "Under Key Considerations for Insider-Related Credits (Section 5.2.6.5, p. 57), which rule governs proxies, interested approvers, and final document execution?",
    o: [
      "Insiders may act as proxies for third parties if disclosed in the FAM; Managing Director signs all insider credits",
      "Insiders shall not act as proxies for third parties (who must approach at arm's length), interested Management/BOD members must not participate in approvals, and ALL insider-related credits must be signed by the Chief Risk Officer (CRO)",
      "Interested directors may vote if 3/4 quorum is met; Head of Credit Admin signs all insider credits",
      "Only insider credits over N50 million require the CRO's signature"
    ],
    a: 1,
    e: "Section 5.2.6.5 points 5–7 (p. 57) bar interested Management/BOD members from approval decisions, prohibit insiders from acting as proxies for third parties, and mandate that all insider-related credits be signed by the CRO."
  },
  {
    id: "s5-q20",
    section: 5,
    diff: "EXPERT",
    q: "Under Reporting Requirements for Insider Loans (Section 5.2.6.7, p. 58), how often are BCC schedules and the insider database updated, and how are outstanding facilities to ex-Directors treated?",
    o: [
      "BCC schedule annually; database quarterly; ex-Directors reclassified as normal commercial borrowers upon resignation",
      "BCC schedule submitted quarterly (by Credit Portfolio Unit); insider database updated monthly; exposures to ex-Directors with facilities existing prior to tenure expiration/resignation continue to be treated and reported as Insider-Related Exposures until fully discharged or paid down",
      "BCC schedule monthly; database annually; ex-Directors remain insiders for 12 months post-exit only",
      "BCC schedule semi-annually; database weekly; ex-Directors exempt unless still holding ≥5% equity"
    ],
    a: 1,
    e: "Section 5.2.6.7 (p. 58) mandates quarterly BCC review schedules, monthly updates to the comprehensive insider database, and continued Insider-Related treatment/reporting for ex-Directors' pre-existing facilities throughout the facility life until fully discharged or paid down."
  },
  {
    id: "s5-q21",
    section: 5,
    diff: "EXPERT",
    q: "Under Disclosure Requirements (Section 5.2.6.8, p. 59), what six details must be disclosed in financial statement notes for non-performing insider loans, and who must express an opinion on related-party credits?",
    o: [
      "Principal, interest, tenor, rating, branch, and RM name; Chief Risk Officer must express an opinion",
      "Security, maturity, performance, provision, interest-in suspense, and name of borrowers; external auditors and audit committees must include their opinion in their report",
      "Collateral value, write-off date, guarantor name, and sector; Board Credit Committee must issue a public note",
      "Only aggregate non-performing balance without borrower names; internal audit expresses an opinion"
    ],
    a: 1,
    e: "Section 5.2.6.8(a) (p. 59) requires analysing the non-performing component by security, maturity, performance, provision, interest-in suspense, and name of borrowers, and mandates that external auditors and audit committees include their opinion on related-party credits in their report."
  },
  {
    id: "s5-q22",
    section: 5,
    diff: "EXPERT",
    q: "Under Monitoring Requirements (Section 5.2.6.9, pp. 60–61) and CBN Circular BSD/DO/CIR/VOL.1/01/18, what happens when a Director has a non-performing facility and dividends are due?",
    o: [
      "50% of the dividend is held in escrow while 50% is paid to the Director",
      "The Director is disqualified from receiving dividend payments, and the dividend due is applied in full toward redeeming outstanding balances on the non-performing obligations (with CRM confirming facility status beforehand)",
      "Dividends are paid normally unless the loan is classified as Lost for >360 days",
      "Only cash dividends over N10 million are withheld pending BCC review"
    ],
    a: 1,
    e: "Section 5.2.6.9 point 5 (p. 61) requires CRM to confirm a director's facility status prior to dividend payments; any director with a non-performing facility is disqualified from receiving dividends, which are applied in full toward redeeming the non-performing balances."
  },
  {
    id: "s5-q23",
    section: 5,
    diff: "EXPERT",
    q: "Before disbursing a facility to a Director (Sections 5.2.6.11–5.2.6.12, pp. 61–62), what two qualitative lending tests and three director-specific documents are required?",
    o: [
      "Concessional pricing allowed; requires offer letter, tax clearance, and passport only",
      "Terms must not be less favourable to the bank than normally offered and must be in the bank's best interests; requires (1) signed blank shares transfer form to the Bank's nominated broker, (2) signed written dividend-application authorization, and (3) executed Director's Consent pledging Access Bank shares upon default",
      "Terms must match staff loan rates; requires only a personal guarantee and board resolution",
      "Requires CBN pre-approval for every N1 above N100,000 and a notarized net-worth affidavit only"
    ],
    a: 1,
    e: "Pages 61–62 require terms not less favourable than normal and in the bank's best interests, plus a blank shares transfer form to the Bank's nominated broker, written dividend-offset authorization, and executed Director's Consent pledging Access Bank shares in default."
  },
  {
    id: "s5-q24",
    section: 5,
    diff: "HARD",
    q: "Under Section 5.2.7 (Guidance Limits, p. 62), what approval rule applies in all situations OTHER than RM + CRM discretion up to 10% of the advised facility?",
    o: [
      "The Group Head of the SBU may approve unilaterally up to 25%",
      "Two credit officers must approve the allocation, and one of the credit officers must have a covering limit for the allocation amount",
      "All allocations outside the 10% discretion automatically require Board Credit Committee approval",
      "Only the Managing Director and Chief Risk Officer jointly may approve"
    ],
    a: 1,
    e: "Section 5.2.7 (p. 62) specifies that beyond RM+CRM discretion up to 10%, 'two credit officers must approve the allocation and one of the credit officers must have a covering limit for the allocation amount,' ensuring collateral adequacy and cash flow as first way out."
  },
  {
    id: "s5-q25",
    section: 5,
    diff: "EXPERT",
    q: "Which combination accurately reflects Advised Facilities (5.2.8), Unadvised Facilities (5.2.9), and Temporary Extensions (5.2.10) on page 63?",
    o: [
      "Advised acceptance by LLC needs only RM sign-off; Unadvised facilities increase client exposure above collateral; Annual review date never resets after extension",
      "Advised acceptance by a limited liability company must be supported by a Board Resolution; Unadvised facilities are used to keep balances within collateral cover or avoid penalty interest on excesses over prior facilities; Annual review date may be reset to one year from the approved extension date",
      "Unadvised facilities are disclosed in the Offer Letter; Retail extensions require DMD approval regardless of amount",
      "Advised facilities require no Offer Letter; Temporary extensions cannot reset the annual review date"
    ],
    a: 1,
    e: "Page 63 mandates a Board Resolution for LLC acceptance of Advised Facilities, lists those exact two rationales for Unadvised Facilities, treats Retail extensions per credit program grids, and allows resetting the annual review date to one year from the approved extension date."
  },
  {
    id: "s5-q26",
    section: 5,
    diff: "EXPERT",
    q: "Why does Section 5.2.11 restrict asset-backed intra-group lending, and when is a Techno-Economic Viability (TEV) Study mandatory under Section 5.2.12 (pp. 63–64)?",
    o: [
      "Intra-group asset-backed lending is banned outright; TEV is required only for agricultural loans",
      "Because assets can be shifted from one company to another within a group, the Bank will not engage in intra-group asset-backed lending without ensuring end use of funds; a TEV study (conducted internally or by chartered engineers/technicians) is mandatory whenever a project/asset involves a new technology or when demanded by appropriate authority",
      "Intra-group lending uses relaxed underwriting standards; TEV may use unchartered general consultants",
      "Intra-group lending requires 100% cash cover; TEV is optional for new technologies"
    ],
    a: 1,
    e: "Section 5.2.11 (p. 63) applies standard underwriting to intra-group exposures and forbids asset-backed lending without ensuring end use of funds because assets can shift between group entities. Section 5.2.12 (p. 64) mandates TEV studies for new technology projects/assets (or as required by authority), using high-repute chartered engineers/technicians when external experts are needed."
  },
  {
    id: "s5-q27",
    section: 5,
    diff: "EXPERT",
    q: "Under the One Obligor Concept (Section 5.3.2, p. 66), who determines and documents aggregation of related company obligations, and which entities are included?",
    o: [
      "Relationship Managers determine aggregation; only >50% owned subsidiaries are included",
      "Approving Officers determine and document aggregation; includes ≥50% subsidiaries (direct + indirect), <50% affiliates where borrower exercises management control and strongly influences commercial fortunes, obligors linked by guarantees/endorsements, and all obligors under common ownership or control",
      "Credit Administration determines aggregation; <50% affiliates are excluded regardless of control",
      "Legal Department determines aggregation; common individual ownership is excluded"
    ],
    a: 1,
    e: "Page 66 assigns responsibility to Approving Officers to determine and document aggregation, defining One Obligor to capture ≥50% subsidiaries, <50% affiliates with management control/strong commercial influence, guarantee/endorsement-linked obligors, and obligors under common corporate or individual ownership/control."
  },
  {
    id: "s5-q28",
    section: 5,
    diff: "EXPERT",
    q: "What statutory liability is highlighted under Section 5.3.3.1 (p. 67) for (a) bank staff failing to declare interest in a loan under BOFIA, and (b) loans becoming irrecoverable under the Failed Banks Act 1999?",
    o: [
      "BOFIA: administrative warning only; Failed Banks Act: borrower-only liability",
      "BOFIA: fine and up to 3 years' imprisonment on conviction; Failed Banks Act: directors, shareholders, partners, managers, officers, and employees connected in any way with granting an irrecoverable loan with missing/no security or fictitious/unidentifiable debtor are held liable",
      "BOFIA: 6 months' suspension; Failed Banks Act: applies only to Managing Directors",
      "BOFIA: fine up to N100,000 with no imprisonment; Failed Banks Act: applies only to unsecured retail loans"
    ],
    a: 1,
    e: "Page 67 warns that failure by bank staff to declare interest in a loan request is an offence under BOFIA carrying a fine and up to 3 years' imprisonment on conviction, and that under the Failed Banks Act, connected directors, shareholders, partners, managers, officers, and employees are held liable if security cannot be located/is absent or the debtor is non-existent/fake/unidentifiable."
  },
  {
    id: "s5-q29",
    section: 5,
    diff: "EXPERT",
    q: "Under Large Exposure Limits (Section 5.3.3.3, pp. 68–69), what three criteria deem counterparties a 'group of connected counterparties', what quantitative revenue/cost test signals economic interdependence, and when must breaches be reported?",
    o: [
      "Criteria: >25% shareholding, common auditor, or shared bank branch; 25% gross receipts; breaches reported monthly",
      "Criteria: Control relationship (>50% voting rights/significant influence), Economic interdependence (minimum qualitative criterion includes ≥50% of annual gross receipts or expenditures from transactions with the other counterparty), and Common Directorship; breaches must be communicated to CBN immediately",
      "Criteria: ≥20% shareholding and common parent only; 30% gross receipts; breaches reported quarterly",
      "Criteria: Control (>75% voting rights) and Economic interdependence (≥75% receipts); breaches reported within 30 days"
    ],
    a: 1,
    e: "Pages 68–69 list Control relationship (>50% voting rights, voting agreements, board/management influence), Economic interdependence (at a minimum ≥50% of annual gross receipts or gross expenditures, full/part guarantee risking guarantor default, irreplaceable output buyer, etc.), and Common Directorship; breaches must be communicated to CBN immediately."
  },
  {
    id: "s5-q30",
    section: 5,
    diff: "EXPERT",
    q: "Under Calculation of Exposure Value (Section 5.3.3.5, p. 69), how are (a) credit derivatives representing sold protection and (b) options valued, and how are negative net exposures treated?",
    o: [
      "Sold protection = notional face value without deduction; Options = delta-adjusted market value; negative net exposures remain negative",
      "Sold protection = amount due if the referenced name triggers the instrument minus the absolute value of credit protection; Options = change(s) in option prices resulting from default of the underlying instrument; after aggregation, negative net exposures must be set to zero",
      "Sold protection = zero exposure; Options = strike price only; negative net exposures offset debt securities",
      "Both are valued strictly at original purchase cost"
    ],
    a: 1,
    e: "Section 5.3.3.5 (p. 69) defines sold-protection credit derivative exposure as amount due on trigger minus absolute value of credit protection, and option exposure as option price change upon underlying default, requiring negative net exposures after aggregation to be set to zero."
  },
  {
    id: "s5-q31",
    section: 5,
    diff: "EXPERT",
    q: "Under Scope of Counterparties and Exemptions (Section 5.3.3.6, pp. 70–71), how do Intraday Interbank exposures, QCCP clearing exposures, and hedged exempted exposures differ?",
    o: [
      "Both Intraday Interbank and QCCP exposures are exempt from limits AND reporting; hedged exempted exposures remain exempt",
      "Intraday Interbank exposures are exempt from both the large exposure limit AND reporting; QCCP clearing exposures are exempt from the large exposure framework limit but remain subject to regulatory reporting; exempted exposures hedged by a credit derivative are treated as an exposure to the protection provider",
      "QCCP exposures are subject to the 20% limit; Intraday Interbank exposures are reported monthly",
      "Exposures secured by the bank's own term deposit are never exempted"
    ],
    a: 1,
    e: "Pages 70–71 specify: Intraday Interbank exposures are not subject to the large exposure framework for either reporting or limit application; QCCP clearing exposures are exempted from the framework limit but subject to regulatory reporting; and hedged exempted exposures are treated as an exposure to the counterparty providing the credit protection."
  },
  {
    id: "s5-q32",
    section: 5,
    diff: "HARD",
    q: "Under Regulatory Reporting for Large Exposures (Section 5.3.3.7, p. 71), besides exposures ≥10% of shareholders' funds, what additional counterparty set must Access Bank report monthly to the CBN?",
    o: [
      "Only the top 20 largest exposures above N1 billion",
      "The one hundred (100) largest exposures to counterparties (irrespective of their values) plus all exempted exposures meeting the Large Exposure definition",
      "The top 50 corporate exposures and top 50 retail exposures",
      "Only exposures to foreign sovereigns and state governments"
    ],
    a: 1,
    e: "Section 5.3.3.7 (p. 71) requires monthly CBN reporting of the one hundred (100) largest exposures to counterparties included in scope irrespective of values, plus all exempted exposures meeting the Large Exposure definition."
  },
  {
    id: "s5-q33",
    section: 5,
    diff: "EXPERT",
    q: "Under Risk Rating Limits (Sections 5.3.5–5.3.5.1, p. 73), who establishes and who approves Risk Rating Limits, and which obligor risk rating is applied to corporations versus banks?",
    o: [
      "Established by MCC, approved by BCC; uses subsidiary rating for corporations and local branch rating for banks",
      "Established by the Chief Risk Officer and approved by MCC (subject to Regulatory Legal Lending Limits prevailing); applies the obligor risk rating of the parent company for corporations and the risk rating of the lead bank for banks",
      "Established by Portfolio Management, approved by BOD; uses highest-rated affiliate for both",
      "Established by SBU EDs, approved by MD; applies standalone borrower rating regardless of parent"
    ],
    a: 1,
    e: "Page 73 states Risk Rating Limits are established by the CRO and approved by MCC (with Regulatory Legal Lending Limits always prevailing), and mandates using the parent company's obligor risk rating for corporations and the lead bank's risk rating for banks."
  },
  {
    id: "s5-q34",
    section: 5,
    diff: "EXPERT",
    q: "When measuring exposure against Risk Rating Limits via OSUC (Section 5.3.5.1, pp. 73–74), which exposures are excluded from OSUC, and what two items may OSUC be considered net of?",
    o: [
      "Excludes all contingent exposures; may be netted against third-party corporate guarantees and real estate mortgages",
      "Excludes settlement and clearing exposure and Underwritten Positions (unless aged beyond the Extension Period); may be considered net of (1) reductions from asset sales and (2) risk mitigation restricted ONLY to On & Off Balance sheet netting",
      "Excludes unused commitments; may be netted against cash collateral and letters of comfort",
      "Excludes direct loans under 1 year; may be netted against all eligible collateral"
    ],
    a: 1,
    e: "Pages 73–74 define OSUC (Outstandings + Unused Commitments) as excluding settlement/clearing exposure and non-aged Underwritten Positions, and permit netting OSUC solely against reductions from asset sales and On & Off Balance sheet netting."
  },
  {
    id: "s5-q35",
    section: 5,
    diff: "EXPERT",
    q: "Under Sections 5.3.5.7–5.3.5.8 (p. 75), which RRLE type is exempt from submitting an action plan/timeframe, do approved RRLEs require reapproval at Annual Review, and what is the RRLE reporting cadence?",
    o: [
      "Immaterial exceptions are exempt from action plans; all RRLEs must be reapproved at Annual Review; reported quarterly to BCC",
      "Cash collateralized exceptions are excluded from requiring an action plan/timeframe; approved RRLEs do NOT need reapproval during Annual Review (though noted on FAM); reported monthly to MCC and reviewed quarterly by the CRO (including exceptions aged past resolution period)",
      "Passive exceptions never need an action plan; RRLEs are reapproved semi-annually; reported weekly to MD",
      "Long Term and Continuing RRLEs are exempt from action plans; reported annually to BOD"
    ],
    a: 1,
    e: "Section 5.3.5.7 (p. 75) excludes cash collateralized exceptions from the action-plan/timeframe requirement and states approved RRLEs do not need reapproval during Annual Review (while remaining noted on the FAM). Section 5.3.5.8 mandates monthly reporting to MCC and quarterly CRO review including aged exceptions."
  },

  // ==================== SECTION 6 ====================
  {
    id: "s6-q1",
    section: 6,
    diff: "EXPERT",
    q: "In the General Corporate Target Market Screen (pp. 83–85), what are Minimum Sales, Maximum Tenor, and Minimum Return on Risk (Yield) for Tiers I, II, and III?",
    o: [
      "Sales: N20bn/N10bn/N5bn; Tenor: 10/7/5 yrs; Yield: 4%/6%/8%",
      "Sales: N10bn/N5.0bn/N1bn; Tenor: 7/5/3 yrs; Yield: 5%/8%/10%",
      "Sales: N10bn/N2.5bn/N500mm; Tenor: 5/3/2 yrs; Yield: 5%/7%/9%",
      "Sales: N15bn/N5.0bn/N1bn; Tenor: 7/4/2 yrs; Yield: 6%/9%/12%"
    ],
    a: 1,
    e: "Pages 83–85 establish Minimum Sales of N10bn / N5.0bn / N1bn (<N1bn = Tier IV), Max Tenor of 7 / 5 / 3 years, and Yield of 5% / 8% / 10%."
  },
  {
    id: "s6-q2",
    section: 6,
    diff: "EXPERT",
    q: "Which rule governs TM deviations and Non-TM approvals for General Corporate obligors (Sections 6.1.5–6.1.6)?",
    o: [
      "Max 2 TM exceptions; must pass criteria 1 & 2; Non-TM approved by MCC",
      "Max 3 TM exceptions in any Tier (otherwise Non-TM); must pass TM criteria 3 & 4 (Risk Rating & Min Sales) to qualify for the Tier; Non-TM requires Supervising ED + CRO + MD approval",
      "Max 4 TM exceptions; must pass criteria 6 & 7; Non-TM approved by BCC",
      "Max 3 TM exceptions; affiliated group start-ups in a related industry are automatically Non-TM"
    ],
    a: 1,
    e: "Pages 85, 86, and 90 require passing criteria 3 & 4, cap TM exceptions at 3 per Tier, and mandate Supervising ED + CRO + MD approval for Non-TM names."
  },
  {
    id: "s6-q3",
    section: 6,
    diff: "EXPERT",
    q: "In the Financial Institutions (Banks) TM/RAC screen (pp. 91–92), what are the CAR, Liquidity Ratio, and Clean Placement caps/tenors for Tiers I, II, and III?",
    o: [
      "CAR: 25%/20%/15%; Liquidity Ratio: 40%; Clean Placement Cap: 10%/5%/1% of Total Net Worth (Tenors: 90/60/14 days)",
      "CAR: 20%/15%/10%; Liquidity Ratio: 30%; Clean Placement Cap: 15%/10%/5% of Total Net Worth (Tenors: 180/90/30 days)",
      "CAR: 25%/20%/15%; Liquidity Ratio: 35%; Clean Placement Cap: 20%/10%/2% of Total Net Worth (Tenors: 90/45/7 days)",
      "CAR: 30%/20%/15%; Liquidity Ratio: 40%; Clean Placement Cap: 10%/5%/1% of Total Assets (Tenors: 60/30/14 days)"
    ],
    a: 0,
    e: "Pages 91–92 set CAR min = 25% / 20% / 15%, Liquidity ratio min = 40%, and Clean placements cap = 10% / 5% / 1% of Total Net Worth for max 90 / 60 / 14 days."
  },
  {
    id: "s6-q4",
    section: 6,
    diff: "HARD",
    q: "What are the mandated Turnaround Times for (a) preliminary credit screening and (b) detailed credit analysis (Sections 6.2.1 & 6.2.8)?",
    o: [
      "Preliminary screening within 2 working days; detailed analysis within 5 working days",
      "Preliminary screening within 1 working day; detailed analysis within 2 to 3 working days",
      "Preliminary screening within 48 hours; detailed analysis within 7 working days",
      "Preliminary screening same day; detailed analysis within 10 working days"
    ],
    a: 1,
    e: "Section 6.2.1 (p. 98) sets preliminary screening within 1 working day; Section 6.2.8 (p. 106) sets detailed credit analysis within 2 and 3 working days."
  },
  {
    id: "s6-q5",
    section: 6,
    diff: "EXPERT",
    q: "What minimum Reference Data Set (RDS) lengths are required under Sections 6.2.8.3 and 6.2.8.4 for PD, LGD, and EAD?",
    o: [
      "Non-retail: 3 yrs PD, 5 yrs LGD/EAD; Retail: 3 yrs PD/LGD/EAD",
      "Non-retail: 5 yrs PD and 7 yrs LGD & EAD (2 yrs PD under FIRB transition); Retail: 5 yrs PD, LGD & EAD (2 yrs under AIRB transition with CBN approval)",
      "Non-retail: 7 yrs PD, LGD & EAD; Retail: 7 yrs PD, LGD & EAD",
      "Non-retail: 5 yrs PD, LGD & EAD; Retail: 3 yrs PD and 5 yrs LGD & EAD"
    ],
    a: 1,
    e: "Pages 106–107 specify Non-Retail RDS ≥5 yrs (PD) and ≥7 yrs (LGD & EAD), and Retail RDS ≥5 yrs for PD, LGD & EAD (with 2-year transition rules)."
  },
  {
    id: "s6-q6",
    section: 6,
    diff: "EXPERT",
    q: "Which statement is TRUE regarding Group EXCO limits, TODs, and Cash-Backed Facilities in the Approval Grids (pp. 119–122)?",
    o: [
      "MD/CEO limit is N1,000MM for new IG credits; TOD for new obligors (<6 mos) approved by ED; Near-cash requires 120% same currency",
      "MD/CEO limits are N800MM (New Standard), N900MM (New IG), N1,000MM (Renewal); TOD for new obligors (<6 months relationship) requires MCC approval irrespective of amount; Near-cash facilities (T-Bills/Bonds) require 140% same currency / 150% cross currency",
      "DMD limit is N500MM across all grades; TOD for new obligors (<12 mos) requires BCC approval; Fully cash-backed requires 100%",
      "ED limit is N300MM for New Standard credits; TOD >N5bn goes to MD; Near-cash requires 110% same currency"
    ],
    a: 1,
    e: "Pages 119, 121, and 122 show MD/CEO limits = 800/900/1,000 N'MM, mandatory MCC approval for TODs on <6-month relationships, and 140%/150% coverage for Near-cash collateral."
  },
  {
    id: "s6-q7",
    section: 6,
    diff: "HARD",
    q: "Under Section 6.2.11 (Credit Offer and Acceptance), what timeline governs offer issuance, acceptance, conditions, lapse, and total invalidity?",
    o: [
      "Offer 14 days; acceptance 14 days; conditions 60 days; lapses 90 days; invalid 6 months",
      "Offer within 30 days; acceptance within 30 days; conditions met within 90 days of offer; lapses 120 days after approval (deviation by Heads of Risk); invalid 12 months after approval (new FAM)",
      "Offer 30 days; acceptance 60 days; conditions 120 days; lapses 180 days; invalid 24 months",
      "Offer 7 days; acceptance 30 days; conditions 90 days; lapses 150 days; invalid 12 months"
    ],
    a: 1,
    e: "Page 123 sets 30 days to offer, 30 days to accept, 90 days from offer to meet conditions, lapse at 120 days post-approval, and total invalidity at 12 months post-approval."
  },
  {
    id: "s6-q8",
    section: 6,
    diff: "EXPERT",
    q: "Which combination of financial covenants and monitoring thresholds in Sections 6.3–6.4 is accurate?",
    o: [
      "Up to 25% negative variance on projected sales/profitability and DSCR; overdue repayment >7 days attracts penalty; 80% limit utilization triggers management warning level",
      "Up to 15% negative variance; overdue repayment >3 days attracts penalty; 90% utilization triggers warning",
      "Up to 30% negative variance; overdue repayment >14 days attracts penalty; 75% utilization triggers warning",
      "Up to 25% negative variance; overdue repayment >7 days triggers automatic default; 85% utilization triggers warning"
    ],
    a: 0,
    e: "Section 6.3.15 (p. 128) allows max 25% negative variance and sets a 7-day late payment penalty trigger; Section 6.4.16 (p. 132) sets 80% utilization as the management warning level."
  },
  {
    id: "s6-q9",
    section: 6,
    diff: "EXPERT",
    q: "How does Section 6.4.21 treat TODs >30 days, Overdrafts with 90 days of no credits, and Retail vs. Non-Retail Cross Default?",
    o: [
      "TOD >30 days is immediately Lost; 90 days no credits is Watch List; Cross Default applies to Retail and Non-Retail",
      "TOD >30 days is Past Due Loan; uncured OD break or 90 days without credits sufficient to cover interest is defaulted; Cross Default applies at obligor level for Non-Retail but is NOT applicable to Retail Exposures",
      "TOD >30 days is Substandard; 60 days no credits is defaulted; Cross Default applies at obligor level for Retail",
      "TOD >60 days is Past Due; 180 days no credits is defaulted; Cross Default applies only to Tier I"
    ],
    a: 1,
    e: "Page 135 classifies TOD >30 days as Past Due Loan, triggers OD default at 90 days of uncured break/no credits covering interest, and exempts Retail Exposures from Cross Default."
  },
  {
    id: "s6-q10",
    section: 6,
    diff: "EXPERT",
    q: "Which rules govern Credit Audits (6.8), Abbreviated Annual Reviews (6.8.1.1), and Full Credit Reviews (6.8.1.2)?",
    o: [
      "Credit Audit covers ≥N50m; Abbreviated Review allowed up to N20m; Full Review required for rating 6 and below",
      "Credit Audit covers standard accounts ≥N10m rated 5 or better (and ≥50% of fresh approvals); Abbreviated Review allowed for ≤N5MM (under Credit Program, TM/RAC compliant, no classified) or cash-collateralized; Full Review required for rating 4 and below, manual overrides, concessional pricing, or >60 DPD within 6 months",
      "Credit Audit covers ≥N10m rated 3 or better; Abbreviated Review up to N10MM; Full Review only for classified assets",
      "Credit Audit covers 100% of loans; Abbreviated Review prohibited for cash-collateralized; Full Review at 30 DPD"
    ],
    a: 1,
    e: "Pages 145–147 define those exact cut-offs for Credit Audit (≥N10m, rating ≤5), Abbreviated Review (≤N5MM Credit Program or cash-collateralized), and Full Review (rating ≥4/worse, overrides, concessions, >60 DPD)."
  },

  // ==================== SECTION 7 ====================
  {
    id: "s7-q1",
    section: 7,
    diff: "EXPERT",
    q: "Under Section 7.7.2, corporate credit extensions must be secured by an All Assets Debenture EXCEPT for which customers?",
    o: [
      "Tier I corporates with annual turnover exceeding N20 billion",
      "Customers in Risk Rating 1 to 2- with no credit default in the last 5 years (confirmed by Credit Bureau or acceptable Rating Agency)",
      "Customers borrowing exclusively for working capital below N500 million",
      "Multinational subsidiaries backed by a parent comfort letter"
    ],
    a: 1,
    e: "Section 7.7.2 (pp. 159–160) exempts customers in Risk Rating 1 to 2- with no credit default in the last 5 years confirmed via Credit Bureau or Rating Agency."
  },
  {
    id: "s7-q2",
    section: 7,
    diff: "EXPERT",
    q: "Under Mortgage on Landed Property (7.7.2.3.1), what are the minimum ground lease, minimum EFSV coverage, and threshold requiring a bank-retained estate valuer?",
    o: [
      "10 years ground lease; 100% of loan + 6 months' interest; facilities over N20 million",
      "15 years ground lease; 120% of loan amount + minimum 12 months' interest; facilities over N50 million",
      "25 years ground lease; 150% of loan amount + 12 months' interest; facilities over N100 million",
      "15 years ground lease; 110% of loan amount + 12 months' interest; facilities over N25 million"
    ],
    a: 1,
    e: "Pages 162–163 require ≥15 years remaining ground lease, EFSV ≥120% of loan plus min 12 months' interest, and a bank-retained professional valuer (customer-paid) for facilities over N50 million."
  },
  {
    id: "s7-q3",
    section: 7,
    diff: "HARD",
    q: "In Section 7.7.2.11 (p. 170), what minimum coverage applies to Cash Deposit, Quoted Shares, All Assets Debenture, and Landed Property Mortgage?",
    o: [
      "Cash 100%; Quoted Shares 150%; All Assets Debenture 120%; Landed Property 110%",
      "Cash 110%; Quoted Shares 200% of MV; All Assets Debenture 150% incl. 12 months' interest; Landed Property 120% + min 12 months' interest",
      "Cash 110%; Quoted Shares 150% of MV; All Assets Debenture 200%; Landed Property 125%",
      "Cash 105%; Quoted Shares 200% of MV; All Assets Debenture 130%; Landed Property 120%"
    ],
    a: 1,
    e: "Table 7.7.2.11 (p. 170): Cash Deposit = 110%; Quoted Shares = 200% of Market Value; All Assets Debenture = 150% incl. 12 months' interest; Landed Property = 120% + min 12 months' interest."
  },
  {
    id: "s7-q4",
    section: 7,
    diff: "EXPERT",
    q: "Who approves pari-passu sharing of security held by Access Bank (7.7.2.10), and what is required to recognize third-party collateral as CRM (7.7.2.6)?",
    o: [
      "Approved by MCC; third-party collateral requires only a borrower Board Resolution",
      "Approved by Corporate Counsel and DMD/MD; third-party collateral requires obtaining a guarantee from the individual/entity offering the security",
      "Approved by Head of Risk and Legal Officer; third-party collateral requires 200% insurance",
      "Approved by BCC; third-party collateral is prohibited for CRM"
    ],
    a: 1,
    e: "Section 7.7.2.10 (p. 170) requires Corporate Counsel + DMD/MD approval for pari-passu sharing; Section 7.7.2.6 (p. 168) requires a guarantee from the third-party collateral provider."
  },
  {
    id: "s7-q5",
    section: 7,
    diff: "EXPERT",
    q: "After exposure cancellation/repayment, whose approval is needed to release collateral (7.7.2.13), and who is the highest approving authority for Collateral Substitution (7.7.2.15)?",
    o: [
      "RM and Credit Admin officer; highest authority for substitution is MD/CEO",
      "A credit officer, line/affected Head of Risk, and Head of Legal (via ADM Security Release); highest authority for substitution is MCC",
      "Head of Risk only; highest authority for substitution is BCC",
      "Corporate Counsel and Internal Audit; highest authority for substitution is CRO"
    ],
    a: 1,
    e: "Page 172 requires approval from a credit officer, line/affected Head of Risk, and Head of Legal after verification; page 173 designates MCC as the highest approving authority for collateral substitution."
  },
  {
    id: "s7-q6",
    section: 7,
    diff: "EXPERT",
    q: "How do Collateral Inspection frequencies (7.7.2.16.1) differ from External Valuation frequencies (7.7.2.17.7)?",
    o: [
      "Inspections every 3 yrs for land, annual for ABS; Valuations annual for all assets",
      "Inspections: Land/Properties/Aircraft/Vessels & Equipment/Plant/Machinery are Annual, while Asset-backed securities are once in 3 months; Valuations: Land/Properties/Equipment/Plant/Machinery are every 3 years, while Specialised Assets (Aircraft & Vessels) are every 5 years",
      "Inspections semi-annual for all assets; Valuations every 2 yrs for real estate, 3 yrs for vessels",
      "Inspections annual for ABS, quarterly for machinery; Valuations every 5 yrs for all collateral"
    ],
    a: 1,
    e: "Table 7.7.2.16.1 (p. 174): Annual inspections for physical assets, quarterly (once in 3 months) for ABS. Table 7.7.2.17.7 (p. 179): Valuations every 3 years (Land/Equipment/Plant) and every 5 years (Aircraft/Vessels)."
  },
  {
    id: "s7-q7",
    section: 7,
    diff: "HARD",
    q: "Which statement accurately describes collateral valuation basis and out-of-cycle revaluation triggers (7.7.2.17.1–7.7.2.17.2)?",
    o: [
      "Valued at open market value; revalued strictly every 5 years without exception",
      "Valued at forced sale value; immediate revaluation is triggered upon an impairment trigger or significant increase in facility amount even if under 3 years old",
      "Valued at net realizable value plus carrying costs; only impaired loans are revalued",
      "Valued at historical cost; annual internal review replaces external valuation"
    ],
    a: 1,
    e: "Pages 175–176 mandate forced sale value, 3-year periodic revaluation, and immediate revaluation upon impairment triggers or significant facility increases."
  },
  {
    id: "s7-q8",
    section: 7,
    diff: "EXPERT",
    q: "In the Maturity Mismatch Haircut formula Pa = P x (t - 0.25) / (T - 0.25) (pp. 178, 183), how is T defined, and what is the Cash volatility haircut?",
    o: [
      "T = 10 years or residual maturity of collateral, whichever is higher; Cash haircut = 5%",
      "T = 5 years or residual maturity of the exposure in years, whichever is lower; Cash volatility haircut = Nil",
      "T = 3 years or original maturity of exposure, whichever is lower; Cash haircut = 10%",
      "T = residual maturity of the exposure uncapped; Cash haircut = Nil"
    ],
    a: 1,
    e: "Page 178 defines T = min(5 years, residual maturity of exposure) and sets Cash volatility haircut to Nil."
  },
  {
    id: "s7-q9",
    section: 7,
    diff: "HARD",
    q: "Within what period must repossessed collateral be liquidated (Section 7.7.2.18), and what happens if held longer?",
    o: [
      "Within 12 months; otherwise written down to zero",
      "Not later than 18 months after acquisition (or CBN-approved period); otherwise included in the bank's exposure computation as owned assets",
      "Within 24 months; otherwise transferred to AMCON",
      "Within 6 months; otherwise 100% risk-weighted"
    ],
    a: 1,
    e: "Section 7.7.2.18 (pp. 179–180) mandates disposal within 18 months (unless CBN-approved); otherwise the assets are included in exposure computation as bank-owned assets."
  },
  {
    id: "s7-q10",
    section: 7,
    diff: "EXPERT",
    q: "Which rule applies to (a) guarantee revalidation (7.7.3.2), (b) Parent Comfort Letters (7.7.3.7), and (c) First-to-Default Basket Credit Derivatives (7.7.4.4.1)?",
    o: [
      "Guarantees revalidated every 5 yrs; Comfort letters require >25% ownership; First-to-default recognizes highest EAD",
      "Guarantees revalidated every 3 yrs (rating reviewed annually); Comfort letters require parent >50% ownership and inability to issue a normal debt guarantee; First-to-default recognizes CRM for lowest EAD asset (if <= notional)",
      "Guarantees revalidated annually; Comfort letters accepted for 10% affiliates; First-to-default recognizes all proportionally",
      "Guarantees revalidated every 3 yrs; Comfort letters replace financial analysis; First-to-default recognizes second lowest EAD"
    ],
    a: 1,
    e: "Page 181 requires 3-year revalidation (annual rating review); page 184 limits comfort letters to >50%-owned subsidiaries; pages 186–187 recognize the lowest-EAD asset (<= notional) in a first-to-default basket."
  },

  // ==================== SECTION 8 ====================
  {
    id: "s8-q1",
    section: 8,
    diff: "EXPERT",
    q: "Under Section 8.1.1, what past-due window defines Watch List Accounts, and which quantitative triggers indicate potential weakness?",
    o: [
      "Past due >30 to <60 days; LC devolvement >7 days, production <70%, stock statements delayed 1 month",
      "Past due >60 days but <91 days; LC/DPG devolvement unpaid >15 days, Bills overdue >10%, production below 60%, delayed stock statements 2 months continuously, unreviewed accounts >90 days",
      "Past due >90 to <120 days; LC devolvement >30 days, production <50%, stock statements delayed 3 months",
      "Past due >45 to <90 days; interest default >15 days, excess OD >15 days, unreviewed accounts >60 days"
    ],
    a: 1,
    e: "Pages 189–190 define Watch List Accounts as >60 to <91 days past due and list those exact weakness symptoms."
  },
  {
    id: "s8-q2",
    section: 8,
    diff: "HARD",
    q: "Under CBN Prudential Guidelines (8.1.2 & 8.2.1), what specific provisioning applies to principal NOT YET DUE on Sub-Standard, Doubtful, and Lost facilities?",
    o: [
      "Sub-Standard (>90–<180 days): 20%; Doubtful (180–<360 days): 50%; Lost (≥360 days): 100%",
      "Sub-Standard (>90–<180 days): 10%; Doubtful (180–<360 days): 50%; Lost (≥360 days): 100%",
      "Sub-Standard (>60–<180 days): 10%; Doubtful (180–<360 days): 75%; Lost (≥360 days): 100%",
      "Sub-Standard (>90–<180 days): 5%; Doubtful (180–<360 days): 25%; Lost (≥360 days): 100%"
    ],
    a: 1,
    e: "Pages 191–193 specify 10% (Sub-Standard), 50% (Doubtful), and 100% (Lost) on principal not yet due (with >90 days overdue principal fully provided)."
  },
  {
    id: "s8-q3",
    section: 8,
    diff: "EXPERT",
    q: "Under Section 8.2.1, how does CBN provisioning treat collateral when principal is in arrears >6 months vs >1 year, and what is the minimum General Provision?",
    o: [
      ">6 months: unprovided principal ≤75% of NRV; >1 year: ≤25% of NRV; General provision: 1%",
      ">6 months: unprovided principal ≤50% of estimated NRV; >1 year: zero unprovided portion regardless of collateral NRV; Floating/unperfected charges treated as unsecured; General provision: at least 2%",
      ">6 months: ≤50% of forced sale value; >1 year: ≤10% of NRV; General provision: 2%",
      ">6 months: 100% provided; >1 year: auto write-off; General provision: 5%"
    ],
    a: 1,
    e: "Page 193 caps unprovided principal at ≤50% of NRV after 6 months, requires zero unprovided balance after 1 year, treats floating/unperfected charges as unsecured, and mandates ≥2% general provision."
  },
  {
    id: "s8-q4",
    section: 8,
    diff: "EXPERT",
    q: "Under IFRS 9 (Section 8.2.2), how do Stages 1, 2, and 3 differ in ECL horizon, interest revenue base, and past-due presumptions?",
    o: [
      "Stage 1: 12-mo ECL, net carrying; Stage 2: Lifetime ECL, net carrying (30 DPD); Stage 3: Lifetime ECL, gross carrying (90 DPD)",
      "Stage 1: 12-mo ECL, gross carrying amount; Stage 2: Lifetime ECL, gross carrying amount (30 DPD rebuttable presumption); Stage 3: Lifetime ECL, net carrying amount (90 DPD except specialized loans where rebutted)",
      "Stage 1: Lifetime ECL, gross carrying; Stage 2: Lifetime ECL, net carrying (60 DPD); Stage 3: 100% provision, non-accrual (180 DPD)",
      "Stage 1: 12-mo ECL, gross carrying; Stage 2: 24-mo ECL, gross carrying (30 DPD); Stage 3: Lifetime ECL, net carrying (90 DPD)"
    ],
    a: 1,
    e: "Pages 194–195 align Stage 1 (12-mo ECL, gross), Stage 2 (Lifetime ECL, gross, 30 DPD presumption), and Stage 3 (Lifetime ECL, net carrying amount, 90 DPD)."
  },
  {
    id: "s8-q5",
    section: 8,
    diff: "EXPERT",
    q: "For Modified Financial Assets (Section 8.2.3), what probation period applies before upgrading stages, and who approves a management override?",
    o: [
      "30 days probation; override approved by Managing Director",
      "90 days probation; override to upgrade from Stage 2 and/or Stage 3 must be approved by the Executive Director, Risk Management",
      "180 days probation; override approved by BCC",
      "60 days probation; override approved by Group Head, CRM"
    ],
    a: 1,
    e: "Pages 196–197 require a minimum 90-day probation period and ED, Risk Management approval for any management override upgrading from Stage 2 or 3."
  },
  {
    id: "s8-q6",
    section: 8,
    diff: "EXPERT",
    q: "Which statement accurately describes the GSI trigger scope and qualifying accounts (Section 8.3.1)?",
    o: [
      "Recovers Principal, Accrued Interest, and Penal Charges; excludes Electronic Wallets and Joint accounts",
      "Recovers Principal and Accrued Interest only (excluding Penal Charges); qualifying accounts include Individual Savings/Current/Domiciliary, Investment/Deposit (N & FCY), Electronic Wallets, and Joint account(s)",
      "Recovers Principal only; limited exclusively to Individual Savings and Current accounts",
      "Recovers Principal, Accrued Interest, and Legal Costs; includes Corporate Current accounts"
    ],
    a: 1,
    e: "Pages 197–198 limit GSI recovery to Principal and Accrued Interest (excluding Penal Charges) and explicitly include Electronic Wallets and Joint account(s) among qualifying accounts."
  },
  {
    id: "s8-q7",
    section: 8,
    diff: "HARD",
    q: "Who holds approval authority for (a) interest/charge waivers (8.3.2/8.3.7) and (b) reversals of erroneous interest or charges (8.3.4)?",
    o: [
      "Chief Risk Officer for waivers; Head of Credit Admin for reversals",
      "Managing Director (MD) for both interest/charge waivers and reversals of erroneous interest/charges",
      "Management Credit Committee for waivers; Business ED for reversals",
      "Board Credit Committee for waivers; CFO for reversals"
    ],
    a: 1,
    e: "Sections 8.3.2 (p. 198) and 8.3.4 (p. 199) both require approval by the MD."
  },
  {
    id: "s8-q8",
    section: 8,
    diff: "HARD",
    q: "Who approves Bad Debt Write-offs (8.3.3), and how are recoveries on written-off exposures recognized (8.3.5)?",
    o: [
      "Approved by MCC; recoveries recognized on accrual basis over 12 months",
      "Approved by the Board of Directors (and CBN where relevant); recovered facilities are reclassified as performing and recognized on a cash basis only",
      "Approved by CRO and MD; recoveries credited to interest suspense",
      "Approved by CAC; recoveries remain Sub-Standard for 90 days"
    ],
    a: 1,
    e: "Sections 8.3.3 and 8.3.5 (pp. 198–199) require Board of Directors (+ CBN) approval for write-offs and cash-basis recognition upon recovery."
  },
  {
    id: "s8-q9",
    section: 8,
    diff: "EXPERT",
    q: "Under Declassification (Section 8.3.6), what approval chain and non-accrual/rescheduling rules apply?",
    o: [
      "Recommended by RM, supported by Group Head, approved by CRO; past due interest on non-accrual principal ≤90 days; provisioning on a rescheduled classified loan continues for minimum 90 days",
      "Recommended by Remedial Assets Unit, approved by MD; past due interest ≤30 days; provisioning stops immediately",
      "Recommended by Credit Admin, approved by MCC; past due interest ≤60 days; provisioning continues 180 days",
      "Recommended by Internal Audit, approved by BCC; past due interest = 0 days; provisioning continues 360 days"
    ],
    a: 0,
    e: "Section 8.3.6 (p. 199) requires RM recommendation, Group Head support, CRO approval, ≤90 days past-due interest, and at least 90 days of continued provisioning on rescheduled classified loans."
  },
  {
    id: "s8-q10",
    section: 8,
    diff: "HARD",
    q: "How is NPL transfer to Remedial Assets Management Unit authorized (8.4.2), and which asset class is ineligible for restructuring (8.4.2.1)?",
    o: [
      "Authorized by Business ED; 'Doubtful' assets are ineligible",
      "Decided at CAC under the Chairmanship of the DMD (or CRO); assets classified as 'loss' are ineligible for rescheduling or restructuring",
      "Authorized automatically by Credit Admin at 90 DPD; 'Sub-Standard' assets are ineligible",
      "Authorized by BCC; all NPLs over N100m are ineligible"
    ],
    a: 1,
    e: "Pages 200–201 assign transfer decisions to CAC chaired by DMD (or CRO) and prohibit rescheduling/restructuring of 'loss' assets."
  },

  // ==================== SECTION 9 ====================
  {
    id: "s9-q1",
    section: 9,
    diff: "HARD",
    q: "Under Migration Analysis (Section 9.1.3), how often is analysis conducted on standard accounts, and which rating category gets greater pruning emphasis?",
    o: [
      "Quarterly; emphasis on rating 6 and below",
      "Annually on all standard accounts; more emphasis on accounts rated 4 and below",
      "Semi-annually on corporates; emphasis on rating 3 and below",
      "Monthly on Watch List accounts; emphasis on rating 2- and below"
    ],
    a: 1,
    e: "Section 9.1.3 (p. 205) requires annual migration analysis on all standard accounts with more emphasis on accounts rated 4 and below."
  },
  {
    id: "s9-q2",
    section: 9,
    diff: "HARD",
    q: "Under Portfolio Review (9.1.4), how often is borrower concentration reviewed, and what cut-off triggers ongoing high-value asset review?",
    o: [
      "Quarterly; N50 million cut-off",
      "Monthly; N10 million and above (aggregate of fund and non-fund based limits)",
      "Weekly; N100 million cut-off",
      "Annually; N5 million cut-off"
    ],
    a: 1,
    e: "Section 9.1.4 (p. 206) mandates monthly borrower concentration reviews and ongoing review of accounts ≥N10 million."
  },
  {
    id: "s9-q3",
    section: 9,
    diff: "EXPERT",
    q: "In Table 1 (p. 209), what distinguishes the generator and periodicity of 'Banking Book Positions' vs 'Trading Book Exposures transferred to Banking Book'?",
    o: [
      "Both generated by Market Risk quarterly to CRO",
      "Banking Book Positions: Risk Analytics/Portfolio Mgmt -> CRO, Half Yearly; Trading Book transferred to Banking Book: Market Risk -> CRO, Quarterly",
      "Banking Book Positions: Portfolio Mgmt -> BCC, Quarterly; Transfers: Treasury -> MD, Monthly",
      "Banking Book Positions: SBU CRM -> MCC, Monthly; Transfers: Risk Analytics -> ERMC, Half Yearly"
    ],
    a: 1,
    e: "Table 1 (p. 209): Banking Book Positions = Risk Analytics/Portfolio Mgmt to CRO Half Yearly; Trading Book transfers = Market Risk to CRO Quarterly."
  },
  {
    id: "s9-q4",
    section: 9,
    diff: "EXPERT",
    q: "In Table 2 (pp. 210–212), which report is generated by Credit Documentation and sent Quarterly to EXCO, CEO, and CRO?",
    o: [
      "Take Over Loans approved",
      "Existing Borrowers that fall into Negative List as per latest Credit Risk Policy",
      "Approvals with Breaches in Acceptance Criteria",
      "Risk Based Pricing deviations"
    ],
    a: 1,
    e: "Table 2 row 2 (p. 210) assigns Existing Borrowers falling into the Negative List (with exit strategy) to Credit Documentation -> EXCO, CEO, CRO Quarterly."
  },
  {
    id: "s9-q5",
    section: 9,
    diff: "EXPERT",
    q: "In Table 2 (pp. 211–212), which Generator, Recipient, and Periodicity match (a) TEV Study, (b) Risk Based Pricing, and (c) Syndicated Loans?",
    o: [
      "TEV: Risk Analytics -> MCC (Monthly); RBP: Portfolio Mgmt -> CRO (Quarterly); Syndicated: Legal -> BCC (Annual)",
      "TEV: Project Monitoring Unit -> CRO (Yearly); RBP: Risk Analytics -> MCC (Monthly); Syndicated: SBU-based CRM reporting -> EXCO, CRO, CEO (Half Yearly)",
      "TEV: SBU CRM -> Head of Risk (Quarterly); RBP: Risk Analytics -> ERMC (Quarterly); Syndicated: Corporate -> MD (Monthly)",
      "TEV: Project Monitoring -> BCC (Half Yearly); RBP: Treasury -> MCC (Quarterly); Syndicated: Portfolio Mgmt -> CRO (Yearly)"
    ],
    a: 1,
    e: "Pages 211–212: TEV = Project Monitoring Unit -> CRO (Yearly); RBP = Risk Analytics -> MCC (Monthly); Syndicated Loans = SBU-based CRM -> EXCO, CRO, CEO (Half Yearly)."
  },
  {
    id: "s9-q6",
    section: 9,
    diff: "EXPERT",
    q: "What common Generator, Recipient, and Periodicity apply to all four Risk Rating reports in Table 3 (pp. 212–214)?",
    o: [
      "Risk Analytics -> MCC -> Quarterly",
      "Portfolio Management -> CRO -> Half Yearly",
      "Credit Monitoring -> BCC -> Monthly",
      "SBU-based CRM -> ERMC -> Annual"
    ],
    a: 1,
    e: "Table 3 (pp. 212–214) routes Risk Migration, Historical Default, Below Acceptable Rating Grades, and Manual Override of Model Output from Portfolio Management to CRO Half Yearly."
  },
  {
    id: "s9-q7",
    section: 9,
    diff: "EXPERT",
    q: "In Table 4 (p. 214) and Table 5 (p. 216), who receives Monthly Large Exposures and Quarterly Delinquent Credit Facilities respectively?",
    o: [
      "Large Exposures -> CRO; Delinquent Credit Facilities -> MCC",
      "Large Exposures -> ERMC (Monthly); Delinquent Credit Facilities -> CAC (Quarterly)",
      "Large Exposures -> BCC (Quarterly); Delinquent Credit Facilities -> CRO (Monthly)",
      "Large Exposures -> CBN only; Delinquent Credit Facilities -> Remedial Assets Unit"
    ],
    a: 1,
    e: "Table 4 (p. 214) sends Large Exposures Monthly to ERMC; Table 5 row 4 (p. 216) sends Delinquent Credit Facilities Quarterly to CAC."
  },
  {
    id: "s9-q8",
    section: 9,
    diff: "EXPERT",
    q: "In Table 5 (Risk Monitoring, pp. 215–217), which pairing of Report, Generator, Recipient, and Periodicity is INCORRECT?",
    o: [
      "End Use of Funds -> CRM SBUs -> Head of Risk -> Monthly",
      "Recovery Performance -> Remedial Assets Management Unit -> CRO, CFO -> Monthly",
      "Restructured Facilities -> Risk Analytics -> CRO / BCC -> Quarterly",
      "Asset Classification Status of all Credit Facilities -> Risk Analytics -> ERMC -> Monthly"
    ],
    a: 3,
    e: "Table 5 row 5 (p. 216) states Asset Classification Status is generated by Portfolio Management for CRO and Policy MCC on a Quarterly basis."
  },
  {
    id: "s9-q9",
    section: 9,
    diff: "HARD",
    q: "In Table 6 (Stress Testing, p. 217) and Table 7 (Validation, p. 218), what are their recipients and periodicities?",
    o: [
      "Both Annual and sent solely to BCC",
      "Stress Testing: Risk Analytics -> CRO / ED Risk / BRMC (Quarterly); Validation of Credit Risk Models: Risk Analytics -> CRO / ED Risk (Annual)",
      "Stress Testing: Portfolio Mgmt -> MCC (Monthly); Validation: Internal Audit -> BOD (Semi-annual)",
      "Stress Testing: Market Risk -> ERMC (Half Yearly); Validation: Risk Analytics -> CBN (Quarterly)"
    ],
    a: 1,
    e: "Table 6 (p. 217): Stress Testing -> CRO / ED Risk / BRMC (Quarterly). Table 7 (p. 218): Validation -> CRO / ED Risk (Annual)."
  },
  {
    id: "s9-q10",
    section: 9,
    diff: "EXPERT",
    q: "In Operational Level Reports (Section 9.2.4, pp. 218–219), which set of frequencies and recipients is accurate?",
    o: [
      "Expired Facilities: Monthly; Expiring Facilities: Weekly; Portfolio Review Report: Annual; Reserve & Write-offs: Quarterly",
      "Expired Facilities: Weekly; Expiring Facilities: Monthly; Portfolio Review Report: Quarterly (Policy MCC, CRO); Reserve & Write-offs: Annual (BCC)",
      "Unauthorized Overdraft: Weekly; Risk Asset Report: Monthly; Recovery Status Report: Quarterly (CFO)",
      "Collateral Report: Quarterly (CAC); Maturing Obligations: Weekly; Collateral Review: Monthly (CRO)"
    ],
    a: 1,
    e: "Pages 218–219: Expired Facilities (Weekly), Expiring Facilities (Monthly), Portfolio Review Report (Quarterly -> Policy MCC, CRO), Reserve & Write-offs (Annual -> BCC)."
  },

  // ==================== SECTION 10 ====================
  {
    id: "s10-q1",
    section: 10,
    diff: "EXPERT",
    q: "Under Agricultural Finance Policy (Section 10.3, pp. 221–224), which eligibility, equity, and monitoring rules apply?",
    o: [
      "Account ≥3 months; machinery equity ≥20%; annual farm visit; sales record ≥150% of loan",
      "Account ≥6 months (concessions by Head of Risk); tree crops tenor ≥8 years; machinery/equipment equity ≥30%; semi-annual farm visitation; verified off-taker/sales record ≥200% of requested loan",
      "Account ≥12 months; tree crops max 5 yrs; machinery equity ≥10%; quarterly farm visit; sales record ≥100%",
      "First-cycle start-ups prioritized; automatic interest moratorium; collateral insurance optional"
    ],
    a: 1,
    e: "Pages 221–224 require ≥6 months banking history, allow ≥8-year tenors for tree crops, 30% machinery equity, semi-annual farm visits, and ≥200% off-taker/sales coverage."
  },
  {
    id: "s10-q2",
    section: 10,
    diff: "EXPERT",
    q: "Which CBN Agricultural/Real Sector scheme terms in Section 10.3.5 (pp. 224–226) are accurate?",
    o: [
      "CACS: N5bn SOL at 5%; RSSF-DCRR: N2bn max, 5 yrs min; PAS: 12 mos at 9%; MSMEDF: N100m max",
      "CACS: N2bn SOL, max 9%; RSSF-DCRR: N10bn max, min 7 yrs, 2 yrs moratorium, 9% p.a. (refinancing prohibited); NIRSAL CRG: 30–75% guarantee at 1% cost; PAS & RDF: 5% p.a.",
      "NESF: 100% project cost, N10bn SOL, 5%; EFI: N5bn SOL, max 5 yrs; MAS: 24 mos at 5%",
      "RSSF-DCRR: refinancing allowed, 5% p.a.; MSMEDF: N50m max at 5%; RDF: N2bn SOL"
    ],
    a: 1,
    e: "Pages 224–226 list CACS (N2bn SOL, 9%), RSSF-DCRR (N10bn max, 7 yrs min, 2 yrs moratorium, 9%, no refinancing), NIRSAL CRG (30–75% at 1% cost), and PAS/RDF (5% p.a.)."
  },
  {
    id: "s10-q3",
    section: 10,
    diff: "EXPERT",
    q: "Under Project Finance (10.4, pp. 229–234), which rule governs equity, Early Generation Revenues (EGRs), DSRA, and subordinated syndication?",
    o: [
      "EGRs count toward 20% sponsor equity; DSRA 3 months; subordinated loans approved by ED",
      "Min 20% sponsor contribution (never 100% financed); EGRs shall NOT count as equity; DSRA at least 6 months + Maintenance Reserve Account; subordinated syndication loan requires MCC approval",
      "Min sponsor equity 10%; DSRA 12 months; subordinated loans strictly prohibited",
      "Min sponsor equity 30%; EGRs count if escrowed; subordinated loans approved by Project Monitoring Unit"
    ],
    a: 1,
    e: "Pages 229, 231, 233, and 234 mandate ≥20% sponsor equity, exclude EGRs from equity, require ≥6-month DSRA + MRA, and require MCC approval for subordinated loans in syndication."
  },
  {
    id: "s10-q4",
    section: 10,
    diff: "HARD",
    q: "How often are Project Finance construction status reports required by risk classification (Section 10.4.10 IV, p. 236)?",
    o: [
      "Low Risk — Quarterly; Moderate/Above Average — Monthly; High Risk — Bi-weekly",
      "Low Risk — Yearly; Moderate/Above Average Risk — Quarterly; High Risk — Monthly",
      "Low Risk — Semi-annually; Moderate — Quarterly; High Risk — Weekly",
      "All classifications require Monthly status reports"
    ],
    a: 1,
    e: "Section 10.4.10 IV (p. 236): Low Risk = Yearly; Moderate/Above Average Risk = Quarterly; High Risk = Monthly."
  },
  {
    id: "s10-q5",
    section: 10,
    diff: "EXPERT",
    q: "Which set of Reserve Based Lending (RBL) controls under Section 10.5 (pp. 238–241) is accurate?",
    o: [
      "Restricted to 2P reserves; annual redetermination; 30-day over-advance cure; reserve audit every 2 yrs",
      "Restricted to PDP reserves (PUD requires sponsor guarantee until DPR completion test); borrowing base redetermined every 6 months; over-advance cured in 60 days; independent reserve audit every 4 years; quarterly price forecast at 70%–95% of Brent",
      "Restricted to 3P reserves; quarterly redetermination; 90-day cure; support collateral if amortization >7 yrs",
      "Exploration assets funded freely; 6-month redetermination; reserve audit every 5 yrs"
    ],
    a: 1,
    e: "Pages 238–241 mandate PDP restriction, 6-month redetermination, 60-day cure, 4-year independent reserve audit, and quarterly price deck at 70%–95% of Brent."
  },
  {
    id: "s10-q6",
    section: 10,
    diff: "EXPERT",
    q: "Under Object Finance (Section 10.6, pp. 242–251), which vessel/aircraft requirements apply?",
    o: [
      "Class certificate expiration ≥12 mos; Spot contracts accepted; min 2 yrs contract experience; Aircraft logs annual",
      "Class certificate expiration ≥24 months; multi-year time charter required (not Spot/Call off); customer min 5 years proven contract experience; Aircraft Log books, Airworthiness Directives & Service bulletins deposited bi-annually",
      "Class expiration ≥36 mos; LOI sufficient; Aircraft logs quarterly",
      "Used vessels exempt from marine survey; min 3 yrs experience; limit = 30% of shareholders' funds"
    ],
    a: 1,
    e: "Pages 242–243 and 250 require ≥24-month class validity, multi-year time charter (not Spot), ≥5 yrs proven contract experience, and bi-annual aircraft log/directive submissions."
  },
  {
    id: "s10-q7",
    section: 10,
    diff: "EXPERT",
    q: "How do Pre-payment Penalties and Lending Caps compare between Object Finance (10.6) and Real Estate Finance (10.7)?",
    o: [
      "Both impose 3 months' interest pre-payment penalty and cap lending at 80% of cost",
      "Both cap exposure at lower of 20% of shareholders' funds or 70% of total cost; Object Finance pre-payment attracts NO penalty, whereas Real Estate Finance pre-payment attracts 3 months' interest on outstanding balance",
      "Object Finance charges 3 months' interest penalty; Real Estate charges no penalty",
      "Object Finance caps at 50% of cost; Real Estate caps at 60% of cost"
    ],
    a: 1,
    e: "Pages 251, 253, 268, and 270 show identical 20% SHF / 70% cost caps, zero pre-payment penalty in Object Finance (10.6.14 iv), and 3 months' interest pre-payment penalty in Real Estate (10.7.16 V)."
  },
  {
    id: "s10-q8",
    section: 10,
    diff: "EXPERT",
    q: "Which items are EXCLUDED from Access Bank financing under Real Estate Finance (Sections 10.7.5, 10.7.7, 10.7.13)?",
    o: [
      "Construction materials and contractor mobilization",
      "Land procurement, scheme design development phase, and professional/other fees (and borrower-contractors unless established developer with one-up approval)",
      "Housing estate infrastructure and rental office buildings",
      "Projects located in Abuja, Victoria Island, and Lekki"
    ],
    a: 1,
    e: "Pages 260, 262, and 268 prohibit funding land procurement, scheme design development, and professional/other fees."
  },
  {
    id: "s10-q9",
    section: 10,
    diff: "HARD",
    q: "Under Real Estate Finance (pp. 268–271), what are min borrower equity, max direct housing-estate loan tenor, max grace period, and quarterly report deadline?",
    o: [
      "Equity ≥20%; direct loan ≤7 yrs; grace max 3 yrs; report within 15 days",
      "Equity ≥30% (incl. unencumbered land); direct loan ≤5 years (incl. moratorium; short-term ≤2 yrs); grace period max 2 years (principal only); progress report due within 30 days after quarter-end",
      "Equity ≥30%; direct loan ≤10 yrs; grace max 2 yrs (P&I); report within 45 days",
      "Equity ≥25%; direct loan ≤5 yrs (excl. moratorium); grace max 1 yr; report within 30 days"
    ],
    a: 1,
    e: "Pages 268–271 set ≥30% equity (including unencumbered land), ≤5 yrs direct developer tenor (≤2 yrs short-term), ≤2 yrs principal-only grace period, and quarterly reports within 30 days."
  },
  {
    id: "s10-q10",
    section: 10,
    diff: "HARD",
    q: "In the Mining Framework (Sections 10.8–10.12, pp. 275–276), which team is the Center of Excellence and which unit conducts group risk review?",
    o: [
      "Ghana Corporate Banking; reviewed by Domestic CRM",
      "South Africa Corporate Banking team; reviewed by Credit Risk Management International (CRMI)",
      "Zambia Corporate Banking; reviewed by Project Monitoring Unit",
      "Nigeria CIBD; reviewed by On-Lending Schemes Risk Management"
    ],
    a: 1,
    e: "Pages 275–276 designate South Africa Corporate Banking as the Mining Center of Excellence, with CRMI performing group risk review."
  },

  // ==================== SECTION 11 ====================
  {
    id: "s11-q1",
    section: 11,
    diff: "HARD",
    q: "Under Section 11.1 (ESRM, p. 278), for which E&S risk tiers must ESRM conduct independent audits/due diligence, and what global standard is cited?",
    o: [
      "High E&S risks only; World Trade Organization standards",
      "High and moderate E&S risks; International Finance Corporation (IFC) standards and the ESRM Manual exclusion list",
      "All retail and corporate credits; Basel III Pillar 2 only",
      "Low and moderate E&S risks; Equator Principles only"
    ],
    a: 1,
    e: "Section 11.1 (p. 278) mandates IFC global standards, ESRM Manual exclusion list compliance, and independent audits/due diligence on high and moderate E&S risks."
  },
  {
    id: "s11-q2",
    section: 11,
    diff: "HARD",
    q: "In Appendix 1 (p. 281), which product category—including Green Bonds and Green Funds—is governed in conjunction with a dedicated Bank framework?",
    o: [
      "ESG Derivatives",
      "Green Debts",
      "Carbon Offset Credits",
      "Climate Syndications"
    ],
    a: 1,
    e: "Appendix 1 (p. 281) adds 'Green Debts', governed in conjunction with the Bank's Green Bond Framework."
  },
  {
    id: "s11-q3",
    section: 11,
    diff: "EXPERT",
    q: "In the Risk Identification Matrix (pp. 282–284), what differentiates Overdrafts/Term Loans (items 1–2) from Revolving/Non-revolving Loans & Discounting (items 3–4)?",
    o: [
      "Overdrafts carry Pre-settlement Risk = Yes; Discounting does not",
      "Overdrafts & Term Loans show Market Risk = No, whereas Loans/Facilities (Revolving/Non-revolving) and Discounting show Market Risk = Yes (alongside Credit Risk and IRRBB)",
      "Term Loans show IRRBB = No; Overdrafts show Yes",
      "Discounting carries Settlement Risk = Yes; Term Loans carry No"
    ],
    a: 1,
    e: "Pages 282–284 mark Market Risk = No for items 1–2 (Overdraft & Term Loans) and Market Risk = Yes for items 3–4 (Loans/Facilities & Discounting)."
  },
  {
    id: "s11-q4",
    section: 11,
    diff: "EXPERT",
    q: "In the Matrix for Investments (Quoted/Private Equities, Bonds, Fixed Rate Notes, p. 285), how do Exchange Traded (ET) and OTC positions differ?",
    o: [
      "ET carries Market Risk = Yes; OTC carries Market Risk = No",
      "ET carries Settlement Risk = No and Pre-Settlement Risk = No, whereas OTC carries Settlement Risk = Yes and Pre-Settlement Risk = Yes (Market Risk = No, IRRBB = Yes for both)",
      "ET carries Credit Risk = No; OTC carries Credit Risk = Yes",
      "OTC carries IRRBB = No; ET carries IRRBB = Yes"
    ],
    a: 1,
    e: "Page 285 marks ET as Settlement = No, Pre-Settlement = No, and OTC as Settlement = Yes, Pre-Settlement = Yes (both have Credit = Yes, Market = No, IRRBB = Yes)."
  },
  {
    id: "s11-q5",
    section: 11,
    diff: "EXPERT",
    q: "How are Hedge Funds (10c) and Factoring/Structured Notes (7 & 9) classified in the Matrix (p. 285)?",
    o: [
      "Hedge Funds are ET & OTC with Market Risk = Yes; Structured Notes have Market Risk = No",
      "Hedge Funds are strictly OTC (Settlement = Yes, Pre-Settlement = Yes, Market Risk = No, IRRBB = Yes); Factoring and Structured Notes have Market Risk = Yes and Settlement/Pre-Settlement = No",
      "Hedge Funds have Credit Risk = No; Factoring has Pre-Settlement Risk = Yes",
      "All three carry Settlement Risk = Yes and IRRBB = No"
    ],
    a: 1,
    e: "Page 285 lists Hedge Funds solely as OTC (Credit/Settlement/Pre-Settlement/IRRBB = Yes, Market = No) and Factoring/Structured Notes with Credit/Market/IRRBB = Yes."
  },
  {
    id: "s11-q6",
    section: 11,
    diff: "HARD",
    q: "In the Matrix (pp. 286–287), which risks apply to Non-Funded Import LCs, Acceptances, and Letters of Guarantee (II.1–6)?",
    o: [
      "Credit Risk = Yes, IRRBB = Yes, others = No",
      "Credit Risk/Counterparty = Yes ONLY; Settlement, Pre-Settlement, Market Risk, and IRRBB are all No",
      "Credit Risk = Yes, Settlement = Yes, Pre-Settlement = Yes, Market = No",
      "Credit Risk = Yes, Market Risk = Yes, IRRBB = No"
    ],
    a: 1,
    e: "Pages 286–287 mark Credit Risk/Counterparty = Yes and all other columns = No for Non-Funded LCs, Acceptances, and Guarantees."
  },
  {
    id: "s11-q7",
    section: 11,
    diff: "EXPERT",
    q: "For FX Contracts (Item 7) and Options & Futures (Item 9) on pp. 287–288, which risk profile is assigned to Exchange Traded (ET) contracts?",
    o: [
      "Credit = Yes, Settlement = No, Pre-Settlement = No, Market = Yes, IRRBB = No",
      "Credit Risk = No, Settlement = No, Pre-Settlement = No, Market Risk = No, IRRBB = Yes",
      "Credit = No, Settlement = Yes, Pre-Settlement = Yes, Market = No, IRRBB = Yes",
      "All five risk columns = Yes"
    ],
    a: 1,
    e: "Pages 287–288 mark ET FX Contracts and Options & Futures as Credit = No, Settlement = No, Pre-Settlement = No, Market = No, IRRBB = Yes."
  },
  {
    id: "s11-q8",
    section: 11,
    diff: "EXPERT",
    q: "How are Interest Rate Swaps/Structures & FRAs (Item 8, p. 287) classified in the Matrix?",
    o: [
      "ET only, Credit = No, Market = Yes",
      "OTC, with Credit Risk = Yes, Settlement = Yes, Pre-Settlement = Yes, Market Risk = No, and IRRBB = Yes",
      "OTC, with Market Risk = Yes and IRRBB = No",
      "Both ET and OTC, Settlement = No, Pre-Settlement = Yes"
    ],
    a: 1,
    e: "Item 8 (p. 287) classifies all Interest Rate WAPS/Structures & FRAs under OTC with Credit/Settlement/Pre-Settlement/IRRBB = Yes and Market Risk = No."
  },
  {
    id: "s11-q9",
    section: 11,
    diff: "HARD",
    q: "What rule does the Note at the end of the Risk Identification Matrix (p. 288) add regarding Foreign Exchange Risk and Gold?",
    o: [
      "Only Trading Book FX derivatives carry Foreign Exchange Risk",
      "All assets and liabilities (on and off balance sheet) denominated in currencies other than reporting currency are exposed to Foreign Exchange Risk (including gold) in addition to matrix risks",
      "Gold is excluded from Foreign Exchange Risk",
      "Off-balance sheet FCY items are exempt from Foreign Exchange Risk"
    ],
    a: 1,
    e: "Page 288's Note states all on- and off-balance sheet assets/liabilities in non-reporting currencies carry Foreign Exchange Risk (including gold) in addition to matrix risks."
  },
  {
    id: "s11-q10",
    section: 11,
    diff: "HARD",
    q: "In the Risk Identification Matrix (p. 285), which columns are marked 'Yes' for Leveraged Finance (Item 11) and Syndicated Lending (Item 12)?",
    o: [
      "Credit Risk, Market Risk, and IRRBB",
      "Credit Risk and IRRBB only (Settlement, Pre-Settlement, and Market Risk are No)",
      "Credit Risk and Settlement Risk only",
      "Credit Risk, Pre-Settlement Risk, and Market Risk"
    ],
    a: 1,
    e: "Items 11 and 12 (p. 285) mark Credit Risk/Counterparty = Yes and IRRBB = Yes, with Settlement, Pre-Settlement, and Market Risk = No."
  },

  // ==================== SECTION 12 ====================
  {
    id: "s12-q1",
    section: 12,
    diff: "HARD",
    q: "Under Section 12.1 (Digital Lending, p. 279), which six central objectives define digital lending, and which two frameworks govern it?",
    o: [
      "Zero collateral, instant write-off, automated FX, agency fees, staff loans, SME scaling; CBN Microfinance Policy",
      "Operational efficiency, driving scale with existing customers, reaching new customers, improving customer experience, addressing operational risk issues, and ensuring cyber security/safety; Digital Lending Framework & Digital Risk Management Framework",
      "Bypassing KYC, lowering CAR, automating restructuring, hedging oil prices; Market Risk Policy",
      "Paperless offer letters, open-ended guarantees, automated GSI waivers; Basel II Pillar 3"
    ],
    a: 1,
    e: "Section 12.1 (p. 279) lists those six objectives and cites the Digital Lending Framework and Digital Risk Management Framework."
  },
  {
    id: "s12-q2",
    section: 12,
    diff: "EXPERT",
    q: "In Setting Exposure & Risk Limits (p. 290), what distinguishes Exposure Limit (EL) from Risk Limit (RL), and what is their typical horizon?",
    o: [
      "EL applies only to Trading Book; RL applies only to Banking Book; set for 5 years",
      "EL caps exposure across books/dimensions to prevent concentration risk, whereas RL considers sensitivity and volatility of risk factors; both are typically set for one year",
      "EL measures expected loss; RL measures unexpected loss; set quarterly",
      "EL applies to retail; RL applies to corporate; set monthly"
    ],
    a: 1,
    e: "Page 290 defines EL as a concentration ceiling and RL as incorporating sensitivity/volatility of risk factors, both typically set for one year."
  },
  {
    id: "s12-q3",
    section: 12,
    diff: "EXPERT",
    q: "Under Defining Risk Appetite (Section 5.2.20, p. 292), which quantitative examples illustrate solvency-based and rating-based risk tolerance themes?",
    o: [
      "Not risking >10% of regulatory capital; external rating drop ≤1 notch",
      "Not risking more than 25% of regulatory capital; not allowing external rating to fall by more than 2 notches",
      "Not risking >40% of regulatory capital; external rating drop ≤3 notches",
      "Not risking >15% of total assets; maintaining internal rating 1 only"
    ],
    a: 1,
    e: "Section 5.2.20 (p. 292) gives the examples of not risking >25% of regulatory capital (solvency theme) and not letting external rating fall >2 notches (rating theme)."
  },
  {
    id: "s12-q4",
    section: 12,
    diff: "EXPERT",
    q: "Under Sections 5.2.23–5.2.24 (p. 293), how do (a) product complexity and (b) liquidity of risk-transfer instruments affect Risk Appetite?",
    o: [
      "Higher complexity increases risk appetite; higher liquidity lowers tolerance",
      "Higher product complexity lowers measurability due to model risks (limiting tolerance); higher liquidity/tradability of risk-transfer instruments increases ability to tolerate risks",
      "Both reduce risk appetite equally",
      "Neither affects risk tolerance once BOD sets limits"
    ],
    a: 1,
    e: "Sections 5.2.23–5.2.24 (p. 293): complexity creates model risk that limits tolerance, whereas liquid risk-transfer markets increase risk tolerance."
  },
  {
    id: "s12-q5",
    section: 12,
    diff: "EXPERT",
    q: "How does correlation among risks influence Risk Appetite under Section 5.2.25 (p. 293)?",
    o: [
      "Higher concurrent loss possibility across credit, market, and operational risks increases tolerance",
      "Lower correlation between corporate and retail credit risks leads to higher credit risk appetite, whereas higher concurrent loss possibility across risk types lowers tolerance",
      "Intra-risk correlation has no impact on risk appetite",
      "Lower correlation between corporate and retail credit risks reduces credit risk appetite"
    ],
    a: 1,
    e: "Section 5.2.25 (p. 293) states higher concurrent loss correlation lowers tolerance, while lower intra-risk correlation (corporate vs retail) supports higher credit risk appetite."
  },
  {
    id: "s12-q6",
    section: 12,
    diff: "HARD",
    q: "Under Section 5.2.26 (p. 293), why must Risk Appetite NOT be set unilaterally by business or risk functions?",
    o: [
      "Because CBN requires external auditors to draft Risk Appetite",
      "Because unilateral setting biases toward either business (more risk taking) or risk (less risk taking), instead of balancing risk-return trade-offs through dialogue",
      "Because only Subsidiary MDs set Risk Appetite",
      "Because Risk Appetite is set solely by the FTP engine"
    ],
    a: 1,
    e: "Section 5.2.26 (p. 293) mandates dialogue between risk-taking and business functions to avoid unilateral bias."
  },
  {
    id: "s12-q7",
    section: 12,
    diff: "EXPERT",
    q: "In the List of Abbreviations (pp. 294–295), what do DAUD, DAUE, and DPG stand for?",
    o: [
      "Direct Advance Under Default, Direct Asset Under Escrow, Deferred Principal Guarantee",
      "Drawings Against Uncleared Drafts, Drawings Against Uncleared Effects, Deferred Payment Guarantee",
      "Daily Audit Underwriting Data, Default Asset Unsecured Exposure, Direct Performance Guarantee",
      "Debt Amortization Under Distress, Deferred Asset Utilization Entry, Domestic Payment Guarantee"
    ],
    a: 1,
    e: "Pages 294–295: DAUD = Drawings Against Uncleared Drafts; DAUE = Drawings Against Uncleared Effects; DPG = Deferred Payment Guarantee."
  },
  {
    id: "s12-q8",
    section: 12,
    diff: "HARD",
    q: "On pages 295–296, which expansions for EFSV, OSUC, RDS, and SEDOL are completely accurate?",
    o: [
      "Effective Fair Sale Value; Outstanding Secured Unpaid Credits; Risk Data System; Securities Exchange Daily Official List",
      "Expected Forced Sale Value; Outstanding and Unused Commitments; Reference Data Set; Stock Exchange Daily Official List",
      "Estimated Financial Salvage Value; Overdue Short-term Unsecured Credit; Regulatory Default Standard; Sovereign Equity Daily Official List",
      "Expected Future Sale Value; Obligor Single Unimpaired Ceiling; Risk Rating Data Source; Secondary Exchange Daily Official List"
    ],
    a: 1,
    e: "Pages 295–296 define EFSV, OSUC, RDS, and SEDOL as Expected Forced Sale Value, Outstanding and Unused Commitments, Reference Data Set, and Stock Exchange Daily Official List."
  },
  {
    id: "s12-q9",
    section: 12,
    diff: "HARD",
    q: "In the Abbreviations and Acronyms (pp. 294–298), what do AIRB, FIRB, RRLE, and RRS stand for?",
    o: [
      "Automated Internal Risk Benchmark, Fixed Internal Risk Base, Risk Review Limit Exception, Rapid Risk System",
      "Advanced Internal Rating Based, Foundation Internal Rating Based, Risk Rating Limit Exceptions, Rapid Risk Screen",
      "Annual Internal Review Board, Federal Internal Risk Bureau, Regulatory Risk Limit Exposure, Risk Reporting Standard",
      "Advanced Interest Rate Basis, Floating Interest Rate Benchmark, Residual Risk Loss Estimate, Retail Risk Scorecard"
    ],
    a: 1,
    e: "Pages 294–296 expand AIRB, FIRB, RRLE, and RRS."
  },
  {
    id: "s12-q10",
    section: 12,
    diff: "HARD",
    q: "In the List of Abbreviations (pp. 294–297), what do CIBD, CBD, PF, and TCC stand for?",
    o: [
      "Central Investment Banking Desk, Commercial Business Desk, Portfolio Fund, Total Credit Ceiling",
      "Corporate and Investment Banking Division, Commercial Banking Division, Provident Fund, Tax Clearance Certificate",
      "Credit Information Bureau Department, Central Bank Directive, Project Finance, Total Collateral Coverage",
      "Corporate Institutional Banking Division, Consumer Banking Division, Pension Fund, Trade Credit Certificate"
    ],
    a: 1,
    e: "Pages 294, 296, and 297 expand CIBD, CBD, PF, and TCC."
  }
];
