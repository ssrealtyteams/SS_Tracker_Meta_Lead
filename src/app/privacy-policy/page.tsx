import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy | Sikho Business',
  description: 'How Sikho Business collects, uses and protects your information.',
};

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-sm text-slate-500 mb-6">Last updated: December 11, 2026</p>
      <p className="mb-4">
        This Privacy Policy explains how Sikho Business (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;), operating at
        sikhobusiness.com, collects, uses and protects your information.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Information we collect</h2>
      <p className="mb-4">
        When you submit a form on a Facebook or Instagram lead ad, or on our website, we receive the details you provide,
        such as your name, phone number, email address, city and your enquiry. We may also receive basic ad information
        such as the ad, form and Page that generated the lead.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. How we use your information</h2>
      <ul className="list-disc pl-6 mb-4">
        <li>To contact you about your enquiry and our services.</li>
        <li>To manage and follow up on leads and customer relationships.</li>
        <li>To improve our services and advertising.</li>
        <li>To comply with legal obligations.</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Sharing of information</h2>
      <p className="mb-4">
        We do not sell your personal information. We share it only with service providers who help us operate our business
        (for example hosting, CRM and communication tools), with Meta Platforms as part of the advertising services, or
        when required by law.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Data retention and security</h2>
      <p className="mb-4">
        We keep your information only as long as needed for the purposes above, and use reasonable technical and
        organisational measures to protect it.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Your rights</h2>
      <p className="mb-4">
        You may request access to, correction of, or deletion of your data at any time. See our{' '}
        <a className="text-indigo-600 underline" href="/data-deletion">Data Deletion Instructions</a> or email us at the
        address below.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Contact us</h2>
      <p className="mb-4">
        Sikho Business<br />
        Email: ssrealtyteams@gmail.com<br />
        Website: https://sikhobusiness.com
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">7. Changes</h2>
      <p>We may update this policy from time to time. The latest version will always be available on this page.</p>
    </main>
  );
}
