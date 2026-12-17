import { X, CheckCircle2, AlertTriangle, Info } from 'lucide-react';

const styles = {
  success: { bg: '#ECFCCB', icon: CheckCircle2, iconColor: '#4d7c0f' },
  error: { bg: '#FEE2E2', icon: AlertTriangle, iconColor: '#b91c1c' },
  info: { bg: '#E0E7FF', icon: Info, iconColor: '#3730a3' },
};

export default function Toast({ message, type = 'info', onClose }) {
  if (!message) return null;
  const s = styles[type] || styles.info;
  const Icon = s.icon;
  return (
    <div className="fixed bottom-5 right-5 z-[100] max-w-[380px] animate-[slideUp_0.2s_ease-out]">
      <div
        className="flex items-start gap-3 p-4 border-2 border-ink rounded-xl shadow-hard"
        style={{ background: s.bg }}
        role="status"
        aria-live="polite"
      >
        <Icon size={20} style={{ color: s.iconColor }} className="flex-shrink-0 mt-0.5" />
        <p className="text-sm font-medium text-ink leading-snug flex-1">{message}</p>
        <button
          onClick={onClose}
          className="p-1 -m-1 hover:bg-black/5 rounded"
          aria-label="Dismiss notification"
        >
          <X size={16} />
        </button>
      </div>
      <style>{'@keyframes slideUp { from { transform: translateY(12px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }'}</style>
    </div>
  );
}
