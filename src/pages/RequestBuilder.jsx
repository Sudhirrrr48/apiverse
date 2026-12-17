import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Copy, Check, Trash2, Wand2, Globe, AlertTriangle, Link2, Clock, Plus } from 'lucide-react';
import CodeEditor from '../components/common/CodeEditor';
import JsonViewer from '../components/common/JsonViewer';
import Toast from '../components/common/Toast';
import { sendExternalRequest } from '../services/externalApiService';
import { requestBuilderPresets } from '../data/sampleData';
import { formatJsonString } from '../utils/jsonUtils';

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

function statusStyle(status) {
  if (!status) return { bg: '#fff', color: '#666' };
  if (status >= 200 && status < 300) return { bg: '#D9F99D', color: '#365314' };
  if (status >= 400 && status < 500) return { bg: '#FED7AA', color: '#9a3412' };
  if (status >= 500) return { bg: '#FECACA', color: '#991b1b' };
  return { bg: '#E5E7EB', color: '#111' };
}

let nextParamId = 1;
function makeParam(key = '', value = '') {
  return { id: nextParamId++, key, value };
}

const DEFAULT_URL = 'https://dummyjson.com/quotes?limit=3';

function parseParamsFromUrl(input) {
  try {
    const query = new URL(input, window.location.origin).searchParams;
    return Array.from(query.entries()).map(([key, value]) => makeParam(key, value));
  } catch {
    return [];
  }
}

function buildUrl(base, params) {
  const pairs = params
    .filter((p) => p.key.trim())
    .map((p) => [p.key.trim(), p.value]);
  try {
    const parsed = new URL(base, window.location.origin);
    parsed.search = '';
    pairs.forEach(([key, value]) => parsed.searchParams.append(key, value));
    return /^https?:\/\//i.test(base) ? parsed.toString() : parsed.pathname + parsed.search + parsed.hash;
  } catch {
    const clean = base.split('?')[0];
    const query = new URLSearchParams(pairs).toString();
    return query ? `${clean}?${query}` : clean;
  }
}

