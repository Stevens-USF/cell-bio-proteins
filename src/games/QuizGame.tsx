import { useMemo, useState } from "react";
import { QUESTIONS } from "../data/questions";
import "./QuizGame.css";

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface Props {
  onExit: () => void;
}

export default function QuizGame({ onExit }: Props) {
  const questions = useMemo(() => shuffle(QUESTIONS), []);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const isLast = index === questions.length - 1;

  function choose(choiceIdx: number) {
    if (selected !== null) return;
    setSelected(choiceIdx);
    if (choiceIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  }

  function next() {
    if (isLast) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="quiz-panel result-panel">
        <h2>Quiz Complete!</h2>
        <p className="result-score">
          {score} / {questions.length} correct ({pct}%)
        </p>
        <div className="result-actions">
          <button className="primary-btn" onClick={restart}>
            Play Again
          </button>
          <button className="secondary-btn" onClick={onExit}>
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-panel">
      <div className="quiz-progress">
        Question {index + 1} / {questions.length} &nbsp;·&nbsp; Score: {score}
      </div>
      <h2 className="quiz-question">{current.prompt}</h2>
      <div className="quiz-choices">
        {current.choices.map((choice, i) => {
          let cls = "quiz-choice";
          if (selected !== null) {
            if (i === current.correctIndex) cls += " correct";
            else if (i === selected) cls += " wrong";
          }
          return (
            <button key={i} className={cls} onClick={() => choose(i)} disabled={selected !== null}>
              {choice}
            </button>
          );
        })}
      </div>
      {selected !== null && <p className="quiz-explanation">{current.explanation}</p>}
      {selected !== null && (
        <button className="primary-btn next-btn" onClick={next}>
          {isLast ? "See Results" : "Next Question →"}
        </button>
      )}
    </div>
  );
}
