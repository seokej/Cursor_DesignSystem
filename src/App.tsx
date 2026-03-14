import { useState } from "react";
import "./App.css";
import { Chip } from "./components/ui/chip";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Chip label="Chip" />
      <Chip label="Chip" variant="outlined" />
      <Chip label="Chip" color="primary" />
      <Chip label="Chip" color="secondary" />
      <Chip label="Chip" color="error" />
      <Chip label="Chip" color="warning" />
      <Chip label="Chip" color="info" />
      <Chip label="Chip" color="success" />
    </>
  );
}

export default App;
