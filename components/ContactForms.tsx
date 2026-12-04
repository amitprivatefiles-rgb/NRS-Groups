"use client";

import { startTransition, useActionState, useState } from "react";
import { submitLead, type SubmitState } from "@/app/actions";
import { options } from "@/lib/content";
import { Field, Select } from "./LeadForm";

type Kind = "feedback" | "job" | "distributor" | "workspace";

const copy: Record<Kind, { intro: string; button: string; again: string }> = {
  feedback: {
    intro: "Tell us what we did well, what we can do better, or anything that went wrong. It goes straight to the NRS management team.",
    button: "Send message",
    again: "Send another message",
  },
  workspace: {
    intro: "Tell us what you need and the NRS Business Centre team will get back to you with availability and a quotation.",
    button: "Send enquiry",
    again: "Send another enquiry",
  },
  distributor: {
    intro: "Become a TESMY distribution partner. Tell us about your business and area, and our team will get in touch.",
    button: "Become a distribution partner",
    again: "Send another enquiry",
  },
  job: {
    intro: "Apply for a role in our hotels, restaurants, construction projects or corporate office. Attach your CV (PDF or Word, up to 5 MB).",
    button: "Submit application",
    again: "Send another application",
  },
};

const initial: SubmitState = { status: "idle" };

// Suggestion / complaint form (Contact page) and job application with CV (Careers page).
// Both post to the same server action as the investor form, so they are saved and emailed the same way.
export default function ContactForm({ kind, preset }: { kind: Kind; preset?: string }) {
  const [round, setRound] = useState(0);
  return (
    <div className="lead-card lead-card--plain">
      <Inner key={`${round}-${preset ?? ""}`} kind={kind} preset={preset} onAgain={() => setRound((r) => r + 1)} />
    </div>
  );
}

function Inner({ kind, preset, onAgain }: { kind: Kind; preset?: string; onAgain: () => void }) {
  const [state, action, pending] = useActionState(submitLead, initial);
  const e = state.errors ?? {};
  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    startTransition(() => action(data));
  };

  if (state.status === "success") {
    return (
      <div className="lead-card__success" role="status">
        <p className="lead-card__check" aria-hidden="true">✓</p>
        <p>{state.message}</p>
        <button className="btn btn--outline" type="button" onClick={onAgain}>
          {copy[kind].again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="lead-form">
      <input type="hidden" name="kind" value={kind} />
      <div className="hp" aria-hidden="true">
        <label>
          Company website <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p className="lead-form__intro">{copy[kind].intro}</p>

      <div className="grid-2">
        <Field label="Full name" name="name" required error={e.name}>
          <input id="f-name" name="name" required autoComplete="name" maxLength={120} />
        </Field>
        <Field label="Email" name="email" required error={e.email}>
          <input id="f-email" name="email" type="email" required autoComplete="email" />
        </Field>
        <Field label={kind === "distributor" ? "Mobile" : "Phone"} name="phone" required={kind !== "feedback"} error={e.phone}>
          <input id="f-phone" name="phone" type="tel" required={kind !== "feedback"} autoComplete="tel" placeholder="+91" />
        </Field>

        {kind === "workspace" ? (
          <>
            <Field label="Company" name="company" error={e.company}>
              <input id="f-company" name="company" maxLength={140} autoComplete="organization" />
            </Field>
            <Field label="I would like to" name="enquiryType" required error={e.enquiryType}>
              <Select name="enquiryType" items={options.workspaceEnquiry} required defaultValue={preset ?? ""} />
            </Field>
            <Field label="Preferred location" name="preferredLocation" required error={e.preferredLocation}>
              <Select name="preferredLocation" items={options.workspaceLocation} required />
            </Field>
            <Field label="Number of seats" name="seats" required error={e.seats}>
              <input id="f-seats" name="seats" type="number" min={1} max={9999} required inputMode="numeric" />
            </Field>
            <Field label="Move-in date" name="moveIn" error={e.moveIn}>
              <input id="f-moveIn" name="moveIn" type="date" />
            </Field>
            <Field label="Rental duration" name="duration" required error={e.duration}>
              <Select name="duration" items={options.workspaceDuration} required />
            </Field>
            <Field label="Message" name="message" wide error={e.message}>
              <textarea id="f-message" name="message" rows={3} maxLength={2000} />
            </Field>
          </>
        ) : kind === "distributor" ? (
          <>
            <Field label="Business name" name="businessName" required error={e.businessName}>
              <input id="f-businessName" name="businessName" required maxLength={140} autoComplete="organization" />
            </Field>
            <Field label="Business type" name="businessType" required error={e.businessType}>
              <Select name="businessType" items={options.partnerBusinessType} required />
            </Field>
            <Field label="State" name="state" required error={e.state}>
              <input id="f-state" name="state" required maxLength={60} autoComplete="address-level1" />
            </Field>
            <Field label="District" name="district" required error={e.district}>
              <input id="f-district" name="district" required maxLength={60} />
            </Field>
            <Field label="PIN code" name="pin" required error={e.pin}>
              <input id="f-pin" name="pin" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="postal-code" />
            </Field>
            <Field label="Message" name="message" wide error={e.message}>
              <textarea id="f-message" name="message" rows={3} maxLength={2000} />
            </Field>
          </>
        ) : kind === "feedback" ? (
          <>
            <Field label="Type" name="feedbackType" required error={e.feedbackType}>
              <Select name="feedbackType" items={options.feedbackType} required />
            </Field>
            <Field label="About" name="about" required wide error={e.about}>
              <Select name="about" items={options.feedbackAbout} required />
            </Field>
            <Field label="Your message" name="message" required wide error={e.message}>
              <textarea id="f-message" name="message" rows={5} required maxLength={3000} />
            </Field>
          </>
        ) : (
          <>
            <Field label="Current city" name="city" required error={e.city}>
              <input id="f-city" name="city" required autoComplete="address-level2" maxLength={80} />
            </Field>
            <Field label="Area" name="jobArea" required error={e.jobArea}>
              <Select name="jobArea" items={options.jobArea} required />
            </Field>
            <Field label="Role applied for" name="role" required error={e.role}>
              <input id="f-role" name="role" required maxLength={120} placeholder="e.g. Front office executive" />
            </Field>
            <Field label="Experience" name="experience" required error={e.experience}>
              <Select name="experience" items={options.experience} required />
            </Field>
            <Field label="CV (PDF or Word, max 5 MB)" name="cvFile" required error={e.cvFile}>
              <input id="f-cvFile" name="cvFile" type="file" required accept=".pdf,.doc,.docx" />
            </Field>
            <Field label="Cover note" name="message" wide error={e.message}>
              <textarea id="f-message" name="message" rows={3} maxLength={2000} />
            </Field>
          </>
        )}
      </div>

      {state.status === "error" && (
        <p className="lead-form__error" role="alert">
          {state.message}
        </p>
      )}
      <button className="btn btn--gold btn--block" type="submit" disabled={pending}>
        {pending ? "Sending…" : copy[kind].button}
      </button>
      <p className="lead-form__note">Your details stay with NRS Group.</p>
    </form>
  );
}
