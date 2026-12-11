import React from 'react';
const columns = [
  { key: 'id', label: 'Order ID' }, { key: 'date', label: 'Date' },
  { key: 'category', label: 'Category' }, { key: 'status', label: 'Status' },
  { key: 'quantity', label: 'Quantity' }, { key: 'amount', label: 'Amount' }
];
const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
export default function TransactionTable({ rows, sort, onSort }) {
  return <div className="table-scroll" role="region" aria-label="Transaction records" tabIndex="0">
    <table className="transaction-table">
      <thead><tr>{columns.map(column => <th key={column.key} scope="col" aria-sort={sort.key === column.key ? (sort.direction === 'asc' ? 'ascending' : 'descending') : 'none'}>
        <button type="button" className="sort-button" onClick={() => onSort(column.key)}>{column.label}<span className="sort-indicator" aria-hidden="true">{sort.key === column.key ? (sort.direction === 'asc' ? '↑' : '↓') : '↕'}</span></button>
      </th>)}</tr></thead>
      <tbody>{rows.length ? rows.map(row => <tr key={row.id}>
        <td className="order-id">{row.id}</td><td>{row.date}</td><td>{row.category}</td>
        <td><span className={`status-badge status-${row.status.toLowerCase()}`}><span className="status-dot" />{row.status}</span></td>
        <td>{row.quantity}</td><td className="amount-cell">{money(row.amount)}</td>
      </tr>) : <tr><td className="empty-cell" colSpan="6"><span className="empty-icon">⌕</span><strong>No orders found</strong><span>Try changing your search or clearing the filters.</span></td></tr>}</tbody>
    </table>
  </div>;
}
