export default function FeatureGrid({ items, columns = "md:grid-cols-2 lg:grid-cols-3" }) {
  return (
    <div className={`grid grid-cols-1 gap-5 ${columns}`}>
      {items.map((item) => (
        <article key={item.title} className="rounded-xl border border-brand-100 bg-white p-6">
          {item.icon ? (
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
              <i className={`${item.icon} text-lg`} />
            </div>
          ) : null}
          <h3 className="font-display text-xl font-semibold text-brand-800">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
          {item.meta ? <p className="mt-3 text-xs font-semibold text-brand-600">{item.meta}</p> : null}
        </article>
      ))}
    </div>
  );
}
