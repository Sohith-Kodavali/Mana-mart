import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import generated from "../../../.generated/admin-session.json";

const cookieName = "mana-admin-preview";
const packingCookieName = "mana-packing-preview";
const key = new TextEncoder().encode(
  process.env.ADMIN_SESSION_SECRET || generated.secret,
);
const options = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/admin",
  maxAge: 60 * 60 * 2,
};

export async function isAdminPreview() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      issuer: "mana-mart",
      audience: "admin-preview",
    });
    return payload.scope === "preview";
  } catch {
    return false;
  }
}

export async function requireAdminPreview() {
  if (!(await isAdminPreview())) redirect("/admin/login");
}

export async function startAdminPreview() {
  const token = await new SignJWT({ scope: "preview" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer("mana-mart")
    .setAudience("admin-preview")
    .setIssuedAt()
    .setExpirationTime("2h")
    .sign(key);
  (await cookies()).set(cookieName, token, options);
}

export async function endAdminPreview() {
  (await cookies()).set(cookieName, "", { ...options, maxAge: 0 });
}

export async function isPackingPreview() {
  const token = (await cookies()).get(packingCookieName)?.value;
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
      issuer: "mana-mart",
      audience: "packing-preview",
    });
    return payload.scope === "packing";
  } catch {
    return false;
  }
}

export async function requirePackingPreview() {
  if (!(await isPackingPreview())) redirect("/packing/login");
}

export async function startPackingPreview() {
  const token = await new SignJWT({ scope: "packing" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer("mana-mart")
    .setAudience("packing-preview")
    .setIssuedAt()
    .setExpirationTime("2h")
    .sign(key);
  (await cookies()).set(packingCookieName, token, { ...options, path: "/packing" });
}

export async function endPackingPreview() {
  (await cookies()).set(packingCookieName, "", { ...options, path: "/packing", maxAge: 0 });
}
