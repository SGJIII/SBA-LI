import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const requiredRoutes = [
  "/about",
  "/premium-financing",
  "/resources",
  "/sba-life-insurance-closing-planner",
  "/sba-7a-life-insurance-requirements",
  "/how-much-life-insurance-is-required-for-an-sba-loan",
  "/can-i-use-existing-life-insurance-for-an-sba-loan",
  "/collateral-assignment-vs-beneficiary-for-sba-loan",
  "/sba-loan-life-insurance-checklist",
  "/collateral-assignment-life-insurance-california",
  "/collateral-assignment-life-insurance-washington",
  "/collateral-assignment-life-insurance-oregon",
  "/how-fast-can-i-get-life-insurance-for-a-business-loan",
  "/privacy",
  "/terms",
  "/disclosures",
];

test("preview is noindex, accessible, and submission-disabled", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Life insurance for collectors/ })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('form[name="sba-life-insurance-lead"]')).not.toHaveAttribute("data-netlify");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("direct-state flow reaches disabled contact submission", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "$500,000–$1 million" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Expected closing date").fill("2099-09-15");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("State of residence").selectOption("WA");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByLabel("Full name")).toBeVisible();
  await expect(page.getByRole("button", { name: "Submissions disabled in preview" })).toBeDisabled();
});

test("other-state flow retains no contact information", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Under $500,000" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Expected closing date").fill("2099-09-15");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("State of residence").selectOption("NY");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByLabel("Full name")).toHaveCount(0);
  await expect(page.getByRole("checkbox", { name: /expressly consent/i })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Finish without sharing" })).toHaveAttribute("href", "/thank-you/unavailable");
});

test("all required content routes render", async ({ request }) => {
  for (const route of requiredRoutes) {
    const response = await request.get(route);
    expect(response.ok(), `${route} should render`).toBe(true);
  }
});

test("closing planner creates a private checklist", async ({ page }) => {
  await page.goto("/sba-life-insurance-closing-planner");
  await page.getByText("The lender asked for a new policy", { exact: true }).click();
  await page.getByText("$500,000–$1 million", { exact: true }).click();
  await page.getByText("14–30 days", { exact: true }).click();
  await page.getByText("No existing policy", { exact: true }).click();
  await page.getByText("Not started", { exact: true }).click();
  await page.getByRole("button", { name: "Build my checklist" }).click();
  await expect(page.getByRole("heading", { name: "Sequence the underwriting and assignment work now." })).toBeVisible();
  await expect(page.getByRole("list").filter({ hasText: "Keep the lender's written insurance condition" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Start a Washington inquiry" })).toHaveAttribute("href", "/#qualification");
  const results = await new AxeBuilder({ page }).analyze();
  expect(results.violations).toEqual([]);
});

test("a collector can reach the comparison and return to contact", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByText("Menu", { exact: true }).click();
    await page.getByRole("link", {name: "Premium financing", exact: true}).filter({visible:true}).first().click();
  } else {
    await page.getByRole("link", { name: "Explore premium financing" }).click();
  }
  await expect(page).toHaveURL(/premium-financing$/);
  await page.getByRole("link", {name:"Compare the options"}).click();
  await expect(page).toHaveURL(/#example$/);
  await page.getByText("How will the family repay the loan?").click();
  await expect(page.getByText(/Identify the repayment source/)).toBeVisible();
  await expect(page.locator("main form")).toHaveCount(0);
  const audit = await new AxeBuilder({page}).analyze();
  expect(audit.violations).toEqual([]);
  await page.getByRole("link", {name:"Contact Shoreline"}).click();
  await expect(page).toHaveURL(/\/#contact$/);
  await expect(page.locator('#contact-heading')).toBeVisible();
});
