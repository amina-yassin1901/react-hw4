import { useState } from "react";
import Answer from "../answer";
import styles from "./styles.module.css";

function getRandomNumber() {
  return Math.floor(Math.random() * 10) + 1;
}

function MathQuiz() {
  const [a, setA] = useState(getRandomNumber());
  const [b, setB] = useState(getRandomNumber());
  const [score, setScore] = useState(0);

  function updatePoints(userAnswer) {
    const correctAnswer = a + b;
    if (Number(userAnswer) === correctAnswer) {
      setScore(score + 1);
    } else {
      setScore(score - 1);
    }

    setA(getRandomNumber());
    setB(getRandomNumber());
  }
  return (
    <div className={styles.quiz}>
      <h1>Math Quiz</h1>
      <h2>
        {a} + {b} = ?
      </h2>
      <p>Score: {score}</p>

      <Answer updatePoints={updatePoints} />
    </div>
  );
}
export default MathQuiz;
