export default function Badge({ children, color = 'default', className = '', style }) {
  const palette = {
    default: { background: '#fff', color: '#171717' },
    lime: { background: '#D9F99D', color: '#365314' },
    coral: { background: '#FECACA', color: '#991b1b' },
    peri: { background: '#DBE4FF', color: '#3730a3' },
    sunny: { background: '#FEF08A', color: '#854d0e' },
    dark: { background: '#171717', color: '#FFFDF5' },
    green: { background: '#D9F99D', color: '#365314' },
    blue: { background: '#BFDBFE', color: '#1e3a8a' },
    orange: { background: '#FED7AA', color: '#9a3412' },
    yellow: { background: '#FEF08A', color: '#854d0e' },
    red: { background: '#FECACA', color: '#991b1b' },
  };
  const colors = palette[color] || palette.default;
  return (
    <span className={`nb-badge ${className}`} style={{ ...colors, ...style }}>
      {children}
    </span>
  );
}
