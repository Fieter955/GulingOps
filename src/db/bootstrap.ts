import path from "node:path";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db, pool } from "./index";
import { seedAll } from "./seed-runner";

async function bootstrapDatabase() {
  const migrationsFolder = path.join(process.cwd(), "drizzle");
  await migrate(db, { migrationsFolder });
  await seedAll();
  await pool.end();
  console.log("Migrasi dan seed database siap.");
}

bootstrapDatabase().catch(async (error) => {
  console.error("Bootstrap database gagal:", error);
  await pool.end();
  process.exit(1);
});
