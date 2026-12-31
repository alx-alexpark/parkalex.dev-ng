// Encrypts an email address for the proof of work gate on /contact.
// Usage: node scripts/lock-email.mjs you@example.com
//
// The key is derived from a small secret number that is thrown away, so the
// browser has to try every number until one decrypts. More iterations or a
// bigger search space means more work per visitor.
import { randomBytes, randomInt, webcrypto } from "node:crypto";
import { writeFileSync } from "node:fs";

const ITERATIONS = 200_000;
const SPACE = 256;

const email = process.argv[2];
if (!email?.includes("@")) {
  console.error("Usage: node scripts/lock-email.mjs you@example.com");
  process.exit(1);
}

const salt = randomBytes(16);
const iv = randomBytes(12);
// Upper half only, so it never unlocks almost instantly
const secret = randomInt(SPACE / 2, SPACE);

const material = await webcrypto.subtle.importKey(
  "raw",
  new TextEncoder().encode(String(secret)),
  "PBKDF2",
  false,
  ["deriveKey"]
);
const key = await webcrypto.subtle.deriveKey(
  { name: "PBKDF2", hash: "SHA-256", salt, iterations: ITERATIONS },
  material,
  { name: "AES-GCM", length: 256 },
  false,
  ["encrypt"]
);
const data = await webcrypto.subtle.encrypt(
  { name: "AES-GCM", iv },
  key,
  new TextEncoder().encode(email)
);

const locked = {
  iterations: ITERATIONS,
  space: SPACE,
  salt: salt.toString("base64"),
  iv: iv.toString("base64"),
  data: Buffer.from(data).toString("base64"),
};
writeFileSync(
  new URL("../src/data/lockedEmail.json", import.meta.url),
  JSON.stringify(locked, null, 2) + "\n"
);
console.log("Wrote src/data/lockedEmail.json");
