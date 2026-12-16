/** Small uppercase section label with the orange "Q-stroke" marker from the logo. */
export default function Eyebrow({ children, tone = 'default', as: Tag = 'p' }) {
  return (
    <Tag className={`eyebrow eyebrow--${tone}`}>
      <span className="eyebrow__mark" aria-hidden="true" />
      {children}
    </Tag>
  );
}
