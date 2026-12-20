import { getCategory } from './categories';

export type MockupType = 'laptop' | 'phone' | 'tablet' | 'book' | 'bundle' | 'course';
export type Faq = { q: string; a: string };

export type Product = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  price: number; // INR, the ONLY price the server trusts
  mrp: number;
  badge?: string;
  mockupType: MockupType;
  shortDescription: string;
  whatsInside: string[];
  whoIsItFor: string[];
  benefits: string[];
  faqs: Faq[];
  fileKeys: string[]; // private storage keys (never in /public)
  isBundle: boolean;
  includedProductIds: string[];
  seoTitle: string;
  seoDescription: string;
  isActive: boolean;
  format: string;
  offerEndsAt?: string; // ISO date; countdown shows ONLY when set
  isService?: boolean;
};

type Seed = {
  slug: string; cat: string; title: string; price: number; mock: MockupType; format: string;
  sub: string; desc: string; inside: string[]; who: string[]; ben: string[]; faq?: Faq;
  badge?: string; kw?: string;
};

const BASE_FAQS = (format: string): Faq[] => [
  { q: 'When and how will I receive it?', a: 'Instantly. As soon as payment is confirmed, a download button appears on screen and the link is also sent to your email and WhatsApp.' },
  { q: 'What will it work on?', a: `Format: ${format}. It opens on phone and computer. If you get stuck, message us on WhatsApp.` },
  { q: 'How long does the download link last?', a: 'The link is valid for 7 days and each file can be downloaded up to 5 times. If you lose it, use “Resend my download link”.' },
  { q: 'Can I get a refund?', a: 'Digital products are not refundable once downloaded. If a file is corrupt or will not open, we will fix it or refund you — see the Refund Policy.' },
];

function build(s: Seed): Product {
  const cat = getCategory(s.cat);
  return {
    id: s.slug, slug: s.slug, title: s.title, subtitle: s.sub, category: s.cat, price: s.price, mrp: s.price * 2,
    badge: s.badge, mockupType: s.mock, shortDescription: s.desc, whatsInside: s.inside, whoIsItFor: s.who, benefits: s.ben,
    faqs: [...(s.faq ? [s.faq] : []), ...BASE_FAQS(s.format)], fileKeys: [`products/${s.slug}.zip`], isBundle: false, includedProductIds: [],
    seoTitle: `${s.kw ?? s.title} | ${cat?.name ?? 'SikhoBusiness'}`, seoDescription: `${s.desc} Instant download, ${s.format}. ₹${s.price} only.`,
    isActive: true, format: s.format,
  };
}

