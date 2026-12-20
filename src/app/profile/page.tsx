import DeleteAccount from "./DeleteAccount";
import ProfileForm from "./ProfileForm";

export default function ProfilePage() {
  return (
    <main id="main" className="mx-auto w-full max-w-2xl flex-1 px-6 py-16">
      <h1 className="text-heading-sm font-serif font-normal text-paper">Your profile</h1>
      <p className="mt-2 text-body-sm text-fog">
        When you apply to a project, the poster sees your name, your answers below and your CV.
      </p>
      <ProfileForm />
      <div className="mt-12">
        <DeleteAccount />
      </div>
    </main>
  );
}
