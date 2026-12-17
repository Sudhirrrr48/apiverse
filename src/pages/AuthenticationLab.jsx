import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, KeyRound, ShieldCheck, ShieldX, ArrowRight, CheckCircle2, XCircle, Eye, EyeOff, RefreshCcw } from 'lucide-react';
import CodeEditor from '../components/common/CodeEditor';
import Toast from '../components/common/Toast';

const DEMO_USER = { username: 'rahul', password: 'apiverse123' };

function generateToken() {
  const rand = Math.random().toString(36).slice(2, 10);
  const time = Date.now().toString(36).slice(-6);
  return `demo_token_${time}_${rand}`;
}

const FLOW_STEPS = [
  { id: 'login', label: 'Login', icon: Lock },
  { id: 'token', label: 'Key created', icon: KeyRound },
  { id: 'send', label: 'Key sent', icon: ArrowRight },
  { id: 'validate', label: 'Server checks key', icon: ShieldCheck },
  { id: 'response', label: 'Response', icon: CheckCircle2 },
];

export default function AuthenticationLab() {
  const [username, setUsername] = useState('rahul');
  const [password, setPassword] = useState('apiverse123');
  const [showPassword, setShowPassword] = useState(false);
  const [token, setToken] = useState('');
  const [loginStatus, setLoginStatus] = useState('idle'); // idle | success | error
  const [requestWithToken, setRequestWithToken] = useState(null); // null | 'with' | 'without'
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'info' });

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast({ message: '', type: 'info' }), 2600);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (username.trim() === DEMO_USER.username && password === DEMO_USER.password) {
      const newToken = generateToken();
      setToken(newToken);
      setLoginStatus('success');
      setResponse(null);
      setRequestWithToken(null);
      showToast('You are in. Key created.', 'success');
    } else {
      setLoginStatus('error');
      showToast('Wrong details. Try rahul / apiverse123.', 'error');
    }
  };

  const handleSendRequest = async (withToken) => {
    if (!token && withToken) {
      showToast('Log in first to get a key.', 'error');
      return;
    }
    setLoading(true);
    setRequestWithToken(withToken ? 'with' : 'without');
    setResponse(null);
    await new Promise((r) => setTimeout(r, 800));
    if (withToken) {
      setResponse({
        status: 200,
        statusText: 'OK',
        ok: true,
        body: {
          message: 'Access granted. Token is valid.',
          user: { id: 1, name: 'Rahul Sharma', role: 'Student' },
          note: 'The server checked your token and allowed the request.'
        }
      });
      showToast('The page opened (200 OK).', 'success');
    } else {
      setResponse({
        status: 401,
        statusText: 'Unauthorized',
        ok: false,
        body: {
          error: 'Unauthorized',
          message: 'Missing or invalid access token.',
          hint: 'Include the Authorization header with a valid Bearer token.'
        }
      });
      showToast('The page said no (401).', 'error');
    }
    setLoading(false);
  };

  const handleReset = () => {
    setToken('');
    setLoginStatus('idle');
    setResponse(null);
    setRequestWithToken(null);
    setUsername('rahul');
    setPassword('apiverse123');
  };

  const headerValue = token ? `Bearer ${token}` : 'Bearer <your_token_here>';
  const requestPreview = {
    method: 'GET',
    url: '/profile',
    headers: {
      Accept: 'application/json',
      Authorization: requestWithToken === 'without' ? '(missing)' : headerValue
    }
  };

  const activeStep = !token
    ? 0
    : !requestWithToken
    ? 1
    : loading
    ? 3
    : response
    ? 4
    : 2;

  return (
    <div className="py-8 md:py-10">
      <div className="container-page">
        <div className="max-w-3xl mb-8">
          <p className="section-kicker">How access works</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink">Authentication Playground</h1>
          <p className="mt-3 text-lg text-[#555]">
            Log in, get a digital key, and see how you use it to open a protected page.
          </p>
        </div>

        <div className="p-4 mb-6 bg-[#FFF9E6] border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717] flex items-start gap-3">
          <div className="w-9 h-9 bg-sunny border-2 border-ink rounded-lg flex items-center justify-center flex-shrink-0">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="font-display font-bold text-sm text-ink">Safe simulation</p>
            <p className="text-sm text-[#555] mt-0.5">This is a learning demo. The token is fake, no real account is created, and nothing is sent to an authentication provider.</p>
          </div>
        </div>

        {/* Flow */}
        <div className="nb-card bg-white p-5 mb-6">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-3">The flow</p>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {FLOW_STEPS.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === activeStep;
              const isDone = i < activeStep;
              return (
                <div
                  key={step.id}
                  className={`p-3 border-2 border-ink rounded-xl ${isActive ? 'shadow-[3px_3px_0px_#171717]' : 'shadow-[2px_2px_0px_#171717]'}`}
                  style={{ background: isDone ? '#F7F6EF' : isActive ? '#C7F464' : '#FFFFFF', opacity: !isActive && !isDone ? 0.6 : 1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 bg-white border-2 border-ink rounded-md flex items-center justify-center">
                      {isDone ? <CheckCircle2 size={15} /> : <Icon size={15} />}
                    </div>
                    <span className="font-mono text-[10px] text-[#777]">0{i + 1}</span>
                  </div>
                  <p className="font-display font-bold text-xs text-ink leading-tight">{step.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 items-start">
          {/* Left: Login + Token */}
          <div className="space-y-5">
            <div className="nb-card bg-white p-5">
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Step 1</p>
                  <h2 className="font-display font-bold text-xl text-ink">Log in (practice)</h2>
                </div>
                <button onClick={handleReset} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold bg-white border-2 border-ink rounded-md shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717] transition-all">
                  <RefreshCcw size={13} /> Reset
                </button>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="nb-label" htmlFor="auth-user">Username</label>
                  <input id="auth-user" className="nb-input font-mono" value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="off" />
                </div>
                <div>
                  <label className="nb-label" htmlFor="auth-pass">Password</label>
                  <div className="relative">
                    <input
                      id="auth-pass"
                      type={showPassword ? 'text' : 'password'}
                      className="nb-input font-mono pr-11"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#666] hover:text-ink"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  <p className="mt-2 text-xs font-mono text-[#777]">Demo credentials: <span className="text-ink">rahul</span> / <span className="text-ink">apiverse123</span></p>
                </div>

                <button type="submit" className="nb-btn nb-btn-primary">
                  <Lock size={16} /> Log in
                </button>
              </form>

              {loginStatus === 'error' && (
                <div className="mt-4 p-3 bg-[#FEF2F2] border-2 border-[#dc2626] rounded-lg text-sm text-[#7f1d1d]">
                  Those details are not right. Use the practice username and password shown above.
                </div>
              )}
            </div>

            <div className="nb-card bg-white p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Step 2</p>
              <h2 className="font-display font-bold text-xl text-ink mb-4">Your digital key</h2>

              {token ? (
                <div className="space-y-4">
                  <div className="p-4 bg-[#ECFCCB] border-2 border-ink rounded-xl">
                    <p className="text-[10px] font-mono uppercase tracking-wider text-[#556b1a] mb-2">Key (fake)</p>
                    <p className="font-mono text-sm text-ink break-all">{token}</p>
                  </div>
                  <p className="text-sm text-[#555] leading-relaxed">
                    In a real app, the server gives you this key after you log in. Your app keeps it and sends it with later requests to show who you are.
                  </p>
                </div>
              ) : (
                <div className="p-6 border-2 border-dashed border-ink/25 rounded-[10px] bg-[#FBFAF3] text-center">
                  <div className="w-12 h-12 bg-white border-2 border-ink rounded-xl flex items-center justify-center mx-auto mb-3 shadow-[2px_2px_0px_#171717]">
                    <KeyRound size={22} className="text-[#888]" />
                  </div>
                  <p className="font-display font-bold text-ink">No key yet</p>
                  <p className="text-sm text-[#666] mt-1">Log in to get a practice key.</p>
                </div>
              )}
            </div>
          </div>

          {/* Right: Request + Response */}
          <div className="space-y-5">
            <div className="nb-card bg-white p-5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Step 3</p>
              <h2 className="font-display font-bold text-xl text-ink mb-2">Ask for a protected page</h2>
              <p className="text-sm text-[#555] mb-4">The <span className="font-mono">/profile</span> page needs your key. Try both buttons.</p>

              <div className="p-4 bg-[#FBFAF3] border-2 border-ink rounded-xl mb-4">
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-2">Request preview</p>
                <pre className="m-0 text-[12px] leading-6 font-mono text-ink overflow-auto">{JSON.stringify(requestPreview, null, 2)}</pre>
              </div>

              <div className="flex flex-wrap gap-3">
                <button onClick={() => handleSendRequest(true)} disabled={loading} className="nb-btn nb-btn-primary">
                  <ShieldCheck size={16} /> Send with my key
                </button>
                <button onClick={() => handleSendRequest(false)} disabled={loading} className="nb-btn nb-btn-secondary">
                  <ShieldX size={16} /> Send without a key
                </button>
              </div>
            </div>

            <div className="nb-card bg-white p-5">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Step 4</p>
                  <h2 className="font-display font-bold text-xl text-ink">What the server says</h2>
                </div>
                {response && (
                  <span className="nb-badge font-bold" style={{ background: response.ok ? '#D9F99D' : '#FECACA', color: response.ok ? '#365314' : '#991b1b' }}>
                    {response.status} {response.statusText}
                  </span>
                )}
              </div>

              <div className="min-h-[220px] border-2 border-ink rounded-[10px] bg-[#FBFAF3] overflow-hidden">
                <AnimatePresence mode="wait">
                  {loading && (
                    <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-[220px] flex flex-col items-center justify-center">
                      <div className="flex gap-2 mb-3">
                        {[0,1,2].map((i) => <span key={i} className="w-3 h-3 bg-periwinkle border-2 border-ink rounded-sm animate-bounce" style={{animationDelay: `${i*120}ms`}} />)}
                      </div>
                      <p className="font-mono text-sm text-[#666]">Checking your key...</p>
                    </motion.div>
                  )}
                  {!loading && response && (
                    <motion.div key={response.status + '-' + requestWithToken} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="p-4">
                      <div className="flex items-center gap-2 mb-3">
                        {response.ok ? <CheckCircle2 size={18} className="text-[#4d7c0f]" /> : <XCircle size={18} className="text-[#b91c1c]" />}
                        <span className="font-display font-bold text-ink">{response.ok ? 'Access granted' : 'Access denied'}</span>
                      </div>
                      <pre className="m-0 text-[13px] leading-6 font-mono text-ink overflow-auto">{JSON.stringify(response.body, null, 2)}</pre>
                    </motion.div>
                  )}
                  {!loading && !response && (
                    <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-[220px] flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-12 h-12 bg-white border-2 border-ink rounded-xl flex items-center justify-center mb-3 shadow-[2px_2px_0px_#171717]">
                        <ShieldCheck size={22} className="text-[#888]" />
                      </div>
                      <p className="font-display font-bold text-ink">Nothing yet</p>
                      <p className="text-sm text-[#666] mt-1">Send a request to see how the server reacts.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-white border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
          <p className="text-sm text-[#555]">
            <span className="font-semibold text-ink">The idea:</span> The key proves you logged in. You send it with your request in the <span className="font-mono">Authorization</span> header, so the server knows who you are without asking for your password again.
          </p>
        </div>
      </div>

      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'info' })} />
    </div>
  );
}
