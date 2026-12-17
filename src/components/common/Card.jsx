export default function Card({ children, className = '', tone = 'white', as: Tag = 'div', ...props }) {
  const toneClass = {
    white: '',
    lime: 'nb-card-lime',
    coral: 'nb-card-coral',
    peri: 'nb-card-peri',
    sunny: 'nb-card-sunny',
  }[tone] || '';

  return (
    <Tag className={`nb-card ${toneClass} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
