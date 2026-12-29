import {
  Award,
  BookOpen,
  Building2,
  Bus,
  CalendarDays,
  Clock,
  CreditCard,
  FileText,
  GraduationCap,
  Headphones,
  KeyRound,
  Receipt,
  ShieldCheck,
  Trophy,
  Utensils,
  Wifi,
} from 'lucide-react';
import type { IconName } from '../types/chat';

interface IconResolverProps {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}

export function IconResolver({ name, className = 'w-4 h-4', strokeWidth = 1.9 }: IconResolverProps) {
  switch (name) {
    case 'calendar':
      return <CalendarDays className={className} strokeWidth={strokeWidth} />;
    case 'credit-card':
      return <CreditCard className={className} strokeWidth={strokeWidth} />;
    case 'book-open':
      return <BookOpen className={className} strokeWidth={strokeWidth} />;
    case 'trophy':
      return <Trophy className={className} strokeWidth={strokeWidth} />;
    case 'headphones':
      return <Headphones className={className} strokeWidth={strokeWidth} />;
    case 'file-text':
      return <FileText className={className} strokeWidth={strokeWidth} />;
    case 'graduation-cap':
      return <GraduationCap className={className} strokeWidth={strokeWidth} />;
    case 'receipt':
      return <Receipt className={className} strokeWidth={strokeWidth} />;
    case 'award':
      return <Award className={className} strokeWidth={strokeWidth} />;
    case 'utensils':
      return <Utensils className={className} strokeWidth={strokeWidth} />;
    case 'bus':
      return <Bus className={className} strokeWidth={strokeWidth} />;
    case 'wifi':
      return <Wifi className={className} strokeWidth={strokeWidth} />;
    case 'shield-check':
      return <ShieldCheck className={className} strokeWidth={strokeWidth} />;
    case 'key-round':
      return <KeyRound className={className} strokeWidth={strokeWidth} />;
    case 'clock':
      return <Clock className={className} strokeWidth={strokeWidth} />;
    case 'building':
      return <Building2 className={className} strokeWidth={strokeWidth} />;
    default:
      return <BookOpen className={className} strokeWidth={strokeWidth} />;
  }
}
