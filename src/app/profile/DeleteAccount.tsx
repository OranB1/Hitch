"use client";

import { useState, useTransition } from "react";
import { deleteAccount } from "./actions";

const OUTLINE =
  "inline-flex min-h-[44px] items-center rounded-buttons px-5 text-[14px] font-[510] text-coral-red shadow-[0_0_0_1px_var(--color-coral-red)_inset] transition-colors hover:bg-coral-red/5";

export default function DeleteAccount() {
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleDelete() {
    setError(null);
    startTransition(async () => {
      const result = await deleteAccount();
      if (result?.error) setError(result.error);
    });
  }

  return (
    <section aria-labelledby="delete-account" className="rounded-cards bg-carbon p-6 shadow-subtle">
      <h2 id="delete-account" className="text-body font-[510] text-paper">
        Delete your account
      </h2>
      <p className="mt-1 text-body-sm text-fog">
        This deletes your profile, CV, applications and saved projects, and any projects you&apos;ve posted. It
        can&apos;t be undone.
      </p>

      {!confirming ? (
        <button type="button" onClick={() => setConfirming(true)} className={`mt-4 ${OUTLINE}`}>
          Delete my account
        </button>
      ) : (
        <div className="mt-4">
          <p className="text-body-sm font-[510] text-paper">Delete your account for good?</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleDelete}
              disabled={pending}
              className="inline-flex min-h-[44px] items-center rounded-buttons bg-coral-red px-5 text-[14px] font-[510] text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {pending ? "Deleting…" : "Yes, delete it"}
            </button>
            <button
              type="button"
              onClick={() => setConfirming(false)}
              disabled={pending}
              className="inline-flex min-h-[44px] items-center rounded-buttons px-5 text-[14px] font-[510] text-paper shadow-[0_0_0_1px_var(--color-smoke)_inset]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-3 text-body-sm text-coral-red">
          {error}
        </p>
      )}
    </section>
  );
}
