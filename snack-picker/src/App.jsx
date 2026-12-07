import { useState } from "react";
import { SNACKS } from "./data";
import SnackCard from "./components/SnackCard";

export default function App() {
  const [selectedSnack, setSelectedSnack] = useState(null);

  function handleSnack(snack) {
    setSelectedSnack(snack);
  }

  return (
    <main>
      <h1>Snack Picker</h1>

      <div className="snacks">
        {SNACKS.map((snack) => (
          <SnackCard
            key={snack.id}
            snack={snack}
            isSelected={selectedSnack?.id === snack.id}
            onSelect={handleSnack}
          />
        ))}
      </div>

      {!selectedSnack ? (
        <p>Pick a snack!</p>
      ) : (
        <p>
          You picked {selectedSnack.emoji} {selectedSnack.name} —{" "}
          {selectedSnack.price} ₾
        </p>
      )}
    </main>
  );
}
