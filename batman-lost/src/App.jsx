import "./App.css";
import hero from "./assets/batman.png";
import house from "./assets/batmanhouse.jpg";
import { useState } from "react";

// მიაცილეთ batman სახლამდე.
// ამ ეტაპზე არ მუშაობს ლოგიკა რომლის მიხედვითაც escort ღილაკზე ხელის დაჭერით შემდეგ წერტილზე უნდა გადავიდეს batman.
// საკმაოდ მარტივია კოდის სიდიდემ არ შეგაშნოთ.
// ცვლილება შეიტანეთ step ვერიებლის იმპლემენტაციაში მარტო დააკვირდით რატომ არ მუშაობს.
// გამოიყენეთ useState და გაასწორეთ კოდი.
// კოდი მხოლოდ ორ ადგილას არის გასასწორებელი მონიშნულია კომენტარებით.

function App() {
  //1
  const [step, setStep] = useState(0);
  const place = points[step];
  const atHome = step === points.length - 1;
  return (
    <>
      <h1>Batman is lost take him home</h1>
      <div className="street">
        {points.map((point, index) =>
          index === points.length - 1 ? null : (
            <span
              key={index}
              className="dot"
              style={{ left: point.x, top: point.y }}
            />
          ),
        )}

        <img
          className="house"
          src={house}
          alt="Batman's home"
          style={{ left: home.x, top: home.y }}
        />
      </div>
      <img
        className="batman"
        src={hero}
        alt="Batman"
        style={{ left: place.x, top: place.y }}
      />
      {/* 2 */}
      <button onClick={() => !atHome && setStep(step + 1)}>Escort</button>
    </>
  );
}

export default App;

const points = [
  { x: 40, y: 220 }, // start
  { x: 150, y: 150 },
  { x: 250, y: 150 },
  { x: 340, y: 70 }, // home, last point
];
const home = { x: 340, y: 70 };
