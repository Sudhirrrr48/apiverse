import { Clock, CheckCircle2, AlertCircle, Braces } from 'lucide-react';
import JsonViewer from '../common/JsonViewer';

function StatusPill({ status }) {
  if (!status && status !== 0) {
    return <span className="nb-badge bg-white text-[#666]">No response</span>;
  }
  const ok = status >= 200 && status < 300;
  const isClientErr = status >= 400 && status < 500;
  const isServerErr = status >= 500;
  const style = ok
    ? { background: '#D9F99D', color: '#365314' }
    : isClientErr
    ? { background: '#FED7AA', color: '#9a3412' }
    : isServerErr
    ? { background: '#FECACA', color: '#991b1b' }
    : { background: '#E5E7EB', color: '#111827' };
  return (
    <span className="nb-badge font-bold" style={style}>
      {status}
    </span>
  );
}

export default function ResponsePanel({ response, loading }) {
  const hasResponse = !!response;

  return (
    <div className="nb-card bg-white p-4 sm:p-5 h-full flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Step 2</p>
          <h2 className="font-display font-bold text-xl text-ink">What came back</h2>
        </div>
        <div className="flex items-center gap-2">
          {hasResponse && (
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#666]">
              <Clock size={13} />
              {response.timeMs} ms
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg">
          <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-1">Status</p>
          <div className="flex items-center gap-2 flex-wrap">
            <StatusPill status={response?.status} />
            <span className="text-sm font-semibold text-ink">{response?.statusText || '—'}</span>
          </div>
        </div>
        <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg">
          <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-1">Format</p>
          <p className="text-sm font-mono text-ink truncate">
            {response?.headers?.['content-type'] || '—'}
          </p>
        </div>
      </div>

      <div className="mb-4">
        <p className="nb-label">Server notes</p>
        <div className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-[10px] min-h-[72px] max-h-[120px] overflow-auto">
          {hasResponse && response.headers ? (
            <div className="space-y-1">
              {Object.entries(response.headers).map(([k, v]) => (
                <div key={k} className="font-mono text-[11px] leading-5 break-all">
                  <span className="text-[#6b7280]">{k}:</span>{' '}
                  <span className="text-ink">{String(v)}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#888] font-mono">Headers will appear here.</p>
          )}
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <p className="nb-label mb-0">The answer</p>
          {hasResponse && (
            <span className={`inline-flex items-center gap-1 text-[11px] font-mono ${response.ok ? 'text-[#4d7c0f]' : 'text-[#b45309]'}`}>
              {response.ok ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
              {response.ok ? 'Success' : 'Error response'}
            </span>
          )}
        </div>
        <div className="flex-1 min-h-[220px] overflow-auto">
          {loading ? (
            <div className="h-full min-h-[220px] border-2 border-ink rounded-[10px] bg-[#FBFAF3] flex items-center justify-center p-6">
              <div className="text-center">
                <div className="flex justify-center gap-2 mb-3">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="w-3 h-3 bg-periwinkle border-2 border-ink rounded-sm animate-bounce" style={{ animationDelay: `${i * 120}ms` }} />
                  ))}
                </div>
                <p className="font-mono text-sm text-[#666]">Waiting for response...</p>
              </div>
            </div>
          ) : hasResponse ? (
            <JsonViewer data={response.body} className="min-h-[220px]" defaultExpanded={2} />
          ) : (
            <div className="h-full min-h-[220px] border-2 border-dashed border-ink/25 rounded-[10px] bg-[#FBFAF3] flex flex-col items-center justify-center p-6 text-center">
              <div className="w-12 h-12 bg-white border-2 border-ink rounded-xl flex items-center justify-center mb-3 shadow-[2px_2px_0px_#171717]">
                <Braces size={22} className="text-[#888]" />
              </div>
              <p className="font-display font-bold text-ink">Response will appear here</p>
              <p className="text-sm text-[#666] mt-1 max-w-xs">Send a request to see the status code, headers, and JSON body.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
