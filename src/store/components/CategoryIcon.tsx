import { Receipt, Megaphone, MessageCircle, Sparkles, Rocket, Briefcase, GraduationCap } from 'lucide-react';
import type { Category } from '../data/categories';

const MAP = { receipt: Receipt, megaphone: Megaphone, message: MessageCircle, sparkles: Sparkles, rocket: Rocket, briefcase: Briefcase, graduation: GraduationCap } as const;

export default function CategoryIcon({ c, size = 22 }: { c: Category; size?: number }) {
  const I = MAP[c.icon];
  return <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ background: `${c.accent}1f`, color: c.accent }}><I size={size} /></span>;
}
