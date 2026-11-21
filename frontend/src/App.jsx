import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import api from "./services/api";

function Home() {
  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {
    api.get("/db-test")
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch(() => {
        setMessage("Backend connection failed");
      });
  }, []);

  return (
    <div>
      <h1>Welcome to Wordook</h1>
      <p>{message}</p>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}

export default App;