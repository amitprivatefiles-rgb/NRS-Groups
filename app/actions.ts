"use server";

import { validateLead } from "@/lib/leads";
import { deliverLead } from "@/lib/deliver";
import type { Attachment } from "@/lib/mail";

export type SubmitState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Record<string, string>;
};

const MAX_DECK_BYTES = 5 * 1024 * 1024;
const DECK_TYPES = [".pdf", ".ppt", ".pptx", ".key", ".doc", ".docx"];

export async function submitLead(_prev: SubmitState, form: FormData): Promise<SubmitState> {
  // Honeypot: real visitors never see or fill this field.
  if (form.get("company_website")) return { status: "success", message: "Thank you!" };

  const result = validateLead(form);
  if (!result.ok) {
    return { status: "error", message: "Please check the highlighted fields.", errors: result.errors };
  }

  let attachment: Attachment | undefined;
  const fileField = result.lead.kind === "job" ? "cvFile" : "deckFile";
  const deck = form.get(fileField);
  if (result.lead.kind === "job" && !(deck instanceof File && deck.size > 0)) {
    return { status: "error", message: "Please check the highlighted fields.", errors: { cvFile: "Please attach your CV." } };
  }
  if (deck instanceof File && deck.size > 0) {
    const ext = deck.name.slice(deck.name.lastIndexOf(".")).toLowerCase();
    if (!DECK_TYPES.includes(ext)) {
      return { status: "error", message: "Please check the highlighted fields.", errors: { [fileField]: "Upload a PDF, PPT, Keynote or Word file." } };
    }
    if (deck.size > MAX_DECK_BYTES) {
      return { status: "error", message: "Please check the highlighted fields.", errors: { [fileField]: "File must be 5 MB or smaller." } };
    }
    attachment = { filename: deck.name.replace(/[^\w.\- ]/g, "_"), content: Buffer.from(await deck.arrayBuffer()) };
    result.lead.attachmentName = attachment.filename;
  }

  const { ok } = await deliverLead(result.lead, attachment);
  if (!ok) {
    return { status: "error", message: "Something went wrong. Please try again or call us on +91 70444 70888." };
  }

  return {
    status: "success",
    message: {
      investor: "Thank you! Our investment team will contact you shortly.",
      creator: "Thank you for sharing your idea! Our team will review it and get back to you.",
      partner: "Thank you! We will get back to you shortly.",
      feedback: "Thank you for writing to us. The team has received your message and will look into it.",
      job: "Thank you for applying! Our HR team will review your CV and contact you if there is a suitable role.",
      workspace: "Thank you! The NRS Business Centre team will contact you shortly about availability and a site visit.",
      distributor: "Thank you for your interest in TESMY! Our team will contact you about distribution in your area.",
    }[result.lead.kind],
  };
}
