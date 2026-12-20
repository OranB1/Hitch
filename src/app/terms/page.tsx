import type { Metadata } from "next";
import { LegalPage, LegalSection, TextLink } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use" updated="20 December 2026">
      <LegalSection heading="About these terms">
        <p>
          These terms apply when you use hitch.health. By signing in, you agree to them. Hitch is run by Oran Barak and
          Henry Goldsmith. It&apos;s free, and it hasn&apos;t launched yet.
        </p>
      </LegalSection>

      <LegalSection heading="Who can use Hitch">
        <p>
          Hitch is for medical students and doctors in the UK. You sign in with a university (.ac.uk) or NHS (.nhs.net or
          .nhs.uk) email address. That is the only check we make: it shows you have an address at a university or in the
          NHS. We don&apos;t check anyone&apos;s identity, qualifications, experience or references, and we don&apos;t
          review projects before they appear.
        </p>
      </LegalSection>

      <LegalSection heading="Posting a project">
        <ul>
          <li>Post only real projects that you can supervise or arrange supervision for.</li>
          <li>Don&apos;t include patient-identifiable information.</li>
          <li>
            The project is your responsibility, including supervision, any approvals your trust needs (such as audit
            registration, ethics or information governance) and how credit and authorship are shared.
          </li>
          <li>You decide who to accept. Hitch only ranks applicants.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Applying">
        <ul>
          <li>Keep your profile accurate, because posters rely on it.</li>
          <li>Don&apos;t include patient-identifiable information in your profile or cover notes.</li>
          <li>
            If you&apos;re accepted, the arrangement is between you and the poster. Hitch isn&apos;t your employer or
            supervisor.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="What's not allowed">
        <p>
          Posting anything false, offensive or unlawful; spam or advertising; using someone else&apos;s email address;
          trying to get round the email check; or trying to access data that isn&apos;t yours.
        </p>
      </LegalSection>

      <LegalSection heading="What we can do">
        <p>
          We can remove posts, applications or accounts that break these terms, and we can change or pause Hitch at any
          time. To report a post, use the <TextLink href="/contact?topic=other">contact page</TextLink>.
        </p>
      </LegalSection>

      <LegalSection heading="Our responsibility">
        <p>
          Hitch is provided as it is. We don&apos;t promise that a project will run or finish, or that it will help your
          portfolio or career, and we aren&apos;t responsible for what other users post or do. Nothing in these terms
          limits any liability that the law doesn&apos;t allow us to limit.
        </p>
      </LegalSection>

      <LegalSection heading="Deleting your account">
        <p>
          You can delete your account at any time on your <TextLink href="/profile">profile page</TextLink>. Any
          projects you&apos;ve posted are deleted with it.
        </p>
      </LegalSection>

      <LegalSection heading="Law">
        <p>These terms are governed by the law of England and Wales.</p>
      </LegalSection>
    </LegalPage>
  );
}
