import { useState } from 'react';
import { Play, Code2, ChevronRight, Lightbulb } from 'lucide-react';
import JsonViewer from '../components/common/JsonViewer';
import Toast from '../components/common/Toast';

const JS_SNIPPET = `// 1. We call fetch() with the API URL.
//    fetch() sends an HTTP GET request.
fetch("https://jsonplaceholder.typicode.com/users/1")

  // 2. The server responds. We convert the response to JSON.
  .then((response) => response.json())

  // 3. Now we have the data. We can use it in our app.
  .then((data) => {
    console.log("User name:", data.name);
    console.log(data);
  })

  // 4. If something goes wrong (network error, bad URL), we catch it.
  .catch((error) => {
    console.error("Request failed:", error.message);
  });`;

const JS_EXPLANATIONS = {
  1: "fetch() is the browser's built-in way to make HTTP requests. Here we give it a URL - by default it sends a GET request.",
  2: "The server sends back a Response object. .json() reads the body and parses it into a JavaScript object we can use.",
  3: "This is where your app actually uses the data - show it on the page, store it, etc. In this example we log it.",
  4: "Networks fail. APIs go down. .catch() lets you handle errors gracefully instead of crashing your app.",
};

const REACT_SNIPPET = `import { useState, useEffect } from "react";

function UserProfile() {
  // 1. State: where we store the data, loading, and error.
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. useEffect runs after the component appears on screen.
  useEffect(() => {
    // 3. Fetch data from the API.
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((response) => {
        if (!response.ok) throw new Error("Request failed");
        return response.json();
      })
      .then((data) => {
        // 4. Save the data into state.
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        // 5. Save the error so we can show a message.
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // 6. Render different UI based on the state.
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong: {error}</p>;
  return <h1>Hello, {user.name}!</h1>;
}`;

const REACT_EXPLANATIONS = {
  1: "We create three pieces of state: the user data, a loading flag, and an error. This is the standard pattern for API calls in React.",
  2: "useEffect with [] runs once when the component mounts - perfect for loading data when the page first appears.",
  3: "We call the API. Note the response.ok check - fetch() doesn't throw on 404/500, so we check manually.",
  4: "When data arrives, we store it in state. Calling setUser() tells React to re-render the component with the new data.",
  5: "If anything fails, we store the error message so the UI can show something helpful instead of breaking.",
  6: "The UI reflects the current state: loading spinner, error message, or the actual data. This is called 'conditional rendering'.",
};

const EXPRESS_SNIPPET = `// server.js (runs on a server, not in the browser)
import express from "express";
const app = express();

// 1. Define a route: when someone sends GET /api/users...
app.get("/api/users", (req, res) => {
  // 2. This is where you'd normally query a database.
  const users = [
    { id: 1, name: "Rahul Sharma", role: "Student" },
    { id: 2, name: "Priya Patel", role: "Developer" }
  ];

  // 3. Send a JSON response back to the client.
  res.status(200).json({
    message: "Users fetched successfully",
    count: users.length,
    data: users
  });
});

// 4. Start the server on port 3000.
app.listen(3000, () => {
  console.log("API server running on http://localhost:3000");
});`;

const EXPRESS_EXPLANATIONS = {
  1: "This creates an endpoint. When a client sends a GET request to /api/users, this function runs.",
  2: "In a real app this would be a database query (MongoDB, PostgreSQL, etc.). Here we use a hardcoded array to keep it simple.",
  3: "res.json() sends a JSON response back to the client. We also set the status code to 200 (OK).",
  4: "app.listen() starts the server. Once running, any app can send HTTP requests to it.",
};

const SIMULATED_JS_RESULT = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  city: "Gwenborough",
  company: "Romaguera-Crona"
};

const SIMULATED_REACT_RESULT = {
  name: "Leanne Graham",
  email: "Sincere@april.biz",
  role: "User from API"
};

const SIMULATED_EXPRESS_RESULT = {
  message: "Users fetched successfully",
  count: 2,
  data: [
    { id: 1, name: "Rahul Sharma", role: "Student" },
    { id: 2, name: "Priya Patel", role: "Developer" }
  ]
};

