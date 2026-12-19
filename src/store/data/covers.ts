import {
  Receipt, BookOpen, Boxes, Wallet, FileText, Users, PartyPopper, Tag, Clapperboard, IdCard, MapPin, MessageCircle, ShoppingBag,
  CalendarDays, RefreshCw, BellRing, Brain, Megaphone, CalendarCheck, LayoutDashboard, Lightbulb, Landmark, FileCheck, Calculator,
  ListChecks, FileUser, Mic, Laptop, Mail, PlayCircle, GraduationCap, Package, Handshake, Sparkles, Briefcase, Compass, type LucideIcon,
} from 'lucide-react';

export type Pattern = 'dots' | 'lines' | 'grid' | 'circles' | 'waves';
export type CoverTheme = { from: string; to: string; tint: string; icon: LucideIcon; pattern: Pattern };

// Rich, saturated cover palettes (from → to, tint = icon ring / chip colour)
const PALETTE: [string, string, string][] = [
  ['#0f766e', '#042f2e', '#5eead4'], // teal
  ['#4338ca', '#1e1b4b', '#c7d2fe'], // indigo
  ['#be123c', '#4c0519', '#fecdd3'], // crimson
  ['#ea580c', '#7c2d12', '#fed7aa'], // orange
  ['#4d7c0f', '#1a2e05', '#d9f99d'], // olive-lime
  ['#7c3aed', '#3b0764', '#ddd6fe'], // violet
  ['#0284c7', '#0c4a6e', '#bae6fd'], // sky
  ['#db2777', '#500724', '#fbcfe8'], // pink
  ['#1e293b', '#020617', '#fcd34d'], // midnight + gold
  ['#b45309', '#451a03', '#fde68a'], // bronze
  ['#6d28d9', '#172554', '#a5b4fc'], // royal
  ['#0891b2', '#083344', '#a5f3fc'], // cyan
];
const PATTERNS: Pattern[] = ['dots', 'lines', 'grid', 'circles', 'waves'];

// One unique icon per product
const ICON: Record<string, LucideIcon> = {
  'gst-invoice-billing-excel-pack': Receipt, 'udhaar-khata-tracker-google-sheets': BookOpen, 'stock-inventory-register': Boxes,
  'daily-expense-profit-tracker': Wallet, 'quotation-proforma-invoice-pack': FileText, 'staff-salary-attendance-sheet': Users,
  'festival-post-canva-pack': PartyPopper, 'shop-offer-sale-poster-pack': Tag, 'instagram-reels-story-templates': Clapperboard,
  'visiting-card-menu-price-list-templates': IdCard, 'google-business-profile-setup-kit': MapPin,
  'whatsapp-business-message-scripts-500': MessageCircle, 'whatsapp-catalog-setup-guide': ShoppingBag,
  'broadcast-campaign-calendar-12-months': CalendarDays, 'customer-follow-up-system': RefreshCw, 'payment-reminder-templates': BellRing,
  'hindi-ai-prompts-for-business-300': Brain, 'ai-ad-copy-kit': Megaphone, '30-day-ai-content-calendar': CalendarCheck,
  'business-planner-notion': LayoutDashboard, 'free-ai-tools-directory': Sparkles,
  'business-plan-template-word-excel': Lightbulb, 'project-report-template-for-loans': Landmark, 'business-registration-guide': FileCheck,
  'product-pricing-margin-calculator': Calculator, 'new-business-launch-checklist': ListChecks,
  'ats-friendly-resume-templates': FileUser, 'interview-question-bank': Mic, 'freelancing-starter-kit': Laptop,
  'linkedin-profile-makeover-kit': Briefcase, 'cover-letter-email-templates-pack': Mail,
  'digital-dukaan-masterclass': PlayCircle, 'whatsapp-marketing-masterclass': GraduationCap,
  'all-in-one-business-bundle': Package, 'career-success-bundle': Compass, 'done-with-you-whatsapp-setup': Handshake, 'starter-combo': Package,
};

const ORDER = Object.keys(ICON);

export function coverTheme(slug: string): CoverTheme {
  const i = Math.max(0, ORDER.indexOf(slug));
  const [from, to, tint] = PALETTE[(i * 5) % PALETTE.length]; // step 5 keeps neighbouring products visibly different
  return { from, to, tint, icon: ICON[slug] ?? Package, pattern: PATTERNS[(i + Math.floor(i / 12)) % PATTERNS.length] };
}
