// Creates server/.env from server/.env.example on first install (cross-platform, no shell commands).
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const example = path.join(__dirname, '..', 'server', '.env.example');
const target = path.join(__dirname, '..', 'server', '.env');

if (!fs.existsSync(target) && fs.existsSync(example)) {
  const secret = crypto.randomBytes(32).toString('hex');
  const text = fs.readFileSync(example, 'utf8').replace('change-me-to-a-long-random-string', secret);
  fs.writeFileSync(target, text);
  console.log('[setup] Created server/.env with a fresh JWT secret');
}
