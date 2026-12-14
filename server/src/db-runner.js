// Starts the database for `npm run dev`.
// 1. If MONGO_URI already answers (local MongoDB, Docker, Atlas…), it is used as-is.
// 2. Otherwise a built-in MongoDB (mongodb-memory-server) is started on the same
//    host/port with data kept on disk in server/.mongo-data, so nothing extra must be installed.
import 'dotenv/config';
import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kalle_store';

const log = (...a) => console.log('[db]', ...a);

function reachable(host, port, ms = 1500) {
  return new Promise((resolve) => {
    const s = net.connect({ host, port });
    const done = (ok) => { s.destroy(); resolve(ok); };
    s.setTimeout(ms, () => done(false));
    s.once('connect', () => done(true));
    s.once('error', () => done(false));
  });
}

async function main() {
  if (uri.startsWith('mongodb+srv://')) {
    log('Using remote MongoDB (Atlas) from MONGO_URI — nothing to start.');
    return keepAlive();
  }
  const m = uri.match(/^mongodb:\/\/(?:[^@/]+@)?([^:/,]+)(?::(\d+))?/);
  const host = m ? m[1] : '127.0.0.1';
  const port = m && m[2] ? Number(m[2]) : 27017;

  if (await reachable(host, port)) {
    log(`MongoDB already running at ${host}:${port} — using it.`);
    return keepAlive();
  }
  if (!['127.0.0.1', 'localhost', '0.0.0.0'].includes(host)) {
    log(`Cannot reach ${host}:${port}. Check MONGO_URI in server/.env.`);
    return keepAlive();
  }

  log(`No MongoDB at ${host}:${port} — starting the built-in MongoDB (first run may download it once)…`);
  const { MongoMemoryServer } = await import('mongodb-memory-server');
  const dbPath = path.join(__dirname, '..', '.mongo-data');
  fs.mkdirSync(dbPath, { recursive: true });

  const mongod = await MongoMemoryServer.create({
    instance: { ip: '127.0.0.1', port, dbPath, storageEngine: 'wiredTiger' },
  });
  log(`Built-in MongoDB ready at ${mongod.getUri()} (data: server/.mongo-data)`);

  const stop = async () => {
    try { await mongod.stop({ doCleanup: false }); } catch { /* ignore */ }
    process.exit(0);
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
  keepAlive();
}

function keepAlive() {
  setInterval(() => {}, 1 << 30);
}

main().catch((err) => {
  console.error('[db] Failed to start database:', err.message);
  console.error('[db] Install MongoDB Community Server or set MONGO_URI to a MongoDB Atlas URI in server/.env');
  keepAlive();
});
