import { spawnSync } from 'child_process';
const r = spawnSync('node', ['index.js'], { env: {} });
console.log(String(r.stderr));
process.exit(0);
