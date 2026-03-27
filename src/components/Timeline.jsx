export default function Timeline({ items }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.year} className="rounded-xl border border-brand-100 bg-white p-5">
          <p className="mb-2 inline-flex rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-600">{item.year}</p>
          <h3 className="font-display text-xl font-semibold text-brand-800">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
