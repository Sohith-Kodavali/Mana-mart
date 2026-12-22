"use server";

import { timingSafeEqual } from "node:crypto";
import { redirect } from "next/navigation";
import { endPackingPreview, startPackingPreview } from "../../../lib/admin/session";

export async function packingLogin(formData: FormData) {
  const supplied = Buffer.from(String(formData.get("password") || ""));
  const expected = Buffer.from(process.env.PACKING_PREVIEW_PASSWORD || "pack2026");
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    redirect("/packing/login?error=invalid");
  }
  await startPackingPreview();
  redirect("/packing");
}

export async function packingLogout() {
  await endPackingPreview();
  redirect("/packing/login");
}
