import "./App.css";
import Counter from './state'
import Batsman from './batsman'

function App() {
  function handleClick() {
    alert("i'm clicked.");
  }

  const handleAdd5 = (num) => {
    alert(num + 5);

  };

  return (
    <>
    <Batsman></Batsman>
  <Counter></Counter>
      <h1>Vite + React</h1>
      <button onClick={handleClick}>Click Me</button>
      <button onClick={() => handleAdd5(15)}>Click to Add 5</button>
    </>
  );
}

export default App;
