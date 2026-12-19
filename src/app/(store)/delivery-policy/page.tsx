import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Delivery Policy', description: 'SikhoBusiness digital delivery policy: instant download, email and WhatsApp delivery.', alternates: { canonical: '/delivery-policy' } };

export default function DeliveryPolicy() {
  return (
    <section className="st-section"><div className="st-container max-w-3xl st-prose">
      <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm font-semibold text-amber-800">Draft — publish karne se pehle legal review zaroori hai.</p>
      <h1 className="st-h1 mb-6">Delivery Policy</h1>
      <p>Koi physical shipping nahi hai. Sab products digital hain.</p>
      <h2>Kaise aur kab</h2>
      <ul><li>Payment verify hote hi download page screen par khulta hai</li><li>Download link aapke email aur WhatsApp number par bhi bheja jata hai</li><li>Link 7 din valid hai; har file 5 baar tak download ho sakti hai</li></ul>
      <h2>Link nahi mila?</h2>
      <p>Spam folder dekhein, phir “Resend my download link” use karein ya support se sampark karein. Hum email aur WhatsApp ko alag-alag bhejte hain, taaki ek fail ho to doosra pahunch jaye.</p>
      <h2>Courses &amp; services</h2>
      <p>Video courses private streaming/download links ke roop mein milte hain. Done-with-you setup mein call ka slot payment ke baad WhatsApp par confirm hota hai.</p>
    </div></section>
  );
}
