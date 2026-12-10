import { useState } from "react";
import { MENU } from "./data";
import MenuButton from "./components/MenuButton";
import MenuSection from "./components/MenuSection";

export default function App() {
  const [selectedDish, setSelectedDish] = useState(null);

  return (
    <main>
      <h1>Cafe Menu</h1>
      <div className="tabs">
        {MENU.map((food) => (
          <MenuButton
            key={food.id}
            isSelected={selectedDish?.id === food.id}
            onSelect={() => setSelectedDish(food)}
          >
            {food.label}
          </MenuButton>
        ))}
      </div>
      {selectedDish ? (
        <MenuSection section={selectedDish} />
      ) : (
        <p className="hint">Choose a menu.</p>
      )}
    </main>
  );
}
