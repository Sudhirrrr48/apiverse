import { useState, useMemo } from 'react';
import { Braces, CheckCircle2, AlertTriangle, Wand2, Minimize2, Copy, Check, Trash2, FileJson } from 'lucide-react';
import CodeEditor from '../components/common/CodeEditor';
import JsonViewer from '../components/common/JsonViewer';
import Toast from '../components/common/Toast';
import { sampleJsonObjects } from '../data/sampleData';
import { formatJsonString, minifyJsonString, getJsonErrorDetails } from '../utils/jsonUtils';

const SAMPLE_OPTIONS = [
  { key: 'user', label: 'User object' },
  { key: 'product', label: 'Product object' },
  { key: 'apiResponse', label: 'API response' },
  { key: 'nested', label: 'Nested object' },
];

export default function JSONPlayground() {
  const [input, setInput] = useState(sampleJsonObjects.user);
  const [sampleKey, setSampleKey] = useState('user');
  const [toast, setToast] = useState({ message: '', type: 'info' });
  const [copied, setCopied] = useState(false);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast({ message: '', type: 'info' }), 2400);
  };

  const validation = useMemo(() => {
    if (!input.trim()) {
      return { ok: false, empty: true, error: { message: 'Nothing to validate yet. Type or load some JSON.' }, data: null };
    }
    try {
      const data = JSON.parse(input);
      return { ok: true, empty: false, error: null, data };
    } catch (e) {
      const details = getJsonErrorDetails(input);
      return { ok: false, empty: false, error: details || { message: e.message }, data: null };
    }
  }, [input]);

  const handleFormat = () => {
    try {
      setInput(formatJsonString(input));
      showToast('JSON looks neat now.', 'success');
    } catch (e) {
      showToast(`Cannot format: ${e.message}`, 'error');
    }
  };

  const handleMinify = () => {
    try {
      setInput(minifyJsonString(input));
      showToast('JSON made small.', 'success');
    } catch (e) {
      showToast(`Cannot minify: ${e.message}`, 'error');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(input);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = input;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    showToast('JSON copied.', 'success');
    setTimeout(() => setCopied(false), 1200);
  };

  const handleLoadSample = (key) => {
    setSampleKey(key);
    setInput(sampleJsonObjects[key]);
  };

  const handleClear = () => {
    setInput('');
    showToast('Editor cleared.', 'info');
  };

  const stats = useMemo(() => {
    if (!validation.ok) return null;
    const data = validation.data;
    const type = Array.isArray(data) ? 'Array' : data === null ? 'null' : typeof data === 'object' ? 'Object' : typeof data;
    const size = new Blob([input]).size;
    const keys = data && typeof data === 'object' && !Array.isArray(data) ? Object.keys(data).length : null;
    const items = Array.isArray(data) ? data.length : null;
    return { type, size, keys, items };
  }, [validation, input]);

  return (
    <div className="py-8 md:py-10">
      <div className="container-page">
        <div className="max-w-3xl mb-8">
          <p className="section-kicker">Understand the data</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink">JSON Playground</h1>
          <p className="mt-3 text-lg text-[#555]">
            JSON is how apps send and receive data. Paste it, break it, fix it, and see its shape.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
          {/* Left: Editor */}
          <div className="nb-card bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Editor</p>
                <h2 className="font-display font-bold text-xl text-ink">Your JSON</h2>
              </div>
              <div className="flex items-center gap-2">
                <label className="sr-only" htmlFor="json-sample">Load sample</label>
                <select
                  id="json-sample"
                  className="nb-select text-sm py-2 pr-8 min-w-[160px]"
                  value={sampleKey}
                  onChange={(e) => handleLoadSample(e.target.value)}
                >
                  {SAMPLE_OPTIONS.map((s) => (
                    <option key={s.key} value={s.key}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <CodeEditor value={input} onChange={setInput} language="json" height="420px" />

            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={handleFormat} className="nb-btn nb-btn-primary nb-btn-sm">
                <Wand2 size={14} /> Tidy up
              </button>
              <button onClick={handleMinify} className="nb-btn nb-btn-secondary nb-btn-sm">
                <Minimize2 size={14} /> Make small
              </button>
              <button onClick={handleCopy} className="nb-btn nb-btn-secondary nb-btn-sm">
                {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy'}
              </button>
              <button onClick={handleClear} className="nb-btn nb-btn-secondary nb-btn-sm">
                <Trash2 size={14} /> Clear
              </button>
            </div>

            <p className="mt-4 text-xs text-[#777] font-mono">
              Tip: try removing a quote or a comma to see how the validator reacts.
            </p>
          </div>

          {/* Right: Result */}
          <div className="space-y-5">
            <div className="nb-card bg-white p-5">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Check</p>
                  <h2 className="font-display font-bold text-xl text-ink">Result</h2>
                </div>
                {validation.ok ? (
                  <span className="nb-badge" style={{ background: '#D9F99D', color: '#365314' }}>
                    <CheckCircle2 size={13} /> Valid JSON
                  </span>
                ) : (
                  <span className="nb-badge" style={{ background: '#FECACA', color: '#991b1b' }}>
                    <AlertTriangle size={13} /> {validation.empty ? 'Empty' : 'Invalid JSON'}
                  </span>
                )}
              </div>

              {validation.ok ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#777]">Type</p>
                      <p className="font-display font-bold text-ink mt-1">{stats?.type}</p>
                    </div>
                    <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#777]">Size</p>
                      <p className="font-display font-bold text-ink mt-1">{stats?.size} B</p>
                    </div>
                    <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#777]">Keys</p>
                      <p className="font-display font-bold text-ink mt-1">{stats?.keys ?? '—'}</p>
                    </div>
                    <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#777]">Items</p>
                      <p className="font-display font-bold text-ink mt-1">{stats?.items ?? '—'}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#555]">
                    <span className="font-semibold text-ink">Looks good.</span> Apps can read this JSON and send it with a request or answer.
                  </p>
                </div>
              ) : (
                <div className="p-4 bg-[#FEF2F2] border-2 border-[#dc2626] rounded-xl">
                  <p className="font-display font-bold text-ink mb-1">
                    {validation.empty ? 'Waiting for JSON' : 'Something is wrong in the JSON'}
                  </p>
                  <p className="text-sm text-[#555] leading-relaxed font-mono">
                    {validation.error?.message}
                  </p>
                  {validation.error?.line && (
                    <p className="mt-2 text-xs font-mono text-[#991b1b]">
                      Around line {validation.error.line}, column {validation.error.column}.
                    </p>
                  )}
                  {!validation.empty && (
                    <p className="mt-3 text-sm text-[#555]">
                      Quick fixes: look for missing commas, unmatched braces, or keys without double quotes.
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="nb-card bg-white p-5">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Shape</p>
                  <h2 className="font-display font-bold text-xl text-ink">Easy tree view</h2>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#666]">
                  <Braces size={13} /> click to open/close
                </span>
              </div>

              {validation.ok ? (
                <JsonViewer data={validation.data} className="max-h-[360px]" defaultExpanded={2} />
              ) : (
                <div className="p-6 border-2 border-dashed border-ink/25 rounded-[10px] bg-[#FBFAF3] text-center">
                  <div className="w-12 h-12 bg-white border-2 border-ink rounded-xl flex items-center justify-center mx-auto mb-3 shadow-[2px_2px_0px_#171717]">
                    <FileJson size={22} className="text-[#888]" />
                  </div>
                  <p className="font-display font-bold text-ink">No tree to show</p>
                  <p className="text-sm text-[#666] mt-1">Fix the JSON on the left and the tree will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
            <p className="font-display font-bold text-sm text-ink mb-1">What is JSON?</p>
            <p className="text-sm text-[#555]">A simple text format for structured data. APIs use it to send and receive objects, lists, numbers, and text.</p>
          </div>
          <div className="p-4 bg-[#FFF9E6] border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
            <p className="font-display font-bold text-sm text-ink mb-1">Common mistake</p>
            <p className="text-sm text-[#555]">Using single quotes or leaving a trailing comma. JSON is strict — but that's what makes it reliable.</p>
          </div>
          <div className="p-4 bg-[#ECFCCB] border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
            <p className="font-display font-bold text-sm text-ink mb-1">Where you'll see it</p>
            <p className="text-sm text-[#555]">In request bodies, API responses, config files, and pretty much everywhere data moves between apps.</p>
          </div>
        </div>
      </div>

      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'info' })} />
    </div>
  );
}
