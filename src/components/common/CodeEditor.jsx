import Editor from '@monaco-editor/react';

export default function CodeEditor({
  value,
  onChange,
  language = 'json',
  height = '220px',
  readOnly = false,
  className = '',
}) {
  return (
    <div className={`monaco-wrap ${className}`}>
      <Editor
        height={height}
        language={language}
        value={value}
        onChange={(v) => onChange?.(v ?? '')}
        theme="light"
        options={{
          minimap: { enabled: false },
          fontSize: 13,
          lineHeight: 22,
          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
          scrollBeyondLastLine: false,
          wordWrap: 'on',
          padding: { top: 12, bottom: 12 },
          renderLineHighlight: 'line',
          overviewRulerLanes: 0,
          hideCursorInOverviewRuler: true,
          scrollbar: { verticalScrollbarSize: 8, horizontalScrollbarSize: 8 },
          lineNumbersMinChars: 3,
          glyphMargin: false,
          folding: true,
          tabSize: 2,
          readOnly,
          domReadOnly: readOnly,
          automaticLayout: true,
        }}
        loading={
          <div className="p-4 font-mono text-sm text-[#777] bg-[#FBFAF3]" style={{ height }}>
            Loading editor...
          </div>
        }
      />
    </div>
  );
}
