export function getAcknowledgmentIdempotencyKey(submissionId: string): string {
  return `sba-life-lead-${submissionId}`;
}
