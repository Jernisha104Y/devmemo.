const KEY = 'devmemo.records.v1';
const id = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const now = () => new Date().toISOString();

const examples = [
  { title: 'State update was overwriting previous filters', project: 'Atlas Dashboard', technologies: ['React', 'JavaScript'], category: 'Frontend', severity: 'Medium', status: 'Resolved', isRecurring: false, dateEncountered: '2026-12-05', problemDescription: 'I was adding a status filter to a list that already had a search filter. Selecting a status cleared the search term.', errorMessage: '', reproductionSteps: 'Search for a project, then choose a status from the filter menu.', attempts: [{ id: id(), description: 'Moved the filters into separate useState calls', result: 'Failed', notes: 'The component still had stale values in the event handler.' }, { id: id(), description: 'Used a functional state update and combined filter state', result: 'Successful', notes: 'The next state now uses the latest filters.' }], finalSolution: 'Use a functional state update when deriving the next filters object: setFilters(current => ({ ...current, status: nextStatus })).', whyItWorked: 'The updater receives the latest state, so changing one filter no longer replaces the other values with a stale object.', codeSnippet: 'setFilters(current => ({ ...current, status: nextStatus }));', referenceLinks: ['https://react.dev/reference/react/useState'], learningNotes: 'Object state updates replace the value; they do not merge nested objects automatically.', createdAt: now(), updatedAt: now() },
  { title: 'Promise.all stopped the whole import on one bad row', project: 'CSV Importer', technologies: ['JavaScript'], category: 'Backend', severity: 'High', status: 'Investigating', isRecurring: false, dateEncountered: '2026-12-03', problemDescription: 'A single invalid record prevented the rest of a batch from being imported, even though most rows were valid.', errorMessage: 'Uncaught (in promise) Error: Invalid email address at row 18', reproductionSteps: 'Upload a CSV with one valid row and one row with a malformed email.', attempts: [{ id: id(), description: 'Wrapped the entire Promise.all call in try/catch', result: 'Failed', notes: 'The batch still rejected as soon as one promise failed.' }], finalSolution: '', whyItWorked: '', codeSnippet: '', referenceLinks: [], learningNotes: '', createdAt: now(), updatedAt: now() },
  { title: 'API returned HTML instead of JSON after deploy', project: 'Fieldnote API', technologies: ['Node.js', 'Express'], category: 'API', severity: 'Critical', status: 'Resolved', isRecurring: true, dateEncountered: '2026-11-29', problemDescription: 'The frontend expected a JSON response from the profile endpoint but production returned the application HTML page.', errorMessage: `SyntaxError: Unexpected token '<', "<!doctype "... is not valid JSON`, reproductionSteps: 'Open the production profile page and inspect the /api/profile request.', attempts: [{ id: id(), description: 'Rebuilt the frontend bundle', result: 'Failed', notes: 'The request still hit the SPA fallback.' }, { id: id(), description: 'Mounted the API router before the static file fallback', result: 'Successful', notes: 'The endpoint now responds with JSON.' }], finalSolution: 'Register app.use("/api", apiRouter) before the static middleware and SPA fallback route.', whyItWorked: 'Express processes routes in declaration order. The SPA fallback had been catching the API request first.', codeSnippet: `app.use("/api", apiRouter);\napp.use(express.static("dist"));\napp.get("*", (_req, res) => res.sendFile(indexPath));`, referenceLinks: [], learningNotes: 'After deployment, verify the response content type and server route ordering.', createdAt: now(), updatedAt: now() },
  { title: 'MongoDB connection refused in local development', project: 'Medicine Management System', technologies: ['Node.js', 'MongoDB'], category: 'Database', severity: 'High', status: 'Resolved', isRecurring: false, dateEncountered: '2026-11-24', problemDescription: 'The API server started but database-backed requests failed immediately on my laptop.', errorMessage: 'MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017', reproductionSteps: 'Start the API and request GET /api/medicines.', attempts: [{ id: id(), description: 'Changed the Mongoose timeout', result: 'Failed', notes: 'It only delayed the same refused connection.' }, { id: id(), description: 'Started the local MongoDB service and checked the connection URI', result: 'Successful', notes: 'The service was stopped after a system restart.' }], finalSolution: 'Start the MongoDB service, then confirm MONGO_URI points to mongodb://127.0.0.1:27017/medicine_app.', whyItWorked: 'The application was configured correctly, but no database process was listening on the configured port.', codeSnippet: '', referenceLinks: [], learningNotes: 'Check that the database process is running before changing application timeouts.', createdAt: now(), updatedAt: now() },
  { title: 'Sidebar pushed the page wider than the viewport', project: 'Personal Portfolio', technologies: ['CSS'], category: 'Frontend', severity: 'Low', status: 'Open', isRecurring: false, dateEncountered: '2026-11-19', problemDescription: 'On a narrow screen, a fixed sidebar and the main content appeared side by side beyond the viewport width.', errorMessage: '', reproductionSteps: 'Open the portfolio at a viewport width below 600px.', attempts: [{ id: id(), description: 'Added overflow-x: hidden to body', result: 'Failed', notes: 'It hid the symptom while leaving content inaccessible.' }], finalSolution: '', whyItWorked: '', codeSnippet: '', referenceLinks: [], learningNotes: '', createdAt: now(), updatedAt: now() },
];

function validRecord(r) {
  return r && typeof r === 'object' && typeof r.title === 'string' && Array.isArray(r.technologies) && typeof r.status === 'string' && Array.isArray(r.attempts);
}
export function readRecords() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw === null) { localStorage.setItem(KEY, JSON.stringify(examples)); return examples; }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(validRecord) : [];
  } catch { return []; }
}
export function saveRecords(records) { localStorage.setItem(KEY, JSON.stringify(records)); }
export function createRecord(record) {
  const timestamp = now();
  return { ...record, id: id(), attempts: (record.attempts || []).map(a => ({ ...a, id: a.id || id() })), referenceLinks: record.referenceLinks || [], isRecurring: Boolean(record.isRecurring), createdAt: timestamp, updatedAt: timestamp };
}
export function updateRecord(records, recordId, changes) {
  return records.map(r => r.id === recordId ? { ...r, ...changes, updatedAt: now() } : r);
}
export function exportRecords(records) {
  const blob = new Blob([JSON.stringify({ app: 'DevMemo', version: 1, exportedAt: now(), records }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `devmemo-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click(); URL.revokeObjectURL(url);
}
export function parseBackup(text) {
  const data = JSON.parse(text); const records = Array.isArray(data) ? data : data?.records;
  if (!Array.isArray(records) || records.some(r => !validRecord(r) || !r.id || !r.title.trim())) throw new Error('This file is not a valid DevMemo backup.');
  return records;
}

