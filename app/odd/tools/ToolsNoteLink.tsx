'use client';

import { NOTE_JOURNAL_URL } from '@/lib/designshelf/oddToolsCatalog';
import { trackOddNoteClick } from '@/lib/designshelf/oddMakingAnalytics';

export function ToolsNoteLink() {
  return (
    <a
      href={NOTE_JOURNAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackOddNoteClick('tools')}
      className="inline-flex items-center justify-center rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
    >
      noteで制作工程を見る
    </a>
  );
}
