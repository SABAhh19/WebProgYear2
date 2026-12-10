export default function MenuSection({ section }) {
  return (
    <section>
      <h2>{section.label}</h2>
      <ul>
        {section.dishes.map((dishes) => (
          <li key={dishes.id}>
            <span className="emoji">{dishes.emoji}</span>
            <div>
              <h3>{dishes.name}</h3>
              <p>{dishes.description}</p>
            </div>
            <span className="price">{dishes.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
