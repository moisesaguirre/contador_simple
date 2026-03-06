import React from "react";

const SecondsCounter = ({ seconds }) => {
  const digits = seconds.toString().padStart(6, "0").split("");

  return (
    <div className="counter">
      <div className="box"><i class="fa-regular fa-clock"></i></div>

      {digits.map((digit, index) => (
        <div key={index} className="box">
          {digit}
        </div>
      ))}
    </div>
  );
};

export default SecondsCounter;