import { shotsIn, type Shot } from "./shots";

const shot = shotsIn("/screenshots/admin or executive VA samples");

export interface AdminSample {
  /** Matches the numbered folder in the Google Drive samples folder. */
  folder: string;
  title: string;
  summary: string;
  files: string;
  shots: Shot[];
}

export const adminIntro =
  "Work samples for virtual assistant and administrative support roles, organized around one simulated client.";

export const adminDisclaimer =
  "These samples are a simulated project created for demonstration. Oakridge Business Solutions, and all names, records, communications, metrics and business information in the samples, are fictional.";

export const adminScenario = {
  client: "Oakridge Business Solutions \u2014 a fictional small consulting company that supports entrepreneurs and small businesses.",
  need: "It needs help organizing communications, keeping accurate records, tracking projects, preparing reports and coordinating recurring administrative work.",
  tools:
    "Google Drive \u00b7 Docs \u00b7 Sheets \u00b7 Gmail \u00b7 Google Calendar \u00b7 Trello-style task boards \u00b7 spreadsheet formulas, filters and dropdowns",
};

export const adminBrief = shot(
  "00-fictional-client-brief.jpg",
  "Fictional client brief",
  "The fictional client brief for Oakridge Business Solutions, describing the company, its challenges and the virtual assistant's responsibilities.",
  true,
);

export const adminSamples: AdminSample[] = [
  {
    folder: "01",
    title: "Email and Calendar Management",
    summary:
      "Email triage, professional response samples, calendar scheduling, rescheduling judgment and weekly planning.",
    files: "Email Triage Tracker \u00b7 Professional Email Responses \u00b7 Calendar Management Plan",
    shots: [
      shot(
        "01-email-triage-tracker.jpg",
        "Email triage tracker",
        "Spreadsheet sample of an email triage tracker for the fictional client.",
      ),
      shot(
        "02-professional-email-responses.jpg",
        "Professional email responses",
        "Document sample with simulated email scenarios and written professional replies.",
      ),
      shot(
        "03-calendar-management-plan.jpg",
        "Calendar management plan",
        "Spreadsheet sample of a weekly calendar management plan with priorities and status.",
      ),
    ],
  },
  {
    folder: "02",
    title: "Data Entry and Online Research",
    summary:
      "Lead research, CRM organization, verification tracking, follow-up management, formulas and reporting.",
    files: "Lead Research and CRM Tracker",
    shots: [
      shot(
        "04-lead-research-crm-tracker.jpg",
        "Lead research and CRM tracker",
        "Spreadsheet sample tracking researched leads with company details, verification status and follow-ups.",
      ),
    ],
  },
  {
    folder: "03",
    title: "Social Media Management",
    summary:
      "Content planning, platform coordination, approval workflows, publishing schedules, engagement handling and escalation judgment.",
    files: "Social Media Content Calendar",
    shots: [
      shot(
        "05-social-media-content-calendar.jpg",
        "Social media content calendar",
        "Spreadsheet sample of a social media content calendar with platforms, captions and approval status.",
      ),
    ],
  },
  {
    folder: "04",
    title: "Project and Task Management",
    summary:
      "Task ownership, deadlines, priorities, dependencies, blockers, progress tracking and weekly status reporting.",
    files: "Project and Task Tracker",
    shots: [
      shot(
        "06-project-and-task-tracker.jpg",
        "Project and task tracker",
        "Spreadsheet sample titled Project and Task Tracker, listing tasks with owner, dates, priority, status, progress, dependency and blockers.",
      ),
    ],
  },
  {
    folder: "05",
    title: "Customer Service and Support",
    summary:
      "Support-ticket tracking, customer communication, issue prioritization, response guidance, escalation rules and resolution reporting.",
    files: "Customer Support Ticket Tracker",
    shots: [
      shot(
        "07-customer-support-ticket-tracker.jpg",
        "Customer support ticket tracker",
        "Spreadsheet sample tracking customer support tickets with priority, status and resolution.",
      ),
    ],
  },
  {
    folder: "06",
    title: "Administrative Documents and Reporting",
    summary:
      "Weekly operations reporting, executive summaries, risk documentation, action planning and professional business writing.",
    files: "Weekly Operations Report",
    shots: [
      shot(
        "08-weekly-operations-report.jpg",
        "Weekly operations report",
        "Document sample of a weekly operations report with an executive summary and key operational metrics.",
        true,
      ),
    ],
  },
  {
    folder: "07",
    title: "Executive Assistance and Travel Coordination",
    summary:
      "Business itinerary planning, transportation coordination, travel budgeting, preparation checklists and contingency planning.",
    files:
      "Business Travel and Itinerary Planner \u00b7 Executive Meeting Minutes \u00b7 Executive Briefing \u00b7 Travel Expense Report",
    shots: [
      shot(
        "09-business-travel-itinerary-planner.jpg",
        "Business travel itinerary planner",
        "Spreadsheet sample of a business travel and itinerary planner.",
      ),
      shot(
        "10-executive-meeting-minutes.jpg",
        "Executive meeting minutes",
        "Document sample of meeting minutes for a weekly operations planning meeting.",
      ),
      shot(
        "11-executive-briefing.jpg",
        "Executive briefing",
        "Document sample of an executive briefing on weekly priorities and a business trip.",
      ),
      shot(
        "12-travel-expense-report.jpg",
        "Travel expense report",
        "Spreadsheet sample of a travel expense report with itemized costs and totals.",
      ),
    ],
  },
];

export const adminFolderUrl = "https://drive.google.com/drive/folders/1OVgthbREH_g6E7UbLRASJ-E4J4TfpQHI";
