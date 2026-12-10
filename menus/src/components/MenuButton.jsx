export default function MenuButton({ children, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={isSelected ? "active" : undefined}
      aria-pressed={isSelected}
      onClick={onSelect}
    >
      {children}
    </button>
  );
}
