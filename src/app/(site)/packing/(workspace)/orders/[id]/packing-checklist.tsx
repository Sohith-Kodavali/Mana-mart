"use client";

import { useState } from "react";

const checks = ["Correct oil and bottle size", "Bottle count matches order", "Caps and seals checked", "Protective packing added", "Shipping label ready"];

export default function PackingChecklist() {
  const [done, setDone] = useState<string[]>([]);
  return <section className="admin-panel"><span className="admin-eyebrow">BEFORE DISPATCH</span><h2>Packing checklist</h2><div className="admin-checklist">{checks.map(check => <label key={check}><input type="checkbox" checked={done.includes(check)} onChange={event => setDone(current => event.target.checked ? [...current, check] : current.filter(item => item !== check))} />{check}</label>)}</div><p className="admin-hint">Practice checklist only. It resets on reload and does not update an order.</p></section>;
}
