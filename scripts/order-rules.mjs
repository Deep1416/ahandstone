/** Creates ORDER_SECRET if it is missing, then writes .firebase/firestore.rules for this shop. Prints no secrets. */
import { createHash, randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const file = ".env.local";
let env = readFileSync(file, "utf8");
const read = (key) => env.match(new RegExp(`^${key}=(.*)$`, "m"))?.[1].trim().replace(/^["']|["']$/g, "") ?? "";

const owner = read("OWNER_EMAIL").toLowerCase();
if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+$/.test(owner)) {
  console.error("Set OWNER_EMAIL in .env.local first.");
  process.exit(1);
}
let secret = read("ORDER_SECRET");
if (!secret) {
  secret = randomBytes(32).toString("hex");
  env = /^ORDER_SECRET=/m.test(env) ? env.replace(/^ORDER_SECRET=.*$/m, `ORDER_SECRET=${secret}`) : `${env.trimEnd()}\nORDER_SECRET=${secret}\n`;
  writeFileSync(file, env, { mode: 0o600 });
  console.log("Created ORDER_SECRET in .env.local.");
}
const rules = readFileSync("firestore.rules.template", "utf8")
  .replace("__OWNER_EMAIL__", owner)
  .replace("__ORDER_KEY_HASH__", createHash("sha256").update(secret).digest("hex"));
mkdirSync(".firebase", { recursive: true });
writeFileSync(".firebase/firestore.rules", rules);
console.log("Wrote .firebase/firestore.rules");
