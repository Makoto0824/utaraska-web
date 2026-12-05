import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'WALLPAPER DOWNLOAD | utaraska odd',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function WallpaperDownloadLayout({ children }: { children: React.ReactNode }) {
  return children;
}