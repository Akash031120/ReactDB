import { useEffect } from "react";
import Dashboard from "./components/Dashboard";
import "./App.css";

const api = import.meta.env.VITE_API; 

const App = () => {

  useEffect(() => {
    fetch(api)
      .then((response) => response.json())
      .then((result) => console.log(result))
      .catch((error) => console.error(error));
  }, []);

  return (
    <>
      <Dashboard />
    </>
  );
};

export default App;
