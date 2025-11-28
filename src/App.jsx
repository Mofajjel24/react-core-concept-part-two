import Counter from "./counter";
import "./App.css";
import Batsman from "./batsman";

function App() {
  function handleClick() {
    alert("I got Clicked");
  }
  function handleClick2() {
    alert("I got Clicked Again");
  }

  const handleClick3 = () => {
    alert("CLicked third time");
  };
  return (
    <>
      <h2>Vite + React</h2>
      <Batsman></Batsman>
      {/* <Counter></Counter> */}
      {/* <button onCLick="handleClick()">CLICK ME</button> */}
      {/* <button onClick={handleClick()}>CLICK ME</button>
      <button onClick={handleClick2()}>CLICK ME AGAIN</button>
      <button onClick={handleClick3()}>THIRD CLICK</button>
      <button onClick={() => alert("Click 4th time")}>4TH CLICK</button> */}
    </>
  );
}

export default App;
