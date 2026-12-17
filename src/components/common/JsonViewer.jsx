import { useState } from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

function Token({ value }) {
  if (value === null) return <span className="json-null">null</span>;
  if (typeof value === 'string') return <span className="json-string">"{value}"</span>;
  if (typeof value === 'number') return <span className="json-number">{String(value)}</span>;
  if (typeof value === 'boolean') return <span className="json-boolean">{String(value)}</span>;
  return <span>{String(value)}</span>;
}

function CollectionNode({ name, value, depth, defaultExpanded }) {
  const [open, setOpen] = useState(depth < defaultExpanded);
  const entries = Array.isArray(value)
    ? value.map((v, i) => [i, v])
    : Object.entries(value);
  const isArray = Array.isArray(value);
  const brackets = isArray ? ['[', ']'] : ['{', '}'];
  const preview = isArray ? `Array(${value.length})` : `{${Object.keys(value).length} keys}`;

  return (
    <div className="font-mono text-[13px] leading-6">
      <div className="flex items-start">
        <button
          onClick={() => setOpen((o) => !o)}
          className="mt-1 mr-1 p-0.5 rounded hover:bg-[#efece2] text-[#555] flex-shrink-0"
          aria-label={open ? 'Collapse' : 'Expand'}
        >
          {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </button>
        <div>
          {name !== null && (
            <>
              <span className="json-key">"{name}"</span>
              <span className="json-punct">: </span>
            </>
          )}
          <span className="json-punct">{brackets[0]}</span>
          {!open && (
            <button onClick={() => setOpen(true)} className="mx-1 text-[#888] hover:text-ink">
              {preview}
            </button>
          )}
          {!open && <span className="json-punct">{brackets[1]}</span>}
        </div>
      </div>
      {open && (
        <div className="ml-5 pl-3 border-l-2 border-dashed border-[#d8d5ca]">
          {entries.map(([k, v], idx) => (
            <div key={String(k)} className="py-0.5">
              {v !== null && typeof v === 'object' ? (
                <CollectionNode
                  name={isArray ? null : k}
                  value={v}
                  depth={depth + 1}
                  defaultExpanded={defaultExpanded}
                />
              ) : (
                <div className="pl-5">
                  {!isArray && (
                    <>
                      <span className="json-key">"{k}"</span>
                      <span className="json-punct">: </span>
                    </>
                  )}
                  <Token value={v} />
                  {idx < entries.length - 1 && <span className="json-punct">,</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {open && (
        <div className="pl-5">
          <span className="json-punct">{brackets[1]}</span>
        </div>
      )}
    </div>
  );
}

export default function JsonViewer({ data, className = '', defaultExpanded = 2, emptyMessage = 'No data to display.' }) {
  if (data === undefined) {
    return <p className="text-sm text-[#777] font-mono p-4">{emptyMessage}</p>;
  }

  const isCollection = data !== null && typeof data === 'object';

  return (
    <div className={`p-4 bg-[#FBFAF3] border-2 border-ink rounded-[10px] overflow-auto ${className}`}>
      {isCollection ? (
        <CollectionNode name={null} value={data} depth={0} defaultExpanded={defaultExpanded} />
      ) : (
        <div className="font-mono text-[13px]">
          <Token value={data} />
        </div>
      )}
    </div>
  );
}
