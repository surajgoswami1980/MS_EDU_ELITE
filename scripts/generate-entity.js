const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

// const table = process.argv[2]; // table name passed in command
const table = 'application_details'; // table name passed in command
if (!table) {
  console.error("❌ Please provide a table name: npm run make:entity <table>");
  process.exit(1);
}

// Always generate inside a temporary folder
const tempOutDir = `./src/modules/auth/entities/.tmp_${table}`;
const finalOutDir = `./src/modules/auth/entities`;
const finalFile = path.join(finalOutDir, `${table}.entity.ts`);

const args = [
  "typeorm-model-generator",
  "-h", process.env.DB_HOST,
  "-p", process.env.DB_PORT,
  "-d", process.env.DB_DATABASE,
  "-u", process.env.DB_USERNAME,
  "-x", process.env.DB_PASSWORD,
  "-e", process.env.DB_TYPE,
  "-o", tempOutDir,
  "--tables", table,
  "--noConfig",
];

console.log(`🚀 Generating entity for table: ${table}`);
execSync(`npx ${args.join(" ")}`, { stdio: "inherit" });

// Generated entity is always inside /entities subfolder
const generatedDir = path.join(tempOutDir, "entities");
if (!fs.existsSync(generatedDir)) {
  console.error("❌ No entity generated, please check table name.");
  process.exit(1);
}

const files = fs.readdirSync(generatedDir).filter((f) => f.endsWith(".ts"));
if (files.length === 0) {
  console.error("❌ No entity file found in generated folder.");
  process.exit(1);
}

const generatedFile = path.join(generatedDir, files[0]);

// Ensure destination folder exists
if (!fs.existsSync(finalOutDir)) {
  fs.mkdirSync(finalOutDir, { recursive: true });
}

// Move + rename
fs.renameSync(generatedFile, finalFile);

// Cleanup temp folder
fs.rmSync(tempOutDir, { recursive: true, force: true });

console.log(`✅ Entity created at: ${finalFile}`);
