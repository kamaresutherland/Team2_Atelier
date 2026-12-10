require('dotenv').config();
const u = process.env.DATABASE_URL || '';

try {
  const x = new URL(u);
  console.log('PARSED OK');
  console.log('protocol:', x.protocol);
  console.log('user:', x.username);
  console.log('host:', x.hostname);
  console.log('port:', x.port);
  console.log('database:', x.pathname);
  console.log('password length:', x.password.length);
} catch (e) {
  console.log('INVALID:', e.message);
  // Show which special characters the password area contains (never the password itself)
  const afterScheme = u.replace(/^[a-z]+:\/\//, '');
  const beforeHost = afterScheme.slice(0, afterScheme.lastIndexOf('@'));
  const pw = beforeHost.slice(beforeHost.indexOf(':') + 1);
  console.log('password length:', pw.length);
  console.log('special characters found:', (pw.match(/[^A-Za-z0-9]/g) || []).join(' ') || 'none');
}