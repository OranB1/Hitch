import type { Metadata } from "next";
import { LegalPage, LegalSection, TextLink } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy notice" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy notice" updated="20 December 2026">
      <LegalSection heading="Who we are">
        <p>
          Hitch (hitch.health) is run by Oran Barak and Henry Goldsmith. We decide how your data is used, which
          makes us the data controller. To ask about your data, use the <TextLink href="/contact?topic=other">contact page</TextLink>.
        </p>
      </LegalSection>

      <LegalSection heading="What we collect">
        <ul>
          <li>
            <strong className="font-[590] text-paper">Your account:</strong>{" "}your email address, which we use to sign you
            in and to email you about your applications.
          </li>
          <li>
            <strong className="font-[590] text-paper">Your profile:</strong>{" "}your name, role, medical school and year or
            your grade, hospital or trust, specialty and the specialty you&apos;re aiming for, your QI and research
            experience, skills, the hours you can give, what you write about yourself, and your CV if you upload one.
          </li>
          <li>
            <strong className="font-[590] text-paper">What you do on Hitch:</strong>{" "}projects you post or save, your
            applications and cover notes, and what posters decide about them.
          </li>
          <li>
            <strong className="font-[590] text-paper">Contact messages:</strong>{" "}your name, email address and message.
          </li>
        </ul>
        <p>We don&apos;t ask for health information. Please don&apos;t put patient information anywhere on Hitch.</p>
      </LegalSection>

      <LegalSection heading="Why we use it">
        <ul>
          <li>
            To run Hitch for you: signing you in, matching you to projects, showing your application to the poster and
            emailing you when its status changes. We do this because it&apos;s needed to provide the service you signed
            up for.
          </li>
          <li>
            To answer your messages and keep Hitch secure and working. We do this because we have a legitimate interest
            in it.
          </li>
        </ul>
        <p>
          We don&apos;t sell your data or use it for advertising. The match percentage helps you and posters sort
          projects and applicants, but a person always makes the decision.
        </p>
      </LegalSection>

      <LegalSection heading="Who can see it">
        <ul>
          <li>
            When you apply to a project, its poster can see your name, profile, cover note and CV. They see your email
            address only if they accept you.
          </li>
          <li>Projects you post show your department and hospital, never your name.</li>
          <li>Other users can&apos;t browse profiles.</li>
          <li>
            Companies that run parts of Hitch for us, under contract: Supabase (database and file storage, in Ireland),
            Vercel (hosting), Resend (email) and Google (our inbox, for contact messages). Some of them are based in the
            US. Where your data leaves the UK, it&apos;s protected by the UK–US data bridge or the UK&apos;s standard
            contract clauses.
          </li>
        </ul>
      </LegalSection>

      <LegalSection heading="How long we keep it">
        <ul>
          <li>
            Your account, profile, CV and applications: until you delete your account. If you don&apos;t sign in for two
            years, we&apos;ll email you and then delete it.
          </li>
          <li>Contact messages: 12 months.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="Cookies">
        <p>
          We use one cookie, to keep you signed in, and store one setting in your browser to remember whether demo mode
          is on. Both are needed for the site to work, so we don&apos;t ask for consent. We don&apos;t use analytics,
          advertising or tracking cookies.
        </p>
      </LegalSection>

      <LegalSection heading="Your rights">
        <p>
          You can ask for a copy of your data, or ask us to correct it, delete it, or stop or limit how we use it. You
          can delete your account yourself on your <TextLink href="/profile">profile page</TextLink>, which deletes your
          profile, CV, applications and saved projects straight away. For anything else, use the{" "}
          <TextLink href="/contact?topic=other">contact page</TextLink>{" "}and we&apos;ll reply within one month.
        </p>
        <p>
          If you&apos;re unhappy with how we&apos;ve handled your data, you can complain to the Information
          Commissioner&apos;s Office at <TextLink href="https://ico.org.uk/make-a-complaint/">ico.org.uk</TextLink>.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>If we change this notice in a way that affects you, we&apos;ll tell you by email or on the site.</p>
      </LegalSection>
    </LegalPage>
  );
}
