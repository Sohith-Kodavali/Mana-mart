"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import type { Product } from "../../../../../../lib/products";
import { usePersistedState } from "../../../../../../lib/use-persisted-state";

type Draft = { name: string; note: string; tag: string; published: boolean; prices: Record<string, string>; savedAt?: string };
const storageKey = "mana-mart-product-drafts-v1";
const emptyDrafts: Record<string, Draft> = {};

function original(product: Product): Draft {
  return { name: product.name, note: product.note, tag: product.tag, published: true,
    prices: Object.fromEntries(product.variants.map(variant => [String(variant.size * 1000), String(variant.price)])) };
}

export default function ProductEditor({ product }: { product: Product }) {
  const validate = useCallback((value: unknown): Record<string, Draft> => value && typeof value === "object" && !Array.isArray(value) ? value as Record<string, Draft> : emptyDrafts, []);
  const [saved, setSaved] = usePersistedState(storageKey, emptyDrafts, validate);
  const [changes, setChanges] = useState<Partial<Draft>>({});
  const stored = saved[product.id];
  const base = stored && typeof stored.name === "string" && stored.prices ? stored : original(product);
  const draft: Draft = { ...base, ...changes, prices: { ...base.prices, ...changes.prices } };
  const [message, setMessage] = useState("");
  const update = (key: "name" | "note" | "tag", value: string) => { setChanges(current => ({ ...current, [key]: value })); setMessage(""); };
  const updatePrice = (size: string, value: string) => { setChanges(current => ({ ...current, prices: { ...draft.prices, ...current.prices, [size]: value } })); setMessage(""); };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.name.trim() || draft.name.length > 120 || draft.note.length > 300 || draft.tag.length > 100 ||
      ["500", "1000", "2000"].some(size => !/^\d+(\.\d{1,2})?$/.test(draft.prices[size] || "") || Number(draft.prices[size]) <= 0 || Number(draft.prices[size]) > 100000)) {
      setMessage("Check the name and bottle prices. Prices must be positive rupee amounts."); return;
    }
    const saved = { ...draft, name: draft.name.trim(), note: draft.note.trim(), tag: draft.tag.trim(), savedAt: new Date().toISOString() };
    setSaved(current => ({ ...current, [product.id]: saved }));
    setChanges({});
    setMessage("Draft saved on this device. The public store has not changed.");
  };
  const reset = () => {
    setSaved(current => { const next = { ...current }; delete next[product.id]; return next; });
    setChanges({}); setMessage("Draft reset to the current public product.");
  };
  return <div className="admin-editor-grid"><form className="admin-panel admin-editor-form" onSubmit={save}>
    <div className="admin-panel-heading"><div><span className="admin-eyebrow">BASIC DETAILS</span><h2>Product information</h2></div><span className="admin-pill">Browser draft</span></div>
    <label>Product name<input value={draft.name} maxLength={120} onChange={e => update("name", e.target.value)} required /></label>
    <label>Short note<textarea value={draft.note} maxLength={300} rows={3} onChange={e => update("note", e.target.value)} /></label>
    <label>Product badge<input value={draft.tag} maxLength={100} onChange={e => update("tag", e.target.value)} /></label>
    <div className="admin-section-heading"><div><span className="admin-eyebrow">BOTTLE SIZES</span><h2>Prices</h2></div></div>
    <div className="admin-price-grid">{[500, 1000, 2000].map(size => <label key={size}>{size === 1000 ? "1 litre" : size === 2000 ? "2 litres" : "500 ml"}<span>₹ <input type="number" min="1" max="100000" step="0.01" value={draft.prices[size] || ""} onChange={e => updatePrice(String(size), e.target.value)} required /></span></label>)}</div>
    <label className="admin-check"><input type="checkbox" checked={draft.published} onChange={e => setChanges(current => ({ ...current, published: e.target.checked }))} /> Show this product on the storefront after publishing</label>
    {message && <p className="admin-form-message" role="status">{message}</p>}
    <div className="admin-form-actions"><button className="admin-button" type="submit"><Check size={16} /> Save draft</button><button className="admin-reset" type="button" onClick={reset}><RotateCcw size={15} /> Reset</button></div>
  </form><aside className="admin-panel admin-editor-side"><span className="admin-eyebrow">STORE PREVIEW</span><h2>{draft.name || "Product name"}</h2><p>{draft.note || "Your short note appears here."}</p><strong>₹{Number(draft.prices[1000] || 0).toLocaleString("en-IN")} <small>/ 1 litre</small></strong><span className="admin-status">{draft.published ? "Visible after publishing" : "Hidden after publishing"}</span><hr /><span className="admin-eyebrow">PHOTO & DESCRIPTION</span><p>Photos, detailed descriptions and allergen notes are managed in the content editor.</p><Link className="admin-text-link" href="/admin/content">Open website content →</Link>{draft.savedAt && <small className="admin-saved-at">Draft saved {new Date(draft.savedAt).toLocaleString("en-IN")}</small>}</aside></div>;
}
