export const previews = {
  admissions: {
    title: "Admissions & questionable life decisions",
    eyebrow: "ADMISSIONS OFFICE · PREVIEW",
    summary:
      "This section will help visitors browse verified admissions information alongside clearly fictional student humour.",
    plannedSprint:
      "Sprint 03 for public data, followed by Sprint 05 for the academic portal",
    details: [
      "Program and admissions facts will link to dated official public sources.",
      "The Financial Damage Assessment will label estimates and assumptions.",
      "The Financial Damage Reduction Program is satire, not a scholarship application.",
    ],
    caution:
      "Applications are not accepted here. Use the official university website for real admissions.",
  },
  academics: {
    title: "Academics, with all the footnotes",
    eyebrow: "ACADEMIC DIRECTORY · PREVIEW",
    summary:
      "A sourced degree directory and academic information area are planned. The current homepage themes are editorial, not a verified program list.",
    plannedSprint:
      "Sprint 03 for extraction and validation; Sprint 05 for publication",
    details: [
      "Program names, duration, campus, and fee year will retain source provenance.",
      "Conflicting or outdated fee figures will be withheld or clearly qualified.",
      "No private academic records will appear in the public directory.",
    ],
    caution:
      "No degree or fee catalogue has been published in this parody yet.",
  },
  "financial-damage": {
    title: "Financial Damage Assessment",
    eyebrow: "CALCULATOR · PREVIEW",
    summary:
      "A future calculator will estimate published academic charges and optional hypothetical costs without pretending to know anyone's actual spending.",
    plannedSprint: "Sprint 05, after Sprint 03 source validation",
    details: [
      "A source year, campus, program, fee assumptions, and exclusions will appear with each estimate.",
      "Scholarships, waivers, and personal expenses will never be silently assumed.",
      "Results will say estimate, not bill or actual expenditure.",
    ],
    caution:
      "No fee calculation is active and no official fee figure is shown here.",
  },
  roast: {
    title: "Academic roast generator",
    eyebrow: "HUMOUR LAB · PREVIEW",
    summary:
      "A future Gemini-powered roast will turn non-identifying academic categories into gentle, shareable student humour.",
    plannedSprint: "Sprint 09",
    details: [
      "Participation will be voluntary and the output clearly fictional.",
      "Names, CMS IDs, contact details, and order data will not be sent to Gemini.",
      "A shareable card may be created without exposing private information.",
    ],
    caution:
      "No AI service is connected and no roast request is being submitted.",
  },
  store: {
    title: "Campus Survival Store",
    eyebrow: "ACADEMIC SURVIVAL SUPPLIES · PREVIEW",
    summary:
      "A future marketplace will list humorous products with real inventory, cart management, and simulated checkout.",
    plannedSprint:
      "Sprint 06 for products and cart; Sprint 07 for checkout and orders",
    details: [
      "Products and stock will be stored in the database, not invented by this preview.",
      "Checkout will be simulated and clearly labelled; no payment will be charged.",
      "Orders and inventory changes will persist when the feature is implemented.",
    ],
    caution:
      "The store is not open. Nothing can be added to a cart or purchased yet.",
  },
  cart: {
    title: "Your future survival cart",
    eyebrow: "CART · PREVIEW",
    summary:
      "A persistent cart will arrive with the Campus Survival Store. This page is an honest preview, not a working basket.",
    plannedSprint: "Sprint 06",
    details: [
      "Signed-in shoppers will add, update, and remove items.",
      "Quantity and inventory will be validated server-side.",
      "The later checkout will create persistent simulated orders.",
    ],
    caution: "No cart data is collected or saved on this page.",
  },
  login: {
    title: "Student portal login",
    eyebrow: "ACCOUNT ACCESS · PREVIEW",
    summary:
      "Private accounts will support the future dashboard, orders, and opt-in humour reports through Supabase Authentication.",
    plannedSprint: "Sprint 04",
    details: [
      "This parody will use its own account system, never university credentials.",
      "Private resources will require server and database authorization.",
      "The current site has no login form or authentication service.",
    ],
    caution:
      "Do not enter university credentials here. Sign-in is not implemented.",
  },
  register: {
    title: "Create a parody-site account",
    eyebrow: "REGISTRATION · PREVIEW",
    summary:
      "Optional accounts will make private features possible later without impersonating the university's student portal.",
    plannedSprint: "Sprint 04",
    details: [
      "Registration will use Supabase Authentication when approved and configured.",
      "Public demo profiles will be synthetic; personal profiles will be private and voluntary.",
      "No registration data is requested in Sprint 02.",
    ],
    caution:
      "Registration is not available yet. No form or account creation is active.",
  },
  cms: {
    title: "Certified Misery System",
    eyebrow: "CMS LOOKUP · PREVIEW",
    summary:
      "A future student-humour portal will offer searchable synthetic demos and private opt-in profiles, with careful semester estimation.",
    plannedSprint: "Sprint 08, after authentication foundations in Sprint 04",
    details: [
      "The owner-supplied format is XXX-YY-XXXX; public demos will use synthetic IDs only.",
      "Semester estimates will use a chosen academic year and term, then allow correction for breaks and extensions.",
      "Real student spreadsheets, identifiers, and reports will not be published.",
    ],
    caution:
      "No CMS lookup or parser is active in Sprint 02. Do not enter a real student ID.",
  },
} as const;

export type PreviewSlug = keyof typeof previews;