function parseLineExplanations(text) {
  const map = {};
  const lines = text.split('\n');
  lines.forEach((line, idx) => {
    const m = line.match(/\/\/\s*(\d+)\./);
    if (m) map[idx + 1] = Number(m[1]);
  });
  return map;
}

function CodeWithExplanations({ code, activeLine, onLineClick }) {
  const lineMap = parseLineExplanations(code);
  const lines = code.split('\n');

  return (
    <div className="border-2 border-ink rounded-[10px] overflow-hidden shadow-[2px_2px_0px_#171717] bg-[#FBFAF3]">
      <div className="overflow-auto max-h-[420px]">
        <table className="w-full border-collapse font-mono text-[12px] leading-6">
          <tbody>
            {lines.map((line, i) => {
              const lineNum = i + 1;
              const expKey = lineMap[lineNum];
              const isClickable = !!expKey;
              const isActive = activeLine === lineNum;
              return (
                <tr
                  key={i}
                  onClick={() => isClickable && onLineClick(isActive ? null : lineNum)}
                  className={`${isClickable ? 'cursor-pointer' : ''} ${isActive ? 'bg-sunny/40' : isClickable ? 'hover:bg-[#f0eee4]' : ''}`}
                >
                  <td className="select-none text-right pr-3 pl-3 py-0 text-[#aaa] w-[44px] align-top border-r border-ink/10">
                    {lineNum}
                  </td>
                  <td className="pl-4 pr-4 py-0 whitespace-pre text-ink align-top">
                    {line || ' '}
                    {isClickable && (
                      <span className="inline-block ml-2 text-[10px] text-[#888] font-sans align-middle">← click</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ExplanationPanel({ code, explanations, activeLine }) {
  const lineMap = parseLineExplanations(code);
  const expKey = activeLine ? lineMap[activeLine] : null;
  const text = expKey ? explanations[expKey] : null;

  return (
    <div className="p-4 bg-[#F2F4FF] border-2 border-ink rounded-xl min-h-[84px]">
      <div className="flex items-start gap-2">
        <Lightbulb size={16} className="mt-0.5 text-[#4f5fb8] flex-shrink-0" />
        <div>
          <p className="font-display font-bold text-sm text-ink mb-1">
            {text ? `Line ${activeLine} explained` : 'Click a highlighted line'}
          </p>
          <p className="text-sm text-[#444] leading-relaxed">
            {text || 'Lines with numbers have notes. Click one to read it in simple English.'}
          </p>
        </div>
      </div>
    </div>
  );
}

function ResultPanel({ title, result, status, note, children }) {
  return (
    <div className="p-4 bg-white border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <p className="font-display font-bold text-sm text-ink">{title}</p>
        {status && <span className="nb-badge" style={{ background: '#D9F99D', color: '#365314' }}>{status}</span>}
      </div>
      {children}
      {note && <p className="mt-3 text-xs text-[#666] font-mono">{note}</p>}
    </div>
  );
}

export default function IntegrationLab() {
  const [jsResult, setJsResult] = useState(null);
  const [jsLoading, setJsLoading] = useState(false);
  const [jsActiveLine, setJsActiveLine] = useState(null);

  const [reactResult, setReactResult] = useState(null);
  const [reactLoading, setReactLoading] = useState(false);
  const [reactActiveLine, setReactActiveLine] = useState(null);
  const [reactStage, setReactStage] = useState('idle');

  const [expressResult, setExpressResult] = useState(null);
  const [expressLoading, setExpressLoading] = useState(false);
  const [expressActiveLine, setExpressActiveLine] = useState(null);

  const [toast, setToast] = useState({ message: '', type: 'info' });
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast({ message: '', type: 'info' }), 2400);
  };

  const runJs = async () => {
    setJsLoading(true);
    setJsResult(null);
    await new Promise((r) => setTimeout(r, 900));
    setJsResult(SIMULATED_JS_RESULT);
    setJsLoading(false);
    showToast('Fetch completed (simulated response).', 'success');
  };

  const runReact = async () => {
    setReactLoading(true);
    setReactResult(null);
    setReactStage('loading');
    await new Promise((r) => setTimeout(r, 1100));
    setReactResult(SIMULATED_REACT_RESULT);
    setReactStage('done');
    setReactLoading(false);
    showToast('Component rendered with fetched data.', 'success');
  };

  const runExpress = async () => {
    setExpressLoading(true);
    setExpressResult(null);
    await new Promise((r) => setTimeout(r, 900));
    setExpressResult(SIMULATED_EXPRESS_RESULT);
    setExpressLoading(false);
    showToast('Simulated Express response received.', 'success');
  };

  return (
    <div className="py-8 md:py-10">
      <div className="container-page">
        <div className="max-w-3xl mb-8">
          <p className="section-kicker">Connect the dots</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink">API Integration Lab</h1>
          <p className="mt-3 text-lg text-[#555]">
            See how code talks to an API. Click the numbered lines to read what each one does, then press Run.
          </p>
        </div>

        <div className="space-y-8">
          <section className="nb-card bg-white p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sunny border-2 border-ink rounded-xl flex items-center justify-center shadow-[3px_3px_0px_#171717] flex-shrink-0">
                  <Code2 size={22} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Example 1</p>
                  <h2 className="font-display font-bold text-2xl text-ink">JavaScript: ask for data</h2>
                  <p className="text-[#555] mt-1">The simplest way to call an API from the browser.</p>
                </div>
              </div>
              <button onClick={runJs} disabled={jsLoading} className="nb-btn nb-btn-primary flex-shrink-0">
                <Play size={16} /> {jsLoading ? 'Running...' : 'Run code'}
              </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-5">
              <div className="space-y-3">
                <CodeWithExplanations code={JS_SNIPPET} activeLine={jsActiveLine} onLineClick={setJsActiveLine} />
                <ExplanationPanel code={JS_SNIPPET} explanations={JS_EXPLANATIONS} activeLine={jsActiveLine} />
              </div>
              <div>
                <ResultPanel title="Console / result" status={jsResult ? '200 OK' : null} note="Simulated response shown for a reliable demo.">
                  {jsLoading ? (
                    <div className="h-[220px] flex items-center justify-center font-mono text-sm text-[#666]">Fetching user...</div>
                  ) : jsResult ? (
                    <JsonViewer data={jsResult} className="max-h-[300px]" defaultExpanded={2} />
                  ) : (
                    <div className="h-[220px] border-2 border-dashed border-ink/20 rounded-[10px] bg-[#FBFAF3] flex items-center justify-center text-sm text-[#777] font-mono">Run the code to see the result.</div>
                  )}
                </ResultPanel>
              </div>
            </div>
          </section>

          <section className="nb-card bg-white p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-periwinkle border-2 border-ink rounded-xl flex items-center justify-center shadow-[3px_3px_0px_#171717] flex-shrink-0">
                  <Code2 size={22} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Example 2</p>
                  <h2 className="font-display font-bold text-2xl text-ink">React: show data on a page</h2>
                  <p className="text-[#555] mt-1">Get data when the page loads, and show loading or errors too.</p>
                </div>
              </div>
              <button onClick={runReact} disabled={reactLoading} className="nb-btn nb-btn-primary flex-shrink-0">
                <Play size={16} /> {reactLoading ? 'Running...' : 'Run example'}
              </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-5">
              <div className="space-y-3">
                <CodeWithExplanations code={REACT_SNIPPET} activeLine={reactActiveLine} onLineClick={setReactActiveLine} />
                <ExplanationPanel code={REACT_SNIPPET} explanations={REACT_EXPLANATIONS} activeLine={reactActiveLine} />
              </div>
              <div className="space-y-4">
                <ResultPanel title="What the user sees" status={reactStage === 'done' ? 'Rendered' : null} note="This simulates the component's three states: loading, error, success.">
                  <div className="min-h-[140px] border-2 border-ink rounded-[10px] bg-[#FBFAF3] p-4 flex items-center justify-center">
                    {reactStage === 'idle' && <p className="text-sm text-[#777] font-mono text-center">Component hasn't loaded data yet.<br/>Click "Run example".</p>}
                    {reactStage === 'loading' && (
                      <div className="text-center">
                        <div className="flex justify-center gap-2 mb-2">
                          {[0, 1, 2].map((i) => <span key={i} className="w-2.5 h-2.5 bg-periwinkle border-2 border-ink rounded-sm animate-bounce" style={{ animationDelay: `${i * 120}ms` }} />)}
                        </div>
                        <p className="font-mono text-sm text-[#666]">Loading...</p>
                      </div>
                    )}
                    {reactStage === 'done' && reactResult && (
                      <div className="w-full">
                        <p className="font-mono text-[10px] text-[#777] uppercase tracking-wider mb-2">Rendered UI</p>
                        <div className="p-4 bg-white border-2 border-ink rounded-lg shadow-[2px_2px_0px_#171717]">
                          <h3 className="font-display font-bold text-2xl text-ink">Hello, {reactResult.name}!</h3>
                          <p className="text-sm text-[#555] mt-1">{reactResult.email}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </ResultPanel>
                {reactResult && (
                  <div className="p-4 bg-[#FBFAF3] border-2 border-ink rounded-xl">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-2">Data stored in state</p>
                    <pre className="m-0 text-[12px] leading-6 font-mono text-ink overflow-auto">{JSON.stringify(reactResult, null, 2)}</pre>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="nb-card bg-white p-5 sm:p-6">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-5">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-lime border-2 border-ink rounded-xl flex items-center justify-center shadow-[3px_3px_0px_#171717] flex-shrink-0">
                  <Code2 size={22} />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Example 3</p>
                  <h2 className="font-display font-bold text-2xl text-ink">Express: the server side (idea)</h2>
                  <p className="text-[#555] mt-1">What a server looks like. It does not run here — we just pretend to send back the answer.</p>
                </div>
              </div>
              <button onClick={runExpress} disabled={expressLoading} className="nb-btn nb-btn-primary flex-shrink-0">
                <Play size={16} /> {expressLoading ? 'Running...' : 'Simulate request'}
              </button>
            </div>

            <div className="mb-5 p-4 bg-[#FFF9E6] border-2 border-ink rounded-xl">
              <p className="text-sm text-[#555]">
                <span className="font-semibold text-ink">How it connects:</span> A React app sends a request → an Express route receives it → the server sends back JSON → React displays it. Same request/response cycle you learned earlier.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs">
                {['React app', 'HTTP request', 'Express route', 'JSON response', 'React UI'].map((step, i, arr) => (
                  <span key={step} className="inline-flex items-center gap-2">
                    <span className="px-2 py-1 bg-white border border-ink/30 rounded">{step}</span>
                    {i < arr.length - 1 && <ChevronRight size={14} className="text-[#888]" />}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-5">
              <div className="space-y-3">
                <CodeWithExplanations code={EXPRESS_SNIPPET} activeLine={expressActiveLine} onLineClick={setExpressActiveLine} />
                <ExplanationPanel code={EXPRESS_SNIPPET} explanations={EXPRESS_EXPLANATIONS} activeLine={expressActiveLine} />
              </div>
              <div>
                <ResultPanel title="Simulated server response" status={expressResult ? '200 OK' : null} note="This is a simulated response showing what Express would return.">
                  {expressLoading ? (
                    <div className="h-[220px] flex items-center justify-center font-mono text-sm text-[#666]">Processing request...</div>
                  ) : expressResult ? (
                    <JsonViewer data={expressResult} className="max-h-[300px]" defaultExpanded={2} />
                  ) : (
                    <div className="h-[220px] border-2 border-dashed border-ink/20 rounded-[10px] bg-[#FBFAF3] flex items-center justify-center text-sm text-[#777] font-mono">Simulate a request to see the response.</div>
                  )}
                </ResultPanel>
              </div>
            </div>
          </section>
        </div>
      </div>

      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'info' })} />
    </div>
  );
}
