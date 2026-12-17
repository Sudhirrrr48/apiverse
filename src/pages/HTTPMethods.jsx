import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw, Info } from 'lucide-react';
import Badge from '../components/common/Badge';

const INITIAL_USER = {
  id: 1,
  name: "Rahul",
  email: "rahul@example.com",
  role: "Student"
};

const methodInfo = {
  GET: {
    color: 'green',
    accent: '#D9F99D',
    border: '#65a30d',
    verb: 'Read',
    simple: 'Ask the server for data. Nothing changes.',
    realWorld: 'Loading a profile page — the app fetches your details to display them.',
    actionLabel: 'Run GET request',
    resultNote: 'The record was fetched. Notice: nothing was created, changed, or deleted.',
  },
  POST: {
    color: 'blue',
    accent: '#BFDBFE',
    border: '#3b82f6',
    verb: 'Add',
    simple: 'Send new data to the server to create something.',
    realWorld: 'Submitting a sign-up form — a new user account is created.',
    actionLabel: 'Run POST request',
    resultNote: 'A new record was created with its own id. The original record is still there.',
  },
  PUT: {
    color: 'orange',
    accent: '#FED7AA',
    border: '#f97316',
    verb: 'Replace all',
    simple: 'Replace an entire existing record with new data.',
    realWorld: 'Editing your whole profile and saving — the full record is replaced.',
    actionLabel: 'Run PUT request',
    resultNote: 'The entire record was replaced. Fields you did not send are gone — PUT means "full replacement".',
  },
  PATCH: {
    color: 'yellow',
    accent: '#FEF08A',
    border: '#eab308',
    verb: 'Edit part',
    simple: 'Change only the fields you send. Everything else stays the same.',
    realWorld: 'Changing just your email address — only that field is updated.',
    actionLabel: 'Run PATCH request',
    resultNote: 'Only the email changed. name and role stayed the same — that is the key difference from PUT.',
  },
  DELETE: {
    color: 'red',
    accent: '#FECACA',
    border: '#ef4444',
    verb: 'Remove',
    simple: 'Ask the server to delete a record.',
    realWorld: 'Deleting a post — the server removes it from the database.',
    actionLabel: 'Run DELETE request',
    resultNote: 'The record was removed. A follow-up GET for this id would return 404 Not Found.',
  },
};

function computeResult(method) {
  switch (method) {
    case 'GET':
      return { before: INITIAL_USER, after: INITIAL_USER, response: { status: 200, body: INITIAL_USER }, changed: [], removed: false, added: null };
    case 'POST': {
      const newUser = { id: 2, name: "Neha Singh", email: "neha@example.com", role: "Student" };
      return { before: INITIAL_USER, after: INITIAL_USER, added: newUser, response: { status: 201, body: newUser }, changed: [], removed: false };
    }
    case 'PUT': {
      const replaced = { id: 1, name: "Rahul Sharma", email: "rahul.new@example.com", role: "Mentor" };
      return { before: INITIAL_USER, after: replaced, response: { status: 200, body: replaced }, changed: ['name', 'email', 'role'], removed: false, added: null };
    }
    case 'PATCH': {
      const patched = { ...INITIAL_USER, email: "rahul.work@example.com" };
      return { before: INITIAL_USER, after: patched, response: { status: 200, body: patched }, changed: ['email'], removed: false, added: null };
    }
    case 'DELETE':
      return { before: INITIAL_USER, after: null, response: { status: 200, body: { message: "User deleted successfully.", deletedId: 1 } }, changed: [], removed: true, added: null };
    default:
      return { before: INITIAL_USER, after: INITIAL_USER, response: { status: 200, body: INITIAL_USER }, changed: [], removed: false, added: null };
  }
}

