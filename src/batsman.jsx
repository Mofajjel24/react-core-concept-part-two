// import { useState } from "react";

// export default function Batsman() {
//   let [run, setRun] = useState(0);
//   const handleSingles = () => {
//     const updatedRuns = run + 1;
//     setRun(updatedRuns);
//   };
//   const handleSix = () => {
//     const updatedRuns = run + 6;
//     setRun(updatedRuns);
//   };
//   const handleFOur = () => {
//     const updatedRuns = run + 4;
//     setRun(updatedRuns);
//   };
//   return (
//     <div>
//       <h3>Player: Bangla Batsman</h3>
//       <h1>SCORE: {run}</h1>
//       {run >= 50 && <p>Congratulations, You did Half Century!!!!</p>}
//       {run >= 100 && <p>Awesome and Outstanding, You completed Century!!!!</p>}
//       <button onClick={handleSingles}>Singles</button>
//       <button onClick={handleSix}>Six (Chokka) </button>
//       <button onClick={handleFOur}>Four (Chowka)</button>
//     </div>
//   );
// }

//

import { useState } from "react";
import "./wicket.css"; // <-- Make sure to create this file

export default function Batsman() {
  const [run, setRun] = useState(0);
  const [wicket, setWicket] = useState(false);

  const addRun = (value) => {
    if (!wicket) setRun(run + value);
  };

  const handleWicket = () => {
    setWicket(true);

    // Reset after animation
    setTimeout(() => {
      setRun(0);
      setWicket(false);
    }, 2000);
  };

  return (
    <div className="batsman-container">
      <h3>Player: Bangla Batsman</h3>
      <h1>SCORE: {run}</h1>

      {run >= 50 && <p>🎉 Half Century!</p>}
      {run >= 100 && <p>🔥 Century Completed!</p>}

      <button onClick={() => addRun(1)} disabled={wicket}>
        Single
      </button>
      <button onClick={() => addRun(4)} disabled={wicket}>
        Four
      </button>
      <button onClick={() => addRun(6)} disabled={wicket}>
        Six
      </button>

      <button onClick={handleWicket} className="out-btn" disabled={wicket}>
        WICKET (Bowled)
      </button>

      {/* Cricket Animation Area */}
      <div className="pitch">
        <div className={`ball ${wicket ? "ball-animate" : ""}`}></div>

        <div className={`stumps ${wicket ? "stumps-break" : ""}`}>
          <div className="stump"></div>
          <div className="stump"></div>
          <div className="stump"></div>
        </div>

        {wicket && <div className="flash"></div>}
      </div>
    </div>
  );
}
