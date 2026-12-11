import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const rows = JSON.parse(fs.readFileSync(new URL('./public/data/transactions.json', import.meta.url), 'utf8'));
const filterRows = ({ search = '', category = 'All', status = 'All' } = {}) => {
  const query = search.trim().toLowerCase();
  return rows.filter(row =>
    (!query || row.id.toLowerCase().includes(query)) &&
    (category === 'All' || row.category === category) &&
    (status === 'All' || row.status === status)
  );
};
const getMetrics = data => {
  const paid = data.filter(row => row.status === 'Paid');
  const revenue = paid.reduce((sum, row) => sum + row.amount, 0);
  return {
    paidRevenue: revenue,
    totalOrders: data.length,
    averagePaidOrder: paid.length ? Math.round(revenue / paid.length) : 0,
    refundedOrders: data.filter(row => row.status === 'Refunded').length
  };
};

test('dataset has 240 unique orders', () => {
  assert.equal(rows.length, 240);
  assert.equal(new Set(rows.map(row => row.id)).size, 240);
});
test('unfiltered summary metrics match source JSON', () => {
  assert.deepEqual(getMetrics(rows), {
    paidRevenue: 611679, totalOrders: 240, averagePaidOrder: 3823, refundedOrders: 22
  });
});
test('search trims whitespace and ignores case', () => {
  assert.deepEqual(filterRows({ search: '  pr-1240  ' }).map(row => row.id), ['PR-1240']);
  assert.equal(filterRows({ search: 'not-a-real-order' }).length, 0);
});
test('category and status filters combine using AND', () => {
  const result = filterRows({ category: 'Electronics', status: 'Pending' });
  assert.ok(result.length > 0);
  assert.ok(result.every(row => row.category === 'Electronics' && row.status === 'Pending'));
});
test('default date-descending order starts with latest date', () => {
  const sorted = [...rows].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  assert.equal(sorted[0].date, '2026-11-30');
  assert.equal(sorted[0].id, 'PR-1240');
});
test('zero paid orders produce a zero average', () => {
  assert.equal(getMetrics(filterRows({ status: 'Refunded' })).averagePaidOrder, 0);
});
