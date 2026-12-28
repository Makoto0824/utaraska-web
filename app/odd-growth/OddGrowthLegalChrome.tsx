import Image from 'next/image';
import Link from 'next/link';
import { COMPANY_INFO } from '@/lib/utaraska/homeData';
import '../utaraska-home.css';

export const ODD_GROWTH_APP_EMAIL = 'hello@utaraska.co.jp';
export const ODD_GROWTH_UPDATED = '2026年12月28日';

const NAV_LINKS = [
  { href: '/odd-growth', label: 'odd-growth' },
  { href: '/odd-growth/privacy', label: 'プライバシーポリシー' },
  { href: '/odd-growth/terms', label: '利用規約' },
  { href: '/odd-growth/data-deletion', label: 'データ削除' },
] as const;

export function OddGrowthLegalChrome({
  kicker,
  title,
  lead,
  backHref = '/odd-growth',
  backLabel = '← odd-growth',
  children,
}: {
  kicker: string;
  title: string;
  lead: string;
  backHref?: string;
  backLabel?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="utaraska-home">
      <header className="ut-header">
        <div className="ut-container ut-header-inner">
          <Link href="/" className="ut-logo-mark">
            <Image src="/images/logo.png" alt="" width={40} height={40} priority />
            <span className="ut-logo-text">ウタラスカ合同会社</span>
          </Link>
        </div>
      </header>

      <main>
        <section className="ut-hero ut-legal-hero ut-container" aria-labelledby="odd-growth-heading">
          <Link href={backHref} className="ut-back-link ut-back-link--block">
            {backLabel}
          </Link>
          <p className="ut-kicker ut-legal-kicker">{kicker}</p>
          <h1 id="odd-growth-heading" className="ut-heading ut-heading-xl">
            {title}
          </h1>
          <hr className="ut-rule-accent" />
          <p className="ut-lead">{lead}</p>
        </section>

        <section className="ut-legal-main ut-container">
          <article className="ut-legal">{children}</article>
        </section>
      </main>

      <footer className="ut-footer">
        <div className="ut-container">
          <nav className="ut-footer-links" aria-label="フッターナビゲーション">
            <Link href="/">トップ</Link>
            <Link href="/about">会社情報</Link>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
          <p>
            運営: {COMPANY_INFO.name}
            <br />
            &copy; {new Date().getFullYear()} ウタラスカ合同会社. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="ut-legal-section">
      <h2 className="ut-heading ut-heading-md">{title}</h2>
      <div className="ut-legal-body">{children}</div>
    </section>
  );
}
