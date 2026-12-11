import React from 'react';
export default function Header() {
  return <header className="topbar"><div className="topbar-inner"><a className="brand" href="#top" aria-label="Prime Sales Console home"><img src={`${import.meta.env.BASE_URL}prime-mark.svg`} alt="" /><span><strong>PRIME</strong><small>/ Sales console</small></span></a><div className="topbar-meta"><span className="status-indicator" /> Operations workspace</div></div></header>;
}
