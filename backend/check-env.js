require('dotenv').config();
const u = process.env.DATABASE_URL || '';
console.log('set:', !!u);
console.log('length:', u.length);
console.log('starts:', u.slice(0, 13));
console.log('brackets:', /[\[\]]/.test(u));
console.log('quotes:', /["']/.test(u));
console.log('spaces:', /\s/.test(u));
console.log('@ count:', (u.match(/@/g) || []).length);