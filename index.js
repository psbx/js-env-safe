#!/usr/bin/env node
import fs from 'fs';
const schemaPath = process.argv[2] || 'env.example.json';
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
let ok = true;
for (const [key, required] of Object.entries(schema)) {
  if (required && !process.env[key]) {
    console.error(`Missing required env: ${key}`);
    ok = false;
  }
}
if (!ok) process.exit(1);
console.log("All required env vars present.");
