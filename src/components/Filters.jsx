import React from 'react';
export default function Filters({ search, category, status, onSearch, onCategory, onStatus, onClear }) {
  return <div className="filters" aria-label="Filter transactions">
    <label className="search-control"><span className="sr-only">Search order ID</span><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg><input value={search} onChange={e => onSearch(e.target.value)} placeholder="Search order ID…" /></label>
    <label className="select-control"><span className="sr-only">Filter by status</span><select value={status} onChange={e => onStatus(e.target.value)}><option value="All">Status: All</option><option value="Paid">Status: Paid</option><option value="Pending">Status: Pending</option><option value="Refunded">Status: Refunded</option></select></label>
    <label className="select-control"><span className="sr-only">Filter by category</span><select value={category} onChange={e => onCategory(e.target.value)}><option value="All">Category: All</option><option value="Electronics">Electronics</option><option value="Fashion">Fashion</option><option value="Home">Home</option><option value="Office">Office</option></select></label>
    <button className="button button-quiet clear-button" type="button" onClick={onClear} disabled={!search && category === 'All' && status === 'All'}>Clear filters <span aria-hidden="true">↺</span></button>
  </div>;
}
