export interface Workflow {
  tool: string;
  title: string;
  summary: string;
  problem: string;
  stack: string;
  status: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  scope: string;
}

export const automationIntro =
  "Four workflow automations built in December 2026 for Di Ba I.T Ka, my freelance computer services business. Each was tested before it was written up, and what has not been tested is stated alongside it.";

export const workflows: Workflow[] = [
  {
    tool: "Zapier",
    title: "Intake and booking",
    summary:
      "A customer form submission becomes a saved request, a Google Calendar booking and a confirmation email without manual steps. A submission with a missing email or an unreadable date is marked Needs Review and sends nothing.",
    problem:
      "Each booking needed four manual steps: reading the request, recording the customer's details, adding a calendar entry and typing a confirmation email.",
    stack: "Zapier Forms \u00b7 Zapier Tables \u00b7 Google Calendar \u00b7 Gmail",
    status: "Tested end to end on 8 December 2026. Results on real bookings have not been measured yet.",
  },
  {
    tool: "Make",
    title: "Follow-up and review requests",
    summary:
      "A daily 9:00 AM scenario finds jobs marked Completed with no follow-up date, emails each customer a thank-you with the Facebook review link, and logs the send date so no customer is emailed twice.",
    problem:
      "Done by hand, follow-ups get forgotten when work is busy, and review requests are never sent.",
    stack: "Make \u00b7 Google Sheets \u00b7 Gmail",
    status:
      "Tested on 8 December 2026 with two sample records: the Completed job was emailed and logged, and the In Progress job was skipped. The retry after a failed send has not been tested.",
  },
  {
    tool: "n8n",
    title: "Social content pipeline",
    summary:
      "A Monday 9:00 AM workflow reads a topic list, drafts a Facebook post and an Instagram caption with Google Gemini, emails each draft for approval, publishes approved posts to the Facebook Page and logs every post in Google Sheets.",
    problem:
      "Weekly posting means choosing topics, writing two different captions, remembering what was already posted and publishing on time.",
    stack:
      "n8n (self-hosted in Docker) \u00b7 Google Gemini \u00b7 Google Sheets \u00b7 Gmail \u00b7 Facebook Graph API \u00b7 Instagram Graph API",
    status:
      "Approve and reject paths tested in December 2026 using unpublished test posts. The Monday schedule, the failed-post path and a live Instagram publish have not been run.",
  },
  {
    tool: "GoHighLevel",
    title: "Customer lifecycle",
    summary:
      "Nine workflows follow a repair customer from inquiry to booking, reminders, repair updates, pickup and a Facebook review request, using a seven-stage pipeline, a booking calendar, an inquiry form and 14 email templates.",
    problem:
      "Leads go cold after the first reply, customers forget appointments, quotes sit unanswered and review requests are never sent.",
    stack: "GoHighLevel \u00b7 Gmail \u00b7 Facebook Page reviews",
    status:
      "Built 9\u201312 December 2026 on a 14-day free trial: nine workflows built, seven tested end to end, three published. The trial has ended, so the workflows no longer run; the written spec is kept for a rebuild in n8n. No real customer has used it.",
  },
];

export const certifications: Certification[] = [
  {
    title: "DevNet Associate",
    issuer: "Cisco Networking Academy \u00b7 AMA Computer University",
    date: "28 November 2024",
    scope:
      "Python and Linux basics, REST API requests over HTTPS, deploying and securing applications in the cloud, and software testing and deployment in automation environments.",
  },
  {
    title: "CCNAv7: Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy \u00b7 AMA Computer University",
    date: "28 November 2024",
    scope:
      "OSPFv2, access control lists, NAT, QoS and network management protocols, and how virtualization, software-defined networking and automation affect evolving networks.",
  },
];

export const certificationNote =
  "Both are student-level certificates of course completion issued by Cisco Networking Academy, not proctored exam certifications.";

export const automationTools = [
  "Zapier",
  "Make",
  "n8n",
  "GoHighLevel",
  "Google Sheets",
  "Gmail",
  "Google Calendar",
  "Google Gemini",
  "Facebook Graph API",
  "Instagram Graph API",
  "Docker",
];

export const knownLimits = [
  "The GoHighLevel trial has ended, so those workflows no longer run.",
  "In the n8n pipeline, approval links point to localhost, so they work only on the PC running n8n, and the Google connection expires every 7 days while the Google app is in Testing mode.",
  "In the GoHighLevel review loop, both tracked links still redirect to the Facebook page; a neutral thank-you page would be better.",
  "None of the four has measured results from real customers yet.",
];
