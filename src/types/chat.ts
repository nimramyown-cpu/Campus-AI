export type CategoryId = 'all' | 'academics' | 'fees' | 'campus' | 'tech';

export type IconName =
  | 'calendar'
  | 'credit-card'
  | 'book-open'
  | 'trophy'
  | 'headphones'
  | 'file-text'
  | 'graduation-cap'
  | 'receipt'
  | 'award'
  | 'utensils'
  | 'bus'
  | 'wifi'
  | 'shield-check'
  | 'key-round'
  | 'clock'
  | 'building';

export interface DataBadge {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface PortalInfo {
  label: string;
  url: string;
  office: string;
  hours: string;
  summary: string;
  checklist: string[];
}

export interface KnowledgeEntry {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  question: string;
  shortLabel: string;
  description: string;
  icon: IconName;
  featured?: boolean;
  keywords: string[];
  answerTitle: string;
  answerBody: string;
  badges: DataBadge[];
  portal?: PortalInfo;
  note?: string;
  followUpIds: [string, string];
}

export interface TopicCategory {
  id: Exclude<CategoryId, 'all'>;
  name: string;
  subtitle: string;
  accentHex: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  timestamp: string;
  entry?: KnowledgeEntry;
  isFallback?: boolean;
  matchedByKeyword?: boolean;
  suggestions?: KnowledgeEntry[];
}