export default function RequestBuilderPage() {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState(DEFAULT_URL);
  const [params, setParams] = useState(() => parseParamsFromUrl(DEFAULT_URL));
  const [headersText, setHeadersText] = useState('{\n  "Accept": "application/json"\n}');
  const [body, setBody] = useState('');
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'info' });
  const [copiedKey, setCopiedKey] = useState('');

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast({ message: '', type: 'info' }), 2600);
  };

  const copyText = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    showToast('Copied to clipboard.', 'success');
    setTimeout(() => setCopiedKey(''), 1200);
  };

  const applyPreset = (preset) => {
    setMethod(preset.method);
    setUrl(preset.url);
    setParams(parseParamsFromUrl(preset.url));
    setHeadersText(preset.headers || '{\n  "Accept": "application/json"\n}');
    setBody(preset.body || '');
    setResponse(null);
    setError(null);
    showToast(`Example loaded: ${preset.label}`, 'info');
  };

  const handleFormatBody = () => {
    if (!body.trim()) {
      showToast('Type some JSON in the box first.', 'info');
      return;
    }
    try {
      setBody(formatJsonString(body));
      showToast('JSON looks neat now.', 'success');
    } catch (e) {
      showToast(`Cannot tidy this: ${e.message}`, 'error');
    }
  };

  const handleClear = () => {
    setMethod('GET');
    setUrl('');
    setParams([]);
    setHeadersText('{\n  "Accept": "application/json"\n}');
    setBody('');
    setResponse(null);
    setError(null);
  };

  const updateParam = (id, field, value) => {
    setParams((current) => current.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const handleSend = async () => {
    const finalUrl = buildUrl(url, params);
    setUrl(finalUrl);
    setLoading(true);
    setError(null);
    setResponse(null);
    const result = await sendExternalRequest({ method, url: finalUrl, headers: headersText, body });
    if (result.ok) {
      setResponse(result.response);
      showToast(`Answer received: ${result.response.status}`, 'success');
    } else {
      setError(result);
      showToast(result.error || 'The request did not work', 'error');
    }
    setLoading(false);
  };

  const needsBody = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method);
  const status = response?.status;

  return (
    <div className="py-8 md:py-10">
      <div className="container-page">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="section-kicker">Send a real request</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink">Request Builder</h1>
            <p className="mt-3 text-lg text-[#555] max-w-2xl">
              Ask a real website for data and see what it sends back. This uses your browser's built-in <span className="font-mono text-ink">fetch()</span> — it is not a pretend response.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-2 bg-[#FFF9E6] border-2 border-ink rounded-lg shadow-[2px_2px_0px_#171717] text-xs font-mono text-[#665c2e]">
            <Globe size={14} />
            Real internet • some sites block browsers (CORS)
          </div>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-[#666] mr-1">Start with an example:</span>
          {requestBuilderPresets.map((p) => (
            <button
              key={p.label}
              onClick={() => applyPreset(p)}
              className="px-3 py-1.5 text-xs font-semibold bg-white border-2 border-ink rounded-lg shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717] transition-all"
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
          {/* Request */}
          <div className="nb-card bg-white p-5">
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Step 1</p>
                <h2 className="font-display font-bold text-xl text-ink">Build your request</h2>
              </div>
              <button onClick={handleClear} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-white border-2 border-ink rounded-md shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717] transition-all">
                <Trash2 size={13} /> Clear
              </button>
            </div>

            <div className="mb-4 p-3 bg-[#FBFAF3] border-2 border-ink rounded-xl">
              <p className="font-display font-bold text-sm text-ink mb-1">New here? Do this:</p>
              <ol className="list-decimal pl-5 text-sm text-[#555] space-y-1">
                <li>Pick an example above, or type an address below.</li>
                <li>Click <span className="font-semibold text-ink">Send the request</span>.</li>
                <li>Read the answer on the right.</li>
              </ol>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-[140px_minmax(0,1fr)] gap-3">
                <div>
                  <label className="nb-label" htmlFor="rb-method">Method</label>
                  <select id="rb-method" className="nb-select font-mono font-semibold" value={method} onChange={(e) => setMethod(e.target.value)}>
                    {METHODS.map((m) => <option key={m} value={m}>{m}</option>)}
                  </select>
                </div>
                <div>
                  <label className="nb-label" htmlFor="rb-url">Address (URL)</label>
                  <div className="flex gap-2">
                    <input
                      id="rb-url"
                      className="nb-input font-mono text-sm"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                      onBlur={() => setParams(parseParamsFromUrl(url))}
                      placeholder="https://example.com/data"
                      spellCheck={false}
                    />
                    <button
                      onClick={() => copyText(url, 'url')}
                      className="inline-flex items-center justify-center w-11 border-2 border-ink rounded-[10px] bg-white shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717] transition-all flex-shrink-0"
                      title="Copy address"
                      aria-label="Copy address"
                    >
                      {copiedKey === 'url' ? <Check size={16} /> : <Link2 size={16} />}
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#666] leading-relaxed">
                    This is the full web address the request goes to. You can change it.
                  </p>
                </div>
              </div>

              <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-xl">
                <div className="flex items-center justify-between gap-3 mb-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#777]">Query filters (optional)</p>
                  <button
                    type="button"
                    onClick={() => setParams((current) => [...current, makeParam()])}
                    className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold bg-white border-2 border-ink rounded-md shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717] transition-all"
                  >
                    <Plus size={13} /> Add Parameter
                  </button>
                </div>
                {params.length === 0 ? (
                  <p className="text-xs text-[#888] font-mono">No filters. That's fine — most examples work without them.</p>
                ) : (
                  <div className="space-y-2">
                    {params.map((param, index) => (
                      <div key={param.id} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_36px] gap-2">
                        <input
                          className="nb-input font-mono text-xs"
                          aria-label={`Filter ${index + 1} name`}
                          placeholder="name"
                          value={param.key}
                          onChange={(e) => updateParam(param.id, 'key', e.target.value)}
                          spellCheck={false}
                        />
                        <input
                          className="nb-input font-mono text-xs"
                          aria-label={`Filter ${index + 1} value`}
                          placeholder="value"
                          value={param.value}
                          onChange={(e) => updateParam(param.id, 'value', e.target.value)}
                          spellCheck={false}
                        />
                        <button
                          type="button"
                          onClick={() => setParams((current) => current.filter((p) => p.id !== param.id))}
                          className="inline-flex items-center justify-center border-2 border-ink rounded-lg bg-white shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717] transition-all"
                          aria-label={`Remove filter ${index + 1}`}
                          title="Remove filter"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <p className="mt-2 text-[10px] font-mono text-[#888]">
                  Example: <span className="text-ink">limit = 3</span> means "send me 3 items". We add these to the address when you click Send.
                </p>
              </div>

              <div>
                <label className="nb-label" htmlFor="rb-headers">Headers (notes for the server)</label>
                <textarea
                  id="rb-headers"
                  className="nb-textarea min-h-[110px]"
                  value={headersText}
                  onChange={(e) => setHeadersText(e.target.value)}
                  spellCheck={false}
                />
                <p className="mt-1.5 text-[11px] text-[#666] leading-relaxed">
                  You can usually leave this as it is. It tells the server you want JSON back.
                </p>
              </div>

              <div>
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <label className="nb-label mb-0">
                    Body (data you send) {!needsBody && <span className="text-[#888] font-normal">— not needed for {method}</span>}
                  </label>
                  <button onClick={handleFormatBody} className="inline-flex items-center gap-1 text-xs font-semibold text-ink underline decoration-2 decoration-lime underline-offset-4 hover:decoration-ink">
                    <Wand2 size={13} /> Tidy up JSON
                  </button>
                </div>
                <CodeEditor value={body} onChange={setBody} language="json" height="220px" />
                <p className="mt-2 text-xs text-[#777]">
                  {needsBody
                    ? 'Type something like {"name": "Neha"} here first. Then click Tidy up JSON if you want it easier to read.'
                    : 'GET only reads data, so this can stay empty.'}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button onClick={handleSend} disabled={loading} className="nb-btn nb-btn-primary">
                  <Send size={16} /> {loading ? 'Sending...' : 'Send the request'}
                </button>
                <span className="text-xs font-mono text-[#666]">
                  Sends a real request from your browser
                </span>
              </div>
            </div>
          </div>

          {/* Response */}
          <div className="nb-card bg-white p-5">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Step 2</p>
                <h2 className="font-display font-bold text-xl text-ink">What came back</h2>
              </div>
              {response && (
                <button
                  onClick={() => copyText(typeof response.body === 'string' ? response.body : JSON.stringify(response.body, null, 2), 'response')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-white border-2 border-ink rounded-md shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717] transition-all"
                >
                  {copiedKey === 'response' ? <Check size={13} /> : <Copy size={13} />}
                  {copiedKey === 'response' ? 'Copied' : 'Copy answer'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
              <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-1">Result</p>
                {response ? (
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="nb-badge font-bold" style={statusStyle(status)}>{status}</span>
                    <span className="text-sm font-semibold text-ink">{response.statusText}</span>
                  </div>
                ) : <span className="text-sm text-[#888]">—</span>}
              </div>
              <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-1">Took</p>
                <p className="text-sm font-mono text-ink flex items-center gap-1.5">
                  {response ? <><Clock size={13} /> {response.timeMs} ms</> : '—'}
                </p>
              </div>
              <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg col-span-2 sm:col-span-1">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-1">Format</p>
                <p className="text-sm font-mono text-ink truncate">{response?.headers?.['content-type'] || '—'}</p>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-4 bg-[#FEF2F2] border-2 border-[#dc2626] rounded-xl">
                <div className="flex items-start gap-2">
                  <AlertTriangle size={18} className="text-[#b91c1c] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display font-bold text-ink">{error.error}</p>
                    <p className="text-sm text-[#555] mt-1 leading-relaxed">{error.message}</p>
                    <p className="text-xs text-[#666] mt-2">No problem — try another example above.</p>
                    {error.error?.toLowerCase().includes('cors') || error.message?.toLowerCase().includes('cors') ? (
                      <p className="text-xs text-[#666] mt-2 font-mono">Tip: jsonplaceholder and dummyjson usually allow browser requests.</p>
                    ) : null}
                  </div>
                </div>
              </div>
            )}

            <div className="mb-4">
              <p className="nb-label">Server notes (headers)</p>
              <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-[10px] max-h-[160px] overflow-auto min-h-[72px]">
                {response?.headers && Object.keys(response.headers).length > 0 ? (
                  <div className="space-y-1">
                    {Object.entries(response.headers).map(([k, v]) => (
                      <div key={k} className="font-mono text-[11px] leading-5 break-all">
                        <span className="text-[#6b7280]">{k}:</span> <span className="text-ink">{String(v)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-[#888] font-mono">These will appear here.</p>
                )}
              </div>
              <p className="mt-1.5 text-[11px] text-[#666]">You can ignore these while you are learning.</p>
            </div>

            <div>
              <p className="nb-label">The answer</p>
              <div className="min-h-[260px]">
                {loading ? (
                  <div className="h-[260px] border-2 border-ink rounded-[10px] bg-[#FBFAF3] flex items-center justify-center">
                    <div className="text-center">
                      <div className="flex justify-center gap-2 mb-3">
                        {[0,1,2].map((i) => <span key={i} className="w-3 h-3 bg-coral border-2 border-ink rounded-sm animate-bounce" style={{animationDelay: `${i*120}ms`}} />)}
                      </div>
                      <p className="font-mono text-sm text-[#666]">Waiting for the answer...</p>
                    </div>
                  </div>
                ) : response ? (
                  response.isJson ? (
                    <JsonViewer data={response.body} className="min-h-[260px] max-h-[420px]" defaultExpanded={4} />
                  ) : (
                    <pre className="m-0 p-4 bg-[#FBFAF3] border-2 border-ink rounded-[10px] overflow-auto text-[13px] leading-6 font-mono text-ink min-h-[260px] max-h-[420px] whitespace-pre-wrap break-words">
                      {String(response.body)}
                    </pre>
                  )
                ) : (
                  <div className="h-[260px] border-2 border-dashed border-ink/25 rounded-[10px] bg-[#FBFAF3] flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-12 h-12 bg-white border-2 border-ink rounded-xl flex items-center justify-center mb-3 shadow-[2px_2px_0px_#171717]">
                      <Globe size={22} className="text-[#888]" />
                    </div>
                    <p className="font-display font-bold text-ink">Nothing yet</p>
                    <p className="text-sm text-[#666] mt-1 max-w-xs">Pick an example above or type an address, then click Send the request.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-[#F2F4FF] border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
          <p className="text-sm text-[#444]">
            <span className="font-semibold text-ink">Good to know:</span> This sends a real request from your browser. Some websites do not allow this — that is called CORS, and it is normal. For a safe place to practise, use the <Link to="/playground" className="underline decoration-2 decoration-lime underline-offset-4 font-semibold text-ink">Visual Simulator</Link>.
          </p>
        </div>
      </div>

      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'info' })} />
    </div>
  );
}
