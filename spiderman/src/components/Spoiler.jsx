import spiderman from "../assets/spiderman.png";
import tomHolland from "../assets/tom-holland.png";
import { useState } from "react";

function Spoiler() {
  const [hidden, setHidden] = useState(true);
  let image = spiderman;

  if (!hidden) {
    image = tomHolland;
  }

  return (
    <>
      <img src={image} className="spiderman-image" />
      <p className="message">{hidden ? "???" : "Peter Parker is Spiderman"}</p>
      <button className="btn" onClick={() => setHidden((current) => !current)}>
        {hidden ? "Reveal Identity" : "Hide Identity"}
      </button>
    </>
  );
}

export default Spoiler;
