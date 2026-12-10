import Header from "./components/Header";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import Cards from "./components/Cards";
import Menu from "./components/Menu";
import UserGreetings from "./UserGreetings";
import { createElement } from "react";

export default function App() {
  return createElement(
    "div",
    { className: "app" },
    createElement("h1", null, "this is my testdriver"),
    createElement("p", null, "this is very good"),
    createElement(
      "button",
      { onClick: () => console.log("order clicked!") },
      "order now",
    ),
  );
}

{
  /* <div className="app">
      <h1>This is the Coffee Shop</h1>
      <p>
        We serve the best coffee in town. Come and enjoy our freshly brewed
        coffee and delicious pastries.
      </p>
      <button onClick={() => console.log("Order clicked!")}>Order Now</button>;
    </div> */
}
