export default function SnackCard({ snack, isSelected, onSelect }) {
  const cardClassName = isSelected ? "card selected" : "card";

  return (
    <div className={cardClassName}>
      <span className="emoji">{snack.emoji}</span>
      <h3>{snack.name}</h3>
      <p>{snack.price} ₾</p>

      {snack.inStock ? (
        <button onClick={() => onSelect(snack)}>Choose</button>
      ) : (
        <p className="sold-out">Sold out</p>
      )}
    </div>
  );
}
