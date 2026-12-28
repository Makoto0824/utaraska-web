type PageProps = {
  params: Promise<{ code: string }>;
};

export default async function OddGrowthDeletionStatusPage({ params }: PageProps) {
  const { code } = await params;

  return (
    <main className="ogr-shell">
      <p className="ogr-eyebrow">odd-growth</p>
      <h1>Data deletion request</h1>
      <p>
        Confirmation code: <strong>{code}</strong>
      </p>
      <p>
        This review console keeps the connected Threads session only in the
        browser cookie. Disconnecting the account clears that session. Search
        results are not stored in a database.
      </p>
      <p>
        For a written deletion request, use the instructions at{' '}
        <a href="/odd-growth/data-deletion">data deletion</a>.
      </p>
    </main>
  );
}
