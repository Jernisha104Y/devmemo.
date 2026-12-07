import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, CircleDashed, Clock3, Flame, Plus, Sparkles, TrendingUp, Zap } from 'lucide-react';
import { BugCard, Empty, ProgressBar, StatCard } from '../components/UI';
import { countsBy, relativeTime } from '../utils/helpers';

export default function Dashboard({ records }) {
 const resolved=records.filter(r=>r.status==='Resolved').length, open=records.filter(r=>r.status==='Open').length, investigating=records.filter(r=>r.status==='Investigating').length, recurring=records.filter(r=>r.isRecurring).length;
 const recent=[...records].sort((a,b)=>new Date(b.updatedAt)-new Date(a.updatedAt)).slice(0,4), techs=Object.entries(countsBy(records,'technologies')).sort((a,b)=>b[1]-a[1]).slice(0,5);
 return <div className="dashboard page-enter"><div className="welcome-row"><div><div className="eyebrow"><Sparkles size={13}/> YOUR DEBUGGING MEMORY</div><h1>Good work leaves a trail<span className="accent-dot">.</span></h1><p>Every problem you solve is a lesson worth keeping.</p></div><Link className="button primary" to="/new"><Plus size={17}/> Record a bug</Link></div>
 <div className="stats-grid"><StatCard label="Total bugs" value={records.length} icon={Zap} accent="stat-purple"/><StatCard label="Resolved" value={resolved} icon={CheckCircle2} accent="stat-green"/><StatCard label="Open" value={open} icon={CircleDashed} accent="stat-blue"/><StatCard label="Investigating" value={investigating} icon={Clock3} accent="stat-amber"/><StatCard label="Recurring" value={recurring} icon={Flame} accent="stat-rose"/></div>
 <div className="dashboard-columns"><section className="panel recent-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR JOURNAL</span><h2>Recently touched</h2></div><Link to="/history" className="text-link">View history <ArrowRight size={14}/></Link></div>{recent.length?<div className="compact-bugs">{recent.map(b=><BugCard key={b.id} bug={b}/>)}</div>:<Empty title="Start your debugging journal" text="Keep the context, experiments, and lessons from your next bug." action="Record your first bug"/>}</section>
 <aside className="dashboard-side"><section className="panel tech-panel"><div className="panel-heading"><div><span className="eyebrow">AT A GLANCE</span><h2>By technology</h2></div><span className="panel-icon"><TrendingUp size={16}/></span></div>{techs.length?<div className="progress-list">{techs.map(([name,n])=><ProgressBar key={name} label={name} value={n} total={records.length}/>)}</div>:<p className="muted small-copy">Your technology patterns will show up here.</p>}<Link to="/insights" className="subtle-link">See all insights <ArrowUpRight size={13}/></Link></section>
 <section className="inspiration-card"><span className="inspiration-icon"><Sparkles size={17}/></span><span className="eyebrow">A NOTE TO SELF</span><p>“The best debugger is the one who remembers.”</p><span className="inspiration-footer">YOUR NEXT FIX STARTS HERE <span>✳</span></span></section></aside></div>
 </div>;
}
