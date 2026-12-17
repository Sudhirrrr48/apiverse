import { motion } from 'framer-motion';
import { MousePointerClick, Send, Server, ArrowLeft, Monitor, Check } from 'lucide-react';

const STAGES = [
  { id: 'action', label: 'Action', icon: MousePointerClick, color: '#FEF08A' },
  { id: 'request', label: 'Request', icon: Send, color: '#BFDBFE' },
  { id: 'server', label: 'Server', icon: Server, color: '#C7F464' },
  { id: 'response', label: 'Response', icon: ArrowLeft, color: '#FED7AA' },
  { id: 'ui', label: 'UI Update', icon: Monitor, color: '#DDD6FE' },
];

export default function VisualFlow({ currentStage, message, method, url, status }) {
  const activeIndex = currentStage;

  return (
    <div className="nb-card bg-white p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Visual flow</p>
          <h3 className="font-display font-bold text-lg text-ink">Watch the request travel</h3>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-[#666]">
          {method && <span className="nb-badge bg-white">{method}</span>}
          {url && <span className="truncate max-w-[200px]">{url}</span>}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 relative">
        {STAGES.map((stage, index) => {
          const Icon = stage.icon;
          const isActive = activeIndex === index;
          const isDone = activeIndex > index;
          const isPending = activeIndex >= 0 && activeIndex < index;
          const isIdle = activeIndex < 0;

          return (
            <div key={stage.id} className="relative">
              <motion.div
                className={`p-3 border-2 border-ink rounded-xl h-full transition-colors ${
                  isActive ? 'shadow-[4px_4px_0px_#171717]' : 'shadow-[2px_2px_0px_#171717]'
                }`}
                style={{
                  background: isActive ? stage.color : isDone ? '#F7F6EF' : '#FFFFFF',
                  opacity: isIdle ? 0.75 : isPending ? 0.55 : 1,
                }}
                animate={isActive ? { scale: [1, 1.02, 1] } : { scale: 1 }}
                transition={{ duration: 0.6, repeat: isActive ? Infinity : 0, repeatDelay: 0.2 }}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div
                    className="w-9 h-9 border-2 border-ink rounded-lg flex items-center justify-center"
                    style={{ background: isDone ? '#C7F464' : isActive ? '#fff' : '#F5F4EE' }}
                  >
                    {isDone ? <Check size={16} /> : <Icon size={16} />}
                  </div>
                  <span className="font-mono text-[10px] text-[#777]">0{index + 1}</span>
                </div>
                <p className="font-display font-bold text-sm text-ink leading-tight">{stage.label}</p>
                <p className="text-[11px] text-[#666] mt-1">
                  {index === 0 && 'User triggers it'}
                  {index === 1 && 'HTTP request built'}
                  {index === 2 && 'Server handles it'}
                  {index === 3 && 'Response returns'}
                  {index === 4 && 'Screen updates'}
                </p>
              </motion.div>
              {index < STAGES.length - 1 && (
                <div className="hidden sm:block absolute top-1/2 -right-2 w-4 h-[2px] bg-ink/30 z-10" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 p-3 bg-[#FBFAF3] border-2 border-ink rounded-lg min-h-[52px] flex items-center gap-3">
        <span className={`w-2.5 h-2.5 rounded-full border border-ink flex-shrink-0 ${activeIndex >= 0 && activeIndex < 4 ? 'bg-sunny animate-pulse' : activeIndex === 4 ? 'bg-lime' : 'bg-[#ddd]'}`} />
        <p className="font-mono text-sm text-[#444]">
          {message || 'Ready. Send a request to see each step in action.'}
          {activeIndex === 4 && status ? <span className="ml-2 font-semibold text-ink">(Status: {status})</span> : null}
        </p>
      </div>
    </div>
  );
}
