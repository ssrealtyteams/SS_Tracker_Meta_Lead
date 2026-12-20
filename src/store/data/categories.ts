export type Category = { slug: string; name: string; short: string; intro: string; accent: string; icon: 'receipt' | 'megaphone' | 'message' | 'sparkles' | 'rocket' | 'briefcase' | 'graduation' };

export const CATEGORIES: Category[] = [
  { slug: 'billing-accounting', name: 'Billing & Accounting', short: 'GST bills, khata, stock', icon: 'receipt', accent: '#5b4bff',
    intro: 'Run your shop’s books in Excel and Google Sheets. GST invoices, udhaar khata, stock and expenses — all with auto-calculation. Download, add your name, and start using it today.' },
  { slug: 'marketing-social', name: 'Marketing & Social Media', short: 'Posters, reels, menus', icon: 'megaphone', accent: '#db2777',
    intro: 'Festival posts, offer posters, reels and visiting cards as editable Canva templates. Add your logo and brand colours and publish in five minutes.' },
  { slug: 'whatsapp-sales', name: 'WhatsApp & Sales Kits', short: 'Scripts, catalog, follow-up', icon: 'message', accent: '#16a34a',
    intro: 'Learn how to sell on WhatsApp. Ready scripts, catalog setup, a broadcast calendar and a follow-up system that turns enquiries into orders.' },
  { slug: 'ai-productivity', name: 'AI & Productivity', short: 'Prompts, ad copy, planners', icon: 'sparkles', accent: '#0ea5e9',
    intro: 'Do more in less time with AI. Business prompts, ad copy, a content calendar and a planner — plus a directory of free tools to get you started.' },
  { slug: 'business-planning', name: 'Business Planning & Setup', short: 'Plans, reports, registration', icon: 'rocket', accent: '#ea580c',
    intro: 'Starting a business or applying for a loan? Business plan, project report, registration guide and a launch checklist — all in one place.' },
  { slug: 'career-freelancing', name: 'Career & Freelancing', short: 'Resume, interview, freelance', icon: 'briefcase', accent: '#2563eb',
    intro: 'Job or freelance — build a stronger profile with ATS-friendly resumes, interview prep, proposals and a LinkedIn makeover.' },
  { slug: 'courses-bundles', name: 'Courses & Bundles', short: 'Masterclasses & combos', icon: 'graduation', accent: '#f59e0b',
    intro: 'Video masterclasses and value bundles. Buy together and save — every file arrives on a single download page.' },
];

export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
