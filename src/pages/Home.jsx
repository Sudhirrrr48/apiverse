import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, Play, Send, Server, Monitor, Braces, Globe, Shield,
  Bug, Workflow, Code2, Sparkles, ChevronRight, MousePointerClick
} from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Card from '../components/common/Card';
import CodeBlock from '../components/common/CodeBlock';

const featureCards = [
  {
    icon: Workflow,
    title: 'Visual API Simulator',
    desc: 'Watch a request travel from app to server and back, step by step.',
    to: '/playground',
    color: '#ECFCCB',
    accent: 'lime',
  },
  {
    icon: MousePointerClick,
    title: 'HTTP Methods Playground',
    desc: 'See what GET, POST, PUT, PATCH, and DELETE actually do to data.',
    to: '/http-methods',
    color: '#DBEAFE',
    accent: 'peri',
  },
  {
    icon: Globe,
    title: 'Request Builder',
    desc: 'Send real requests to public websites and see exactly what comes back.',
    to: '/request-builder',
    color: '#FFE4D6',
    accent: 'coral',
  },
  {
    icon: Braces,
    title: 'JSON Playground',
    desc: 'Format, validate, and explore JSON with a live tree view.',
    to: '/json-lab',
    color: '#FEF3C7',
    accent: 'sunny',
  },
  {
    icon: Code2,
    title: 'API Integration Lab',
    desc: 'See how JavaScript and React use an API, one line at a time.',
    to: '/integration-lab',
    color: '#ECFCCB',
    accent: 'lime',
  },
  {
    icon: Bug,
    title: 'Error Playground',
    desc: 'Trigger 400, 401, 404, 500 and learn what they really mean.',
    to: '/errors',
    color: '#FFE4D6',
    accent: 'coral',
  },
  {
    icon: Shield,
    title: 'Authentication Lab',
    desc: 'See how a login key works — safely, with no real account.',
    to: '/auth-lab',
    color: '#E0E7FF',
    accent: 'peri',
  },
];

const flowSteps = [
  { label: 'Action', desc: 'User clicks a button or submits a form', color: '#FEF08A', icon: MousePointerClick },
  { label: 'Request', desc: 'The app builds a request', color: '#BFDBFE', icon: Send },
  { label: 'Server', desc: 'The server does the work', color: '#C7F464', icon: Server },
  { label: 'Response', desc: 'The server sends data back', color: '#FED7AA', icon: ArrowRight },
  { label: 'Result', desc: 'The page shows the result', color: '#DDD6FE', icon: Monitor },
];

const demoResponse = {
  message: "Users fetched successfully.",
  count: 3,
  data: [
    { id: 1, name: "Rahul Sharma", role: "Student" },
    { id: 2, name: "Priya Patel", role: "Developer" },
    { id: 3, name: "Aarav Mehta", role: "Designer" }
  ]
};

