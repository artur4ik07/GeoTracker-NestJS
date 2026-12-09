'use strict';
const fs = require('node:fs');
const path = require('node:path');
const selfsigned = require('selfsigned');

async function main() {
  const hosts = process.argv.slice(2);
  if (hosts.length === 0) hosts.push('localhost', '127.0.0.1');

  const altNames = hosts.map((h) =>
    /^[0-9.]+$/.test(h) || h.includes(':') ? { type: 7, ip: h } : { type: 2, value: h },
  );
  const notBeforeDate = new Date();
  const notAfterDate = new Date(notBeforeDate.getTime() + 825 * 24 * 3600 * 1000);

  const pems = await selfsigned.generate([{ name: 'commonName', value: hosts[0] }], {
    keySize: 2048,
    algorithm: 'sha256',
    notBeforeDate,
    notAfterDate,
    extensions: [
      { name: 'basicConstraints', cA: false },
      { name: 'subjectAltName', altNames },
    ],
  });

  const dir = path.resolve(__dirname, '..', 'certs');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'key.pem'), pems.private);
  fs.writeFileSync(path.join(dir, 'cert.pem'), pems.cert);
  console.log('Certificate written to ' + dir + ' for: ' + hosts.join(', '));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});