export interface AdminSample {
  number: string;
  title: string;
  summary: string;
  files: string;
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

export const adminSamples: AdminSample[] = [
  {
    number: "01",
    title: "Email and Calendar Management",
    summary:
      "Email triage, professional response samples, calendar scheduling, rescheduling judgment and weekly planning.",
    files: "Email Triage Tracker \u00b7 Professional Email Responses \u00b7 Calendar Management Plan",
  },
  {
    number: "02",
    title: "Data Entry and Online Research",
    summary:
      "Lead research, CRM organization, verification tracking, follow-up management, formulas and reporting.",
    files: "Lead Research and CRM Tracker",
  },
  {
    number: "03",
    title: "Social Media Management",
    summary:
      "Content planning, platform coordination, approval workflows, publishing schedules, engagement handling and escalation judgment.",
    files: "Social Media Content Calendar",
  },
  {
    number: "04",
    title: "Project and Task Management",
    summary:
      "Task ownership, deadlines, priorities, dependencies, blockers, progress tracking and weekly status reporting.",
    files: "Project and Task Tracker",
  },
  {
    number: "05",
    title: "Customer Service and Support",
    summary:
      "Support-ticket tracking, customer communication, issue prioritization, response guidance, escalation rules and resolution reporting.",
    files: "Customer Support Ticket Tracker",
  },
  {
    number: "06",
    title: "Administrative Documents and Reporting",
    summary:
      "Weekly operations reporting, executive summaries, risk documentation, action planning and professional business writing.",
    files: "Weekly Operations Report",
  },
  {
    number: "07",
    title: "Executive Assistance and Travel Coordination",
    summary:
      "Business itinerary planning, transportation coordination, travel budgeting, preparation checklists and contingency planning.",
    files:
      "Business Travel and Itinerary Planner \u00b7 Executive Meeting Minutes \u00b7 Executive Briefing \u00b7 Travel Expense Report",
  },
];

export const adminFolderUrl = "https://drive.google.com/drive/folders/1OVgthbREH_g6E7UbLRASJ-E4J4TfpQHI";
