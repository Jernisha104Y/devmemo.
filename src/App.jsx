import React, { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom';
import AppLayout from './layout/AppLayout';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Insights from './pages/Insights';
import BugDetail from './pages/BugDetail';
import Settings from './pages/Settings';
import BugForm from './components/BugForm';
import { readRecords, saveRecords, updateRecord } from './utils/storage';

function AppContent() {
 const [records,setRecords]=useState(readRecords), [toast,setToast]=useState(''), location=useLocation(), nav=useNavigate();
 const notify=useCallback(message=>{setToast(message);window.clearTimeout(window.__devmemoToast);window.__devmemoToast=window.setTimeout(()=>setToast(''),2600)},[]);
 useEffect(()=>{saveRecords(records)},[records]);
 useEffect(()=>{if(location.state?.toast){notify(location.state.toast);nav(location.pathname,{replace:true,state:{}})}},[location,notify,nav]);
 const mutate=(id,changes,remove=false)=>{setRecords(current=>remove?current.filter(r=>r.id!==id):updateRecord(current,id,changes));if(!remove)notify('Changes saved.');else notify('Memory deleted.');};
 const addRecord=record=>{setRecords(current=>[record,...current]);nav(`/bugs/${record.id}`,{state:{toast:'Bug saved to your memory.'}});};
 const replaceRecords=next=>setRecords(next);
 useEffect(()=>{const key=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='n'){e.preventDefault();nav('/new')} if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();nav('/history')}};window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)},[nav]);
 return <><Routes><Route element={<AppLayout/>}><Route index element={<Dashboard records={records}/>}/><Route path="new" element={<BugForm onSaveNew={addRecord}/>}/><Route path="history" element={<History records={records}/>}/><Route path="insights" element={<Insights records={records}/>}/><Route path="settings" element={<Settings records={records} replaceRecords={replaceRecords} onToast={notify}/>}/><Route path="bugs/:id" element={<BugDetail records={records} mutate={mutate} onToast={notify}/>}/><Route path="bugs/:id/edit" element={<EditRoute records={records} mutate={mutate} onToast={notify}/>}/><Route path="*" element={<div className="not-found"><h1>Page not found</h1><button className="button secondary" onClick={()=>nav('/')}>Go to overview</button></div>}/></Route></Routes>{toast&&<div className="toast"><span className="toast-check">✓</span>{toast}</div>}</>;
}
function EditRoute({records,mutate,onToast}) { const {id}=useParams(), bug=records.find(r=>r.id===id), nav=useNavigate(); if(!bug)return <div className="not-found"><h1>Memory not found</h1><button className="button secondary" onClick={()=>nav('/history')}>Back to history</button></div>; return <BugForm initial={bug} edit onSave={data=>{mutate(id,data);onToast('Bug updated.');nav(`/bugs/${id}`)}}/>; }
export default function App(){return <BrowserRouter><AppContent/></BrowserRouter>}

