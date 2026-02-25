import { storage } from "./storage";

async function main() {
  const fromEnv = process.env.ADMIN_PASSWORD;
  const password = fromEnv && fromEnv.length >= 8 ? fromEnv : "Admin#2026_Strong!";
  await storage.setAdminPassword(password);
  console.log(`Admin password set`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
}).then(() => process.exit(0));
