import { Link } from 'react-router-dom';

const links = [
  { label: 'Home', to: '/' },
  { label: 'Playground', to: '/playground' },
  { label: 'Request Builder', to: '/request-builder' },
  { label: 'JSON Lab', to: '/json-lab' },
  { label: 'Integration Lab', to: '/integration-lab' },
  { label: 'HTTP Methods', to: '/http-methods' },
  { label: 'Error Playground', to: '/errors' },
  { label: 'Auth Lab', to: '/auth-lab' },
];

export default function Footer() {
  return (
    <footer className="border-t-2 border-ink bg-[#F7F5EA] mt-16">
      <div className="container-page py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-10 h-10">
                <span className="absolute inset-0 bg-lime border-2 border-ink rounded-lg shadow-[2px_2px_0px_#171717]" />
                <span className="absolute inset-0 flex items-center justify-center font-display font-bold text-lg text-ink">
                  {'{ }'}
                </span>
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-ink">
                API<span className="text-[#6a8f1a]">verse</span>
              </span>
            </div>
            <p className="text-[#444] max-w-md leading-relaxed">
              A hands-on playground for understanding how APIs work. Build requests, inspect responses, and learn by doing — no backend setup required.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-2 bg-white border-2 border-ink rounded-lg shadow-[2px_2px_0px_#171717] text-sm font-mono text-[#444]">
              <span className="w-2 h-2 rounded-full bg-lime border border-ink" />
              Built for curious developers
            </div>
          </div>

          <div className="md:col-span-4">
            <p className="font-display font-bold text-sm uppercase tracking-wider text-[#555] mb-4">Explore</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-[#333] hover:text-ink hover:underline underline-offset-4 decoration-2 decoration-lime">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-display font-bold text-sm uppercase tracking-wider text-[#555] mb-4">Built with</p>
            <div className="flex flex-wrap gap-2">
              {['React', 'Vite', 'Tailwind CSS', 'Framer Motion'].map((t) => (
                <span key={t} className="nb-badge bg-white text-[11px]">{t}</span>
              ))}
            </div>
            <p className="mt-5 text-sm text-[#555] leading-relaxed">
              Simulated requests run locally in your browser. Real requests use the public Fetch API.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t-2 border-ink/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#555]">
            ©{new Date().getFullYear()} <span className="font-semibold text-ink">APIverse</span>. Made by <a href="https://sudhirportfolio.vercel.app" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 decoration-2 decoration-lime hover:text-ink">Sudhir Maurya</a> All rights reserved.
          </p>
          <p className="text-xs font-mono text-[#777]">
            No accounts. No tracking. Just learning.
          </p>
        </div>
      </div>
    </footer>
  );
}
