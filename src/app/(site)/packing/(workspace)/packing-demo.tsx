"use client";

import { useState } from "react";
import { Check, PackageCheck, RotateCcw } from "lucide-react";

const orders = [
  { id: "DEMO-1004", items: "Groundnut oil · 2 × 1 L", bottles: 2 },
  { id: "DEMO-1003", items: "Sesame oil · 1 × 1 L", bottles: 1 },
];

export default function PackingDemo() {
  const [packed, setPacked] = useState<string[]>([]);
  return <><div className="admin-section-heading"><div><span className="admin-eyebrow">PRACTICE QUEUE</span><h2>Orders to pack</h2></div><button className="admin-reset" type="button" onClick={() => setPacked([])}><RotateCcw size={15} /> Reset demo</button></div>
    <div className="admin-packing-list">{orders.map(order => { const done = packed.includes(order.id); return <article className="admin-packing-card" key={order.id}><div className="admin-packing-icon"><PackageCheck size={24} /></div><div><span className="admin-eyebrow">{order.id} · SAMPLE</span><h2>{order.items}</h2><p>{order.bottles} {order.bottles === 1 ? "bottle" : "bottles"} · Check product and size before sealing</p></div><button type="button" disabled={done} onClick={() => setPacked(current => [...current, order.id])}>{done ? <><Check size={16} /> Packed</> : "Mark packed"}</button></article>; })}</div>
    <p className="admin-hint">This practice queue is local to this page. It does not update real orders or stock and resets when you reload.</p></>;
}
