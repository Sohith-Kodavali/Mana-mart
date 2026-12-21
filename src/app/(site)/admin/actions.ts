"use server";

import { timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { startAdminPreview, endAdminPreview } from "../../../lib/admin/session";

export async function login(formData: FormData) {
  const supplied = Buffer.from(String(formData.get("password") || ""));
  const expected = Buffer.from(process.env.ADMIN_PREVIEW_PASSWORD || "2026");
  if (
    supplied.length !== expected.length ||
    !timingSafeEqual(supplied, expected)
  ) {
    redirect("/admin/login?error=invalid");
  }
  await startAdminPreview();
  redirect("/admin");
}

export async function logout() {
  await endAdminPreview();
  redirect("/admin/login");
}
