import { useState } from "react";
import styles from "./styles.module.css";

function Answer({ updatePoints }) {
  const [value, setValue] = useState("");
  function handleSubmit(event) {
    event.preventDefault();
    if (value.trim() === "") {
      return;
    }
    updatePoints(value);
    setValue("");
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Your answer"
      />
      <button type="submit">Check</button>
    </form>
  );
}
export default Answer;