const SEEDS: Seed[] = [
  // 1. Billing & Accounting
  { slug: 'gst-invoice-billing-excel-pack', cat: 'billing-accounting', title: 'GST Invoice + Billing Excel Pack', price: 199, mock: 'laptop', format: 'Excel (.xlsx) + Google Sheets', badge: 'Bestseller', kw: 'GST bill format Excel',
    sub: '10 designs with auto-calculation', desc: 'Ten ready GST bill designs where tax, totals and amount in words calculate automatically.',
    inside: ['10 GST invoice designs (A4 + thermal style)', 'Auto CGST / SGST / IGST calculation', 'Amount-in-words formula', 'Customer & item master sheet', 'Invoice register with monthly totals', 'Link to a how-to video guide'],
    who: ['Kirana, garment, hardware and retail shop owners', 'Small GST-registered businesses', 'Freelancers who need professional invoices'],
    ben: ['Bills ready in a minute, no calculation mistakes', 'A professional look that builds customer trust', 'Saves the monthly fee of billing software'],
    faq: { q: 'Can I add my own logo and GST number?', a: 'Yes. Every design lets you change the logo, business name, GSTIN and bank details.' } },
  { slug: 'udhaar-khata-tracker-google-sheets', cat: 'billing-accounting', title: 'Udhaar / Khata Tracker', price: 199, mock: 'laptop', format: 'Google Sheets + Excel', kw: 'Udhaar khata Excel',
    sub: 'See who owes you what at a glance', desc: 'A simple customer-wise credit ledger with received, pending and balance amounts that works on your phone too.',
    inside: ['Customer-wise khata sheet', 'Auto balance with due-date highlights', 'Total outstanding dashboard', 'Payment reminder message list', 'Monthly collection summary'],
    who: ['Shopkeepers who sell on credit', 'Wholesalers and distributors', 'Service providers with pending payments'],
    ben: ['Know instantly where your money is stuck', 'Never lose track of a due payment', 'Sending reminders becomes easy'] },
  { slug: 'stock-inventory-register', cat: 'billing-accounting', title: 'Stock / Inventory Register', price: 249, mock: 'laptop', format: 'Excel (.xlsx) + Google Sheets',
    sub: 'Track what came in, went out and is left', desc: 'A stock in/out register with low-stock alerts that calculates your inventory value automatically.',
    inside: ['Item master with SKU and rate', 'Daily stock in / out register', 'Low-stock alert (red highlight)', 'Current stock value report', 'Supplier-wise purchase summary', 'Monthly closing stock sheet'],
    who: ['Shop and godown owners', 'Online sellers', 'Restaurants and cafes tracking raw material'],
    ben: ['Know before stock runs out', 'Spot leakage and theft sooner', 'Order the right quantity every time'] },
  { slug: 'daily-expense-profit-tracker', cat: 'billing-accounting', title: 'Daily Expense & Profit Tracker', price: 149, mock: 'laptop', format: 'Google Sheets + Excel',
    sub: 'Daily spending, monthly profit', desc: 'Enter sales and expenses and the profit-and-loss view and charts build themselves.',
    inside: ['Daily sales and expense entry sheet', 'Category-wise expense chart', 'Monthly profit / loss summary', 'Year overview dashboard', 'Fixed vs variable cost split'],
    who: ['Small shop and home business owners', 'Cafe, salon and clinic owners', 'New entrepreneurs'],
    ben: ['See your real profit', 'Catch unnecessary spending', 'Records ready for banks and loans'] },
  { slug: 'quotation-proforma-invoice-pack', cat: 'billing-accounting', title: 'Quotation + Proforma Invoice Pack', price: 149, mock: 'laptop', format: 'Excel + Word (.docx)',
    sub: 'Professional quotes, instantly', desc: 'Clean quotation and proforma invoice templates you can send to customers right away.',
    inside: ['8 quotation designs', '4 proforma invoice designs', 'Sample terms & conditions', 'Auto totals with GST option', 'Quotation tracker sheet'],
    who: ['Contractors and interior designers', 'Service and B2B sellers', 'Agencies and freelancers'],
    ben: ['Send quotes faster and close deals sooner', 'A more professional image', 'Easy follow-up tracking'] },
  { slug: 'staff-salary-attendance-sheet', cat: 'billing-accounting', title: 'Staff Salary & Attendance Sheet', price: 199, mock: 'laptop', format: 'Excel + Google Sheets',
    sub: 'From attendance to salary slip', desc: 'Mark attendance and salary, overtime, advances and slips are prepared for you.',
    inside: ['Monthly attendance register', 'Auto salary with deductions and overtime', 'Advance / loan tracker', 'Printable salary slip', 'Employee master sheet'],
    who: ['Shop and factory owners', 'Clinics, salons and schools', 'Any business with 3–50 staff'],
    ben: ['Month-end salary in ten minutes', 'Fewer disputes with staff', 'Slips that build trust'] },

  // 2. Marketing & Social
  { slug: 'festival-post-canva-pack', cat: 'marketing-social', title: 'Festival Post Canva Pack', price: 399, mock: 'tablet', format: 'Canva editable links', badge: 'New', kw: 'Festival poster Canva templates (Diwali, Holi, Eid)',
    sub: 'Diwali, Holi, Eid, Christmas & more — 200+', desc: '200+ festival post templates. Add your name and logo and your post is ready in two minutes.',
    inside: ['200+ editable festival posts', 'Diwali, Holi, Eid, Christmas, Rakhi, Navratri and more', 'Square and story sizes', 'Free fonts list', 'Logo and brand-colour change guide'],
    who: ['Shop, salon and restaurant owners', 'Social media managers', 'Real-estate and coaching businesses'],
    ben: ['Post on time for every festival', 'Save on designer costs', 'Keep your brand consistent'] },
  { slug: 'shop-offer-sale-poster-pack', cat: 'marketing-social', title: 'Shop Offer & Sale Poster Pack', price: 299, mock: 'tablet', format: 'Canva editable links', kw: 'Offer poster templates',
    sub: 'Sale, discount and new-arrival posters', desc: 'Eye-catching sale, discount and new-arrival posters that bring customers through the door.',
    inside: ['120+ offer and sale posters', 'Banner, flyer and story sizes', 'Price tag and shelf-talker templates', 'Offer headline ideas list', 'Print-ready PDF export guide'],
    who: ['Retail and showroom owners', 'Restaurants and cafes', 'Online sellers'],
    ben: ['Your offer message lands clearly', 'Works for print and digital', 'Ready in minutes'] },
  { slug: 'instagram-reels-story-templates', cat: 'marketing-social', title: 'Instagram Reels & Story Templates for Local Business', price: 349, mock: 'phone', format: 'Canva + editable video template links',
    sub: 'Ready-made reels for local businesses', desc: 'Reel and story templates where you only swap in your own photos and videos.',
    inside: ['60+ reel templates', '100+ story templates', 'Caption and hashtag bank', '30-day reel idea calendar', 'Hook lines list'],
    who: ['Local shops, salons and gyms', 'Restaurants and bakeries', 'Coaches and home businesses'],
    ben: ['Make reels in half the time', 'Never run out of ideas', 'More reach, more enquiries'] },
  { slug: 'visiting-card-menu-price-list-templates', cat: 'marketing-social', title: 'Visiting Card, Menu & Price List Templates', price: 249, mock: 'tablet', format: 'Canva + PDF',
    sub: 'Print-ready designs', desc: 'Print-ready, editable designs for visiting cards, menu cards and price lists.',
    inside: ['40 visiting card designs', '25 menu card designs', '20 price list designs', 'Print size and paper guide', 'How to add a QR code'],
    who: ['Restaurants, cafes and sweet shops', 'Salons and service providers', 'New business owners'],
    ben: ['Files you can hand straight to the printer', 'A professional first impression', 'No designer needed'] },
  { slug: 'google-business-profile-setup-kit', cat: 'marketing-social', title: 'Google Business Profile Setup Kit', price: 199, mock: 'book', format: 'PDF + checklist sheet', kw: 'Google Business Profile setup guide',
    sub: 'Make your shop shine on Google Maps', desc: 'A step-by-step guide to get your shop showing up on Google Maps and search.',
    inside: ['Step-by-step setup guide', 'Profile optimisation checklist', 'Message templates to ask for reviews', 'Post and photo ideas', 'Keyword list for local businesses'],
    who: ['Local shops and clinics', 'Service providers', 'Restaurants and salons'],
    ben: ['Get found in “near me” searches', 'Free enquiries from Google', 'Reviews that build trust'] },

  // 3. WhatsApp & Sales
  { slug: 'whatsapp-business-message-scripts-500', cat: 'whatsapp-sales', title: '500 WhatsApp Business Message Scripts', price: 199, mock: 'phone', format: 'PDF + copy-paste Google Doc', badge: 'Bestseller', kw: 'WhatsApp business message scripts',
    sub: 'Copy, paste and sell more', desc: '500 ready messages — greetings, prices, follow-ups, offers, payment reminders and thank-yous.',
    inside: ['500 categorised scripts', 'Greeting and away messages', 'Price and quotation replies', 'Follow-up and closing messages', 'Festival and offer broadcasts', 'Objection-handling replies'],
    who: ['Any WhatsApp Business user', 'Sales and support teams', 'Home businesses'],
    ben: ['No more thinking about what to reply', 'A professional tone every time', 'More enquiries turn into sales'] },
  { slug: 'whatsapp-catalog-setup-guide', cat: 'whatsapp-sales', title: 'WhatsApp Catalog Setup Guide', price: 149, mock: 'phone', format: 'PDF guide',
    sub: 'Put your shop on WhatsApp', desc: 'A simple guide to creating, filling and sharing your WhatsApp Business catalog.',
    inside: ['Step-by-step catalog guide', 'Photo and product title tips', 'Quick replies setup', 'Ideas for sharing your catalog link', 'Labels and orders workflow'],
    who: ['Retailers and home sellers', 'Boutiques and gift shops', 'Any product business'],
    ben: ['No more sending photos one by one', 'Orders stay organised', 'A professional storefront'] },
  { slug: 'broadcast-campaign-calendar-12-months', cat: 'whatsapp-sales', title: 'Broadcast Campaign Calendar (12 months)', price: 249, mock: 'laptop', format: 'Google Sheets + Excel',
    sub: 'A full year of offers, planned', desc: 'A 12-month WhatsApp broadcast plan — what to send, when, with the messages included.',
    inside: ['12-month campaign calendar', 'Festival and season-wise ideas', '48 ready broadcast messages', 'Best-time-to-send guide', 'Results tracking sheet'],
    who: ['Retail and service businesses', 'Coaching classes', 'Businesses with repeat customers'],
    ben: ['The plan is ready — no guesswork', 'Stay in regular touch with customers', 'Repeat sales go up'] },
  { slug: 'customer-follow-up-system', cat: 'whatsapp-sales', title: 'Customer Follow-up System', price: 299, mock: 'laptop', format: 'Google Sheets + scripts PDF',
    sub: 'Never let a lead slip away', desc: 'A lead tracker sheet with follow-up scripts that remind you to reach every enquiry on time.',
    inside: ['Lead tracker with status and next follow-up date', 'Daily follow-up to-do view', '30 follow-up scripts (Day 1 to Day 30)', 'Conversion report', 'Lost-lead revival messages'],
    who: ['Real estate, coaching and insurance sales', 'Service businesses', 'Small sales teams'],
    ben: ['Follow up on every lead on time', 'Higher conversion', 'A clear process for your team'] },
  { slug: 'payment-reminder-templates', cat: 'whatsapp-sales', title: 'Payment Reminder Templates', price: 99, mock: 'phone', format: 'PDF + copy-paste doc',
    sub: 'From polite to firm', desc: 'Messages to collect pending payments — start polite, turn firm, keep the relationship.',
    inside: ['40 reminder messages', 'Polite-to-firm escalation ladder', 'English, Hindi and Hinglish versions', 'Final-notice template', 'Payment link request lines'],
    who: ['Businesses that sell on credit', 'Freelancers and agencies', 'Anyone collecting rent or fees'],
    ben: ['Get paid faster', 'Keep relationships intact', 'No awkward conversations'] },

  // 4. AI & Productivity
  { slug: 'hindi-ai-prompts-for-business-300', cat: 'ai-productivity', title: 'AI Prompts for Business (300+, Hindi & English)', price: 149, mock: 'book', format: 'PDF + Notion/Google Doc', kw: 'AI prompts for business in Hindi',
    sub: 'For ChatGPT-style tools', desc: '300+ prompts in Hindi and English that handle marketing, sales, content and customer replies in minutes.',
    inside: ['300+ tested prompts', 'Marketing, sales, HR and finance categories', 'A simple prompt-writing formula', 'Industry-wise examples', 'Common mistakes and fixes'],
    who: ['Business owners who want to learn AI', 'Marketers and freelancers', 'Students and job seekers'],
    ben: ['Better output from AI tools', 'Hours of work done in minutes', 'Works in Hindi too'] },
  { slug: 'ai-ad-copy-kit', cat: 'ai-productivity', title: 'AI Ad Copy Kit (Facebook / Instagram / Google)', price: 199, mock: 'book', format: 'PDF + prompt sheet',
    sub: 'Writing ads just got easy', desc: 'AI prompts and proven formulas that write ad copy for Facebook, Instagram and Google ads.',
    inside: ['120 ad prompts', 'Hook, headline and CTA formulas', 'Platform-wise length guide', 'Before / after copy examples', 'A/B test ideas sheet'],
    who: ['Small advertisers', 'Agencies and freelancers', 'Owners who run their own ads'],
    ben: ['Ad copy ready faster', 'Ways to earn more clicks', 'Lower writing costs'] },
  { slug: '30-day-ai-content-calendar', cat: 'ai-productivity', title: '30-Day AI Content Calendar', price: 149, mock: 'laptop', format: 'Google Sheets + Excel',
    sub: 'Know what to post every day', desc: 'A 30-day content plan with AI prompts — a post idea and caption ready for every day.',
    inside: ['30-day posting calendar', 'Post-type mix (reel, carousel, story)', 'An AI prompt for every day', 'Caption and hashtag guide', 'Weekly review sheet'],
    who: ['Local businesses', 'Content creators', 'Social media managers'],
    ben: ['No more “what do I post today?”', 'Post consistently', 'Save hours every week'] },
  { slug: 'business-planner-notion', cat: 'ai-productivity', title: 'Business Planner (Notion)', price: 299, mock: 'laptop', format: 'Notion template (duplicate link)',
    sub: 'Goals, tasks and finance in one place', desc: 'A complete Notion planner with goals, tasks, clients, finance and weekly reviews.',
    inside: ['Goals and OKR dashboard', 'Task and project board', 'Client CRM page', 'Income and expense tracker', 'Weekly and monthly review pages', 'Setup video link'],
    who: ['Solo founders and freelancers', 'Small teams', 'Productivity lovers'],
    ben: ['Everything in one place', 'Focus and clarity', 'Works on your phone too'] },
  { slug: 'free-ai-tools-directory', cat: 'ai-productivity', title: 'Free AI Tools Directory for Small Business', price: 99, mock: 'book', format: 'PDF + Google Sheet',
    sub: '100+ free tools sorted by task', desc: 'A curated list of 100+ free AI tools for design, video, writing, voice and sales.',
    inside: ['100+ free AI tools', 'Task-wise categories', 'Free limits and best-use notes', 'A beginner starter stack', 'Quarterly update note'],
    who: ['Owners on a budget', 'Freelancers and students', 'Content creators'],
    ben: ['Save on paid tools', 'Spend less time searching', 'Work faster'] },

  // 5. Business Planning
  { slug: 'business-plan-template-word-excel', cat: 'business-planning', title: 'Business Plan Template (Word + Excel)', price: 299, mock: 'book', format: 'Word (.docx) + Excel', badge: 'Popular',
    sub: 'Writing a plan made simple', desc: 'A complete business plan Word template with a 3-year financial projection in Excel.',
    inside: ['Business plan Word template (sample filled)', '3-year financial projection Excel', 'Market and competitor analysis section', 'SWOT and marketing plan pages', 'Break-even calculator'],
    who: ['New entrepreneurs', 'Anyone pitching to investors or partners', 'Students and startup founders'],
    ben: ['A professional plan in a few hours', 'A clear picture of your numbers', 'Ready for funding and partners'] },
  { slug: 'project-report-template-for-loans', cat: 'business-planning', title: 'Project Report Template for Loans', price: 499, mock: 'book', format: 'Word + Excel', kw: 'Project report format for loan',
    sub: 'Project report for bank loans', desc: 'A Word + Excel project report format for bank loans and schemes like MUDRA and PMEGP.',
    inside: ['Project report Word template', 'Cash flow and DSCR Excel', 'Sample filled report', 'Loan documents checklist', 'Common bank questions guide'],
    who: ['New and existing businesses applying for loans', 'CAs and consultants', 'MSME owners'],
    ben: ['A report banks can follow', 'Save on consultant fees', 'Calculations already built'],
    faq: { q: 'Does this guarantee loan approval?', a: 'No. This is a report format and guide only. Approval depends on the bank’s criteria and your documents.' } },
  { slug: 'business-registration-guide', cat: 'business-planning', title: 'Business Registration Guide (Udyam / GST / Proprietorship)', price: 199, mock: 'book', format: 'PDF guide',
    sub: 'Registration, step by step', desc: 'A step-by-step guide to Udyam, GST and proprietorship registration with a documents list.',
    inside: ['Udyam registration steps', 'GST registration steps', 'Proprietorship setup guide', 'Documents checklist', 'Common mistakes and fixes'],
    who: ['New business owners', 'Home businesses', 'Freelancers'],
    ben: ['Register on your own', 'Save agent fees', 'Know exactly what, when and where'],
    faq: { q: 'Is this legal advice?', a: 'No, it is a general information guide. For your specific case, consult a CA or legal professional.' } },
  { slug: 'product-pricing-margin-calculator', cat: 'business-planning', title: 'Product Pricing & Margin Calculator', price: 149, mock: 'laptop', format: 'Excel + Google Sheets',
    sub: 'Right price, right profit', desc: 'Enter cost, GST and platform fees and your selling price and margin are calculated for you.',
    inside: ['Cost-to-price calculator', 'GST and platform fee inputs', 'Margin vs markup view', 'Discount impact simulator', 'Bulk product pricing sheet'],
    who: ['Sellers and manufacturers', 'Amazon and Flipkart sellers', 'Home food and craft businesses'],
    ben: ['Stop selling at a loss', 'See what a discount really costs', 'Price with confidence'] },
  { slug: 'new-business-launch-checklist', cat: 'business-planning', title: 'New Business Launch Checklist', price: 99, mock: 'book', format: 'PDF + Google Sheet',
    sub: '100 steps to launch', desc: 'A 100-step checklist for launching a new business so nothing gets missed.',
    inside: ['100-step launch checklist', 'Legal, finance and marketing sections', '30-60-90 day plan', 'Launch-day to-do list', 'Printable PDF'],
    who: ['First-time business owners', 'Side-hustle owners', 'Students'],
    ben: ['No important step is missed', 'A clear roadmap', 'Less stress'] },

  // 6. Career & Freelancing
  { slug: 'ats-friendly-resume-templates', cat: 'career-freelancing', title: 'ATS-friendly Resume Templates', price: 149, mock: 'book', format: 'Word + Google Docs + PDF', kw: 'Resume template ATS friendly',
    sub: 'With a Hindi guide', desc: 'ATS-friendly resume templates that recruiters and software both like, with a Hindi guide.',
    inside: ['20 ATS-friendly resume templates', 'Fresher and experienced formats', 'Hindi writing guide', 'Action-verb and keyword list', 'Resume checklist'],
    who: ['Freshers and students', 'People changing jobs', 'People returning after a career gap'],
    ben: ['Better chances of being shortlisted', 'A professional look', 'Ready in 30 minutes'] },
  { slug: 'interview-question-bank', cat: 'career-freelancing', title: 'Interview Question Bank (role-wise)', price: 199, mock: 'book', format: 'PDF',
    sub: 'Questions and how to answer them', desc: 'Common interview questions for popular roles, with guidance on how to answer.',
    inside: ['500+ questions', 'Sales, accounts, marketing, IT and HR roles', 'Sample answers', 'HR round and salary talk guide', 'Mock interview checklist'],
    who: ['Freshers', 'Job seekers', 'Campus placement students'],
    ben: ['Walk into interviews with confidence', 'Know the questions in advance', 'Give better answers'] },
  { slug: 'freelancing-starter-kit', cat: 'career-freelancing', title: 'Freelancing Starter Kit', price: 399, mock: 'bundle', format: 'Word + PDF + Sheets', badge: 'New',
    sub: 'Proposals, pricing and contracts', desc: 'Everything to start freelancing — proposals, pricing, a contract and a client tracker.',
    inside: ['10 proposal templates', 'Pricing calculator', 'Freelance contract template', 'Client onboarding checklist', 'Invoice and payment tracker', 'First-client roadmap'],
    who: ['New freelancers', 'Students and part-timers', 'Designers, writers and developers'],
    ben: ['Look professional to clients', 'Charge the right rate', 'Stay safe with a contract'] },
  { slug: 'linkedin-profile-makeover-kit', cat: 'career-freelancing', title: 'LinkedIn Profile Makeover Kit', price: 149, mock: 'phone', format: 'PDF + Google Doc',
    sub: 'A profile that attracts opportunities', desc: 'Headline, about-section, experience and banner templates that make your profile stand out to recruiters.',
    inside: ['Headline formulas', 'About-section templates', 'Experience bullet examples', 'Banner Canva templates', 'Connection and DM scripts'],
    who: ['Job seekers', 'Freelancers and consultants', 'Business owners'],
    ben: ['More profile views', 'More inbound from recruiters', 'A stronger personal brand'] },
  { slug: 'cover-letter-email-templates-pack', cat: 'career-freelancing', title: 'Cover Letter & Email Templates Pack', price: 99, mock: 'book', format: 'Word + Google Docs',
    sub: 'Apply the professional way', desc: 'Ready templates for cover letters, job-application emails and follow-ups.',
    inside: ['15 cover letter templates', 'Job application emails', 'Follow-up and thank-you emails', 'Resignation and referral emails', 'Dos and don’ts guide'],
    who: ['Job seekers', 'Freshers', 'Career changers'],
    ben: ['The right words in the right tone', 'Saves time', 'Better reply rate'] },

  // 7a. Courses
  { slug: 'digital-dukaan-masterclass', cat: 'courses-bundles', title: 'Digital Dukaan Masterclass', price: 1999, mock: 'course', format: 'Video lessons (private streaming links) + PDFs', badge: 'Course',
    sub: 'Take your shop online', desc: 'A video course that teaches you how to take an offline shop online — WhatsApp, Instagram, Google and payments.',
    inside: ['Video modules (Hindi)', 'Online shop setup, step by step', 'Selling on WhatsApp and Instagram', 'Google Maps and local SEO basics', 'Payments and delivery setup', 'Downloadable worksheets'],
    who: ['Offline shopkeepers who want to sell online', 'Home businesses', 'New sellers'],
    ben: ['Start getting online customers', 'Step by step, nothing skipped', 'Practical worksheets to apply it'] },
  { slug: 'whatsapp-marketing-masterclass', cat: 'courses-bundles', title: 'WhatsApp Marketing Masterclass', price: 1499, mock: 'course', format: 'Video lessons (private streaming links) + PDFs',
    sub: 'Grow sales with WhatsApp', desc: 'A video course on building a complete system for leads, follow-ups and repeat sales on WhatsApp.',
    inside: ['Video modules (Hindi)', 'WhatsApp Business setup', 'Broadcast and catalog strategy', 'Follow-up system', 'Scripts and templates pack', 'Compliance dos and don’ts'],
    who: ['Business owners', 'Sales teams', 'Marketers'],
    ben: ['A clear process from enquiry to sale', 'Avoid getting blocked for spam', 'Win repeat customers'] },
];

