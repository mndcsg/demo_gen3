import { useState } from "react";

export default function FaqList({ items }) {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = activeIndex === index;
        return (
          <article key={item.question} className="overflow-hidden rounded-xl border border-brand-100 bg-white">
            <button
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              onClick={() => setActiveIndex(open ? -1 : index)}
              type="button"
            >
              <span className="text-sm font-semibold text-brand-800">{item.question}</span>
              <i className={`ri-${open ? "subtract" : "add"}-line text-brand-500`} />
            </button>
            {open ? <p className="border-t border-brand-100 px-5 py-4 text-sm leading-relaxed text-stone-600">{item.answer}</p> : null}
          </article>
        );
      })}
    </div>
  );
}
