import "server-only";
import { randomUUID } from "crypto";
import { leadStore, storeIsDurable } from "./db";
import type { Lead, NewLead } from "./leads";
import { sendLeadNotification, type Attachment } from "./mail";

// Save the lead and email the team. A lead counts as delivered if it reached
// at least one place that lasts: the database, or the team's inbox. A storage
// failure alone must never block the email (and vice versa).
export async function deliverLead(newLead: NewLead, attachment?: Attachment): Promise<{ ok: boolean; lead: Lead }> {
  let lead: Lead | undefined;
  let saved = false;
  try {
    lead = await leadStore().create(newLead);
    saved = storeIsDurable();
  } catch (err) {
    console.error("[lead] could not save lead", err);
  }
  lead ??= { ...newLead, id: randomUUID(), status: "new", createdAt: new Date().toISOString() };

  let mailed = false;
  try {
    mailed = await sendLeadNotification(lead, attachment);
  } catch (err) {
    console.error("[lead] notification email failed", lead.id, err);
  }

  if (!saved && !mailed) {
    console.error("[lead] NOT DELIVERED: no database and no email configured/working", lead.id, JSON.stringify(lead));
  }
  return { ok: saved || mailed, lead };
}
