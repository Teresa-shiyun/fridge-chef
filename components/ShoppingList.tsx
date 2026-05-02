"use client";

import type { ShoppingListItem } from "@/lib/types";
import { PRICES } from "@/lib/prices";

type Props = {
  items: ShoppingListItem[];
  total: number;
};

export default function ShoppingList({ items, total }: Props) {
  if (items.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        Nothing to buy — you've already got everything for this plan.
      </p>
    );
  }

  const grouped = items.reduce<Record<string, ShoppingListItem[]>>((acc, item) => {
    const cat = PRICES[item.id]?.category ?? "pantry";
    (acc[cat] = acc[cat] ?? []).push(item);
    return acc;
  }, {});

  function copyToClipboard() {
    const text = items
      .map((i) => `- ${i.label} × ${i.qty}  £${i.cost.toFixed(2)}`)
      .join("\n");
    navigator.clipboard?.writeText(`Shopping list (£${total.toFixed(2)})\n\n${text}`);
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">Estimated total</p>
          <p className="text-2xl font-semibold text-slate-900">£{total.toFixed(2)}</p>
        </div>
        <button
          type="button"
          onClick={copyToClipboard}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
        >
          Copy list
        </button>
      </div>

      <div className="space-y-4">
        {Object.entries(grouped).map(([cat, list]) => (
          <div key={cat}>
            <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
              {cat}
            </h4>
            <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white">
              {list.map((item) => (
                <li key={item.id} className="flex items-center justify-between px-3 py-2 text-sm">
                  <span className="text-slate-800">
                    {item.label}
                    <span className="text-slate-400"> × {item.qty}</span>
                  </span>
                  <span className="font-medium text-slate-700">£{item.cost.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Prices are approximate UK supermarket averages — actual costs vary.
      </p>
    </div>
  );
}
