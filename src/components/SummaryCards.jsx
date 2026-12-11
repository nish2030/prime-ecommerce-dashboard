import React from 'react';
const cards = [
  { key: 'paidRevenue', label: 'Paid revenue', helper: 'View paid transactions', filter: 'Paid', icon: '₹', format: 'money' },
  { key: 'totalOrders', label: 'Total orders', helper: 'View all transactions', filter: 'All', icon: '▤', format: 'number' },
  { key: 'averagePaidOrder', label: 'Average paid order', helper: 'View paid transactions', filter: 'Paid', icon: '↗', format: 'money' },
  { key: 'refundedOrders', label: 'Refunded orders', helper: 'View refunded transactions', filter: 'Refunded', icon: '↶', format: 'number' }
];
export default function SummaryCards({ metrics, money, activeStatus, onCardClick }) {
  return <section className="summary-grid" aria-label="Sales summary">
    {cards.map(card => {
      const active = card.filter !== 'All' && activeStatus === card.filter;
      const value = card.format === 'money' ? money(metrics[card.key]) : metrics[card.key].toLocaleString('en-IN');
      return <button key={card.key} type="button" className={`metric-card${active ? ' is-active' : ''}`} onClick={() => onCardClick(card.filter)} aria-pressed={active} aria-label={`${card.label}: ${value}. ${active ? 'Active filter' : 'Filter transactions'}`}>
        <span className="metric-topline"><span>{card.label}</span><span className="metric-icon" aria-hidden="true">{card.icon}</span></span>
        <strong className="metric-value">{value}</strong>
        <span className="metric-helper">{active ? 'Filtering this status' : card.helper} <span aria-hidden="true">↗</span></span>
      </button>;
    })}
  </section>;
}
