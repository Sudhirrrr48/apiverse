import { methodColor } from '../../utils/responseUtils';

const RESOURCES = [
  {
    name: 'users',
    label: 'Users',
    description: 'People in the system',
    endpoints: [
      { method: 'GET', path: '/users', label: 'List users' },
      { method: 'GET', path: '/users/1', label: 'Get user by id' },
      { method: 'POST', path: '/users', label: 'Create user' },
      { method: 'PUT', path: '/users/1', label: 'Replace user' },
      { method: 'PATCH', path: '/users/1', label: 'Update user' },
      { method: 'DELETE', path: '/users/1', label: 'Delete user' },
    ],
  },
  {
    name: 'products',
    label: 'Products',
    description: 'Items in a catalog',
    endpoints: [
      { method: 'GET', path: '/products', label: 'List products' },
      { method: 'GET', path: '/products/1', label: 'Get product by id' },
      { method: 'POST', path: '/products', label: 'Create product' },
      { method: 'PUT', path: '/products/1', label: 'Replace product' },
      { method: 'PATCH', path: '/products/1', label: 'Update product' },
      { method: 'DELETE', path: '/products/1', label: 'Delete product' },
    ],
  },
  {
    name: 'posts',
    label: 'Posts',
    description: 'Simple blog posts',
    endpoints: [
      { method: 'GET', path: '/posts', label: 'List posts' },
      { method: 'GET', path: '/posts/1', label: 'Get post by id' },
      { method: 'POST', path: '/posts', label: 'Create post' },
      { method: 'PUT', path: '/posts/1', label: 'Replace post' },
      { method: 'PATCH', path: '/posts/1', label: 'Update post' },
      { method: 'DELETE', path: '/posts/1', label: 'Delete post' },
    ],
  },
];

export default function ResourceSidebar({ selected, onSelect, activeResource, onResourceChange }) {
  const resource = RESOURCES.find((r) => r.name === activeResource) || RESOURCES[0];

  return (
    <div className="nb-card bg-white p-4 h-full flex flex-col">
      <div className="mb-4">
        <p className="font-mono text-[10px] uppercase tracking-wider text-[#777] mb-1">Resources</p>
        <h2 className="font-display font-bold text-xl text-ink">Endpoints</h2>
      </div>

      <div className="flex gap-2 mb-4">
        {RESOURCES.map((r) => (
          <button
            key={r.name}
            onClick={() => onResourceChange(r.name)}
            className={`flex-1 px-2 py-2 text-xs font-bold font-display border-2 border-ink rounded-lg transition-all ${
              activeResource === r.name
                ? 'bg-lime shadow-[2px_2px_0px_#171717]'
                : 'bg-white hover:bg-[#faf9f2]'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <p className="text-xs text-[#666] mb-3 px-1">{resource.description}</p>

      <div className="space-y-2 overflow-auto pr-1">
        {resource.endpoints.map((ep) => {
          const isActive = selected?.method === ep.method && selected?.path === ep.path;
          const mc = methodColor(ep.method);
          return (
            <button
              key={`${ep.method}-${ep.path}`}
              onClick={() => onSelect(ep)}
              className={`w-full text-left p-2.5 border-2 border-ink rounded-lg transition-all ${
                isActive
                  ? 'bg-[#FBFBEF] translate-x-[1px] translate-y-[1px] shadow-[1px_1px_0px_#171717]'
                  : 'bg-white shadow-[2px_2px_0px_#171717] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_#171717]'
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center justify-center min-w-[52px] px-1.5 py-0.5 text-[10px] font-bold font-mono border border-ink/40 rounded"
                  style={{ backgroundColor: mc.bg, color: mc.fg }}
                >
                  {ep.method}
                </span>
                <span className="font-mono text-[11px] text-ink truncate">{ep.path}</span>
              </div>
              <p className="text-[11px] text-[#666] mt-1.5 pl-0.5">{ep.label}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t-2 border-dashed border-ink/15">
        <p className="text-[11px] text-[#666] leading-relaxed">
          <span className="font-semibold text-ink">Tip:</span> Pick an endpoint to auto-fill the request panel. Then tweak it and send.
        </p>
      </div>
    </div>
  );
}

export const RESOURCE_ENDPOINTS = RESOURCES;
