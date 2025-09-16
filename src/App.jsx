import "./App.css";
import Counter from "./state";
import Batsman from "./batsman";
import Friends from "./friends";
import { Suspense } from "react";

function App() {
  // function handleClick() {
  //   alert("i'm clicked.");
  // }

  // const handleAdd5 = (num) => {
  //   alert(num + 5);

  // };

  const fetchFriends = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    return res.json()
  };

  const friendsPromise = fetchFriends()

  return (
    <>
      <Suspense fallback={<p>Loading...</p>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense>

      {/* <Batsman></Batsman>
  <Counter></Counter> */}
      <h1>Vite + React</h1>
      {/* <button onClick={handleClick}>Click Me</button>
      <button onClick={() => handleAdd5(15)}>Click to Add 5</button> */}
    </>
  );
}

export default App;
