import { Play, RotateCcw, Trash2 } from 'lucide-react';
import CodeEditor from '../common/CodeEditor';

const METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

const BODY_TEMPLATES = {
  users: {
    POST: '{\n  "name": "Neha Singh",\n  "email": "neha@example.com",\n  "role": "Student"\n}',
    PUT: '{\n  "name": "Rahul Sharma",\n  "email": "rahul.updated@example.com",\n  "role": "Mentor"\n}',
    PATCH: '{\n  "role": "Team Lead"\n}',
  },
  products: {
    POST: '{\n  "name": "Mechanical Mouse",\n  "price": 1599,\n  "category": "Electronics",\n  "inStock": true\n}',
    PUT: '{\n  "name": "Wireless Keyboard",\n  "price": 2699,\n  "category": "Electronics",\n  "inStock": true\n}',
    PATCH: '{\n  "inStock": false\n}',
  },
  posts: {
    POST: '{\n  "title": "Learning APIs",\n  "body": "I tried my first GET request today!",\n  "authorId": 1\n}',
    PUT: '{\n  "title": "What is an API? (Updated)",\n  "body": "An API lets two apps communicate using requests and responses.",\n  "authorId": 1\n}',
    PATCH: '{\n  "title": "What is an API? (Edited title only)"\n}',
  },
};

export function getBodyTemplate(resource, method) {
  return BODY_TEMPLATES[resource]?.[method] || '{\n  \n}';
}

export default function RequestPanel({
  method,
  url,
  headers,
  body,
  onMethodChange,
  onUrlChange,
  onHeadersChange,
  onBodyChange,
  onSend,
  onReset,
  loading,
  activeResource,
}) {
  const needsBody = ['POST', 'PUT', 'PATCH'].includes(method);

  const applyTemplate = () => {
    onBodyChange(getBodyTemplate(activeResource, method));
  };

  return (
    <div className="nb-card bg-white p-4 sm:p-5 h-full flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Step 1</p>
          <h2 className="font-display font-bold text-xl text-ink">Build your request</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-white border-2 border-ink rounded-md shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717] transition-all"
            title="Reset playground data"
          >
            <RotateCcw size={13} /> Reset data
          </button>
        </div>
      </div>

      <div className="space-y-4 flex-1">
        <div className="grid grid-cols-1 sm:grid-cols-[140px_minmax(0,1fr)] gap-3">
          <div>
            <label className="nb-label" htmlFor="sim-method">Method</label>
            <select
              id="sim-method"
              className="nb-select font-mono font-semibold"
              value={method}
              onChange={(e) => onMethodChange(e.target.value)}
            >
              {METHODS.map((m) => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="nb-label" htmlFor="sim-url">Path (short address)</label>
            <input
              id="sim-url"
              className="nb-input font-mono"
              value={url}
              onChange={(e) => onUrlChange(e.target.value)}
              placeholder="/users"
              spellCheck={false}
            />
            <p className="mt-1.5 text-[11px] text-[#666]">Example: /users means "the list of users".</p>
          </div>
        </div>

        <div>
          <label className="nb-label" htmlFor="sim-headers">Headers (extra notes)</label>
          <textarea
            id="sim-headers"
            className="nb-textarea min-h-[84px]"
            value={headers}
            onChange={(e) => onHeadersChange(e.target.value)}
            spellCheck={false}
          />
          <p className="mt-1.5 text-[11px] text-[#666]">You can leave these as they are.</p>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3 mb-1.5">
            <label className="nb-label mb-0" htmlFor="sim-body">Data you send {needsBody ? <span className="text-[#888] font-normal">(JSON)</span> : <span className="text-[#888] font-normal">(not needed for {method})</span>}</label>
            {needsBody && (
              <button
                onClick={applyTemplate}
                className="text-xs font-semibold text-ink underline decoration-2 decoration-lime underline-offset-4 hover:decoration-ink"
                type="button"
              >
                Use example data
              </button>
            )}
          </div>
          {needsBody ? (
            <CodeEditor
              value={body}
              onChange={onBodyChange}
              language="json"
              height="220px"
            />
          ) : (
            <div className="p-4 bg-[#F7F6EF] border-2 border-dashed border-ink/25 rounded-[10px] text-sm text-[#666] min-h-[120px] flex items-center">
              <p>
                <span className="font-semibold text-ink">{method}</span> does not need data here. The path and headers are enough.
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t-2 border-ink/10 flex flex-wrap items-center gap-3">
        <button onClick={onSend} disabled={loading} className="nb-btn nb-btn-primary">
          <Play size={16} /> {loading ? 'Sending...' : 'Send Request'}
        </button>
        <p className="text-xs text-[#666] font-mono">
          Pretend server • nothing is sent online
        </p>
      </div>
    </div>
  );
}
