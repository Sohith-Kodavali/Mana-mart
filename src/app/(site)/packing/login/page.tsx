import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Leaf, LockKeyhole } from "lucide-react";
import { isPackingPreview } from "../../../../lib/admin/session";
import { packingLogin } from "../actions";
import SubmitButton from "../../admin/submit-button";

export default async function PackingLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isPackingPreview()) redirect("/packing");
  const { error } = await searchParams;
  return <main className="admin-login"><Link className="admin-brand" href="/"><Leaf size={26} /> MANA MART</Link>
    <div className="admin-login-card"><div className="admin-lock"><LockKeyhole size={24} /></div><span className="admin-eyebrow">PACKING TEAM</span><h1>Packing workspace.</h1><p>Sign in to see the packing queue and stock view.</p>
      <form action={packingLogin}><label htmlFor="packing-password">Packing password</label><input id="packing-password" name="password" type="password" autoComplete="current-password" required maxLength={128} />{error && <p className="admin-error" role="alert">Incorrect password. Please try again.</p>}<SubmitButton /></form>
      <small>Separate packing preview · no admin access</small></div>
    <Link className="admin-back" href="/">Back to the store <ArrowRight size={16} /></Link></main>;
}
