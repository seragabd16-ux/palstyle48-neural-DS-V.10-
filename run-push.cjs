const { spawn } = require('child_process');

let dbUrl = process.env.DATABASE_URL;
let directUrl = process.env.DIRECT_URL;

function fixUrl(urlStr) {
  if (!urlStr) return urlStr;
  try {
    const url = new URL(urlStr);
    url.password = encodeURIComponent(decodeURIComponent(url.password));
    return url.toString();
  } catch(e) {
    return urlStr;
  }
}

const env = { 
  ...process.env, 
  DATABASE_URL: fixUrl(dbUrl), 
  DIRECT_URL: fixUrl(directUrl),
  // Supabase uses IPv4 for pooler but direct DB connection resolves to IPv6 on new projects if not using pooler.
  // Using connection pooling URL (port 6543) for both is sometimes better if we get IPv6 issues.
  // We'll leave it as is.
};

console.log('Running db push...');
const child = spawn('npx', ['prisma', 'db', 'push', '--accept-data-loss'], { env, shell: true });

child.stdout.on('data', (d) => process.stdout.write(d));
child.stderr.on('data', (d) => process.stderr.write(d));

child.on('close', (code) => {
  console.log(`Process exited with code ${code}`);
  process.exit(code);
});