function JsonBlock({ data, highlightKeys = [], muted = false, label }) {
  if (data === null) {
    return (
      <div className={`p-4 border-2 border-ink rounded-[10px] font-mono text-sm ${muted ? 'bg-[#f6f5ef] text-[#888]' : 'bg-[#FBFAF3] text-ink'}`}>
        {label && <p className="text-[10px] uppercase tracking-wider text-[#888] mb-2 font-semibold">{label}</p>}
        <p className="text-[#999] italic">(record removed)</p>
      </div>
    );
  }
  const entries = Object.entries(data);
  return (
    <div className={`p-4 border-2 border-ink rounded-[10px] font-mono text-[13px] leading-6 overflow-auto ${muted ? 'bg-[#f6f5ef]' : 'bg-[#FBFAF3]'}`}>
      {label && <p className="text-[10px] uppercase tracking-wider text-[#888] mb-2 font-semibold font-sans">{label}</p>}
      <span className="text-[#555]">{'{'}</span>
      {entries.map(([k, v], i) => {
        const isChanged = highlightKeys.includes(k);
        return (
          <div key={k} className={`pl-4 ${isChanged ? 'bg-sunny/60 -mx-1 px-5 rounded' : ''}`}>
            <span className="json-key">"{k}"</span>
            <span className="json-punct">: </span>
            <span className={typeof v === 'number' ? 'json-number' : 'json-string'}>
              {typeof v === 'string' ? `"${v}"` : String(v)}
            </span>
            {i < entries.length - 1 && <span className="json-punct">,</span>}
            {isChanged && <span className="ml-2 text-[10px] text-[#855d00] font-sans font-bold uppercase">changed</span>}
          </div>
        );
      })}
      <span className="text-[#555]">{'}'}</span>
    </div>
  );
}

