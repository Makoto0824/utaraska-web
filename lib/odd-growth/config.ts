export type AppConfig = {
  appId: string;
  appSecret: string;
  appUrl: string;
  sessionSecret: string;
  apiBase: string;
  redirectUri: string;
  reviewPath: string;
};

export const REVIEW_PATH = '/odd-growth/review';

export function readConfig(): AppConfig | null {
  const appId = process.env.THREADS_APP_ID?.trim() ?? '';
  const appSecret = process.env.THREADS_APP_SECRET?.trim() ?? '';
  const appUrl = (process.env.APP_URL?.trim() ?? '').replace(/\/$/, '');
  const sessionSecret = process.env.SESSION_SECRET?.trim() ?? '';
  const apiBase = (
    process.env.THREADS_API_BASE?.trim() || 'https://graph.threads.com/v1.0'
  ).replace(/\/$/, '');

  if (!appId || !appSecret || !appUrl || sessionSecret.length < 32) {
    return null;
  }

  return {
    appId,
    appSecret,
    appUrl,
    sessionSecret,
    apiBase,
    redirectUri: `${appUrl}/api/odd-growth/callback`,
    reviewPath: REVIEW_PATH,
  };
}

export function missingConfigKeys(): string[] {
  const missing: string[] = [];
  if (!process.env.THREADS_APP_ID?.trim()) missing.push('THREADS_APP_ID');
  if (!process.env.THREADS_APP_SECRET?.trim()) missing.push('THREADS_APP_SECRET');
  if (!process.env.APP_URL?.trim()) missing.push('APP_URL');
  if ((process.env.SESSION_SECRET?.trim() ?? '').length < 32) {
    missing.push('SESSION_SECRET');
  }
  return missing;
}
