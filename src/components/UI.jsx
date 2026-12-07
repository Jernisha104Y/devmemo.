import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bug, Circle, Clock3, Flame, Layers3, Plus, Search, ShieldAlert } from 'lucide-react';
import { dateLabel } from '../utils/helpers';

export function Badge({ children, tone }) { const value = tone || String(children || '').toLowerCase().replaceAll(' ', '-'); return <span className={`badge ${value}`}>{children}</span>; }
export function StatCard({ label, value, icon: Icon, accent = '' }) { return <div className={`stat-card ${accent}`}><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={17}/></span></div><strong>{value}</strong></div>; }
export function Empty({ title = 'Nothing here yet', text, action, to }) { return <div className="empty"><span className="empty-icon"><Bug size={22}/></span><h3>{title}</h3><p>{text}</p>{action && <Link className="button primary" to={to || '/new'}><Plus size={16}/>{action}</Link>}</div>; }
export function BugCard({ bug }) { return <Link to={`/bugs/${bug.id}`} className="bug-card"><div className="bug-card-main"><div className="bug-card-title"><h3>{bug.title}</h3>{bug.isRecurring && <span className="recurring"><Flame size={13}/> Recurring</span>}</div><p className="bug-project"><Layers3 size={14}/>{bug.project || 'Untitled project'}<span>·</span>{dateLabel(bug.dateEncountered)}</p><div className="tags">{bug.technologies.map(t => <span className="tag" key={t}>{t}</span>)}</div></div><div className="bug-card-meta"><Badge>{bug.status}</Badge><Badge>{bug.severity}</Badge><span className="category-label">{bug.category}</span><ArrowUpRight size={16} className="card-arrow"/></div></Link> }
export function ProgressBar({ label, value, total, color = 'purple' }) { const pct = total ? Math.max(value ? 5 : 0, value / total * 100) : 0; return <div className="progress-row"><div className="progress-label"><span>{label}</span><strong>{value}</strong></div><div className="progress-track"><span className={color} style={{ width: `${pct}%` }}/></div></div>; }
export function FilterBar({ records, filters, setFilters }) {
  const techs = [...new Set(records.flatMap(r => r.technologies || []))].sort();
  return <div className="filter-bar"><label className="search-field"><Search size={16}/><input value={filters.q} placeholder="Search title, project, error…" onChange={e => setFilters(f => ({ ...f, q: e.target.value }))}/>{filters.q && <button className="clear-search" onClick={() => setFilters(f => ({...f, q: ''}))}>×</button>}</label>
    <select value={filters.technology} onChange={e => setFilters(f => ({...f, technology:e.target.value}))}><option value="">All technologies</option>{techs.map(t=><option key={t}>{t}</option>)}</select>
    <select value={filters.category} onChange={e => setFilters(f => ({...f, category:e.target.value}))}><option value="">All categories</option>{['Frontend','Backend','Database','API','Authentication','Deployment','Configuration','Other'].map(v=><option key={v}>{v}</option>)}</select>
    <select value={filters.status} onChange={e => setFilters(f => ({...f, status:e.target.value}))}><option value="">All statuses</option>{['Open','Investigating','Resolved'].map(v=><option key={v}>{v}</option>)}</select>
    <select value={filters.severity} onChange={e => setFilters(f => ({...f, severity:e.target.value}))}><option value="">All severity</option>{['Low','Medium','High','Critical'].map(v=><option key={v}>{v}</option>)}</select>
    <select value={filters.sort} onChange={e => setFilters(f => ({...f, sort:e.target.value}))}><option value="newest">Newest first</option><option value="oldest">Oldest first</option></select>
  </div>;
}
export const iconForNav = { Dashboard: Layers3, 'Record a bug': Plus, History: Clock3, Insights: ShieldAlert };

