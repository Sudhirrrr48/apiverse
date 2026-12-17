import { useState, useRef, useCallback } from 'react';
import { FlaskConical } from 'lucide-react';
import ResourceSidebar from '../components/simulator/ResourceSidebar';
import RequestPanel, { getBodyTemplate } from '../components/simulator/RequestPanel';
import ResponsePanel from '../components/simulator/ResponsePanel';
import VisualFlow from '../components/simulator/VisualFlow';
import Toast from '../components/common/Toast';
import { simulateRequest, resetSimulatorData } from '../services/apiSimulator';

const DEFAULT_HEADERS = '{\n  "Accept": "application/json",\n  "Content-Type": "application/json"\n}';

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export default function Simulator() {
  const [activeResource, setActiveResource] = useState('users');
  const [selectedEndpoint, setSelectedEndpoint] = useState({ method: 'GET', path: '/users', label: 'List users' });
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('/users');
  const [headers, setHeaders] = useState(DEFAULT_HEADERS);
  const [body, setBody] = useState(getBodyTemplate('users', 'POST'));
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState(-1);
  const [flowMessage, setFlowMessage] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'info' });
  const [confirmReset, setConfirmReset] = useState(false);
  const runIdRef = useRef(0);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast({ message: '', type: 'info' }), 2600);
  };

  const handleSelectEndpoint = (ep) => {
    setSelectedEndpoint(ep);
    setMethod(ep.method);
    setUrl(ep.path);
    if (['POST', 'PUT', 'PATCH'].includes(ep.method)) {
      const resource = ep.path.split('/').filter(Boolean)[0] || activeResource;
      setBody(getBodyTemplate(resource, ep.method));
    }
    setStage(-1);
    setFlowMessage(`Selected ${ep.method} ${ep.path}. Ready to send.`);
  };

  const handleResourceChange = (resource) => {
    setActiveResource(resource);
    const defaultEp = { method: 'GET', path: `/${resource}`, label: `List ${resource}` };
    handleSelectEndpoint(defaultEp);
  };

  const handleMethodChange = (newMethod) => {
    setMethod(newMethod);
    const resource = url.split('/').filter(Boolean)[0] || activeResource;
    if (['POST', 'PUT', 'PATCH'].includes(newMethod)) {
      setBody((prev) => {
        const trimmed = (prev || '').trim();
        if (!trimmed || trimmed === '{\n  \n}' || trimmed === '{}') {
          return getBodyTemplate(resource, newMethod);
        }
        return prev;
      });
    }
  };

  const handleSend = useCallback(async () => {
    if (loading) return;
    const thisRun = ++runIdRef.current;
    setLoading(true);
    setResponse(null);
    setConfirmReset(false);

    const resource = url.split('/').filter(Boolean)[0] || 'resource';
    const prettyTarget = `${method.toUpperCase()} ${url}`;

    try {
      setStage(0);
      setFlowMessage(`You triggered a request: ${prettyTarget}.`);
      await sleep(450);
      if (runIdRef.current !== thisRun) return;

      setStage(1);
      setFlowMessage(`The app built an HTTP ${method.toUpperCase()} request for ${url}.`);
      await sleep(550);
      if (runIdRef.current !== thisRun) return;

      setStage(2);
      setFlowMessage(`Request sent to the ${resource} endpoint. The server is processing it...`);
      const res = await simulateRequest({ method, url, body, headers });
      if (runIdRef.current !== thisRun) return;

      setStage(3);
      const okMsg = res.ok
        ? `Server responded with ${res.status} ${res.statusText}.`
        : `Server responded with an error: ${res.status} ${res.statusText}.`;
      setFlowMessage(okMsg);
      await sleep(600);
      if (runIdRef.current !== thisRun) return;

      setResponse(res);
      setStage(4);
      setFlowMessage(
        res.ok
          ? `UI updated with the response. ${res.body?.message || 'Done.'}`
          : `UI shows the error response. ${res.body?.message || 'Check the details on the right.'}`
      );
      showToast(res.ok ? `Request completed: ${res.status} ${res.statusText}` : `Request failed: ${res.status} ${res.statusText}`, res.ok ? 'success' : 'error');
    } catch (e) {
      setStage(4);
      setFlowMessage('Something went wrong while running the simulation.');
      setResponse({
        status: 500,
        statusText: 'Internal Error',
        ok: false,
        headers: { 'content-type': 'application/json; charset=utf-8' },
        body: { error: 'Simulation Error', message: e.message || 'Unknown error' },
        timeMs: 0,
      });
      showToast('Simulation error. See response panel.', 'error');
    } finally {
      if (runIdRef.current === thisRun) setLoading(false);
    }
  }, [method, url, body, headers, loading]);

  const handleResetData = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      showToast('Click "Reset data" again to confirm. This clears your saved playground changes.', 'info');
      window.setTimeout(() => setConfirmReset(false), 4000);
      return;
    }
    resetSimulatorData();
    setConfirmReset(false);
    setResponse(null);
    setStage(-1);
    setFlowMessage('Playground data was reset to the original demo records.');
    showToast('Playground data reset to defaults.', 'success');
  };

  return (
    <div className="py-8 md:py-10">
      <div className="container-page">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="section-kicker">Practice area</p>
            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink">
              Visual API Simulator
            </h1>
            <p className="mt-3 text-[#555] text-lg max-w-2xl">
              Build a request, send it, and watch what happens. Your changes are saved in this browser, so you can come back later.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#666] bg-white border-2 border-ink rounded-lg px-3 py-2 shadow-[2px_2px_0px_#171717] self-start">
            <FlaskConical size={14} className="text-[#6a8f1a]" />
            Pretend server • saved in your browser
          </div>
        </div>

        <div className="playground-grid mb-5">
          <ResourceSidebar
            activeResource={activeResource}
            onResourceChange={handleResourceChange}
            selected={selectedEndpoint}
            onSelect={handleSelectEndpoint}
          />
          <RequestPanel
            method={method}
            url={url}
            headers={headers}
            body={body}
            onMethodChange={handleMethodChange}
            onUrlChange={setUrl}
            onHeadersChange={setHeaders}
            onBodyChange={setBody}
            onSend={handleSend}
            onReset={handleResetData}
            loading={loading}
            activeResource={activeResource}
          />
          <ResponsePanel response={response} loading={loading} />
        </div>

        <VisualFlow
          currentStage={stage}
          message={flowMessage}
          method={method}
          url={url}
          status={response?.status}
        />

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
            <p className="font-display font-bold text-sm text-ink mb-1">Try this</p>
            <p className="text-sm text-[#555]">Send <span className="font-mono text-ink">GET /users</span>, then <span className="font-mono text-ink">POST /users</span> with a new name, then GET again to see your new user.</p>
          </div>
          <div className="p-4 bg-[#FFF9E6] border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
            <p className="font-display font-bold text-sm text-ink mb-1">Your changes stay here</p>
            <p className="text-sm text-[#555]">Adds, edits, and deletes are saved in this browser. Refresh the page — your data is still there.</p>
          </div>
          <div className="p-4 bg-[#F2F4FF] border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
            <p className="font-display font-bold text-sm text-ink mb-1">Nothing real is sent</p>
            <p className="text-sm text-[#555]">There is no real server. The "server" is just JavaScript acting like one, so you can learn safely.</p>
          </div>
        </div>
      </div>

      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'info' })} />
    </div>
  );
}
