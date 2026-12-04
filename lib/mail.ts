import "server-only";
import nodemailer from "nodemailer";
import { fieldLabel, kindLabel, type Lead } from "./leads";

export type Attachment = { filename: string; content: Buffer };

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

const DEFAULT_TO = "info@nrsgroups.in";
const DEFAULT_FROM = "NRS Group <no-reply@nrsgroups.in>";

type Mail = { to: string; subject: string; text: string; html: string; replyTo?: string; attachment?: Attachment };

// Resend (https://resend.com) over its HTTPS API when RESEND_API_KEY is set;
// otherwise plain SMTP when SMTP_HOST is set. Returns false if neither is configured.
async function send(mail: Mail): Promise<boolean> {
  const from = process.env.LEAD_NOTIFY_FROM || DEFAULT_FROM;
  const key = process.env.RESEND_API_KEY;
  if (key) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [mail.to],
        subject: mail.subject,
        text: mail.text,
        html: mail.html,
        reply_to: mail.replyTo,
        attachments: mail.attachment
          ? [{ filename: mail.attachment.filename, content: mail.attachment.content.toString("base64") }]
          : undefined,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return true;
  }
  const host = process.env.SMTP_HOST;
  if (!host) return false;
  const transport = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  await transport.sendMail({
    from: process.env.LEAD_NOTIFY_FROM ?? process.env.SMTP_USER,
    to: mail.to,
    replyTo: mail.replyTo,
    subject: mail.subject,
    text: mail.text,
    html: mail.html,
    attachments: mail.attachment ? [mail.attachment] : undefined,
  });
  return true;
}

export async function sendLeadNotification(lead: Lead, attachment?: Attachment) {
  const to = process.env.LEAD_NOTIFY_TO || DEFAULT_TO;
  const kind = lead.kind;
  const site = lead.details.source ?? "NRS website";
  const rows: [string, string][] = [
    ["Type", kindLabel(lead.kind)],
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["Email", lead.email || "—"],
    ...Object.entries(lead.details).map(([k, v]) => [fieldLabel(lead.kind, k), v] as [string, string]),
    ...(attachment ? [["Attachment", attachment.filename] as [string, string]] : []),
    ["Received", new Date(lead.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })],
    ["Lead ID", lead.id],
  ];

  const sent = await send({
    to,
    replyTo: lead.email || undefined,
    subject: `${kindLabel(kind)} from ${site}: ${lead.name}`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<h2 style="font-family:sans-serif">${escapeHtml(kindLabel(kind))} from ${escapeHtml(site)}</h2>
      <table style="font-family:sans-serif;border-collapse:collapse">${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:6px 12px;border:1px solid #ddd;font-weight:600">${escapeHtml(k)}</td><td style="padding:6px 12px;border:1px solid #ddd;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
        )
        .join("")}</table>`,
    attachment,
  });
  if (!sent) {
    console.warn("[mail] RESEND_API_KEY / SMTP_HOST not set; skipping lead email for", lead.id);
    return false;
  }

  // Thank-you note to the person who wrote in. Failure here never fails the lead.
  if (lead.email) {
    try {
      await sendThankYou(lead, to);
    } catch (err) {
      console.error("[mail] thank-you email failed", lead.id, err);
    }
  }
  return true;
}

async function sendThankYou(lead: Lead, replyTo: string) {
  const first = lead.name.split(/\s+/)[0] || lead.name;
  const what = {
    investor: "investment enquiry",
    creator: "idea",
    partner: "message",
    feedback: "feedback",
    job: "job application",
    distributor: "TESMY distribution enquiry",
    workspace: "Business Centre office enquiry",
  }[lead.kind];
  const text = `Dear ${first},

Thank you for contacting NRS Group. We have received your ${what} and our team will get back to you shortly.

If it is urgent, please call us on +91 70444 70888 or reply to this email.

Warm regards,
NRS Group
www.nrsgroups.in`;
  const html = `<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#1b2333">
  <div style="background:#141c2e;padding:24px;text-align:center"><img src="https://www.nrsgroups.in/images/brand/nrs-emblem.png" alt="NRS Group" width="120" style="display:inline-block"></div>
  <div style="padding:28px 24px;font-family:Arial,sans-serif;font-size:15px;line-height:1.6">
    <p>Dear ${escapeHtml(first)},</p>
    <p>Thank you for contacting <strong>NRS Group</strong>. We have received your ${escapeHtml(what)} and our team will get back to you shortly.</p>
    <p>If it is urgent, please call us on <a href="tel:+917044470888" style="color:#a8822e">+91 70444 70888</a> or simply reply to this email.</p>
    <p style="margin-top:28px">Warm regards,<br><strong>NRS Group</strong><br><a href="https://www.nrsgroups.in" style="color:#a8822e">www.nrsgroups.in</a></p>
  </div>
</div>`;
  await send({ to: lead.email!, replyTo, subject: "Thank you for contacting NRS Group", text, html });
}
