import type { Metadata } from 'next';
import './review.css';

export const metadata: Metadata = {
  title: 'Review console',
  description:
    'Internal Threads review console for odd-growth. Connect an account, show that account’s own posts, and search public posts by keyword.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function OddGrowthReviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="ogr-page" lang="en">
      {children}
    </div>
  );
}
