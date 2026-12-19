import { Receipt, Megaphone, MessageCircle, Sparkles, Rocket, Briefcase, GraduationCap } from 'lucide-react';
import type { Category } from '../data/categories';

const MAP = { receipt: Receipt, megaphone: Megaphone, message: MessageCircle, sparkles: Sparkles, rocket: Rocket, briefcase: Briefcase, graduation: GraduationCap } as const;

export default function CategoryIcon({ c, size = 22, solid = false }: { c: Category; size?: number; solid?: boolean }) {
  const I = MAP[c.icon];
  if (solid) return <span className="flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${c.accent}, ${c.accent}b3)`, boxShadow: `0 10px 20px -6px ${c.accent}88` }}><I size={size + 4} /></span>;
  return <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${c.accent}1f`, color: c.accent }}><I size={size} /></span>;
}
