import type { AnswerRow } from "../types/quiz";

type Props = {
  score: number;
  total: number;
  rows: AnswerRow[];
  onRestart: () => void;
};

function getFinalMessage(score: number, total: number) {
  if (score === total) return "Perfect Score! 🎉 Well done!";
  if (score > total / 2) return "Great job! You did well.";
  return "Keep practicing!";
}

export default function ResultsQuiz({ score, total, rows, onRestart }: Props) {
  return (
    <div className="resultsContainer">
      {/* Display heading */}
      <h1 data-type="display">Quiz Results</h1>

      {/* Regular body text */}
      <p className="bodyText">
        Your Score: <strong>{score}</strong> / {total}
      </p>

      <p className="bodyText">{getFinalMessage(score, total)}</p>

      <div className="resultsTableWrapper" role="region" aria-label="Results table">
        <table className="resultsTable">
          <thead>
            <tr>
              <th>Question</th>
              <th>Your answer</th>
              <th>Result</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => (
              <tr key={r.questionId}>
                <td>{r.question}</td>

                <td>
                  {r.selected}
                  {!r.isCorrect && (
                    <>
                      <br />
                      <span className="muted">
                        Correct: {r.correctAnswer}
                      </span>
                    </>
                  )}
                </td>

                <td>
                  <span className={r.isCorrect ? "pill pillOk" : "pill pillBad"}>
                    {r.isCorrect ? "Correct" : "Incorrect"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button className="retryButton" onClick={onRestart} type="button">
        Try Again
      </button>
    </div>
  );
}