import React from "react";
import SecondsCounter from "./SecondsCounter";
import { useState, useEffect } from "react";




const Home = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <SecondsCounter seconds={seconds} />
    </div>
  );
};

export default Home;