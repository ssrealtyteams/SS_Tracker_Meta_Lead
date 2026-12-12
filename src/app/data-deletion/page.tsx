import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Data Deletion Instructions | Sikho Business',
  description: 'How to request deletion of your data held by Sikho Business.',
};

export default function DataDeletionPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 leading-relaxed">
      <h1 className="text-3xl font-bold mb-4">Data Deletion Instructions</h1>
      <p className="mb-4">
        If you submitted your details to Sikho Business through a Facebook or Instagram lead ad or through
        sikhobusiness.com, you can ask us to delete your data at any time.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">How to request deletion</h2>
      <ol className="list-decimal pl-6 mb-4">
        <li>
          Send an email to <strong>ssrealtyteams@gmail.com</strong> with the subject &quot;Data Deletion Request&quot;.
        </li>
        <li>
          Include the name, phone number and/or email address you used when submitting the form, so we can find your
          records.
        </li>
        <li>We will confirm by email and delete your personal data from our systems within 30 days.</li>
      </ol>

      <h2 className="text-xl font-semibold mt-6 mb-2">What gets deleted</h2>
      <p className="mb-4">
        Your lead details (name, contact information and enquiry) held by us. Data held by Meta Platforms is governed by
        Meta&apos;s own policies and can be managed from your Facebook account settings.
      </p>

      <p>
        See also our <a className="text-indigo-600 underline" href="/privacy-policy">Privacy Policy</a>.
      </p>
    </main>
  );
}
