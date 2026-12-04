import { options } from "./content";

export const LEAD_STATUSES = ["new", "contacted", "meeting", "closed"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
export const LEAD_KINDS = ["investor", "creator", "partner", "feedback", "job", "distributor", "workspace"] as const;
export type LeadKind = (typeof LEAD_KINDS)[number];

export type Lead = {
  id: string;
  kind: LeadKind;
  status: LeadStatus;
  name: string;
  phone: string;
  email: string;
  // Remaining form fields, keyed by field name.
  details: Record<string, string>;
  attachmentName?: string;
  createdAt: string;
};

export type NewLead = Omit<Lead, "id" | "status" | "createdAt">;

type FieldSpec = {
  label: string;
  required?: boolean;
  max?: number;
  oneOf?: readonly string[];
  multi?: boolean;
};

export const investorFields: Record<string, FieldSpec> = {
  city: { label: "City", required: true, max: 80 },
  investorType: { label: "Investor type", required: true, oneOf: options.investorType },
  amountRange: { label: "Amount range", required: true, oneOf: options.amountRange },
  // Older values still accepted so partner sites posting the previous project names keep working.
  preferredProject: { label: "Preferred project", required: true, oneOf: [...options.preferredProject, "Tarapith", "Sundarban"] },
  sectors: { label: "Sector interest", oneOf: options.sector, multi: true },
  structure: { label: "Expected structure", oneOf: options.structure },
  timeline: { label: "Timeline", oneOf: options.timeline },
  message: { label: "Message", max: 2000 },
};

export const creatorFields: Record<string, FieldSpec> = {
  ideaTitle: { label: "Idea title", required: true, max: 140 },
  sector: { label: "Sector", required: true, oneOf: options.sector },
  pitch: { label: "Short pitch", required: true, max: 2000 },
  stage: { label: "Stage", required: true, oneOf: options.stage },
  fundingNeeded: { label: "Funding needed", max: 80 },
  deckLink: { label: "Deck link", max: 500 },
};

// General enquiries from the R. P. Verma personal site (and any other partner form).
export const PARTNER_ENQUIRIES = [
  "Invest in a project",
  "Land / JV partnership",
  "Business idea",
  "Media / interview",
  "Speaking / event invite",
  "Careers",
  "Other",
] as const;

export const partnerFields: Record<string, FieldSpec> = {
  enquiryType: { label: "Enquiry type", required: true, oneOf: PARTNER_ENQUIRIES },
  organisation: { label: "Organisation", max: 120 },
  city: { label: "City", max: 80 },
  message: { label: "Message", required: true, max: 2000 },
};

// Suggestions and complaints from the Contact page.
export const feedbackFields: Record<string, FieldSpec> = {
  feedbackType: { label: "Feedback type", required: true, oneOf: options.feedbackType },
  about: { label: "About", required: true, oneOf: options.feedbackAbout },
  message: { label: "Message", required: true, max: 3000 },
};

// Job applications from the Careers page (CV attached as a file).
export const jobFields: Record<string, FieldSpec> = {
  jobArea: { label: "Area", required: true, oneOf: options.jobArea },
  role: { label: "Role applied for", required: true, max: 120 },
  experience: { label: "Experience", required: true, oneOf: options.experience },
  city: { label: "Current city", required: true, max: 80 },
  message: { label: "Cover note", max: 2000 },
};

// TESMY distribution-partner enquiries (Manufacturing page).
export const distributorFields: Record<string, FieldSpec> = {
  businessName: { label: "Business name", required: true, max: 140 },
  state: { label: "State", required: true, max: 60 },
  district: { label: "District", required: true, max: 60 },
  pin: { label: "PIN code", required: true, max: 6 },
  businessType: { label: "Business type", required: true, oneOf: options.partnerBusinessType },
  message: { label: "Message", max: 2000 },
};

// NRS Business Centre office-space enquiries.
export const workspaceFields: Record<string, FieldSpec> = {
  enquiryType: { label: "Enquiry", required: true, oneOf: options.workspaceEnquiry },
  company: { label: "Company", max: 140 },
  preferredLocation: { label: "Preferred location", required: true, oneOf: options.workspaceLocation },
  seats: { label: "Number of seats", required: true, max: 6 },
  moveIn: { label: "Move-in date", max: 20 },
  duration: { label: "Rental duration", required: true, oneOf: options.workspaceDuration },
  message: { label: "Message", max: 2000 },
};

const fieldsFor = (kind: LeadKind) =>
  ({ investor: investorFields, creator: creatorFields, partner: partnerFields, feedback: feedbackFields, job: jobFields, distributor: distributorFields, workspace: workspaceFields })[kind];

export function fieldLabel(kind: LeadKind, key: string) {
  if (key === "source") return "Source";
  return fieldsFor(kind)[key]?.label ?? key;
}

export function kindLabel(kind: LeadKind) {
  return { investor: "Investor", creator: "Creator (idea)", partner: "Partner / general", feedback: "Suggestion / complaint", job: "Job application", distributor: "TESMY distribution enquiry", workspace: "Business Centre office enquiry" }[kind];
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\-\s\d]{7,20}$/;

export type ValidationResult =
  | { ok: true; lead: NewLead }
  | { ok: false; errors: Record<string, string> };

function str(form: FormData, key: string) {
  const v = form.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export function validateLead(form: FormData): ValidationResult {
  const errors: Record<string, string> = {};
  const kind = str(form, "kind");
  if (!(LEAD_KINDS as readonly string[]).includes(kind)) {
    return { ok: false, errors: { form: "Unknown form type." } };
  }

  const name = str(form, "name");
  const phone = str(form, "phone");
  const email = str(form, "email");
  if (!name || name.length > 120) errors.name = "Please enter your name.";
  // Phone is optional for suggestions/complaints (email is enough to reply).
  if ((kind !== "feedback" || phone) && !PHONE_RE.test(phone)) errors.phone = "Please enter a valid phone number.";
  const emailRequired = kind !== "creator";
  if ((emailRequired || email) && !EMAIL_RE.test(email)) errors.email = "Please enter a valid email.";

  const specs = fieldsFor(kind as LeadKind);
  const details: Record<string, string> = {};
  for (const [key, spec] of Object.entries(specs)) {
    const values = spec.multi
      ? form.getAll(key).filter((v): v is string => typeof v === "string").map((v) => v.trim()).filter(Boolean)
      : [str(form, key)].filter(Boolean);

    if (spec.required && values.length === 0) {
      errors[key] = `${spec.label} is required.`;
      continue;
    }
    if (spec.oneOf && values.some((v) => !spec.oneOf!.includes(v))) {
      errors[key] = `Please choose a valid ${spec.label.toLowerCase()}.`;
      continue;
    }
    if (spec.max && values.some((v) => v.length > spec.max!)) {
      errors[key] = `${spec.label} is too long.`;
      continue;
    }
    if (values.length) details[key] = values.join(", ");
  }

  if (details.seats && !/^\d{1,4}$/.test(details.seats)) errors.seats = "Please enter the number of seats.";
  if (details.pin && !/^\d{6}$/.test(details.pin)) errors.pin = "Please enter a 6-digit PIN code.";
  if (details.deckLink && !/^https?:\/\//i.test(details.deckLink)) {
    errors.deckLink = "Deck link must start with http:// or https://";
  }

  // Which website the lead came from, e.g. "R. P. Verma website".
  const source = str(form, "source").slice(0, 80);
  if (source) details.source = source;

  if (Object.keys(errors).length) return { ok: false, errors };
  return { ok: true, lead: { kind: kind as LeadKind, name, phone, email, details } };
}
