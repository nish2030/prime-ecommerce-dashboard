import React, { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import SummaryCards from './components/SummaryCards.jsx';
import Filters from './components/Filters.jsx';
import TransactionTable from './components/TransactionTable.jsx';
import './dashboard.css';

const PAGE_SIZE = 10;
const money = value => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0
}).format(value);

export default function App() {
  const [rows, setRows] = useState(null);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState({ key: 'date', direction: 'desc' });
  const [page, setPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${import.meta.env.BASE_URL}data/transactions.json`, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`Unable to load transactions (${response.status}).`);
        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data)) throw new Error('Transaction data has an invalid format.');
        setRows(data);
      })
      .catch(err => { if (err.name !== 'AbortError') setError(err.message || 'Unable to load data.'); });
    return () => controller.abort();
  }, []);

  const filteredRows = useMemo(() => {
    if (!rows) return [];
    const query = search.trim().toLowerCase();
    return rows.filter(row =>
      (!query || row.id.toLowerCase().includes(query)) &&
      (category === 'All' || row.category === category) &&
      (status === 'All' || row.status === status)
    );
  }, [rows, search, category, status]);

  const metrics = useMemo(() => {
    const paidRows = filteredRows.filter(row => row.status === 'Paid');
    const paidRevenue = paidRows.reduce((sum, row) => sum + row.amount, 0);
    return {
      paidRevenue,
      totalOrders: filteredRows.length,
      averagePaidOrder: paidRows.length ? Math.round(paidRevenue / paidRows.length) : 0,
      refundedOrders: filteredRows.filter(row => row.status === 'Refunded').length
    };
  }, [filteredRows]);

  const sortedRows = useMemo(() => {
    const copy = [...filteredRows];
    copy.sort((a, b) => {
      let comparison;
      if (sort.key === 'quantity' || sort.key === 'amount') comparison = a[sort.key] - b[sort.key];
      else comparison = String(a[sort.key]).localeCompare(String(b[sort.key]), undefined, { numeric: true });
      if (comparison === 0) comparison = a.id.localeCompare(b.id, undefined, { numeric: true });
      return sort.direction === 'asc' ? comparison : -comparison;
    });
    return copy;
  }, [filteredRows, sort]);

  const pageCount = Math.max(1, Math.ceil(sortedRows.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const pageRows = sortedRows.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const resetPage = updater => value => { updater(value); setPage(1); };
  const clearFilters = () => { setSearch(''); setCategory('All'); setStatus('All'); setPage(1); };
  const handleSort = key => {
    setSort(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
    setPage(1);
  };
  const handleCardClick = cardStatus => {
    setStatus(current => cardStatus === 'All' ? 'All' : (current === cardStatus ? 'All' : cardStatus));
    setPage(1);
  };

  if (error) return <main className="app-shell"><Header /><section className="state-panel error" role="alert"><h1>We couldn’t load the sales data</h1><p>{error}</p><button className="button" onClick={() => window.location.reload()}>Try again</button></section></main>;

  return (
    <div className="app-shell">
      <Header />
      <main className="main-content">
        <div className="page-heading">
          <div><p className="eyebrow">PRIME / SALES OPERATIONS</p><h1>Sales overview</h1><p className="subheading">November 2026 <span aria-hidden="true">•</span> Transaction activity</p></div>
          <div className="updated-pill"><span className="live-dot" /> Live dataset</div>
        </div>

        {rows === null ? (
          <section className="state-panel" aria-live="polite"><span className="spinner" /><p>Loading transaction activity…</p></section>
        ) : (
          <>
            <SummaryCards metrics={metrics} money={money} activeStatus={status} onCardClick={handleCardClick} />
            <section className="table-panel" aria-labelledby="transactions-title">
              <div className="panel-heading"><div><p className="eyebrow">ORDERS & PAYMENTS</p><h2 id="transactions-title">Transaction log</h2></div><span className="record-count">{filteredRows.length} {filteredRows.length === 1 ? 'order' : 'orders'}</span></div>
              <Filters search={search} category={category} status={status} onSearch={resetPage(setSearch)} onCategory={resetPage(setCategory)} onStatus={resetPage(setStatus)} onClear={clearFilters} />
              <TransactionTable rows={pageRows} sort={sort} onSort={handleSort} />
              <div className="table-footer">
                <p className="results-note">{sortedRows.length ? `Showing ${(safePage - 1) * PAGE_SIZE + 1}–${Math.min(safePage * PAGE_SIZE, sortedRows.length)} of ${sortedRows.length} orders` : 'No transactions match your filters'} <span>•</span> Page {safePage} of {pageCount}</p>
                <div className="pagination"><button className="button button-quiet" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={safePage === 1}>← Previous</button><button className="button button-primary" onClick={() => setPage(p => Math.min(pageCount, p + 1))} disabled={safePage === pageCount}>Next →</button></div>
              </div>
            </section>
            <footer className="page-footer"><span>Prime Sales Console</span><span>Internal operations dashboard <b>•</b> INR</span></footer>
          </>
        )}
      </main>
    </div>
  );
}
