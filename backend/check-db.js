const { pool } = require('./db');
pool.query('select 1')
  .then(() => { console.log('db ok'); process.exit(); })
  .catch((e) => { console.log('db error:', e.message); process.exit(); });