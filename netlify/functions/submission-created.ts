import type { FormSubmittedEvent, NetlifyFunction } from "@netlify/functions";
import { Resend } from "resend";
import twilio from "twilio";
import { LOAN_LABELS, validateLeadSubmission } from "../../lib/lead";
import { getAcknowledgmentIdempotencyKey, getConfiguredNotificationChannels } from "../../lib/notifications";

const WASHINGTON_INTAKE_ENVIRONMENT = {
  LEAD_INTAKE_ENABLED: "true",
  ACCEPTING_STATES: "WA",
  REFERRAL_INTAKE_ENABLED: "false",
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  })[character] ?? character);
}

async function sendAcknowledgment(
  event: FormSubmittedEvent,
  lead: ReturnType<typeof validateLeadSubmission> & { success: true },
): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) throw new Error("Resend is not configured");

  const data = lead.data;
  const direct = data.route === "direct";
  const resend = new Resend(apiKey);
  await resend.emails.send(
    {
      from,
      to: [data.email],
      subject: direct ? "We received your SBA life insurance inquiry" : "We recorded your referral preference",
      html: `<p>Hello ${escapeHtml(data.fullName)},</p><p>${direct
        ? "Shoreline received your inquiry. A licensed specialist will review the basic timeline information you provided. Coverage, underwriting, assignment acceptance, and timing are not guaranteed."
        : "Shoreline recorded your request for future referral evaluation. Your information will not be shared until an approved referral relationship and disclosure process are in place."}</p><p>Please do not reply with medical records, financial statements, tax files, identity documents, or policy documents.</p>`,
    },
    { idempotencyKey: getAcknowledgmentIdempotencyKey(data.submissionId) },
  );

  void event;
}

async function sendOperatorAlert(lead: ReturnType<typeof validateLeadSubmission> & { success: true }): Promise<void> {
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM_NUMBER, TWILIO_TO_NUMBER } = process.env;
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_FROM_NUMBER || !TWILIO_TO_NUMBER) {
    throw new Error("Twilio is not configured");
  }

  const data = lead.data;
  const client = twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
  await client.messages.create({
    from: TWILIO_FROM_NUMBER,
    to: TWILIO_TO_NUMBER,
    body: `New SBA life inquiry · ${data.state} · ${LOAN_LABELS[data.loanAmountBand]} · closes ${data.expectedClosingDate} · ID ${data.submissionId}`,
  });
}

export default {
  async formSubmitted(event: FormSubmittedEvent) {
    const parsed = validateLeadSubmission(event.data, new Date(), WASHINGTON_INTAKE_ENVIRONMENT);
    if (!parsed.success) {
      console.warn("Rejected invalid SBA life lead", {
        submissionId: event.data.submissionId || "missing",
        issueCount: parsed.errors.length,
      });
      return;
    }

    const channels = getConfiguredNotificationChannels();
    const tasks: Array<{ name: "email" | "sms"; run: Promise<void> }> = [];
    if (channels.includes("email")) tasks.push({ name: "email", run: sendAcknowledgment(event, parsed) });
    if (parsed.data.route === "direct" && channels.includes("sms")) {
      tasks.push({ name: "sms", run: sendOperatorAlert(parsed) });
    }

    const results = await Promise.allSettled(tasks.map((task) => task.run));
    const failures = results.flatMap((result, index) => result.status === "rejected" ? [tasks[index].name] : []);
    if (failures.length) {
      console.error("SBA life lead notification failure", {
        submissionId: parsed.data.submissionId,
        failures,
      });
    }
  },
} satisfies NetlifyFunction;
