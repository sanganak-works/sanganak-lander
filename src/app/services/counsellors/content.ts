// All copy for /services/counsellors and its printable one-pager lives in
// this file. Edit freely; the pages only lay it out.
//
// Rules for these pages (counselling outreach, 2026-12):
// - Never name a prospect, a client or their programmes.
// - No prices, student counts, testimonials or outcome claims. The pilot
//   lists what we would measure, not results.
// - Name no competitor. The framing line stays non-disparaging.
// - The one product fact we state: Saras GMAT is free and invite-only through 2026.
// - Commercial wording stays as on /services: "scoped per project".

export const SARAS_URL = "https://sarasgmat.com";
export const BOOKING_URL = "https://cal.com/samyak-sahu/intro";
export const CONTACT_EMAIL = "contact@sanganak.ai";
export const ONE_PAGER_PATH = "/services/counsellors/one-pager";

// The one-pager's call to action writes straight to the founder.
export const OWNER_EMAIL = "samyak@sanganak.ai";
export const OWNER_MAILTO = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(
  "Counselling practices: AI Workflow Audit",
)}`;

export const counsellorsContent = {
  meta: {
    title: "Services for Counsellors · Sanganak",
    description:
      "AI mentors and admin agents for study-abroad and admissions counselling practices, built around your method. Your judgement stays final.",
  },

  hero: {
    eyebrow: "FOR COUNSELLING PRACTICES",
    headline: "Your counselling, with an AI team behind it.",
    lead: "For study-abroad and admissions counsellors. We build AI agents around your method and your brand, so your team's attention goes to students and families. Your judgement stays final.",
    shift:
      "Families are now trying “AI counsellor” apps sold as a cheaper replacement for a counsellor. The counsellors who win keep the relationship and run an AI team behind it.",
  },

  offersHeading: "What we would build with you",
  offers: [
    {
      title: "An AI mentor for every student",
      body: "Between counselling sessions, or across a large cohort.",
      points: [
        "Check-ins, plans and nudges in your voice",
        "Progress tracked over time: tests, activities, deadlines",
        "A counsellor dashboard that flags who is slipping and needs you today",
      ],
      tag: "For mentoring and cohorts",
    },
    {
      title: "Agents for the admin load",
      body: "Built around work your team repeats, or already outsources.",
      points: [
        "Seminar and enquiry follow-up into booked consultations",
        "Application tracking: documents, recommendation letters, SOP versions, portal status",
        "Parent updates and deadline reminders",
      ],
      tag: "For admissions season",
    },
    {
      title: "Saras GMAT for your students",
      body: "A personal AI GMAT coach on WhatsApp or Telegram.",
      points: [
        "A referral code for your MBA- and MS-bound students",
        "Free and invite-only through 2026",
      ],
      tag: "For postgraduate applicants",
      link: { label: "See Saras GMAT", href: SARAS_URL },
    },
  ],

  stepsHeading: "How an engagement runs",
  stepsMeta: "ABOUT TWO WEEKS",
  steps: [
    {
      number: "01",
      title: "AI Workflow Audit",
      body: "A 60-minute call on how your practice runs. A plan in 3 days.",
    },
    {
      number: "02",
      title: "Configure to your method",
      body: "Tone, rules and red lines, set the way you counsel.",
    },
    {
      number: "03",
      title: "Test, then tune with you",
      body: "Simulated students first. You review, we tune, and you sign off before anything goes live.",
    },
    {
      number: "04",
      title: "Go live and measure",
      body: "One workflow, one agent, scoped per project.",
    },
  ],

  rulesHeading: "Ground rules",
  rules: [
    {
      title: "Your judgement stays final.",
      body: "Agents prepare, remind and summarise. Counsellors decide.",
    },
    {
      title: "No ghostwriting.",
      body: "Agents coach essays and SOPs. Students write them in their own voice.",
    },
    {
      title: "Parents in the loop.",
      body: "For students under 18, parental consent and visibility come first.",
    },
    {
      title: "Your data stays yours.",
      body: "Student information is used only to serve your students.",
    },
  ],

  pilot: {
    heading: "Seminar and enquiry follow-up",
    headingPrefix: "Example first pilot:",
    body: "After each seminar or enquiry, an agent follows up with families in your words, answers the common questions and books a consultation, then hands your counsellors a short brief on each family.",
    measures: "We measure: reply time · consultations booked · hours saved.",
    closing: "Pick one workflow. About two weeks. Judge it on your numbers.",
  },

  cta: {
    heading: "Start with one workflow",
    body: "Book a free 20-minute intro. Tell us where your team's week goes, and we'll tell you plainly which workflow to try first.",
    button: "Book a free 20-minute intro →",
    emailLabel: "OR WRITE TO US AT",
    onePager: "Download / print the one-pager",
  },

  onePager: {
    title: "Counsellors One-Pager · Sanganak",
    description:
      "A one-page summary of what Sanganak builds for counselling practices, ready to print on A4.",
    metaLeft: "Sanganak / for counselling practices",
    metaRight: "sanganak.ai · Page 01",
    kicker: "Built around your method. Your judgement stays final.",
    lede: "Sanganak builds AI agents for counselling practices,",
    ledeStrong: "around your method and brand.",
    shiftLabel: "The shift:",
    howLabel: "How it runs · about two weeks",
    ctaLabel: "Start here",
    ctaText: "Email us about an AI Workflow Audit",
    footName: "Samyak Sahu",
    footRole: "Founder",
    footSite: "sanganak.ai",
    footProduct: "makers of Saras GMAT",
    back: "← Services for counsellors",
    print: "Print / save as PDF",
  },
} as const;
