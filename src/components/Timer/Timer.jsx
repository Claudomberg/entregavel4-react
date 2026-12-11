import { useState, useEffect } from "react";

function Timer() {
  const [tempo, setTempo] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTempo(atual => atual + 1);
    }, 1000);

    return () => {
      clearInterval(intervalo);
    };
  }, []);

  return (
    <p className="mt-5 text-gray-600">
      Tempo na página: {tempo} segundos
    </p>
  );
}

export default Timer;