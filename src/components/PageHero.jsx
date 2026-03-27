import { Link } from "react-router-dom";

export default function PageHero({ eyebrow, title, highlight, description, actions }) {
  return (
    <section className="border-b border-brand-200 bg-brand-50 py-14">
      <div className="mx-auto w-full max-w-site px-4">
        {eyebrow ? <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-brand-600">{eyebrow}</p> : null}
        <h1 className="font-display text-4xl font-bold text-brand-800 md:text-5xl">
          {title} {highlight ? <em className="font-normal italic text-brand-600">{highlight}</em> : null}
        </h1>
        {description ? <p className="mt-5 max-w-2xl text-sm leading-relaxed text-stone-600 md:text-base">{description}</p> : null}
        {actions?.length ? (
          <div className="mt-7 flex flex-wrap gap-3">
            {actions.map((action) => (
              <Link
                key={action.label}
                to={action.to}
                className={`rounded-md px-5 py-2.5 text-sm font-semibold ${action.variant === "secondary" ? "border border-brand-300 text-brand-700 hover:bg-brand-100" : "bg-brand-600 text-white hover:bg-brand-700"}`}
              >
                {action.label}
              </Link>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
