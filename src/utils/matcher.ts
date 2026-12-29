import { FEATURED_ENTRIES, KNOWLEDGE_BASE } from '../data/knowledgeBase';
import type { KnowledgeEntry } from '../types/chat';

export interface MatchResult {
  entry?: KnowledgeEntry;
  confidence: number;
  suggestions: KnowledgeEntry[];
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchUserQuery(rawQuery: string): MatchResult {
  const query = normalize(rawQuery);
  if (!query) {
    return { confidence: 0, suggestions: FEATURED_ENTRIES.slice(0, 3) };
  }

  // Exact question or shortLabel match
  const exact = KNOWLEDGE_BASE.find(
    (item) => normalize(item.question) === query || normalize(item.shortLabel) === query
  );
  if (exact) {
    return { entry: exact, confidence: 100, suggestions: [] };
  }

  const tokens = query.split(' ').filter((t) => t.length > 1);

  const scored = KNOWLEDGE_BASE.map((entry) => {
    let score = 0;
    const titleNorm = normalize(entry.question);
    const bodyNorm = normalize(entry.answerBody);

    // Check full phrase inclusion in keywords
    for (const kw of entry.keywords) {
      const kwNorm = normalize(kw);
      if (query.includes(kwNorm)) {
        score += kwNorm.includes(' ') ? 18 : 10;
      } else if (kwNorm.includes(query) && query.length >= 3) {
        score += 12;
      }
    }

    // Token-level checks against title, keywords, and body
    for (const token of tokens) {
      if (titleNorm.includes(token)) {
        score += 6;
      }
      if (entry.keywords.some((kw) => normalize(kw).split(' ').includes(token))) {
        score += 5;
      }
      if (entry.keywords.some((kw) => normalize(kw).startsWith(token) && token.length >= 3)) {
        score += 3;
      }
      if (bodyNorm.includes(token) && token.length >= 4) {
        score += 1.5;
      }
    }

    return { entry, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0 && scored[0].score >= 8) {
    return {
      entry: scored[0].entry,
      confidence: Math.min(99, Math.round(scored[0].score * 4)),
      suggestions: scored.slice(1, 3).map((s) => s.entry),
    };
  }

  const fallbackSuggestions =
    scored.length > 0
      ? scored.slice(0, 3).map((s) => s.entry)
      : [FEATURED_ENTRIES[0], FEATURED_ENTRIES[1], FEATURED_ENTRIES[4]];

  return {
    confidence: 0,
    suggestions: fallbackSuggestions,
  };
}
