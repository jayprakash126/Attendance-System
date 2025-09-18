import React, { useEffect, useState } from "react";

const RealTimeClock = () => {
  const [dateTime, setDateTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  
  return (
    <span className="text-md md:text-lg font-medium">
      {dateTime.toLocaleDateString()} {dateTime.toLocaleTimeString()}
    </span>
  );
};
export default RealTimeClock;
