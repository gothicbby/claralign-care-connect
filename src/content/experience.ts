// Data for the /experience page. Kept separate from the route file so
// the copy can be edited without touching layout code.

export interface ExperienceExample {
  title: string;
  expertise: string;
  challenge: string;
  approach: string;
  solution: string;
  outcome: string;
}

export const experienceExamples: ExperienceExample[] = [
  {
    title: "Representative Experience: Behavioral Health Intake Modernization",
    expertise: "Workflow Design · Digital Forms · Operational Improvement",
    challenge:
      "Many behavioral health organizations still rely on paper intake packets and manual data entry, creating long wait times, duplicate documentation, and inconsistent client experiences across programs and sites.",
    approach:
      "Working with clinical, admissions, and billing stakeholders to map the end-to-end intake journey, identify redundant steps, close compliance gaps, and consolidate forms into a single digital workflow within the existing EHR.",
    solution:
      "Redesign intake forms, build structured digital assessments, and implement standardized intake workflows with role-based tasks, automated routing, and clear handoffs between admissions and clinical teams.",
    outcome:
      "Organizations can expect reduced intake completion times, elimination of duplicate data entry, and improved first-appointment readiness — with a consistent experience across every program and site.",
  },
  {
    title: "Representative Experience: EHR Workflow Optimization",
    expertise: "EHR Optimization · Clinical Workflows · Adoption",
    challenge:
      "Clinicians across behavioral health organizations often report excessive time in the EHR, workarounds outside the system, and inconsistent documentation practices that make reporting unreliable and audits stressful.",
    approach:
      "Conducting workflow observations across programs, reviewing configuration and templates, and working directly with clinical leaders to align system behavior with real day-to-day service delivery.",
    solution:
      "Streamlining note templates, refining required fields, reorganizing clinician dashboards, and retraining supervisors on best-practice workflows — with clear documentation standards tied to compliance expectations.",
    outcome:
      "Meaningful reduction in documentation time per encounter, higher note-completion rates within policy timeframes, and cleaner data feeding downstream reporting.",
  },
  {
    title: "Representative Experience: Documentation & Compliance Improvement",
    expertise: "Regulatory Compliance · Documentation · Quality Improvement",
    challenge:
      "Organizations preparing for audits often discover inconsistent documentation practices, missing required elements, and unclear ownership between clinical, quality improvement, and compliance teams.",
    approach:
      "Performing documentation gap analyses against regulatory and payer requirements, benchmarking internal policies, and partnering with QI leaders to design sustainable review-and-remediation processes.",
    solution:
      "Updating documentation standards, refreshing EHR templates to prompt required elements, deploying chart-review workflows, and training supervisors on ongoing oversight.",
    outcome:
      "Closing identified gaps ahead of audits, establishing repeatable QI review cadences, and giving leadership real-time visibility into documentation health.",
  },
  {
    title: "Representative Experience: Staff Training & Change Management",
    expertise: "Staff Training · Change Management · EHR Implementation",
    challenge:
      "Following major EHR rollouts, adoption frequently stalls: staff revert to old habits, super-users burn out, and leadership lacks a clear picture of where training is most needed.",
    approach:
      "Assessing adoption by role and program, interviewing super-users and frontline staff, and identifying the specific workflows where confidence and consistency are lowest.",
    solution:
      "Building role-based training curricula, refreshing job aids, coaching supervisors on reinforcement, and setting up lightweight adoption-metrics dashboards for leadership.",
    outcome:
      "Sustained lift in correct workflow usage, fewer support tickets, and renewed clinician confidence — with leaders finally able to see adoption trends instead of guessing.",
  },
];

export const expertiseAreas: string[] = [
  "Behavioral Health",
  "Clinical Operations",
  "EHR Implementation",
  "Workflow Optimization",
  "Documentation Improvement",
  "Regulatory Compliance",
  "Staff Training",
  "Technology Adoption",
  "Project Leadership",
];