function HeroIllustration() {
  const [active, setActive] = useState(null);
  const nodes = [
    { id: 'user', label: 'You', sub: 'Click / action', icon: MousePointerClick, x: 4, y: 18, color: '#FEF08A', note: 'It starts with a user action — like clicking "Load users".' },
    { id: 'app', label: 'App', sub: 'Builds request', icon: Monitor, x: 28, y: 18, color: '#BFDBFE', note: 'Your app turns that action into a request: what to do, where to go, and any data.' },
    { id: 'api', label: 'API', sub: 'The doorway', icon: Workflow, x: 52, y: 18, color: '#C7F464', note: 'The API is the doorway. It takes your request and sends it to the right place.' },
    { id: 'server', label: 'Server', sub: 'Does the work', icon: Server, x: 76, y: 18, color: '#FED7AA', note: 'The server does the work — reads data, saves data, or sends back an error.' },
  ];

  return (
    <div className="nb-card bg-white p-5 sm:p-6 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-lime/30 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="flex items-center justify-between gap-3 mb-4 relative">
        <div>
          <p className="font-mono text-[11px] text-[#666] uppercase tracking-wider">A request's journey</p>
          <p className="font-display font-bold text-lg text-ink">Click a piece to see its role</p>
        </div>
        <Badge color="lime">Live visual</Badge>
      </div>

      <div className="relative">
        {/* Connection line */}
        <div className="hidden sm:block absolute top-[52px] left-[10%] right-[10%] h-[4px] bg-ink rounded-full z-0">
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-lime border-2 border-ink rounded-full"
            animate={{ left: ['0%', '100%', '0%'] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
          {nodes.map((n) => {
            const Icon = n.icon;
            const isActive = active === n.id;
            return (
              <button
                key={n.id}
                onClick={() => setActive(isActive ? null : n.id)}
                className={`text-left p-4 border-2 border-ink rounded-xl transition-all ${isActive ? 'translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_#171717]' : 'shadow-[4px_4px_0px_#171717] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#171717]'}`}
                style={{ background: n.color }}
              >
                <div className="w-10 h-10 bg-white border-2 border-ink rounded-lg flex items-center justify-center mb-3 shadow-[2px_2px_0px_#171717]">
                  <Icon size={20} />
                </div>
                <p className="font-display font-bold text-base text-ink">{n.label}</p>
                <p className="text-xs text-[#444] mt-0.5 font-medium">{n.sub}</p>
              </button>
            );
          })}
        </div>

        {/* Return arrow label */}
        <div className="hidden sm:flex items-center justify-center mt-4 gap-2 text-xs font-mono text-[#666]">
          <span className="px-2 py-1 bg-[#F4F1E6] border border-ink/20 rounded">request →</span>
          <span className="text-ink">•</span>
          <span className="px-2 py-1 bg-[#F4F1E6] border border-ink/20 rounded">← response</span>
        </div>
      </div>

      <div className="mt-4 min-h-[56px]">
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg font-mono text-sm text-[#333]"
            >
              <span className="font-bold text-ink mr-2">→</span>
              {nodes.find((n) => n.id === active)?.note}
            </motion.div>
          ) : (
            <motion.div
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-3 bg-[#FBFAF3] border-2 border-dashed border-ink/30 rounded-lg font-mono text-sm text-[#666]"
            >
              <span className="text-ink">Tip:</span> A response follows the same path back — carrying data (or an error) to your app.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function InteractiveDemo() {
  const [status, setStatus] = useState('idle'); // idle | loading | done
  const [showBody, setShowBody] = useState(false);

  const run = () => {
    setStatus('loading');
    setShowBody(false);
    setTimeout(() => {
      setStatus('done');
      setTimeout(() => setShowBody(true), 250);
    }, 900);
  };

  const reset = () => {
    setStatus('idle');
    setShowBody(false);
  };

  return (
    <div className="nb-card bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <p className="section-kicker mb-2">Try it right here</p>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-ink">Send a request. See the response.</h3>
          <p className="text-[#555] mt-2 max-w-xl">This is a tiny simulation of what happens inside the Playground. One click, one request, one response.</p>
        </div>
        <Badge color={status === 'done' ? 'lime' : status === 'loading' ? 'sunny' : 'default'}>
          {status === 'done' ? '● 200 OK' : status === 'loading' ? '● Sending...' : '○ Ready'}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="space-y-4">
          <div>
            <p className="nb-label">Request</p>
            <div className="flex items-center gap-2 p-3 bg-[#FBFAF3] border-2 border-ink rounded-[10px] shadow-[2px_2px_0px_#171717]">
              <span className="nb-badge method-get font-bold">GET</span>
              <code className="font-mono text-sm text-ink flex-1 truncate">/users</code>
            </div>
          </div>

          <div className="p-4 bg-paper border-2 border-ink rounded-[10px]">
            <p className="text-xs font-mono text-[#666] uppercase tracking-wider mb-2">What's happening</p>
            <div className="space-y-2 text-sm">
              <StepLine active={status !== 'idle'} done={status === 'done'} text="App builds a GET request for /users" />
              <StepLine active={status === 'loading' || status === 'done'} done={status === 'done'} text="Request travels to the API server" />
              <StepLine active={status === 'done'} done={status === 'done'} text="Server responds with a JSON list of users" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button onClick={run} disabled={status === 'loading'} className="nb-btn nb-btn-primary">
              <Play size={16} /> {status === 'loading' ? 'Sending...' : 'Send Request'}
            </button>
            {status === 'done' && (
              <button onClick={reset} className="nb-btn nb-btn-secondary">
                Reset
              </button>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <p className="nb-label mb-0">Response</p>
            <span className="font-mono text-xs text-[#666]">{status === 'done' ? 'application/json • 142ms' : '—'}</span>
          </div>
          <div className="min-h-[260px] border-2 border-ink rounded-[10px] bg-[#FBFAF3] shadow-[2px_2px_0px_#171717] overflow-hidden">
            {status === 'idle' && (
              <div className="h-[260px] flex flex-col items-center justify-center text-center p-6 text-[#777]">
                <div className="w-14 h-14 bg-white border-2 border-ink rounded-xl flex items-center justify-center mb-3 shadow-[2px_2px_0px_#171717]">
                  <Send size={22} className="text-[#888]" />
                </div>
                <p className="font-display font-bold text-ink">No response yet</p>
                <p className="text-sm mt-1">Hit "Send Request" to see what comes back.</p>
              </div>
            )}
            {status === 'loading' && (
              <div className="h-[260px] flex flex-col items-center justify-center p-6">
                <div className="flex gap-2 mb-4">
                  {[0,1,2].map((i) => (
                    <motion.span
                      key={i}
                      className="w-3 h-3 bg-lime border-2 border-ink rounded-sm"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.12 }}
                    />
                  ))}
                </div>
                <p className="font-mono text-sm text-[#555]">Waiting for the server...</p>
              </div>
            )}
            {status === 'done' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="nb-badge" style={{ background: '#D9F99D', color: '#365314' }}>200 OK</span>
                  <span className="text-xs font-mono text-[#666]">3 users returned</span>
                </div>
                {showBody && (
                  <motion.pre
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="m-0 text-[12px] leading-6 font-mono text-ink overflow-auto max-h-[190px]"
                  >
                    {JSON.stringify(demoResponse, null, 2)}
                  </motion.pre>
                )}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepLine({ active, done, text }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`w-5 h-5 rounded-md border-2 border-ink flex items-center justify-center text-[10px] font-bold flex-shrink-0 ${done ? 'bg-lime' : active ? 'bg-sunny' : 'bg-white'}`}>
        {done ? '✓' : ''}
      </span>
      <span className={`${active ? 'text-ink' : 'text-[#888]'}`}>{text}</span>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b-2 border-ink bg-paper">
        <div className="absolute inset-0 dot-grid opacity-60 pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-lime/40 rounded-full border-2 border-ink/10" />
        <div className="absolute bottom-10 left-10 w-20 h-20 bg-sunny/60 rounded-xl border-2 border-ink/10 rotate-12 hidden md:block" />

        <div className="container-page py-14 md:py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-ink rounded-full shadow-[2px_2px_0px_#171717] font-mono text-xs font-semibold text-[#444] mb-6">
                  <Sparkles size={14} className="text-[#6a8f1a]" />
                  The hands-on API learning playground
                </span>
                <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl text-ink leading-[0.95] tracking-tight">
                  APIs shouldn't feel
                  <span className="relative inline-block ml-2 sm:ml-3">
                    <span className="relative z-10">like a mystery.</span>
                    <span className="absolute left-0 right-0 bottom-1 sm:bottom-2 h-3 sm:h-4 bg-lime -z-0 -rotate-[1deg]" />
                  </span>
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-[#444] max-w-xl leading-relaxed">
                  See how apps talk to each other. Build a request, send it, and look at what comes back — right here in your browser.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link to="/playground" className="nb-btn nb-btn-primary">
                    Explore the Playground <ArrowRight size={18} />
                  </Link>
                  <a href="#how-it-works" className="nb-btn nb-btn-secondary">
                    How APIs Work
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#555]">
                  {['No backend needed', 'No sign-up', 'Runs in your browser'].map((t) => (
                    <span key={t} className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 bg-lime border border-ink rounded-full" />
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <HeroIllustration />
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DEMO */}
      <section className="py-16 md:py-20">
        <div className="container-page">
          <InteractiveDemo />
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-6 md:py-10">
        <div className="container-page">
          <div className="max-w-2xl mb-10">
            <p className="section-kicker">What's inside</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-ink">
              One place to <span className="bg-periwinkle/60 px-2">poke at APIs</span> safely.
            </h2>
            <p className="mt-4 text-lg text-[#555]">
              Each lab focuses on one idea. Open any of them, try something, and see what happens.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {featureCards.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                >
                  <Link
                    to={f.to}
                    className="nb-card group block p-5 h-full hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_#171717] transition-all"
                    style={{ background: f.color }}
                  >
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="w-11 h-11 bg-white border-2 border-ink rounded-lg flex items-center justify-center shadow-[2px_2px_0px_#171717]">
                        <Icon size={22} className="text-ink" />
                      </div>
                      <ChevronRight size={18} className="text-[#666] group-hover:translate-x-1 transition-transform mt-1" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-ink mb-2 leading-tight">{f.title}</h3>
                    <p className="text-sm text-[#444] leading-relaxed">{f.desc}</p>
                    <span className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-ink underline decoration-2 decoration-ink/30 underline-offset-4 group-hover:decoration-ink">
                      Open <ArrowRight size={14} />
                    </span>
                  </Link>
                </motion.div>
              );
            })}

            {/* Small "more coming" style card to fill grid nicely */}
            <div className="nb-card p-5 bg-paper border-dashed flex flex-col justify-center">
              <p className="font-mono text-xs text-[#777] uppercase tracking-wider mb-2">The mindset</p>
              <p className="font-display font-bold text-xl text-ink leading-snug">
                Read less docs. <br />
                <span className="bg-sunny/70 px-1">Break more things.</span>
              </p>
              <p className="text-sm text-[#555] mt-3">That's how APIs start making sense.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS FLOW */}
      <section id="how-it-works" className="py-16 md:py-20 scroll-mt-20">
        <div className="container-page">
          <div className="nb-card bg-white p-6 sm:p-8 md:p-10">
            <div className="max-w-2xl mb-8">
              <p className="section-kicker">The big picture</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink">Every API call follows the same story.</h2>
              <p className="mt-3 text-[#555] text-lg">Five steps. After this, the rest is easy.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {flowSteps.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={step.label} className="relative">
                    <div className="h-full p-4 border-2 border-ink rounded-xl shadow-[3px_3px_0px_#171717]" style={{ background: step.color }}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-mono text-xs font-bold text-[#555]">0{i + 1}</span>
                        <div className="w-9 h-9 bg-white border-2 border-ink rounded-lg flex items-center justify-center">
                          <Icon size={18} />
                        </div>
                      </div>
                      <p className="font-display font-bold text-xl text-ink">{step.label}</p>
                      <p className="text-sm text-[#444] mt-1 leading-relaxed">{step.desc}</p>
                    </div>
                    {i < flowSteps.length - 1 && (
                      <div className="hidden lg:flex absolute top-1/2 -right-3 -translate-y-1/2 z-10 w-6 h-6 bg-paper border-2 border-ink rounded-full items-center justify-center">
                        <ChevronRight size={14} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 p-4 bg-[#FBFAF3] border-2 border-ink rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="font-mono text-sm text-[#444]">
                <span className="font-bold text-ink">ACTION</span> → REQUEST → SERVER → RESPONSE → <span className="font-bold text-ink">RESULT</span>
              </p>
              <Link to="/playground" className="nb-btn nb-btn-primary nb-btn-sm">
                See it in action <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="pb-8">
        <div className="container-page">
          <div className="bg-lime border-2 border-ink rounded-2xl shadow-hard p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#3f5a10] mb-2">Ready?</p>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-ink">Stop guessing. Start sending requests.</h2>
              <p className="mt-2 text-[#33420d] text-lg max-w-xl">The best way to understand APIs is to poke them and watch what comes back.</p>
            </div>
            <Link to="/playground" className="nb-btn nb-btn-dark flex-shrink-0">
              Open the Playground <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
