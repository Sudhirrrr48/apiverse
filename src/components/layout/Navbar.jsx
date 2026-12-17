import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/playground', label: 'Playground' },
  { to: '/http-methods', label: 'HTTP Methods' },
  { to: '/request-builder', label: 'Request Builder' },
  { to: '/json-lab', label: 'JSON Lab' },
  { to: '/integration-lab', label: 'Integration Lab' },
  { to: '/errors', label: 'Error Playground' },
  { to: '/auth-lab', label: 'Auth Lab' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-2.5 py-2 rounded-lg text-[13px] xl:text-sm font-semibold transition-colors whitespace-nowrap ${
      isActive ? 'bg-ink text-paper' : 'text-ink hover:bg-[#efece4]'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur-sm border-b-2 border-ink">
      <div className="container-page">
        <div className="flex items-center justify-between gap-4 min-h-[72px] py-3">
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0" onClick={() => setOpen(false)}>
            <div className="relative w-10 h-10">
              <span className="absolute inset-0 bg-lime border-2 border-ink rounded-lg shadow-[2px_2px_0px_#171717] group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-[1px_1px_0px_#171717] transition-all" />
              <span className="absolute inset-0 flex items-center justify-center font-display font-bold text-lg text-ink">
                {'{ }'}
              </span>
            </div>
            <div className="leading-none">
              <span className="font-display font-bold text-[1.35rem] tracking-tight text-ink block">
                API<span className="text-[#6a8f1a]">verse</span>
              </span>
              <span className="text-[10px] font-mono text-[#666] tracking-wider uppercase hidden sm:block">Your API playground.</span>
            </div>
          </Link>

          <nav className="hidden lg:flex xl:hidden items-center gap-1">
            {navItems.slice(0, 5).map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden 2xl:flex items-center gap-3">
            <Link to="/playground" className="nb-btn nb-btn-primary nb-btn-sm">
              Start Experimenting <ArrowRight size={16} />
            </Link>
          </div>

          <button
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 bg-white border-2 border-ink rounded-lg shadow-[2px_2px_0px_#171717]"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-4 border-t-2 border-ink/10 pt-3">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-3 py-3 rounded-lg text-sm font-semibold ${
                      isActive ? 'bg-ink text-paper' : 'text-ink hover:bg-[#efece4]'
                    }`
                  }
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/playground"
                className="nb-btn nb-btn-primary mt-2 w-full"
                onClick={() => setOpen(false)}
              >
                Start Experimenting <ArrowRight size={16} />
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
