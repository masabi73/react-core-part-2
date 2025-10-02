import Counter from "./counter";
import Batsman from "./function";
import "./App.css";

function App() {
  function handleClick() {
    alert("I am clicked.");
  }
  function handleClick3() {
    alert("clicked 3");
  }

  const handleAdd5 = (num) => {
    const newNum = num + 8;
    alert(newNum);
  };
  return (
    <>
      <h3>Vite + React</h3>
      <Batsman></Batsman>
      <Counter></Counter>
      <button onClick={handleClick}>Click Me</button>
      <button
        onClick={function handleClick2() {
          alert("Clicked 2");
        }}
      >
        {" "}
        Click Me2
      </button>
      <button onClick={handleClick3}>Click me 3</button>
      <button onClick={() => alert("click 4")}>Click me 4</button>
      <button onClick={() => handleAdd5(10)}>Click Add 5</button>
    </>
  );
}

export default App;
