import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use | ESTATE & CO.",
  description:
    "Terms for using the ESTATE & CO. demonstration website — all listings, agents and prices are fictional.",
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      intro="By browsing this website you agree to these simple terms. ESTATE & CO. is a design concept, not a real estate agency."
    >
      <section>
        <h2>Demonstration content</h2>
        <p>
          Every property, price, agent profile, testimonial and contact detail on this
          website is fictional demonstration content. No home shown here is available
          for sale or rent, and nothing on this site is an offer, valuation or financial
          advice.
        </p>
      </section>
      <section>
        <h2>Forms</h2>
        <p>
          Submitting an inquiry, a property listing or a contact message does not create
          a contract, booking or publication. The forms demonstrate how a real agency
          website would behave; your entries never leave your browser.
        </p>
      </section>
      <section>
        <h2>Photography</h2>
        <p>
          Property and lifestyle photographs are licensed stock images used to present
          the concept. They do not depict the fictional properties described.
        </p>
      </section>
      <section>
        <h2>Liability</h2>
        <p>
          Because this is a demonstration, no reliance should be placed on any detail
          shown. A live agency website would publish its real terms, licensing
          information and complaint process before accepting instructions.
        </p>
      </section>
    </LegalPage>
  );
}
