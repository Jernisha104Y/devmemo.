import React from 'react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ListFilter, Plus, RotateCcw } from 'lucide-react';
import { BugCard, Empty, FilterBar } from '../components/UI';

const initial={q:'',technology:'',category:'',status:'',severity:'',sort:'newest'};
export default function History({records}) {
 const [filters,setFilters]=useState(initial);
 const filtered=useMemo(()=>{const q=filters.q.toLowerCase();return [...records].filter(b=>{const corpus=[b.title,b.project,b.errorMessage,b.problemDescription,b.actualResult,b.reproductionSteps].join(' ').toLowerCase();return (!q||corpus.includes(q))&&(!filters.technology||b.technologies.includes(filters.technology))&&(!filters.category||b.category===filters.category)&&(!filters.status||b.status===filters.status)&&(!filters.severity||b.severity===filters.severity)}).sort((a,b)=>filters.sort==='newest'?new Date(b.dateEncountered)-new Date(a.dateEncountered):new Date(a.dateEncountered)-new Date(b.dateEncountered));},[records,filters]);
 const active=Object.entries(filters).some(([k,v])=>k==='sort'?v!=='newest':Boolean(v));
 return <div className="page-enter history-page"><div className="page-title-row"><div><span className="eyebrow">YOUR PERSONAL ARCHIVE</span><h1>Debugging history</h1><p>Every bug, every attempt, every lesson — all in one place.</p></div><Link className="button primary" to="/new"><Plus size={16}/> Record a bug</Link></div><FilterBar records={records} filters={filters} setFilters={setFilters}/><div className="results-line"><span><strong>{filtered.length}</strong> {filtered.length===1?'memory':'memories'}{active&&' matching your filters'}</span>{active&&<button onClick={()=>setFilters(initial)} className="reset-filters"><RotateCcw size={13}/> Clear filters</button>}<span className="result-tip"><ListFilter size={14}/> Your notes stay private to this browser</span></div>{filtered.length?<div className="history-list">{filtered.map(b=><BugCard bug={b} key={b.id}/>)}</div>:records.length?<div className="empty-filter"><span className="empty-icon"><ArrowUpRight size={20}/></span><h3>No bugs match those filters</h3><p>Try a different search or clear the filters to see everything.</p><button className="button secondary" onClick={()=>setFilters(initial)}><RotateCcw size={14}/> Clear filters</button></div>:<Empty title="No debugging history yet" text="Record your first bug and start building a useful memory." action="Record a bug"/>}</div>;
}
