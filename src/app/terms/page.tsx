import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service | Sikho Business',
  description: 'Terms of Service for Sikho Business.',
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 leading-relaxed">
      <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
      <p className="text-sm text-slate-500 mb-6">Last updated: December 11, 2026</p>
      <p className="mb-4">
        By using sikhobusiness.com or submitting your details through our advertisements, you agree to these terms.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">1. Our services</h2>
      <p className="mb-4">
        Sikho Business provides information and consultation related to real estate and business services. Information on
        our website and ads is for general guidance only and is not a guarantee of any outcome.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">2. Your information</h2>
      <p className="mb-4">
        You agree that the details you submit are accurate and that we may contact you about your enquiry. How we handle
        your data is described in our{' '}
        <a className="text-indigo-600 underline" href="/privacy-policy">Privacy Policy</a>.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">3. Acceptable use</h2>
      <p className="mb-4">
        You agree not to misuse the website, submit false information, or attempt to disrupt or gain unauthorised access
        to our systems.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">4. Intellectual property</h2>
      <p className="mb-4">
        All content on this website belongs to Sikho Business unless stated otherwise and may not be copied without
        permission.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">5. Limitation of liability</h2>
      <p className="mb-4">
        To the extent permitted by law, we are not liable for any loss arising from the use of this website or reliance on
        its content.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">6. Changes</h2>
      <p className="mb-4">
        We may update these terms at any time. Continued use of the website means you accept the updated terms.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">7. Contact</h2>
      <p>
        Email: ssrealtyteams@gmail.com<br />
        Website: https://sikhobusiness.com
      </p>
    </main>
  );
}
