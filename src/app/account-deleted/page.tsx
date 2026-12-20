import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Account deleted" };

export default function AccountDeletedPage() {
  return (
    <main id="main" className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="text-heading-sm font-serif font-normal text-paper">Your account has been deleted</h1>
      <p className="mt-4 text-body text-mist">
        Your profile, CV, applications and saved projects are gone, along with any projects you posted.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-[44px] items-center text-[14px] font-[510] text-acid-lime"
      >
        Back to the homepage
      </Link>
    </main>
  );
}
