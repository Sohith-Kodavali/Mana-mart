import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// Bundle a server-only signing key so serverless instances share sessions.
// It is generated on the host, never committed or sent to browser bundles.
const directory = new URL("../.generated/", import.meta.url);
const file = new URL("admin-session.json", directory);
mkdirSync(directory, { recursive: true });
if (!existsSync(file)) {
  writeFileSync(
    file,
    JSON.stringify({ secret: randomBytes(48).toString("base64url") }),
    { mode: 0o600 },
  );
}
