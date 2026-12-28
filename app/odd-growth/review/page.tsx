import { SearchPanel } from '@/components/odd-growth/SearchPanel';
import { missingConfigKeys, readConfig } from '@/lib/odd-growth/config';
import { readSession } from '@/lib/odd-growth/session';
import { getOwnPosts, getProfile, ThreadsApiError } from '@/lib/odd-growth/threads';

const ERRORS: Record<string, string> = {
  config: 'The app is missing required server configuration.',
  denied: 'Threads authorization was canceled.',
  state: 'The login session could not be verified. Start the connection again.',
  oauth: 'Threads login failed. Check the redirect URI and app credentials.',
};

type PageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function OddGrowthReviewPage({ searchParams }: PageProps) {
  const { error } = await searchParams;
  const config = readConfig();
  const session = config ? await readSession(config.sessionSecret) : null;

  let profileName = session?.username ?? '';
  let posts: Awaited<ReturnType<typeof getOwnPosts>> = [];
  let loadError = '';

  if (config && session) {
    try {
      const [profile, ownPosts] = await Promise.all([
        getProfile(config.apiBase, session.accessToken),
        getOwnPosts(config.apiBase, session.accessToken),
      ]);
      profileName = profile.username;
      posts = ownPosts;
    } catch (caught) {
      loadError =
        caught instanceof ThreadsApiError
          ? caught.message
          : 'Could not load the connected Threads account.';
    }
  }

  return (
    <main className="ogr-shell">
      <p className="ogr-eyebrow">utaraska合同会社 · internal tool</p>
      <h1>odd-growth</h1>
      <p className="ogr-lead">
        This console connects the company Threads account, shows that account’s
        own posts, and searches public posts by keyword. It does not publish
        replies.
      </p>

      {error && ERRORS[error] ? <p className="ogr-error">{ERRORS[error]}</p> : null}

      {!config ? (
        <section className="ogr-panel">
          <h2>Configuration required</h2>
          <p>
            Set these server environment variables before connecting Threads:{' '}
            {missingConfigKeys().join(', ')}.
          </p>
        </section>
      ) : null}

      {config && !session ? (
        <section className="ogr-panel">
          <h2>Connect Threads</h2>
          <p>
            Sign in with the company Threads account and grant{' '}
            <code>threads_basic</code> and <code>threads_keyword_search</code>.
          </p>
          <div className="ogr-actions">
            <a className="ogr-button" href="/api/odd-growth/login">
              Connect Threads
            </a>
          </div>
        </section>
      ) : null}

      {config && session ? (
        <>
          <section className="ogr-panel">
            <h2>Connected account</h2>
            <p>
              Signed in as <strong>@{profileName}</strong>. This uses{' '}
              <code>threads_basic</code>.
            </p>
            {loadError ? <p className="ogr-error">{loadError}</p> : null}
            <form action="/api/odd-growth/logout" method="post">
              <button className="ogr-secondary" type="submit">
                Disconnect
              </button>
            </form>
          </section>

          <section className="ogr-panel" aria-labelledby="posts-heading">
            <h2 id="posts-heading">Your posts</h2>
            <p>
              These are posts published by the connected account. Open a post on
              Threads to compare it with the Threads app.
            </p>
            {posts.length === 0 && !loadError ? (
              <p>No posts were returned for this account.</p>
            ) : (
              <ul className="ogr-post-list">
                {posts.map((post) => (
                  <li key={post.id}>
                    <p className="ogr-meta">
                      @{post.username ?? profileName} ·{' '}
                      {post.timestamp ?? 'unknown time'}
                    </p>
                    <p>{post.text || '(no text)'}</p>
                    {post.permalink ? (
                      <a href={post.permalink} target="_blank" rel="noreferrer">
                        Open this post on Threads
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </section>

          <SearchPanel />
        </>
      ) : null}

      <p className="ogr-footer">
        Privacy policy, terms, and data deletion:{' '}
        <a href="/odd-growth/privacy">privacy</a>
        {' · '}
        <a href="/odd-growth/terms">terms</a>
        {' · '}
        <a href="/odd-growth/data-deletion">data deletion</a>
      </p>
    </main>
  );
}
