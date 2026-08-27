export function getAcknowledgmentIdempotencyKey(submissionId: string): string {
  return `sba-life-lead-${submissionId}`;
}

type Env = Record<string, string | undefined>;

export function getConfiguredNotificationChannels(env: Env = process.env): Array<"email" | "sms"> {
  const channels: Array<"email" | "sms"> = [];
  if (env.RESEND_API_KEY && env.RESEND_FROM_EMAIL) channels.push("email");
  if (env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN && env.TWILIO_FROM_NUMBER && env.TWILIO_TO_NUMBER) {
    channels.push("sms");
  }
  return channels;
}
