import { useState } from "react";

export default function Batsman() {
  const [runs, setRuns] = useState(0);

  const [sixes, setSixes] = useState(0);
  const handleSingle = () => {
    let updateRuns = runs + 1;
    setRuns(updateRuns);
  };

  const handleSix = () => {
    let updateRuns = runs + 6;
    const updateSix = sixes + 1;
    setSixes(updateSix);
    setRuns(updateRuns);
  };
  const handleFour = () => {
    const updateRuns = runs + 4;

    setRuns(updateRuns);
  };
  return (
    <div>
      <h3>Player: Bangla Bastman</h3>
      <p>
        <small>Six : {sixes}</small>
      </p>
      {runs > 50 && <p> Your Score is : 50 (Half Sencory)</p>}
      {runs > 100 && <p> Your Score is : 100 ( Sencory)</p>}
      <h1>Score : {runs}</h1>
      <button onClick={handleSingle}>Singles</button>
      <button onClick={handleFour}>Four</button>
      <button onClick={handleSix}>Six</button>
    </div>
  );
}
