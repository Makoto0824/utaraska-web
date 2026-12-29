'use client';

import { NOTE_JOURNAL_URL } from '@/lib/designshelf/oddToolsCatalog';
import { trackOddNoteClick } from '@/lib/designshelf/oddMakingAnalytics';

export function OddNoteNavLink({ className }: { className?: string }) {
  return (
    <a
      href={NOTE_JOURNAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackOddNoteClick('nav')}
      className={className ?? 'text-gray-600 hover:text-gray-900 transition-colors'}
    >
      制作ノート
    </a>
  );
}
