import { useState } from "react";
import { SNACKS } from "./data";

export default function App() {
  const [selectedSnack, setSelectedSnack] = useState(null);

  function handleSelect(snack) {
    setSelectedSnack(snack);
    console.log(snack);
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
            onSelect={handleSelect}
          />
        ))}
        {/* map() ფუნქციის დახმარებით SNACKS მასივში არსებული ყველა სნექი გამოიტანოს ეკრანზე
        მინიშნება გამოვიყენოთ SNACKS მასივი data.js-დან, ასევე SnackCard კომპონენტი და map() ფუნქცია
        არ დაგავიწყდეთ key პარამეტრი რომელიც snack.id-ს ტოლი იქნება რადგან id უნიკალურია */}
      </div>

      {selectedSnack ? (
        <p>
          You picked {selectedSnack.emoji} {selectedSnack.name} —{" "}
          {selectedSnack.price} ₾
        </p>
      ) : (
        <p>Pick a snack!</p>
      )}
    </main>
  );
}
