import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);
  const [sixes, setSixes] = useState(0);

  const handleSingle = () => {
    const updatedRun = runs + 1;
    setRuns(updatedRun);
  };

  const handleSix = () => {
    let updatedRun = runs + 6;
    let updatedSixes = sixes + 1;
    setSixes(updatedSixes);
    setRuns(updatedRun);
  };

  return (
    <div>
      <h3>Batsman: </h3>
      <p>Six: {sixes}</p>
      {runs > 50 && <p>You score: 50</p>}
      <h4>Runs: {runs}</h4>
      <button onClick={handleSingle}>single</button>
      <button>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}
