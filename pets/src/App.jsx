import { useState } from "react";
import { pets } from "./data";
import Pet from "./components/Pet";

export default function App() {
  const [selectedPet, setSelectedPet] = useState(null);

  return (
    <main className="pet-app">
      <header className="app-header">
        <p className="eyebrow">PET MATCH</p>
        <h1>Choose your favorite pet!</h1>
        <p className="subtitle">
          Pick a companion and meet your perfect match.
        </p>
      </header>

      <section>
        <div className="section-heading">
          <h2 id="pet-options-heading">Available pets</h2>
          <span>{pets.length} choices</span>
        </div>

        <ul className="pet-list">
          {pets.map((pet) => (
            <Pet
              key={pet.id}
              pet={pet}
              isSelected={selectedPet?.id === pet.id}
              onSelect={() => setSelectedPet(pet)}
            />
          ))}
        </ul>
      </section>

      <section className={`selected-pet ${selectedPet ? "has-selection" : ""}`}>
        {selectedPet ? (
          <>
            <span className="selection-emoji">{selectedPet.emoji}</span>
            <div>
              <p className="selection-label">Your favorite</p>
              <strong>{selectedPet.name}</strong>
            </div>
            <button
              type="button"
              className="clear-button"
              onClick={() => setSelectedPet(null)}
            >
              Clear
            </button>
          </>
        ) : (
          <p className="empty-selection">No pet selected yet</p>
        )}
      </section>
    </main>
  );
}
