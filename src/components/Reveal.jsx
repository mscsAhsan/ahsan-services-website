// Layout wrapper kept for API compatibility. The redesign drops scroll-triggered
// entrance animations, so this renders its children in place.
export default function Reveal({ children, className = "", as: Tag = "div", delay, y, ...rest }) {
  return (
    <Tag className={className || undefined} {...rest}>
      {children}
    </Tag>
  );
}
