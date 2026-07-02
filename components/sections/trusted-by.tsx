const logos = ['Growth Teams', 'Local Brands', 'Consultants', 'Agencies', 'Creators'];
export function TrustedBy() {
  return (
    <section className="border-b border-line bg-white py-10">
      <div className="container grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand">Built For</p>
          <h2 className="mt-3 font-heading text-2xl font-semibold text-ink">Ambitious businesses that need clearer growth systems.</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-5">
          {logos.map((logo) => (
            <span key={logo} className="grid min-h-20 place-items-center rounded-2xl border border-line bg-surface px-4 text-center text-sm font-semibold text-muted">
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