export default function HTTPMethods() {
  const [active, setActive] = useState('GET');
  const [hasRun, setHasRun] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const info = methodInfo[active];
  const result = computeResult(active);

  const handleSelect = (m) => {
    setActive(m);
    setHasRun(false);
    setAnimKey((k) => k + 1);
  };

  const handleRun = () => {
    setHasRun(true);
    setAnimKey((k) => k + 1);
  };

  const handleReset = () => {
    setHasRun(false);
  };

  return (
    <div className="py-8 md:py-10">
      <div className="container-page">
        <div className="max-w-3xl mb-8">
          <p className="section-kicker">Learn the 5 actions</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink">HTTP Methods, made obvious.</h1>
          <p className="mt-3 text-lg text-[#555]">
            APIs use a few short words to say what you want to do. Same address, different word = different result.
          </p>
        </div>

        {/* Method cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {Object.entries(methodInfo).map(([method, m]) => {
            const isActive = active === method;
            return (
              <button
                key={method}
                onClick={() => handleSelect(method)}
                className={`text-left p-4 border-2 border-ink rounded-xl transition-all ${isActive ? 'translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_#171717]' : 'shadow-[4px_4px_0px_#171717] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#171717]'}`}
                style={{ background: m.accent }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono font-bold text-lg text-ink">{method}</span>
                  {isActive && <span className="w-2.5 h-2.5 bg-ink rounded-full" />}
                </div>
                <p className="font-display font-bold text-base text-ink">{m.verb}</p>
                <p className="text-xs text-[#444] mt-1 leading-relaxed">{m.simple}</p>
              </button>
            );
          })}
        </div>

        {/* Demo area */}
        <div className="nb-card bg-white p-5 sm:p-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-6 pb-5 border-b-2 border-ink/10">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 border-2 border-ink rounded-xl flex items-center justify-center shadow-[3px_3px_0px_#171717] flex-shrink-0" style={{ background: info.accent }}>
                <span className="font-mono font-bold text-sm text-ink">{active}</span>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-display font-bold text-2xl text-ink">{active}</h2>
                  <Badge color={info.color}>{info.verb}</Badge>
                </div>
                <p className="text-[#555] mt-1 max-w-2xl">{info.simple}</p>
                <p className="text-sm text-[#666] mt-2">
                  <span className="font-semibold text-ink">Real life:</span> {info.realWorld}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={handleRun} className="nb-btn nb-btn-primary">
                <ArrowRight size={16} /> {info.actionLabel}
              </button>
              {hasRun && (
                <button onClick={handleReset} className="nb-btn nb-btn-secondary">
                  <RotateCcw size={16} /> Reset
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Before */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="nb-label mb-0">Before</p>
                <span className="text-[11px] font-mono text-[#777]">before you run</span>
              </div>
              <JsonBlock data={result.before} label="user #1" muted />
            </div>

            {/* After */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="nb-label mb-0">After {active}</p>
                <span className="text-[11px] font-mono text-[#777]">{hasRun ? `answer: ${result.response.status}` : 'click Run to see'}</span>
              </div>
              <AnimatePresence mode="wait">
                {hasRun ? (
                  <motion.div
                    key={`${active}-after-${animKey}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {active === 'POST' ? (
                      <div className="space-y-3">
                        <JsonBlock data={result.before} label="existing user #1 (unchanged)" muted />
                        <div className="flex items-center gap-2 text-xs font-mono text-[#666] pl-1">
                          <span className="w-5 h-[2px] bg-ink/30" /> new record added below <span className="w-5 h-[2px] bg-ink/30" />
                        </div>
                        <JsonBlock data={result.added} label="newly created user #2" highlightKeys={['id', 'name', 'email', 'role']} />
                      </div>
                    ) : (
                      <JsonBlock
                        data={result.after}
                        label={result.removed ? 'user #1' : 'user #1'}
                        highlightKeys={result.changed}
                      />
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-4 border-2 border-dashed border-ink/25 rounded-[10px] bg-[#FBFAF3] min-h-[160px] flex items-center justify-center text-center"
                  >
                    <div>
                      <p className="font-display font-bold text-ink">Click "{info.actionLabel}"</p>
                      <p className="text-sm text-[#666] mt-1">to see what this method does to the data.</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Response + explanation */}
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-4">
            <div className="p-4 bg-[#FBFAF3] border-2 border-ink rounded-xl">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-2">Answer from the server</p>
              {hasRun ? (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="nb-badge" style={{ background: info.accent }}>{result.response.status} {result.response.status === 201 ? 'Created' : 'OK'}</span>
                    <span className="text-xs font-mono text-[#666]">application/json</span>
                  </div>
                  <pre className="m-0 text-[12px] leading-6 font-mono text-ink overflow-auto max-h-[180px]">{JSON.stringify(result.response.body, null, 2)}</pre>
                </div>
              ) : (
                <p className="text-sm text-[#888] font-mono">Response will appear after you run the request.</p>
              )}
            </div>
            <div className="p-4 bg-[#F2F4FF] border-2 border-ink rounded-xl">
              <div className="flex items-start gap-2">
                <Info size={16} className="mt-0.5 text-[#4f5fb8] flex-shrink-0" />
                <div>
                  <p className="font-display font-bold text-sm text-ink mb-1">Remember this</p>
                  <p className="text-sm text-[#444] leading-relaxed">
                    {hasRun ? info.resultNote : "Pick a method and run it. Pay attention to what changes in the data — and what doesn't."}
                  </p>
                  {active === 'PUT' && hasRun && (
                    <p className="text-sm text-[#444] mt-2 leading-relaxed">
                      <span className="font-semibold text-ink">Compare with PATCH:</span> PATCH would keep the fields you didn't mention.
                    </p>
                  )}
                  {active === 'PATCH' && hasRun && (
                    <p className="text-sm text-[#444] mt-2 leading-relaxed">
                      <span className="font-semibold text-ink">Compare with PUT:</span> PUT would replace the whole record (and drop missing fields).
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-white border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
          <p className="text-sm text-[#555]">
            <span className="font-semibold text-ink">Quick rule of thumb:</span> GET reads, POST creates, PUT replaces, PATCH edits, DELETE removes.
          </p>
        </div>
      </div>
    </div>
  );
}
