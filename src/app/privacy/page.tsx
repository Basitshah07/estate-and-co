import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | ESTATE & CO.",
  description:
    "How the ESTATE & CO. demonstration website handles your information — forms stay in your browser and nothing is sent.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="ESTATE & CO. is a fictional demonstration website. This page explains, in plain language, what happens to information you type into its forms."
    >
      <section>
        <h2>Demonstration forms</h2>
        <p>
          The inquiry, list-your-property and contact forms on this website are frontend
          demonstrations. Anything you type — including images you select for preview —
          stays in your own browser. Nothing is sent to a server, stored, or shared with
          any agent, because the agency and its listings are fictional.
        </p>
      </section>
      <section>
        <h2>What we do not collect</h2>
        <p>
          This demo does not create accounts, set advertising cookies, or ask for payment
          details. Favourite properties you save with the heart icon are kept only in
          your current browser session.
        </p>
      </section>
      <section>
        <h2>External links</h2>
        <p>
          Links to Google Maps and social platforms open those services in a new tab.
          Their own privacy policies apply once you leave this site.
        </p>
      </section>
      <section>
        <h2>Questions</h2>
        <p>
          The contact details shown on this site are demonstration details. If this
          concept becomes a real agency website, this policy would be replaced with the
          agency&apos;s actual privacy commitments before launch.
        </p>
      </section>
    </LegalPage>
  );
}
