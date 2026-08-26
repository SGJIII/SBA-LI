import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const output = join(process.cwd(), "public", "__forms.html");
const enabled = process.env.NEXT_PUBLIC_LEAD_INTAKE_ENABLED === "true";

if (!enabled) {
  await rm(output, { force: true });
  console.log("Netlify form detection disabled for this build.");
  process.exit(0);
}

const fields = [
  "submissionId", "loanAmountBand", "expectedClosingDate", "state", "fullName",
  "businessName", "email", "phone", "contactConsent", "privacyConsent",
  "referralConsent", "consentVersion", "sourcePath",
];
const inputs = fields.map((name) => `<input name="${name}">`).join("");
const html = `<!doctype html><html><body><form name="sba-life-insurance-lead" method="POST" data-netlify="true" data-netlify-honeypot="bot-field"><input name="bot-field">${inputs}</form></body></html>`;

await mkdir(join(process.cwd(), "public"), { recursive: true });
await writeFile(output, html, "utf8");
console.log("Netlify form detection enabled for this build.");
