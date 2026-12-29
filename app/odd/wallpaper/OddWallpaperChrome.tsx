import Image from 'next/image';
import Link from 'next/link';
import { UtaraskaCorporateLink } from '@/lib/designshelf/UtaraskaCorporateLink';
import { OddNoteNavLink } from '@/app/odd/OddNoteNavLink';
import { COMPANY_INFO } from '@/lib/utaraska/homeData';

export function OddWallpaperChrome({
  children,
  activeNav,
}: {
  children: React.ReactNode;
  activeNav?: 'wallpaper';
}) {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-white shadow-sm">
        <nav aria-label="メイン">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-y-3 px-4 py-4">
            <Link href="/odd" className="flex items-center">
              <Image
                src="/designshelf/images/logo.png"
                alt="utaraska odd"
                width={120}
                height={60}
                className="h-auto w-[100px] transition-transform hover:scale-105 sm:w-[120px]"
              />
            </Link>
            <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 sm:gap-6">
              <Link href="/odd" className="text-gray-600 transition-colors hover:text-gray-900">
                ホーム
              </Link>
              <Link
                href="/odd/wallpaper"
                className={
                  activeNav === 'wallpaper'
                    ? 'font-medium text-gray-900'
                    : 'text-gray-600 transition-colors hover:text-gray-900'
                }
              >
                無料スマホ壁紙
              </Link>
              <Link href="/odd/picks" className="text-gray-600 transition-colors hover:text-gray-900">
                Amazonおすすめ
              </Link>
              <OddNoteNavLink className="text-gray-600 transition-colors hover:text-gray-900" />
              <Link href="/odd/tools" className="text-gray-600 transition-colors hover:text-gray-900">
                3D制作ツール
              </Link>
              <Link href="/odd/rakugaki" className="text-gray-600 transition-colors hover:text-gray-900">
                らくがきT
              </Link>
              <Link href="/odd/contact" className="text-gray-600 transition-colors hover:text-gray-900">
                お問い合わせ
              </Link>
              <Link href="/odd/about" className="text-gray-600 transition-colors hover:text-gray-900">
                運営情報
              </Link>
            </div>
          </div>
        </nav>
      </header>
      {children}
      <footer className="mt-16 bg-gray-800 py-12 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-xl font-bold">
                <UtaraskaCorporateLink className="transition-colors hover:text-gray-200" />
              </h3>
              <p className="text-gray-300">{COMPANY_INFO.email}</p>
            </div>
            <div>
              <h4 className="mb-4 text-lg font-semibold">utaraska odd</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link href="/odd/wallpaper" className="transition-colors hover:text-white">
                    無料スマホ壁紙
                  </Link>
                </li>
                <li>
                  <Link href="/odd/about" className="transition-colors hover:text-white">
                    運営情報
                  </Link>
                </li>
                <li>
                  <Link href="/odd/privacy" className="transition-colors hover:text-white">
                    プライバシーポリシー
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <p className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            &copy; {new Date().getFullYear()} utaraska odd
          </p>
        </div>
      </footer>
    </div>
  );
}