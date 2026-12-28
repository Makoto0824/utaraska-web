'use client';

import { FormEvent, useState } from 'react';
import type { ThreadsPost } from '@/lib/odd-growth/threads';

type SearchResponse = {
  query?: string;
  posts?: ThreadsPost[];
  note?: string;
  error?: string;
};

export function SearchPanel() {
  const [query, setQuery] = useState('figure');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResponse | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch('/api/odd-growth/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q: query }),
      });
      const data = (await response.json()) as SearchResponse;
      setResult(data);
    } catch {
      setResult({ error: 'Keyword search failed.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="ogr-panel" aria-labelledby="search-heading">
      <h2 id="search-heading">Keyword search</h2>
      <p>
        Search public Threads posts with a keyword. Open a result on Threads to
        compare the same post in the Threads app.
      </p>
      <form className="ogr-search-form" onSubmit={onSubmit}>
        <label htmlFor="keyword">Keyword</label>
        <div className="ogr-search-row">
          <input
            id="keyword"
            name="keyword"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>
      </form>
      {result?.error ? <p className="ogr-error">{result.error}</p> : null}
      {result?.note ? <p className="ogr-note">{result.note}</p> : null}
      {result?.posts ? (
        result.posts.length === 0 ? (
          <p>No posts were returned for “{result.query}”.</p>
        ) : (
          <ul className="ogr-post-list">
            {result.posts.map((post) => (
              <li key={post.id}>
                <p className="ogr-meta">
                  @{post.username ?? 'unknown'} · {post.timestamp ?? 'unknown time'}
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
        )
      ) : null}
    </section>
  );
}
