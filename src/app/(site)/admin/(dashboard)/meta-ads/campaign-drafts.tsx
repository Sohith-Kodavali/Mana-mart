"use client";

import { useCallback, useState } from "react";
import { Megaphone, Plus, Trash2 } from "lucide-react";
import { usePersistedState } from "../../../../../lib/use-persisted-state";

type Campaign = { id: string; name: string; goal: "Sales" | "Traffic"; dailyBudget: string; region: string; destination: string; createdAt: string };
const key = "mana-mart-meta-drafts-v1";
const emptyDrafts: Campaign[] = [];

export default function CampaignDrafts() {
  const validate = useCallback((value: unknown): Campaign[] => Array.isArray(value) ? value.filter(item => item && typeof item.id === "string" && typeof item.name === "string") : emptyDrafts, []);
  const [drafts, setDrafts] = usePersistedState(key, emptyDrafts, validate);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState<Campaign["goal"]>("Sales");
  const [dailyBudget, setDailyBudget] = useState("");
  const [region, setRegion] = useState("Andhra Pradesh & Telangana");
  const [destination, setDestination] = useState("Store homepage");
  const [message, setMessage] = useState("");
  const persist = (next: Campaign[]) => { setDrafts(next); return true; };
  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 3 || !/^\d+(\.\d{1,2})?$/.test(dailyBudget) || Number(dailyBudget) < 100) { setMessage("Enter a campaign name and a daily budget of at least ₹100."); return; }
    const campaign: Campaign = { id: crypto.randomUUID(), name: name.trim(), goal, dailyBudget, region, destination, createdAt: new Date().toISOString() };
    if (persist([campaign, ...drafts])) { setName(""); setDailyBudget(""); setMessage("Campaign draft saved on this device. No ad was launched."); }
  };
  return <><div className="admin-detail-grid"><form className="admin-panel admin-editor-form" onSubmit={save}><div className="admin-panel-heading"><div><span className="admin-eyebrow">CAMPAIGN BUILDER</span><h2>New draft</h2></div><Megaphone size={22} /></div>
    <label>Campaign name<input value={name} onChange={event => setName(event.target.value)} required maxLength={100} placeholder="Example: First bottle launch" /></label>
    <label>Goal<select value={goal} onChange={event => setGoal(event.target.value as Campaign["goal"])}><option>Sales</option><option>Traffic</option></select></label>
    <label>Daily budget (₹)<input type="number" min="100" step="0.01" value={dailyBudget} onChange={event => setDailyBudget(event.target.value)} required placeholder="500" /></label>
    <label>Target region<select value={region} onChange={event => setRegion(event.target.value)}><option>Andhra Pradesh & Telangana</option><option>Andhra Pradesh</option><option>Telangana</option><option>All India</option></select></label>
    <label>Landing page<select value={destination} onChange={event => setDestination(event.target.value)}><option>Store homepage</option><option>All products</option><option>Monthly plan</option></select></label>
    {message && <p className="admin-form-message" role="status">{message}</p>}<button className="admin-button" type="submit"><Plus size={16} /> Save campaign draft</button>
  </form><section className="admin-panel"><span className="admin-eyebrow">LIVE INTEGRATION</span><h2>Run ads from here later</h2><p className="admin-muted-copy">When the Meta connection is set up, this workspace can show campaign status, budget, spend, clicks and purchases. Publishing will require a final review of the ad and budget.</p><p className="admin-hint">For now, use Meta Ads Manager to run real ads. This page only prepares the website workflow.</p><a className="admin-text-link" href="https://business.facebook.com/adsmanager" target="_blank" rel="noopener noreferrer">Open Meta Ads Manager ↗</a></section></div>
  <section className="admin-panel"><div className="admin-panel-heading"><div><span className="admin-eyebrow">LOCAL DRAFTS</span><h2>Campaign ideas</h2></div><span className="admin-pill">{drafts.length} drafts</span></div>{drafts.length ? <div className="admin-table-wrap"><table><thead><tr><th>Campaign</th><th>Goal</th><th>Region</th><th>Daily budget</th><th>Destination</th><th></th></tr></thead><tbody>{drafts.map(draft => <tr key={draft.id}><td><strong>{draft.name}</strong></td><td>{draft.goal}</td><td>{draft.region}</td><td>₹{Number(draft.dailyBudget).toLocaleString("en-IN")}</td><td>{draft.destination}</td><td><button className="admin-reset" type="button" aria-label={`Delete ${draft.name}`} onClick={() => persist(drafts.filter(item => item.id !== draft.id))}><Trash2 size={16} /></button></td></tr>)}</tbody></table></div> : <div className="admin-empty"><span className="admin-empty-icon"><Megaphone size={26} /></span><h2>No drafts yet</h2><p>Save a campaign idea to see it here. It stays on this browser.</p></div>}</section></>;
}
