import Link from "next/link";
import { redirect } from "next/navigation";
import { Leaf, LockKeyhole, ArrowRight } from "lucide-react";
import { isAdminPreview } from "../../../../lib/admin/session";
import { login } from "../actions";
import SubmitButton from "../submit-button";

export default async function AdminLogin({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (await isAdminPreview()) redirect("/admin");
  const { error } = await searchParams;
  return (
    <main className="admin-login">
      <Link className="admin-brand" href="/">
        <Leaf size={26} /> MANA MART
      </Link>
      <div className="admin-login-card">
        <div className="admin-lock">
          <LockKeyhole size={24} />
        </div>
        <span className="admin-eyebrow">YOUR STORE, AT A GLANCE</span>
        <h1>Welcome back.</h1>
        <p>Sign in to explore your admin dashboard.</p>
        <form action={login}>
          <label htmlFor="admin-password">Admin password</label>
          <input
            id="admin-password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            maxLength={128}
          />
          {error && (
            <p className="admin-error" role="alert">
              Incorrect password. Please try again.
            </p>
          )}
          <SubmitButton />
        </form>
        <small>Dashboard preview · sample analytics</small>
      </div>
      <Link className="admin-back" href="/">
        Back to the store <ArrowRight size={16} />
      </Link>
    </main>
  );
}
