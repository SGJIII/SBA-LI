import type { Metadata } from "next";
import Link from "next/link";
import { ReadingLink } from "@/components/ReadingLink";

const title = "Life insurance premium financing for collectors";
const description = "How a letter of credit secured by a collection might support premium financing, what it costs and what a family could put at risk.";
export const metadata: Metadata = {
  title, description, alternates: { canonical: "/premium-financing" },
  openGraph: { title, description, url: "/premium-financing" },
};

export default function PremiumFinancingPage() {
  return (
    <main className="financing">
      <section className="finance-title wrap">
        <div>
          <p className="eyebrow">Premium financing</p>
          <h1>Can a collection help fund a life insurance policy?</h1>
          <p>Some families can afford the premiums but would prefer to keep their portfolio invested. Before borrowing, compare the cost of credit with the cost of paying directly.</p>
          <ReadingLink href="#example">Compare the options</ReadingLink>
        </div>
        <div className="gem" aria-hidden="true" />
      </section>
      <section className="band">
        <div className="wrap split">
          <div>
            <p className="eyebrow">The arrangement</p>
            <h2>Where a letter of credit fits</h2>
          </div>
          <div className="prose">
            <p>A premium lender may accept a policy’s cash surrender value as collateral. In the early years, that value may be less than the lender requires.</p>
            <p>A bank that lends against collections may consider fine art or jewelry as security for a letter of credit. The letter is the bank’s commitment to pay under specific conditions. If the premium lender accepts it, the letter can help cover the gap.</p>
            <p>The premium loan pays the insurer. A draw on the letter creates a separate obligation to reimburse the bank. Each lender sets its own terms, and the insurer decides whether to issue coverage.</p>
          </div>
        </div>
      </section>
      <section className="compare wrap" id="example" aria-labelledby="example-title">
        <div className="split">
          <div>
            <p className="eyebrow">A hypothetical example</p>
            <h2 id="example-title">One family, two ways to pay</h2>
          </div>
          <p>Two siblings expect to inherit their parents’ paintings. The family wants enough cash to settle the estate without rushing a sale. They ask their advisers to compare the same life insurance policy under two scenarios.</p>
        </div>
        <div className="choices">
          <article><h3>Pay premiums directly</h3>
            <p>The parents use income or savings to pay the insurer. They give up the use of that cash, but the paintings remain unpledged and there is no premium loan to repay.</p>
          </article>
          <article><h3>Borrow for premiums</h3>
            <p>The family asks whether a bank would issue a letter of credit secured by selected paintings. If approved and accepted, this may reduce the cash needed today. The comparison must include interest, bank fees, appraisal costs and a plan to repay the debt.</p>
          </article>
        </div>
        <p className="conclusion">The figure that matters to the siblings is what they would receive after any outstanding debt and costs are paid.</p>
      </section>
      <section className="review">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Before you pledge anything</p>
            <h2>Questions for the family and its advisers</h2>
          </div>
          <div className="questions">
            <details open><summary>What could the family lose?</summary>
              <p>A bank may restrict the sale or movement of pledged pieces. A default could force their sale. If financing ends and the family cannot pay premiums, the policy could lapse.</p>
            </details>
            <details><summary>Who decides what the collection is worth?</summary>
              <p>The bank decides which pieces qualify and how much credit to extend. It may require its own appraisal, proof of ownership, insurance and storage arrangements. An insurance valuation alone does not establish a lending value.</p>
            </details>
            <details><summary>What if rates rise or values fall?</summary>
              <p>Higher interest rates can make borrowing more expensive. A drop in the value of a collection or lower policy cash values may trigger a request for more collateral or a payment on the loan. Ask what funds would be available on short notice.</p>
            </details>
            <details><summary>Can our own bank be involved?</summary>
              <p>Ask which assets your bank accepts. A bank that requires marketable securities may decline a collection. One bank might handle both roles, or a specialist bank could issue the letter while another provides financing. The financing provider must accept both the issuing bank and the wording of the letter.</p>
            </details>
            <details><summary>How will the family repay the loan?</summary>
              <p>Identify the repayment source and dates in writing. Check what happens if the loan or letter of credit is not renewed, who must repay a draw, and how much of the death benefit could go to the lender.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="wrap closing-note">
        <h2>Talk through the insurance question</h2>
        <p>Start with a general description of the assets and the insurance need. Please leave identifying details, inventories and valuations out of the initial conversation.</p>
        <ReadingLink href="/#contact">Contact Shoreline</ReadingLink>
        <p className="scope">Shoreline is an insurance brokerage. Only a lender can offer credit or approve collateral. The example is for education only. No bank or insurer has committed to this arrangement. Consult your own legal, tax and financial advisers. <Link href="/disclosures">Disclosures</Link></p>
      </section>
    </main>
  );
}
