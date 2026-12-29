'use client';

import Image from 'next/image';
import { NOTE_JOURNAL_URL } from '@/lib/designshelf/oddToolsCatalog';
import { trackOddNoteClick, type OddNoteClickLocation } from '@/lib/designshelf/oddMakingAnalytics';

export function MakingJournalSection({ location }: { location: OddNoteClickLocation }) {
  return (
    <section className="mb-10 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="grid gap-0 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="relative min-h-[220px] bg-gray-50 md:min-h-[280px]">
          <Image
            src="/designshelf/images/banner7_toys.jpg"
            alt="utaraska odd の手塗りフィギュア"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 55vw"
          />
        </div>
        <div className="flex flex-col justify-center px-5 py-6 sm:px-8">
          <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-gray-500">MAKING JOURNAL</p>
          <h2 className="mb-3 text-xl font-bold text-gray-900 sm:text-2xl">イラストからフィギュアができるまで。</h2>
          <p className="mb-5 text-sm leading-relaxed text-gray-600 sm:text-base">
            キャラクターデザイン、AIによる3Dモデル生成、3Dプリント、塗装、仕上げまで。utaraska
            oddのフィギュア制作工程や使用機材、制作の工夫をnoteで公開しています。
          </p>
          <a
            href={NOTE_JOURNAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackOddNoteClick(location)}
            className="inline-flex w-fit items-center justify-center rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            noteで制作工程を見る
          </a>
        </div>
      </div>
    </section>
  );
}
