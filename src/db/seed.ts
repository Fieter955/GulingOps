import { pool } from "./index";
import { seedAll } from "./seed-runner";

async function main() {
  await seedAll();
  await pool.end();
  console.log("Seed database Warung Babi Guling selesai.");
}

main().catch(async (error) => {
  console.error("Gagal menjalankan seed database:", error);
  await pool.end();
  process.exit(1);
});
