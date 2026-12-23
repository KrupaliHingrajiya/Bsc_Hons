import useToggle from "./useToggle.js" 


export default function ConsumeToggle() {
  const [showText, toggleText] = useToggle(false);
  const [isLightOn, toggleLight] = useToggle(true);

  return (
    <div>
      <h2>Demo 1: Show / Hide</h2>
      <button onClick={toggleText}>{showText ? "Hide" : "Show"} text</button>
      {showText && <p>Hello! The flag is true, so you can see me.</p>}

      <h2>Demo 2: Light switch</h2>
      <button onClick={toggleLight}>Switch {isLightOn ? "OFF" : "ON"}</button>
      <p className={isLightOn ? "box on" : "box off"}>
        The light is {isLightOn ? "ON" : "OFF"}
      </p>
    </div>
  );
}