type BundleOpts = { slug: string; title: string; sub: string; desc: string; price: number; ids: string[]; badge?: string; inside?: string[]; who: string[]; ben: string[]; isService?: boolean; format: string; faq?: Faq };

export const PRODUCTS: Product[] = (() => {
  const base = SEEDS.map(build);
  const byCat = (c: string) => base.filter((p) => p.category === c).map((p) => p.id);
  const sumPrice = (ids: string[]) => ids.reduce((s, id) => s + (base.find((p) => p.id === id)?.price ?? 0), 0);

  const bundle = (o: BundleOpts): Product => ({
    id: o.slug, slug: o.slug, title: o.title, subtitle: o.sub, category: 'courses-bundles', price: o.price,
    mrp: o.ids.length ? Math.max(sumPrice(o.ids), o.price) : o.price, // bundles: MRP = real sum of included prices; services: no strike-through
    badge: o.badge, mockupType: 'bundle', shortDescription: o.desc,
    whatsInside: o.inside ?? o.ids.map((id) => base.find((p) => p.id === id)!.title),
    whoIsItFor: o.who, benefits: o.ben, faqs: [...(o.faq ? [o.faq] : []), ...BASE_FAQS(o.format)],
    fileKeys: o.isService ? [`products/${o.slug}.zip`] : [], isBundle: !o.isService, includedProductIds: o.ids,
    seoTitle: `${o.title} | SikhoBusiness`, seoDescription: `${o.desc} Instant access, ₹${o.price}.`, isActive: true, format: o.format, isService: o.isService,
  });

  const allIds = ['billing-accounting', 'marketing-social', 'whatsapp-sales', 'ai-productivity', 'business-planning'].flatMap(byCat);
  const bundles: Product[] = [
    bundle({ slug: 'all-in-one-business-bundle', title: 'All-in-One Business Bundle', sub: 'Categories 1–5, everything together', badge: 'Best Value', price: 3999, ids: allIds, format: 'Excel, Sheets, Canva, PDF, Word',
      desc: 'All 26 resources across billing, marketing, WhatsApp, AI and business planning in a single bundle.', who: ['New and established business owners', 'Anyone who wants the complete toolkit', 'Teams and agencies'],
      ben: ['A big saving compared to buying one by one', 'Every file on one download page', 'A toolkit for your whole business'] }),
    bundle({ slug: 'career-success-bundle', title: 'Career Success Bundle', sub: 'From resume to freelancing', price: 799, ids: byCat('career-freelancing'), format: 'Word, PDF, Sheets',
      desc: 'Resume, interview prep, freelancing, LinkedIn and cover letters — all five career kits together.', who: ['Freshers and job seekers', 'Freelancers', 'Career changers'],
      ben: ['Five kits together for less', 'Covers both jobs and freelancing', 'One download page'] }),
    bundle({ slug: 'done-with-you-whatsapp-setup', title: 'Done-with-you WhatsApp Setup', sub: '1 call + full setup', price: 4999, ids: [], isService: true, format: 'Guide PDF + 1 live setup call',
      desc: 'We sit with you and set up your WhatsApp Business profile, catalog, quick replies and follow-up system.',
      inside: ['1 live setup call (video / phone)', 'WhatsApp Business profile and catalog setup', 'Quick replies and labels', 'Follow-up system sheet', 'Preparation guide (PDF)'],
      who: ['People who do not want to set it up alone', 'Busy business owners', 'Teams that want to launch quickly'],
      ben: ['Set up with an expert', 'Avoid common mistakes', 'Launch within the week'],
      faq: { q: 'When will the call happen?', a: 'After payment we confirm a slot with you on WhatsApp, usually within 2–3 working days.' } }),
    bundle({ slug: 'starter-combo', title: 'Starter Combo', sub: 'GST Pack + Festival Pack + WhatsApp Scripts', price: 599, badge: 'Starter', format: 'Excel, Canva, PDF',
      ids: ['gst-invoice-billing-excel-pack', 'festival-post-canva-pack', 'whatsapp-business-message-scripts-500'],
      desc: 'The three most useful resources for a new business together — billing, posts and WhatsApp scripts.', who: ['New shop owners', 'Home businesses', 'Anyone starting on a small budget'],
      ben: ['Three best-sellers in one combo', 'Billing, marketing and sales covered', 'Cheaper than buying separately'] }),
  ];
  return [...base, ...bundles];
})();

export const getProduct = (idOrSlug: string) => PRODUCTS.find((p) => (p.id === idOrSlug || p.slug === idOrSlug) && p.isActive);
export const productsByCategory = (slug: string) => PRODUCTS.filter((p) => p.category === slug && p.isActive);
export const bundlesList = () => PRODUCTS.filter((p) => p.isActive && (p.isBundle || p.isService));
export const savingsPct = (p: Product) => (p.mrp > p.price ? Math.round(((p.mrp - p.price) / p.mrp) * 100) : 0);

/** Every private file key unlocked by a product (a bundle unlocks all included products' files). */
export function resolveFileKeys(p: Product): string[] {
  const keys = new Set<string>(p.fileKeys);
  for (const id of p.includedProductIds) {
    PRODUCTS.find((x) => x.id === id)?.fileKeys.forEach((k) => keys.add(k));
  }
  return [...keys];
}
