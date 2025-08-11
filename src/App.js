import React, { useEffect, useState } from "react";

function App() {
  const [response, setResponse] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:8080/test")
        .then((res) => {
          if (!res.ok) throw new Error("Network response was not ok");
          return res.text();
        })
        .then((data) => setResponse(data))
        .catch((error) => setResponse("Error: " + error.message));
  }, []);

  return (
      <div style={{ padding: 20 }}>
        <h1>Evalua Frontend</h1>
        <pre>{response}</pre>
      </div>
  );
}

export default App;
