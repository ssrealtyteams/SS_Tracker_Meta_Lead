export type Category = { slug: string; name: string; short: string; intro: string; accent: string; icon: 'receipt' | 'megaphone' | 'message' | 'sparkles' | 'rocket' | 'briefcase' | 'graduation' };

export const CATEGORIES: Category[] = [
  { slug: 'billing-accounting', name: 'Billing & Accounting', short: 'GST bills, khata, stock', icon: 'receipt', accent: '#0f766e',
    intro: 'Dukaan ka hisaab ab Excel aur Google Sheets mein — GST invoice, udhaar khata, stock aur expense, sab auto-calculation ke saath. Bas download karo, naam badlo aur use shuru karo.' },
  { slug: 'marketing-social', name: 'Marketing & Social Media', short: 'Posters, reels, menus', icon: 'megaphone', accent: '#db2777',
    intro: 'Festival posts, offer posters, reels aur visiting cards — editable Canva templates jo aap 5 minute mein apne brand ke rang aur logo ke saath ready kar sakte ho.' },
  { slug: 'whatsapp-sales', name: 'WhatsApp & Sales Kits', short: 'Scripts, catalog, follow-up', icon: 'message', accent: '#16a34a',
    intro: 'Customer se baat karne ke ready scripts, catalog setup, broadcast calendar aur follow-up system — taaki har enquiry sale mein badle.' },
  { slug: 'ai-productivity', name: 'AI & Productivity', short: 'Hindi prompts, ad copy', icon: 'sparkles', accent: '#7c3aed',
    intro: 'AI se kaam tez karo: Hindi prompts, ad copy, content calendar aur planner. Free tools ki directory ke saath aap kam time mein zyada kaam nipta sakte ho.' },
  { slug: 'business-planning', name: 'Business Planning & Setup', short: 'Plans, reports, registration', icon: 'rocket', accent: '#ea580c',
    intro: 'Naya business shuru karna ya loan lena ho — business plan, project report, registration guide aur launch checklist ek jagah.' },
  { slug: 'career-freelancing', name: 'Career & Freelancing', short: 'Resume, interview, freelance', icon: 'briefcase', accent: '#2563eb',
    intro: 'Naukri ya freelancing — ATS-friendly resume, interview questions, proposals aur LinkedIn makeover se apni pehchaan mazboot banao.' },
  { slug: 'courses-bundles', name: 'Courses & Premium Bundles', short: 'Masterclasses & combos', icon: 'graduation', accent: '#0f766e',
    intro: 'Video masterclasses aur value bundles — ek saath kharidne par bada discount aur saari files ek hi download page par.' },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
