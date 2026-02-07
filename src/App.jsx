import { useState } from "react";
import CitySelector from "./components/task1/citySelector";
import CityCard from "./components/task1/cityCard";
import "./App.css";
import MathQuiz from "./components/task2/mathQuiz";

function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div className="app">
      <h1 className="title">City Cards</h1>
      <CitySelector onSelectCity={setSelectedCity} />
      <CityCard city={selectedCity} />

      <hr />
      <MathQuiz />
    </div>
  );
}

export default App;
