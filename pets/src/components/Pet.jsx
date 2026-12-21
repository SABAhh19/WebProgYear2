function Pet({ pet, isSelected, onSelect }) {
  return (
    <li>
      <button
        type="button"
        className={`pet-option ${isSelected ? "selected" : ""}`}
        onClick={onSelect}
      >
        <span className="pet-emoji">{pet.emoji}</span>
        <span className="pet-name">{pet.name}</span>
        <span className="selection-mark">{isSelected ? "✓" : ""}</span>
      </button>
    </li>
  );
}

export default Pet;
