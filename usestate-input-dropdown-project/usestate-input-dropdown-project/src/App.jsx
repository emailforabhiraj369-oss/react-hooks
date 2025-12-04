import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("Alan");
  const [fruit, setFruit] = useState("select fruit");

  // habdlelogic
  function handlelogic(e) {
    console.log(e.target.value);
    let val = e.target.value;
    // name=val;
    setName(val);
  }

  // handledropdown
  function handledropdown(e) {
    console.log(e.target.value);
    setFruit(e.target.value)
  }

  return (
    <>
      <input type="text" className="inputName" onClick={handlelogic} />
      <select onClick={handledropdown} name="selectedFruit">
        <option value="apple">Apple</option>
        <option value="banana">Banana</option>
        <option value="orange">Orange</option>
      </select>
      <h1>{name}</h1> <h2>loves</h2>
      <h1>{fruit}</h1>
    </>
  );
}

export default App;
