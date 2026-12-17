import { useState } from 'react';
import { Play, RotateCcw, AlertTriangle, CheckCircle2, ServerCrash, ShieldX, Lock, SearchX, Ban, Timer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ERRORS = [
  {
    code: 200,
    name: 'OK',
    icon: CheckCircle2,
    color: '#D9F99D',
    text: '#365314',
    meaning: 'The request worked exactly as expected.',
    example: 'You asked for a list of users, and the server returned them.',
    actionLabel: 'Simulate success',
    request: { method: 'GET', url: '/users' },
    response: {
      status: 200,
      statusText: 'OK',
      body: {
        message: 'Users fetched successfully.',
        count: 2,
        data: [
          { id: 1, name: 'Rahul Sharma' },
          { id: 2, name: 'Priya Patel' }
        ]
      }
    }
  },
  {
    code: 201,
    name: 'Created',
    icon: CheckCircle2,
    color: '#BFDBFE',
    text: '#1e3a8a',
    meaning: 'The request worked and a new resource was created.',
    example: 'You submitted a form and a new user was added.',
    actionLabel: 'Simulate create',
    request: { method: 'POST', url: '/users' },
    response: {
      status: 201,
      statusText: 'Created',
      body: {
        message: 'User created successfully.',
        data: { id: 4, name: 'Neha Singh', email: 'neha@example.com', role: 'Student' }
      }
    }
  },
  {
    code: 400,
    name: 'Bad Request',
    icon: AlertTriangle,
    color: '#FED7AA',
    text: '#9a3412',
    meaning: 'The server could not understand the request because something was wrong with it.',
    example: 'You sent broken JSON or missed a required field.',
    actionLabel: 'Send invalid JSON',
    request: { method: 'POST', url: '/users', body: '{ "name": "Neha", }' },
    response: {
      status: 400,
      statusText: 'Bad Request',
      body: {
        error: 'Bad Request',
        message: 'Invalid JSON body. Check for a missing quote, comma, or brace.',
        hint: 'JSON must be valid before the server can process it.'
      }
    }
  },
  {
    code: 401,
    name: 'Unauthorized',
    icon: Lock,
    color: '#FDE68A',
    text: '#92400e',
    meaning: 'You need to prove who you are, but no valid credentials were provided.',
    example: 'You tried to access a protected endpoint without a token.',
    actionLabel: 'Send without token',
    request: { method: 'GET', url: '/profile', headers: { Authorization: '(missing)' } },
    response: {
      status: 401,
      statusText: 'Unauthorized',
      body: {
        error: 'Unauthorized',
        message: 'Missing or invalid access token.',
        hint: 'Add an Authorization: Bearer <token> header and try again.'
      }
    }
  },
  {
    code: 403,
    name: 'Forbidden',
    icon: ShieldX,
    color: '#FBCFE8',
    text: '#9d174d',
    meaning: 'The server knows who you are, but you are not allowed to do this.',
    example: 'A student trying to delete an admin-only resource.',
    actionLabel: 'Simulate forbidden action',
    request: { method: 'DELETE', url: '/admin/settings' },
    response: {
      status: 403,
      statusText: 'Forbidden',
      body: {
        error: 'Forbidden',
        message: 'You do not have permission to perform this action.',
        hint: 'Your account is authenticated, but lacks the required role.'
      }
    }
  },
  {
    code: 404,
    name: 'Not Found',
    icon: SearchX,
    color: '#E0E7FF',
    text: '#3730a3',
    meaning: 'The server could not find what you asked for.',
    example: 'You requested /users/99 but that user does not exist.',
    actionLabel: 'Request missing user',
    request: { method: 'GET', url: '/users/99' },
    response: {
      status: 404,
      statusText: 'Not Found',
      body: {
        error: 'Not Found',
        message: 'User with id 99 was not found.',
        hint: 'Check the id or fetch the full list first.'
      }
    }
  },
  {
    code: 405,
    name: 'Method Not Allowed',
    icon: Ban,
    color: '#DDD6FE',
    text: '#5b21b6',
    meaning: 'The endpoint exists, but it does not accept this HTTP method.',
    example: 'Trying to DELETE the whole /users collection instead of one user.',
    actionLabel: 'Use wrong method',
    request: { method: 'DELETE', url: '/users' },
    response: {
      status: 405,
      statusText: 'Method Not Allowed',
      body: {
        error: 'Method Not Allowed',
        message: 'DELETE is not allowed on /users.',
        hint: 'Try DELETE /users/{id} to remove a specific user.'
      }
    }
  },
  {
    code: 429,
    name: 'Too Many Requests',
    icon: Timer,
    color: '#FECACA',
    text: '#991b1b',
    meaning: 'You sent too many requests in a short time. The server is asking you to slow down.',
    example: 'A script hitting an API hundreds of times per minute.',
    actionLabel: 'Simulate rate limit',
    request: { method: 'GET', url: '/users' },
    response: {
      status: 429,
      statusText: 'Too Many Requests',
      body: {
        error: 'Too Many Requests',
        message: 'Rate limit exceeded. Please wait before trying again.',
        retryAfter: '30 seconds'
      }
    }
  },
  {
    code: 500,
    name: 'Internal Server Error',
    icon: ServerCrash,
    color: '#FCA5A5',
    text: '#7f1d1d',
    meaning: 'Something went wrong on the server side. The request may have been fine.',
    example: 'The server crashed while processing your request.',
    actionLabel: 'Simulate server failure',
    request: { method: 'GET', url: '/users' },
    response: {
      status: 500,
      statusText: 'Internal Server Error',
      body: {
        error: 'Internal Server Error',
        message: 'Something unexpected happened on the server.',
        hint: 'The problem is not your request. Try again later or contact the API owner.'
      }
    }
  },
];

function statusPillStyle(code) {
  if (code >= 200 && code < 300) return { background: '#D9F99D', color: '#365314' };
  if (code >= 400 && code < 500) return { background: '#FED7AA', color: '#9a3412' };
  if (code >= 500) return { background: '#FECACA', color: '#991b1b' };
  return { background: '#E5E7EB', color: '#111' };
}

export default function ErrorPlayground() {
  const [activeCode, setActiveCode] = useState(404);
  const [triggered, setTriggered] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const active = ERRORS.find((e) => e.code === activeCode) || ERRORS[0];
  const Icon = active.icon;

  const handleTrigger = (err) => {
    setIsAnimating(true);
    setTriggered(null);
    setTimeout(() => {
      setTriggered(err);
      setIsAnimating(false);
    }, 450);
  };

  const handleSelect = (code) => {
    setActiveCode(code);
    setTriggered(null);
  };

  return (
    <div className="py-8 md:py-10">
      <div className="container-page">
        <div className="max-w-3xl mb-8">
          <p className="section-kicker">When things go wrong</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink">Error Playground</h1>
          <p className="mt-3 text-lg text-[#555]">
            Errors are not scary when you know what they mean. Try common API errors and see what the server says.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)] gap-5 items-start">
          {/* List */}
          <div className="nb-card bg-white p-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-3">Status codes</p>
            <div className="space-y-2">
              {ERRORS.map((err) => {
                const EIcon = err.icon;
                const isActive = activeCode === err.code;
                return (
                  <button
                    key={err.code}
                    onClick={() => handleSelect(err.code)}
                    className={`w-full flex items-center gap-3 p-3 border-2 border-ink rounded-lg text-left transition-all ${isActive ? 'translate-x-[1px] translate-y-[1px] shadow-[1px_1px_0px_#171717]' : 'shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717] bg-white'}`}
                    style={{ background: isActive ? err.color : '#fff' }}
                  >
                    <span className="w-9 h-9 bg-white border-2 border-ink rounded-md flex items-center justify-center flex-shrink-0">
                      <EIcon size={16} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono font-bold text-sm text-ink">{err.code} <span className="font-display">{err.name}</span></p>
                      <p className="text-[11px] text-[#555] truncate">{err.meaning}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail */}
          <div className="space-y-5">
            <div className="nb-card bg-white p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 border-2 border-ink rounded-xl flex items-center justify-center shadow-[3px_3px_0px_#171717]" style={{ background: active.color }}>
                    <Icon size={24} className="text-ink" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink">{active.code}</h2>
                      <span className="font-display font-bold text-xl text-[#555]">{active.name}</span>
                    </div>
                    <p className="text-[#444] mt-2 max-w-xl leading-relaxed">{active.meaning}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleTrigger(active)}
                  className="nb-btn nb-btn-primary flex-shrink-0"
                  disabled={isAnimating}
                >
                  <Play size={16} /> {active.actionLabel}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#FBFAF3] border-2 border-ink rounded-xl">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-2">Real-life example</p>
                  <p className="text-sm text-[#444] leading-relaxed">{active.example}</p>
                </div>
                <div className="p-4 bg-[#FBFAF3] border-2 border-ink rounded-xl">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-[#777] mb-2">What you send</p>
                  <div className="font-mono text-sm text-ink space-y-1">
                    <p><span className="text-[#777]">Method:</span> {active.request.method}</p>
                    <p><span className="text-[#777]">URL:</span> {active.request.url}</p>
                    {active.request.headers && <p><span className="text-[#777]">Auth:</span> {active.request.headers.Authorization}</p>}
                    {active.request.body && <p className="text-[#b45309] break-all"><span className="text-[#777]">Body:</span> {active.request.body}</p>}
                  </div>
                </div>
              </div>
            </div>

            <div className="nb-card bg-white p-5">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Pretend response</p>
                  <h3 className="font-display font-bold text-lg text-ink">What the server sends back</h3>
                </div>
                {triggered && (
                  <span className="nb-badge font-bold" style={statusPillStyle(triggered.response.status)}>
                    {triggered.response.status} {triggered.response.statusText}
                  </span>
                )}
              </div>

              <div className="min-h-[220px] border-2 border-ink rounded-[10px] bg-[#FBFAF3] overflow-hidden">
                <AnimatePresence mode="wait">
                  {isAnimating && (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="h-[220px] flex flex-col items-center justify-center"
                    >
                      <div className="flex gap-2 mb-3">
                        {[0,1,2].map((i) => <span key={i} className="w-3 h-3 bg-coral border-2 border-ink rounded-sm animate-bounce" style={{animationDelay: `${i*120}ms`}} />)}
                      </div>
                      <p className="font-mono text-sm text-[#666]">Getting response...</p>
                    </motion.div>
                  )}
                  {!isAnimating && triggered && (
                    <motion.div
                      key={triggered.code}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="p-4"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <span className="nb-badge font-bold" style={statusPillStyle(triggered.response.status)}>
                          {triggered.response.status} {triggered.response.statusText}
                        </span>
                        <span className="text-xs font-mono text-[#666]">application/json</span>
                      </div>
                      <pre className="m-0 text-[13px] leading-6 font-mono text-ink overflow-auto">{JSON.stringify(triggered.response.body, null, 2)}</pre>
                    </motion.div>
                  )}
                  {!isAnimating && !triggered && (
                    <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-[220px] flex flex-col items-center justify-center p-6 text-center">
                      <div className="w-12 h-12 bg-white border-2 border-ink rounded-xl flex items-center justify-center mb-3 shadow-[2px_2px_0px_#171717]">
                        <AlertTriangle size={22} className="text-[#888]" />
                      </div>
                      <p className="font-display font-bold text-ink">Trigger an error</p>
                      <p className="text-sm text-[#666] mt-1">Click the button above to see what this status code looks like.</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-white border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]">
          <p className="text-sm text-[#555]">
            <span className="font-semibold text-ink">Rule of thumb:</span> <span className="font-mono">2xx</span> = success, <span className="font-mono">4xx</span> = something wrong with the request, <span className="font-mono">5xx</span> = something wrong on the server.
          </p>
        </div>
      </div>
    </div>
  );
}
