export type ThreadsProfile = {
  id: string;
  username: string;
  name?: string;
  threads_biography?: string;
};

export type ThreadsPost = {
  id: string;
  text?: string;
  username?: string;
  timestamp?: string;
  permalink?: string;
  media_type?: string;
};

type GraphError = {
  error?: {
    message?: string;
    code?: number;
  };
  error_message?: string;
};

export class ThreadsApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

function readUserId(raw: string): string | null {
  const match = raw.match(/"user_id"\s*:\s*"?(\d+)"?/);
  return match?.[1] ?? null;
}

async function readJson<T>(response: Response): Promise<T> {
  const raw = await response.text();
  let parsed: T & GraphError;
  try {
    parsed = JSON.parse(raw) as T & GraphError;
  } catch {
    throw new ThreadsApiError("Threads returned a response that was not JSON.", response.status);
  }

  if (!response.ok) {
    const message =
      parsed.error?.message ||
      parsed.error_message ||
      `Threads request failed with status ${response.status}.`;
    throw new ThreadsApiError(message, response.status);
  }

  return parsed;
}

export async function exchangeCode(options: {
  apiBase: string;
  appId: string;
  appSecret: string;
  redirectUri: string;
  code: string;
}): Promise<{ accessToken: string; userId: string }> {
  const body = new FormData();
  body.set("client_id", options.appId);
  body.set("client_secret", options.appSecret);
  body.set("grant_type", "authorization_code");
  body.set("redirect_uri", options.redirectUri);
  body.set("code", options.code.replace(/#_$/, ""));

  const response = await fetch("https://graph.threads.com/oauth/access_token", {
    method: "POST",
    body,
  });
  const raw = await response.text();
  let parsed: { access_token?: string } & GraphError;
  try {
    parsed = JSON.parse(raw) as { access_token?: string } & GraphError;
  } catch {
    throw new ThreadsApiError("Token exchange returned a response that was not JSON.", response.status);
  }

  if (!response.ok || !parsed.access_token) {
    throw new ThreadsApiError(
      parsed.error?.message || parsed.error_message || "Token exchange failed.",
      response.status,
    );
  }

  const userId = readUserId(raw);
  if (!userId) {
    throw new ThreadsApiError("Token exchange did not return a user id.", 502);
  }

  return { accessToken: parsed.access_token, userId };
}

export async function exchangeLongLivedToken(options: {
  appSecret: string;
  accessToken: string;
}): Promise<{ accessToken: string; expiresIn: number }> {
  const url = new URL("https://graph.threads.com/access_token");
  url.searchParams.set("grant_type", "th_exchange_token");
  url.searchParams.set("client_secret", options.appSecret);
  url.searchParams.set("access_token", options.accessToken);

  const response = await fetch(url);
  const parsed = await readJson<{ access_token?: string; expires_in?: number }>(response);
  if (!parsed.access_token) {
    throw new ThreadsApiError("Long-lived token exchange did not return a token.", 502);
  }

  return {
    accessToken: parsed.access_token,
    expiresIn: parsed.expires_in ?? 60 * 60,
  };
}

async function graphGet<T>(
  apiBase: string,
  path: string,
  params: Record<string, string>,
  accessToken: string,
): Promise<T> {
  const url = new URL(`${apiBase}${path}`);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  url.searchParams.set("access_token", accessToken);
  const response = await fetch(url, { cache: "no-store" });
  return readJson<T>(response);
}

export async function getProfile(apiBase: string, accessToken: string): Promise<ThreadsProfile> {
  return graphGet<ThreadsProfile>(
    apiBase,
    "/me",
    { fields: "id,username,name,threads_biography" },
    accessToken,
  );
}

export async function getOwnPosts(apiBase: string, accessToken: string): Promise<ThreadsPost[]> {
  const parsed = await graphGet<{ data?: ThreadsPost[] }>(
    apiBase,
    "/me/threads",
    {
      fields: "id,text,username,timestamp,permalink,media_type",
      limit: "10",
    },
    accessToken,
  );
  return parsed.data ?? [];
}

export async function searchPosts(
  apiBase: string,
  accessToken: string,
  query: string,
): Promise<ThreadsPost[]> {
  const parsed = await graphGet<{ data?: ThreadsPost[] }>(
    apiBase,
    "/keyword_search",
    {
      q: query,
      search_type: "RECENT",
      search_mode: "KEYWORD",
      fields: "id,text,username,timestamp,permalink,media_type",
      limit: "10",
    },
    accessToken,
  );
  return parsed.data ?? [];
}
