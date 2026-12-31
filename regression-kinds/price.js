// 10% off when the products cost $100 or more
const BUG = process.env.BUG || '';
function total(items) {
  const sum = items.reduce((s, i) => s + i.price * i.qty, 0);
  const off = sum >= 100 ? (BUG === '1' ? 0.01 : 0.1) : 0;
  return Math.round(sum * (1 - off) * 100) / 100;
}
module.exports = { total };
