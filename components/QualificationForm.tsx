"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { trackLeadSubmission } from "@/lib/analytics";
import { LOAN_LABELS, US_STATES } from "@/lib/lead";
import type { LoanAmountBand } from "@/lib/types";

type FormState = {
  loanAmountBand: LoanAmountBand | "";
  expectedClosingDate: string;
  state: string;
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  contactConsent: boolean;
  privacyConsent: boolean;
  referralConsent: boolean;
};

const INITIAL_STATE: FormState = {
  loanAmountBand: "",
  expectedClosingDate: "",
  state: "",
  fullName: "",
  businessName: "",
  email: "",
  phone: "",
  contactConsent: false,
  privacyConsent: false,
  referralConsent: false,
};

const STEP_TITLES = [
  "What is your loan amount?",
  "When is your expected closing?",
  "Where do you reside?",
  "How should we contact you?",
];

const NETLIFY_FORM_ENDPOINT = "/__forms.html";

export function QualificationForm({
  leadIntakeEnabled,
  siteIsLive,
  configuredStates,
  referralIntakeEnabled,
}: {
  leadIntakeEnabled: boolean;
  siteIsLive: boolean;
  configuredStates: readonly string[];
  referralIntakeEnabled: boolean;
}) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [minimumDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const direct = configuredStates.includes(form.state);
  const unavailable = Boolean(form.state) && !direct;
  const needsReferralConsent = unavailable && referralIntakeEnabled;
  const liveIntakePending = siteIsLive && direct && !leadIntakeEnabled;
  const showContactFields = (direct && !liveIntakePending) || (needsReferralConsent && form.referralConsent);

  const canContinue = useMemo(() => {
    if (step === 0) return Boolean(form.loanAmountBand);
    if (step === 1) return Boolean(form.expectedClosingDate) && (!minimumDate || form.expectedClosingDate >= minimumDate);
    if (step === 2) return Boolean(form.state);
    return true;
  }, [form, minimumDate, step]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setStatus("");
  };

  const goNext = () => {
    if (canContinue) setStep((current) => Math.min(current + 1, 3));
  };

  async function submitLead(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!leadIntakeEnabled) {
      setStatus(siteIsLive ? "Online intake is temporarily unavailable. No information was submitted." : "This is a review preview. No information was submitted.");
      return;
    }
    if (needsReferralConsent && !form.referralConsent) {
      router.push("/thank-you/unavailable");
      return;
    }

    setSubmitting(true);
    setStatus("");
    const payload = new URLSearchParams({
      "form-name": "sba-life-insurance-lead",
      submissionId: crypto.randomUUID(),
      ...Object.fromEntries(Object.entries(form).map(([key, value]) => [key, String(value)])),
      consentVersion: "2026-08-26",
      sourcePath: window.location.pathname,
    });

    try {
      const response = await fetch(NETLIFY_FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: payload.toString(),
      });
      if (!response.ok) throw new Error("Submission failed");
      trackLeadSubmission(direct ? "direct" : "referral-opt-in");
      router.push(direct ? "/thank-you/qualified" : "/thank-you/referral");
    } catch {
      setStatus("We could not submit your inquiry. Please try again later.");
      setSubmitting(false);
    }
  }

  return (
    <form
      className="intake-card"
      id="qualification"
      name="sba-life-insurance-lead"
      method="POST"
      action={leadIntakeEnabled ? NETLIFY_FORM_ENDPOINT : undefined}
      data-netlify={leadIntakeEnabled ? "true" : undefined}
      data-netlify-honeypot={leadIntakeEnabled ? "bot-field" : undefined}
      onSubmit={submitLead}
      noValidate={false}
      aria-labelledby="intake-title"
    >
      <input type="hidden" name="form-name" value="sba-life-insurance-lead" />
      <p className="hidden-field" aria-hidden="true"><label>Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
      <div className="preview-badge">{leadIntakeEnabled ? "Washington intake" : siteIsLive ? "Washington service" : "Review preview"}</div>
      <p className="step-label">Step {step + 1} of 4</p>
      <h2 id="intake-title">{STEP_TITLES[step]}</h2>
      <div className="progress" role="progressbar" aria-label="Qualification progress" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of 4`}>
        {STEP_TITLES.map((title, index) => <span key={title} className={index <= step ? "active" : ""} />)}
      </div>

      {step === 0 && (
        <fieldset className="option-list">
          <legend className="sr-only">Select loan amount</legend>
          {(Object.entries(LOAN_LABELS) as [LoanAmountBand, string][]).map(([value, label]) => (
            <button className={form.loanAmountBand === value ? "selected" : ""} key={value} type="button" onClick={() => update("loanAmountBand", value)}>{label}</button>
          ))}
        </fieldset>
      )}

      {step === 1 && (
        <div className="field-stack">
          <label htmlFor="closing-date">Expected closing date</label>
          <input id="closing-date" name="expectedClosingDate" type="date" min={minimumDate || undefined} required value={form.expectedClosingDate} onChange={(event) => update("expectedClosingDate", event.target.value)} />
          <p className="field-hint">An estimate is fine. Timing is never guaranteed and depends on the lender, carrier, and underwriting path.</p>
        </div>
      )}

      {step === 2 && (
        <div className="field-stack">
          <label htmlFor="state">State of residence</label>
          <select id="state" name="state" required value={form.state} onChange={(event) => update("state", event.target.value)}>
            <option value="">Select a state</option>
            {US_STATES.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
          </select>
          <p className="field-hint">Shoreline accepts direct inquiries only in states marked available. Washington is the first planned live state.</p>
        </div>
      )}

      {step === 3 && (
        <div className="contact-step">
          {needsReferralConsent && (
            <div className="referral-panel">
              <p className="referral-title">Shoreline is not accepting this case directly in {US_STATES.find(([code]) => code === form.state)?.[1]}.</p>
              <p>You may choose to leave contact information for a future referral review. Nothing will be shared until a compliant referral program is approved.</p>
              <label className="check-row">
                <input type="checkbox" name="referralConsent" checked={form.referralConsent} onChange={(event) => update("referralConsent", event.target.checked)} />
                <span>I expressly consent to Shoreline evaluating this inquiry for a future referral to an appropriately licensed third-party broker.</span>
              </label>
            </div>
          )}

          {unavailable && !referralIntakeEnabled && (
            <div className="referral-panel">
              <p className="referral-title">Shoreline is not accepting inquiries in {US_STATES.find(([code]) => code === form.state)?.[1]}.</p>
              <p>No contact information is requested or retained. Additional states will be added only after their licensing and compliance gates are complete.</p>
            </div>
          )}

          {liveIntakePending && (
            <div className="referral-panel">
              <p className="referral-title">Washington service is available, but the secure online inquiry form is temporarily paused.</p>
              <p>Review the Washington borrower guide now and return when online intake is enabled. No contact information is requested or retained on this path.</p>
            </div>
          )}

          {showContactFields && (
            <div className="field-grid">
              <label>Full name<input name="fullName" autoComplete="name" required value={form.fullName} onChange={(event) => update("fullName", event.target.value)} /></label>
              <label>Business name <span>(optional)</span><input name="businessName" autoComplete="organization" value={form.businessName} onChange={(event) => update("businessName", event.target.value)} /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required value={form.email} onChange={(event) => update("email", event.target.value)} /></label>
              <label>Phone<input name="phone" type="tel" autoComplete="tel" required value={form.phone} onChange={(event) => update("phone", event.target.value)} /></label>
              <label className="check-row full-width">
                <input type="checkbox" name="contactConsent" required checked={form.contactConsent} onChange={(event) => update("contactConsent", event.target.checked)} />
                <span>I agree that Shoreline may contact me by phone, text, or email about this inquiry. Consent is not a condition of purchasing insurance.</span>
              </label>
              <label className="check-row full-width">
                <input type="checkbox" name="privacyConsent" required checked={form.privacyConsent} onChange={(event) => update("privacyConsent", event.target.checked)} />
                <span>I acknowledge the <Link href="/privacy">privacy notice</Link> and will not submit medical, financial, or identity documents through this form.</span>
              </label>
            </div>
          )}
        </div>
      )}

      <div className="form-actions">
        {step > 0 && <button className="back-button" type="button" onClick={() => setStep((current) => current - 1)}>Back</button>}
        {step < 3 && <button className="continue-button" type="button" disabled={!canContinue} onClick={goNext}>Continue</button>}
        {step === 3 && unavailable && (!referralIntakeEnabled || !form.referralConsent) && <a className="continue-button" href="/thank-you/unavailable">Finish without sharing</a>}
        {step === 3 && liveIntakePending && <a className="continue-button" href="/collateral-assignment-life-insurance-washington">Read the Washington guide</a>}
        {step === 3 && showContactFields && (
          <button className="continue-button" type="submit" disabled={!leadIntakeEnabled || submitting}>
            {leadIntakeEnabled ? (submitting ? "Submitting…" : "Submit inquiry") : siteIsLive ? "Online intake temporarily unavailable" : "Submissions disabled in preview"}
          </button>
        )}
      </div>
      <p className="form-status" role="status" aria-live="polite">{status}</p>
      <p className="preview-note">{leadIntakeEnabled ? "Do not submit medical, financial, tax, identity, or policy documents through this form." : siteIsLive ? "No information is collected while online intake is paused. Never submit sensitive medical or financial data here." : "This preview does not collect or transmit information. Do not enter sensitive medical or financial data."}</p>
    </form>
  );
}
