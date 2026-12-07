import { useState } from "react";
import { MENU } from "./data";
import MenuButton from "./components/MenuButton";
import MenuSection from "./components/MenuSection";
import { use } from "react";

export default function App() {
  const [selectedDish, setSelectedDish] = useState(null);

  return (
    <main>
      <h1>Cafe Menu</h1>
      <div className="tabs">
        {MENU.map((food) => (
          <MenuButton key={food.id}
           isSelected={selectedDish?.id === food.id}
           onSelect={()=>setSelectedDish(food)} >
            {food.label}
           </MenuButton>
        ))}
      </div>
      {!selectedDish?(<MenuSection food={selectedDish})}
      {/* {conditional rendering-ის დახმარებით დავწეროთ ან "Choose a menu." ან გამოვიტანოთ არჩეული სექცია (MenuSection)} */}
      {/* <p className="hint">Choose a menu.</p> */}
      {/* <MenuSection section={} /> */}
    </main>
  );
}
