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
  { q: 'Product kab aur kaise milega?', a: 'Payment hote hi turant — screen par download button dikhega, saath hi email aur WhatsApp par bhi link aa jayega. Koi intezaar nahi.' },
  { q: 'Yeh kis par chalega?', a: `Format: ${format}. Phone ya computer, dono par khul jata hai. Zaroorat padne par help ke liye WhatsApp par message kar sakte ho.` },
  { q: 'Download link kitne din chalega?', a: 'Link 7 din tak valid hai (har file 5 baar tak download ho sakti hai). Link kho jaye to “Resend my link” se dobara mangwa sakte ho.' },
  { q: 'Refund milega?', a: 'Yeh digital product hai, isliye download ke baad refund nahi hota. File corrupt ho ya na khule to hum fix ya refund karenge — details Refund Policy mein.' },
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
    sub: '10 designs, auto-calculation', desc: 'GST bill banane ke 10 ready designs — GST, total aur amount in words apne aap calculate hote hain.',
    inside: ['10 GST invoice designs (A4 + thermal style)', 'Auto CGST / SGST / IGST calculation', 'Amount in words formula', 'Customer & item master sheet', 'Invoice register with monthly total', 'Use karne ka Hindi video-guide link'],
    who: ['Kirana, garment, hardware aur retail dukaandar', 'GST-registered chhote business', 'Freelancer jinhe professional bill banana hai'],
    ben: ['Bill 1 minute mein ready, calculation ki galti nahi', 'Professional look jo customer par impression banaye', 'Software ki monthly fees bachti hai'],
    faq: { q: 'Kya main apna logo aur GST number daal sakta hoon?', a: 'Haan, har design mein logo, business naam, GSTIN aur bank details apne hisaab se badal sakte ho.' } },
  { slug: 'udhaar-khata-tracker-google-sheets', cat: 'billing-accounting', title: 'Udhaar / Khata Tracker', price: 199, mock: 'laptop', format: 'Google Sheets + Excel', kw: 'Udhaar khata Excel',
    sub: 'Kis se kitna lena hai — ek nazar mein', desc: 'Customer-wise udhaar, jama aur baaki balance ka simple khata jo phone par bhi chalta hai.',
    inside: ['Customer-wise khata sheet', 'Auto baaki balance + due date highlight', 'Total market outstanding dashboard', 'Payment reminder message list', 'Monthly collection summary'],
    who: ['Udhaar par saaman dene wale dukaandar', 'Wholesale aur distributors', 'Service providers jinke payments pending rehte hain'],
    ben: ['Paisa kahan phasa hai, turant dikhe', 'Bhoolne ki wajah se nuksaan nahi', 'Reminder bhejna aasan'] },
  { slug: 'stock-inventory-register', cat: 'billing-accounting', title: 'Stock / Inventory Register', price: 249, mock: 'laptop', format: 'Excel (.xlsx) + Google Sheets',
    sub: 'Maal kitna aaya, gaya, bacha', desc: 'Stock in/out ka register jo low-stock alert deta hai aur stock ki value apne aap nikalta hai.',
    inside: ['Item master with SKU & rate', 'Daily stock in / out register', 'Low stock alert (red highlight)', 'Current stock value report', 'Supplier-wise purchase summary', 'Monthly closing stock sheet'],
    who: ['Shop aur godown owners', 'Online sellers', 'Restaurant aur cafe jinhe raw material track karna hai'],
    ben: ['Stock khatam hone se pehle pata chale', 'Chori / leakage pakadna aasan', 'Sahi quantity ka order'] },
  { slug: 'daily-expense-profit-tracker', cat: 'billing-accounting', title: 'Daily Expense & Profit Tracker', price: 149, mock: 'laptop', format: 'Google Sheets + Excel',
    sub: 'Roz ka kharcha, mahine ka profit', desc: 'Sales aur kharcha daalo, profit-loss aur charts apne aap ban jaate hain.',
    inside: ['Daily sales & expense entry sheet', 'Category-wise expense chart', 'Monthly profit / loss summary', 'Year overview dashboard', 'Fixed vs variable cost split'],
    who: ['Chhote dukaandar aur home businesses', 'Cafe, salon, clinic owners', 'Naye entrepreneurs'],
    ben: ['Sach mein profit kitna hai, pata chale', 'Faltu kharcha pakad mein aaye', 'Bank/loan ke liye record ready'] },
  { slug: 'quotation-proforma-invoice-pack', cat: 'billing-accounting', title: 'Quotation + Proforma Invoice Pack', price: 149, mock: 'laptop', format: 'Excel + Word (.docx)',
    sub: 'Professional quote, turant', desc: 'Quotation aur proforma invoice ke clean templates jo customer ko bhejne layak hain.',
    inside: ['8 quotation designs', '4 proforma invoice designs', 'Terms & conditions sample', 'Auto totals with GST option', 'Quotation tracker sheet'],
    who: ['Contractors, interior designers', 'Service aur B2B sellers', 'Agencies aur freelancers'],
    ben: ['Customer ko quote jaldi bhejo, deal jaldi band ho', 'Professional image', 'Follow-up track karna aasan'] },
  { slug: 'staff-salary-attendance-sheet', cat: 'billing-accounting', title: 'Staff Salary & Attendance Sheet', price: 199, mock: 'laptop', format: 'Excel + Google Sheets',
    sub: 'Attendance se salary slip tak', desc: 'Staff ki attendance daalo — salary, overtime, advance aur slip apne aap ban jaati hai.',
    inside: ['Monthly attendance register', 'Auto salary with deductions & overtime', 'Advance / loan tracker', 'Printable salary slip', 'Employee master sheet'],
    who: ['Shop aur factory owners', 'Clinics, salons, schools', 'Kisi bhi 3–50 staff wale business'],
    ben: ['Month-end salary ka hisaab 10 minute mein', 'Staff se vivaad kam', 'Slip se professional trust'] },

  // 2. Marketing & Social
  { slug: 'festival-post-canva-pack', cat: 'marketing-social', title: 'Festival Post Canva Pack', price: 399, mock: 'tablet', format: 'Canva editable links', badge: 'New', kw: 'Festival poster Canva templates (Diwali, Holi, Eid)',
    sub: 'Diwali, Holi, Eid, Christmas & more — 200+', desc: '200+ festival post templates — apna naam aur logo daalo aur 2 minute mein post ready.',
    inside: ['200+ editable festival posts', 'Diwali, Holi, Eid, Christmas, Rakhi, Navratri aur zyada', 'Square + story sizes', 'Free fonts list', 'Logo/brand colour change guide'],
    who: ['Shop, salon, restaurant owners', 'Social media managers', 'Real-estate aur coaching businesses'],
    ben: ['Har tyohaar par time par post', 'Designer ka kharcha bachta hai', 'Brand consistent dikhta hai'] },
  { slug: 'shop-offer-sale-poster-pack', cat: 'marketing-social', title: 'Shop Offer & Sale Poster Pack', price: 299, mock: 'tablet', format: 'Canva editable links', kw: 'Offer poster templates',
    sub: 'Sale, discount, new arrival posters', desc: 'Sale, discount aur new-arrival ke eye-catching posters jo footfall badhaate hain.',
    inside: ['120+ offer / sale posters', 'Banner, flyer aur story sizes', 'Price tag & shelf-talker templates', 'Offer headline ideas list', 'Print-ready PDF export guide'],
    who: ['Retail aur showroom owners', 'Restaurants aur cafes', 'Online sellers'],
    ben: ['Offer ka message saaf pahunche', 'Print aur digital dono ke liye', 'Minutes mein ready'] },
  { slug: 'instagram-reels-story-templates', cat: 'marketing-social', title: 'Instagram Reels & Story Templates for Local Business', price: 349, mock: 'phone', format: 'Canva + editable video template links',
    sub: 'Local business ke liye ready reels', desc: 'Reels aur story templates jinme sirf apni photo/video badalni hai.',
    inside: ['60+ reels templates', '100+ story templates', 'Caption & hashtag bank', 'Reel idea calendar (30 din)', 'Hook lines list'],
    who: ['Local shops, salons, gyms', 'Restaurants aur bakeries', 'Coaches aur home businesses'],
    ben: ['Reels banane ka time aadha', 'Nayi ideas ki tension khatam', 'Zyada reach, zyada enquiries'] },
  { slug: 'visiting-card-menu-price-list-templates', cat: 'marketing-social', title: 'Visiting Card, Menu & Price List Templates', price: 249, mock: 'tablet', format: 'Canva + PDF',
    sub: 'Print-ready designs', desc: 'Visiting card, menu card aur price list ke print-ready editable designs.',
    inside: ['40 visiting card designs', '25 menu card designs', '20 price list designs', 'Print size & paper guide', 'QR code add karne ka tareeka'],
    who: ['Restaurants, cafes, sweet shops', 'Salons aur service providers', 'Naye business owners'],
    ben: ['Printer ko dene layak files', 'Professional first impression', 'Designer ke bina kaam'] },
  { slug: 'google-business-profile-setup-kit', cat: 'marketing-social', title: 'Google Business Profile Setup Kit', price: 199, mock: 'book', format: 'PDF + checklist sheet', kw: 'Google Business Profile setup guide',
    sub: 'Google Maps par apni dukaan chamkao', desc: 'Step-by-step guide jisse aapki dukaan Google Maps aur search mein dikhne lage.',
    inside: ['Setup step-by-step guide (Hindi)', 'Profile optimisation checklist', 'Review maangne ke message templates', 'Post & photo ideas', 'Keyword list for local business'],
    who: ['Local shops aur clinics', 'Service providers', 'Restaurants aur salons'],
    ben: ['“Near me” search mein customers milte hain', 'Free tool se enquiries', 'Reviews se trust'] },

  // 3. WhatsApp & Sales
  { slug: 'whatsapp-business-message-scripts-500', cat: 'whatsapp-sales', title: '500 WhatsApp Business Message Scripts', price: 199, mock: 'phone', format: 'PDF + copy-paste Google Doc', badge: 'Bestseller', kw: 'WhatsApp business message scripts',
    sub: 'Copy-paste karo, sale badhao', desc: '500 ready messages — greeting, price, follow-up, offer, payment reminder aur thank you.',
    inside: ['500 categorised scripts', 'Greeting & away messages', 'Price & quotation replies', 'Follow-up & closing messages', 'Festival & offer broadcasts', 'Objection handling replies'],
    who: ['Kisi bhi WhatsApp Business user', 'Sales aur support team', 'Home businesses'],
    ben: ['Jawab sochne mein time nahi lagta', 'Professional tone', 'Zyada enquiries sale mein badalti hain'] },
  { slug: 'whatsapp-catalog-setup-guide', cat: 'whatsapp-sales', title: 'WhatsApp Catalog Setup Guide', price: 149, mock: 'phone', format: 'PDF guide',
    sub: 'Apni dukaan WhatsApp par', desc: 'WhatsApp Business catalog banane, photos lagane aur share karne ki simple guide.',
    inside: ['Catalog step-by-step guide', 'Photo & product title tips', 'Quick replies setup', 'Catalog link sharing ideas', 'Labels & orders workflow'],
    who: ['Retailers aur home sellers', 'Boutique aur gift shops', 'Kisi bhi product business'],
    ben: ['Customer ko photo bhejna nahi padta', 'Orders organised', 'Professional look'] },
  { slug: 'broadcast-campaign-calendar-12-months', cat: 'whatsapp-sales', title: 'Broadcast Campaign Calendar (12 months)', price: 249, mock: 'laptop', format: 'Google Sheets + Excel',
    sub: 'Saal bhar ke offers, plan ready', desc: '12 mahine ka WhatsApp broadcast plan — kab kya bhejna hai aur message ke saath.',
    inside: ['12-month campaign calendar', 'Festival & season wise ideas', '48 ready broadcast messages', 'Best-time-to-send guide', 'Result tracking sheet'],
    who: ['Retail aur service businesses', 'Coaching classes', 'Repeat customers wale business'],
    ben: ['Plan ready, soch-vichar band', 'Customers se regular contact', 'Repeat sales badhti hai'] },
  { slug: 'customer-follow-up-system', cat: 'whatsapp-sales', title: 'Customer Follow-up System', price: 299, mock: 'laptop', format: 'Google Sheets + scripts PDF',
    sub: 'Koi lead chhute nahi', desc: 'Lead tracker sheet aur follow-up scripts jo har enquiry ko time par yaad dilaate hain.',
    inside: ['Lead tracker with status & next-follow-up date', 'Daily follow-up to-do view', '30 follow-up scripts (Day 1 → Day 30)', 'Conversion report', 'Lost-lead revival messages'],
    who: ['Real estate, coaching, insurance sales', 'Service businesses', 'Small sales teams'],
    ben: ['Har lead par follow-up time par', 'Conversion badhta hai', 'Team ke liye clear process'] },
  { slug: 'payment-reminder-templates', cat: 'whatsapp-sales', title: 'Payment Reminder Templates', price: 99, mock: 'phone', format: 'PDF + copy-paste doc',
    sub: 'Polite se firm tak', desc: 'Pending payment maangne ke messages — pehle polite, phir firm, bina rishta bigaade.',
    inside: ['40 reminder messages', 'Polite → firm escalation ladder', 'Hindi, English aur Hinglish versions', 'Final-notice template', 'Payment link request lines'],
    who: ['Udhaar wale business', 'Freelancers aur agencies', 'Rent aur fees collect karne wale'],
    ben: ['Paise jaldi wapas', 'Rishta kharab nahi hota', 'Awkward baat karne ki zaroorat nahi'] },

  // 4. AI & Productivity
  { slug: 'hindi-ai-prompts-for-business-300', cat: 'ai-productivity', title: 'Hindi AI Prompts for Business (300+)', price: 149, mock: 'book', format: 'PDF + Notion/Google Doc', kw: 'Hindi AI prompts for business',
    sub: 'ChatGPT jaise tools ke liye', desc: '300+ Hindi prompts jo marketing, sales, content aur customer reply ka kaam minutes mein karwate hain.',
    inside: ['300+ tested Hindi prompts', 'Marketing, sales, HR, finance categories', 'Prompt-writing formula', 'Industry-wise examples', 'Common mistakes & fixes'],
    who: ['Business owners jo AI seekhna chahte hain', 'Marketers aur freelancers', 'Students aur job seekers'],
    ben: ['AI se kaam ka sahi output', 'Ghanton ka kaam minutes mein', 'Hindi mein aasaani'] },
  { slug: 'ai-ad-copy-kit', cat: 'ai-productivity', title: 'AI Ad Copy Kit (Facebook / Instagram / Google)', price: 199, mock: 'book', format: 'PDF + prompt sheet',
    sub: 'Ad likhna ab aasan', desc: 'AI prompts aur ready formulas jo Facebook, Instagram aur Google ads ke liye copy banate hain.',
    inside: ['120 ad prompts', 'Hook, headline & CTA formulas', 'Platform-wise length guide', 'Before/after copy examples', 'A/B test ideas sheet'],
    who: ['Small advertisers', 'Agencies aur freelancers', 'Business owners jo khud ads chalate hain'],
    ben: ['Ad copy jaldi ready', 'Zyada clicks ke tareeke', 'Writer par kharcha kam'] },
  { slug: '30-day-ai-content-calendar', cat: 'ai-productivity', title: '30-Day AI Content Calendar', price: 149, mock: 'laptop', format: 'Google Sheets + Excel',
    sub: 'Har din kya post karna hai', desc: '30 din ka content plan aur AI prompts — roz ki post ka idea aur caption ready.',
    inside: ['30-day posting calendar', 'Post type mix (reel, carousel, story)', 'AI prompt for every day', 'Caption & hashtag guide', 'Weekly review sheet'],
    who: ['Local businesses', 'Content creators', 'Social media managers'],
    ben: ['“Aaj kya daalein?” ki tension khatam', 'Regular posting', 'Time bachta hai'] },
  { slug: 'business-planner-notion', cat: 'ai-productivity', title: 'Business Planner (Notion)', price: 299, mock: 'laptop', format: 'Notion template (duplicate link)',
    sub: 'Goals, tasks, finance ek jagah', desc: 'Notion mein poora business planner — goals, tasks, clients, finance aur weekly review.',
    inside: ['Goals & OKR dashboard', 'Task & project board', 'Client CRM page', 'Income-expense tracker', 'Weekly & monthly review pages', 'Setup video link'],
    who: ['Solo founders aur freelancers', 'Small teams', 'Productivity lovers'],
    ben: ['Sab kuch ek jagah', 'Focus aur clarity', 'Phone par bhi chalta hai'] },
  { slug: 'free-ai-tools-directory', cat: 'ai-productivity', title: 'Free AI Tools Directory for Small Business', price: 99, mock: 'book', format: 'PDF + Google Sheet',
    sub: '100+ free tools, kaam ke hisaab se', desc: 'Design, video, writing, voice aur sales ke 100+ free AI tools ki curated list.',
    inside: ['100+ free AI tools', 'Kaam-wise categories', 'Free limit & best use notes', 'Beginner starter stack', 'Quarterly updates note'],
    who: ['Budget par chalne wale owners', 'Freelancers aur students', 'Content creators'],
    ben: ['Paid tools ka kharcha bachta hai', 'Sahi tool dhoondhne ka time bachta hai', 'Kaam ki speed badhti hai'] },

  // 5. Business Planning
  { slug: 'business-plan-template-word-excel', cat: 'business-planning', title: 'Business Plan Template (Word + Excel)', price: 299, mock: 'book', format: 'Word (.docx) + Excel', badge: 'Popular',
    sub: 'Plan likhna ab aasan', desc: 'Complete business plan ka Word template aur 3-saal ke financial projections ka Excel.',
    inside: ['Business plan Word template (sample filled)', '3-year financial projection Excel', 'Market & competitor analysis section', 'SWOT & marketing plan pages', 'Break-even calculator'],
    who: ['Naye entrepreneurs', 'Investor ya partner ko pitch karne wale', 'Students aur startup founders'],
    ben: ['Professional plan kuch ghanton mein', 'Numbers ka clear picture', 'Funding aur partners ke liye ready'] },
  { slug: 'project-report-template-for-loans', cat: 'business-planning', title: 'Project Report Template for Loans', price: 499, mock: 'book', format: 'Word + Excel', kw: 'Project report format for loan',
    sub: 'Bank loan ke liye project report', desc: 'Bank aur MUDRA/PMEGP jaise loan ke liye project report ka Word + Excel format.',
    inside: ['Project report Word template', 'Cash flow & DSCR Excel', 'Sample filled report', 'Loan documents checklist', 'Common bank questions guide'],
    who: ['Loan lene wale naye aur purane business', 'CA aur consultants', 'MSME owners'],
    ben: ['Bank ko samajhne layak report', 'Consultant fees bachti hai', 'Calculations ready'],
    faq: { q: 'Kya loan approval guarantee hai?', a: 'Nahi. Yeh sirf report ka format aur guide hai; loan approval bank ki shartein aur aapke documents par nirbhar hai.' } },
  { slug: 'business-registration-guide', cat: 'business-planning', title: 'Business Registration Guide (Udyam / GST / Proprietorship)', price: 199, mock: 'book', format: 'PDF guide',
    sub: 'Registration step by step', desc: 'Udyam, GST aur proprietorship registration ka Hindi step-by-step guide documents list ke saath.',
    inside: ['Udyam registration steps', 'GST registration steps', 'Proprietorship set-up guide', 'Documents checklist', 'Common mistakes & fixes'],
    who: ['Naye business owners', 'Home businesses', 'Freelancers'],
    ben: ['Khud registration kar sakte ho', 'Agent ki fees bachti hai', 'Kya, kab, kahan — clear'],
    faq: { q: 'Kya yeh legal advice hai?', a: 'Nahi, yeh general information guide hai. Specific case mein CA ya legal professional se salah lein.' } },
  { slug: 'product-pricing-margin-calculator', cat: 'business-planning', title: 'Product Pricing & Margin Calculator', price: 149, mock: 'laptop', format: 'Excel + Google Sheets',
    sub: 'Sahi price, sahi profit', desc: 'Cost, GST, platform fees daalo — selling price aur margin apne aap nikalta hai.',
    inside: ['Cost-to-price calculator', 'GST & platform fee inputs', 'Margin vs markup view', 'Discount impact simulator', 'Bulk product pricing sheet'],
    who: ['Sellers aur manufacturers', 'Amazon/Flipkart sellers', 'Home food & craft businesses'],
    ben: ['Ghaate mein bechne se bachao', 'Discount ka asar pata chale', 'Pricing par confidence'] },
  { slug: 'new-business-launch-checklist', cat: 'business-planning', title: 'New Business Launch Checklist', price: 99, mock: 'book', format: 'PDF + Google Sheet',
    sub: '100 steps, launch tak', desc: 'Naya business shuru karne ka 100-step checklist — kuch bhi na chhute.',
    inside: ['100-step launch checklist', 'Legal, finance, marketing sections', '30-60-90 day plan', 'Launch-day to-do', 'Printable PDF'],
    who: ['Pehli baar business shuru karne wale', 'Side-hustle owners', 'Students'],
    ben: ['Koi zaroori step miss nahi hota', 'Clear roadmap', 'Tension kam'] },

  // 6. Career & Freelancing
  { slug: 'ats-friendly-resume-templates', cat: 'career-freelancing', title: 'ATS-friendly Resume Templates', price: 149, mock: 'book', format: 'Word + Google Docs + PDF', kw: 'Resume template ATS friendly',
    sub: '+ Hindi guide', desc: 'ATS-friendly resume templates jo recruiters aur software dono ko pasand aate hain, Hindi guide ke saath.',
    inside: ['20 ATS-friendly resume templates', 'Fresher + experienced formats', 'Hindi writing guide', 'Action-verb & keyword list', 'Resume checklist'],
    who: ['Freshers aur students', 'Job badalne wale', 'Gap ke baad return karne wale'],
    ben: ['Resume shortlist hone ke chance badhte hain', 'Professional look', '30 minute mein ready'] },
  { slug: 'interview-question-bank', cat: 'career-freelancing', title: 'Interview Question Bank (role-wise)', price: 199, mock: 'book', format: 'PDF',
    sub: 'Sawal + jawab ke tareeke', desc: 'Role-wise common interview sawal aur unke jawab dene ke tareeke.',
    inside: ['500+ questions', 'Sales, accounts, marketing, IT, HR roles', 'Sample answers', 'HR round & salary talk guide', 'Mock interview checklist'],
    who: ['Freshers', 'Job seekers', 'Campus placement students'],
    ben: ['Interview mein confidence', 'Sawaal pehle se pata', 'Better answers'] },
  { slug: 'freelancing-starter-kit', cat: 'career-freelancing', title: 'Freelancing Starter Kit', price: 399, mock: 'bundle', format: 'Word + PDF + Sheets', badge: 'New',
    sub: 'Proposals, pricing, contract', desc: 'Freelancing shuru karne ka poora kit — proposal, pricing, contract aur client tracker.',
    inside: ['10 proposal templates', 'Pricing calculator', 'Freelance contract template', 'Client onboarding checklist', 'Invoice & payment tracker', 'First-client roadmap'],
    who: ['Naye freelancers', 'Students aur part-timers', 'Designers, writers, developers'],
    ben: ['Clients ko professional lagte ho', 'Sahi rate charge karo', 'Contract se safety'] },
  { slug: 'linkedin-profile-makeover-kit', cat: 'career-freelancing', title: 'LinkedIn Profile Makeover Kit', price: 149, mock: 'phone', format: 'PDF + Google Doc',
    sub: 'Profile jo opportunities laye', desc: 'Headline, about, experience aur banner ke templates jo profile ko recruiters ke liye attractive banate hain.',
    inside: ['Headline formulas', 'About-section templates', 'Experience bullet examples', 'Banner Canva templates', 'Connection & DM scripts'],
    who: ['Job seekers', 'Freelancers aur consultants', 'Business owners'],
    ben: ['Zyada profile views', 'Recruiter inbound', 'Personal brand strong'] },
  { slug: 'cover-letter-email-templates-pack', cat: 'career-freelancing', title: 'Cover Letter & Email Templates Pack', price: 99, mock: 'book', format: 'Word + Google Docs',
    sub: 'Apply karo professional tareeke se', desc: 'Cover letter, job-application email aur follow-up ke ready templates.',
    inside: ['15 cover letter templates', 'Job application emails', 'Follow-up & thank-you emails', 'Resignation & referral emails', 'Dos and don’ts guide'],
    who: ['Job seekers', 'Freshers', 'Career changers'],
    ben: ['Sahi shabd, sahi tone', 'Time bachta hai', 'Reply rate behtar'] },

  // 7a. Courses
  { slug: 'digital-dukaan-masterclass', cat: 'courses-bundles', title: 'Digital Dukaan Masterclass', price: 1999, mock: 'course', format: 'Video lessons (private streaming links) + PDFs', badge: 'Course',
    sub: 'Apni dukaan online le jaao', desc: 'Video course jo sikhata hai ki offline dukaan ko online kaise le jaana hai — WhatsApp, Instagram, Google aur payments.',
    inside: ['Video modules (Hindi)', 'Online dukaan setup step-by-step', 'WhatsApp + Instagram selling', 'Google Maps & local SEO basics', 'Payment & delivery set-up', 'Downloadable worksheets'],
    who: ['Offline dukaandar jo online aana chahte hain', 'Home businesses', 'Naye sellers'],
    ben: ['Online customers milne shuru', 'Step-by-step, kuch skip nahi', 'Worksheets ke saath practical kaam'] },
  { slug: 'whatsapp-marketing-masterclass', cat: 'courses-bundles', title: 'WhatsApp Marketing Masterclass', price: 1499, mock: 'course', format: 'Video lessons (private streaming links) + PDFs',
    sub: 'WhatsApp se sales badhao', desc: 'WhatsApp se leads, follow-up aur repeat sales ka poora system sikhne ka video course.',
    inside: ['Video modules (Hindi)', 'WhatsApp Business setup', 'Broadcast & catalog strategy', 'Follow-up system', 'Scripts & templates pack', 'Compliance do’s and don’ts'],
    who: ['Business owners', 'Sales teams', 'Marketers'],
    ben: ['Enquiry se sale ka clear process', 'Spam-block se bachav', 'Repeat customers'] },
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
    bundle({ slug: 'all-in-one-business-bundle', title: 'All-in-One Business Bundle', sub: 'Categories 1–5, sab kuch ek saath', badge: 'Best Value', price: 3999, ids: allIds, format: 'Excel, Sheets, Canva, PDF, Word',
      desc: 'Billing, marketing, WhatsApp, AI aur business planning ke saare 26 products ek hi bundle mein.', who: ['Naye aur purane business owners', 'Jo ek saath poora toolkit chahte hain', 'Teams aur agencies'],
      ben: ['Alag-alag kharidne se bada saving', 'Ek hi download page par sab files', 'Poore business ka toolkit'] }),
    bundle({ slug: 'career-success-bundle', title: 'Career Success Bundle', sub: 'Resume se freelancing tak', price: 799, ids: byCat('career-freelancing'), format: 'Word, PDF, Sheets',
      desc: 'Resume, interview, freelancing, LinkedIn aur cover letter — career ke saare 5 kits ek saath.', who: ['Freshers aur job seekers', 'Freelancers', 'Career changers'],
      ben: ['5 kits ek saath, kam daam', 'Job + freelancing dono ke liye', 'Ek hi download page'] }),
    bundle({ slug: 'done-with-you-whatsapp-setup', title: 'Done-with-you WhatsApp Setup', sub: '1 call + poora setup', price: 4999, ids: [], isService: true, format: 'Guide PDF + 1 live setup call',
      desc: 'Hum aapke saath baithkar WhatsApp Business profile, catalog, quick replies aur follow-up system set karte hain.',
      inside: ['1 live setup call (video / phone)', 'WhatsApp Business profile & catalog setup', 'Quick replies & labels', 'Follow-up system sheet', 'Preparation guide (PDF)'],
      who: ['Jo khud setup nahi karna chahte', 'Busy business owners', 'Teams jo jaldi shuru karna chahte hain'],
      ben: ['Expert ke saath setup', 'Galtiyon se bachav', 'Same-week launch'],
      faq: { q: 'Call kab hoga?', a: 'Payment ke baad WhatsApp par hum slot confirm karte hain, aam taur par 2–3 working din ke andar.' } }),
    bundle({ slug: 'starter-combo', title: 'Starter Combo', sub: 'GST Pack + Festival Pack + WhatsApp Scripts', price: 599, badge: 'Starter', format: 'Excel, Canva, PDF',
      ids: ['gst-invoice-billing-excel-pack', 'festival-post-canva-pack', 'whatsapp-business-message-scripts-500'],
      desc: 'Naye business ke liye 3 sabse kaam ke products ek saath — billing, posts aur WhatsApp scripts.', who: ['Naye dukaandar', 'Home businesses', 'Jo kam budget mein shuru karna chahte hain'],
      ben: ['3 best products ek combo mein', 'Bill + marketing + sales ready', 'Alag kharidne se sasta'] }),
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
