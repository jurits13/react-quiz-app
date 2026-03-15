import { useMemo, useState } from "react";
import QuestionQuiz from "./components/QuestionQuiz";
import ResultsQuiz from "./components/ResultsQuiz";
import { questions } from "./data/questions";
import type { AnswerRow } from "./types/quiz";

export default function App() {
  const total = questions.length;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [rows, setRows] = useState<AnswerRow[]>([]);

  const currentQuestion = useMemo(() => questions[currentQuestionIndex], [currentQuestionIndex]);

  const handleAnswered = (selected: string, isCorrect: boolean) => {
    if (isCorrect) setScore((s) => s + 1);

    setRows((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        question: currentQuestion.question,
        selected,
        correctAnswer: currentQuestion.answer,
        isCorrect,
      },
    ]);
  };

  const nextQuestion = () => setCurrentQuestionIndex((i) => i + 1);

  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestionIndex(0);
    setRows([]);
  };

  return (
    <div className="page">
      <header className="topHeader">
        <img
          className="headerImg headerImg--desktop"
          src="/statistikaamet.png"
          alt="Eesti Statistika header"
        />
        <img
          className="headerImg headerImg--mobile"
          src="/statistikaamet-short.png"
          alt="Eesti Statistika header (mobile)"
        />
      </header>
  
      <main className="appContainer">
        <h1 data-type="display">My Quiz</h1>

        {currentQuestionIndex < total && (
          <div className="quizMeta">
            <p className="bodyText">
              Question {currentQuestionIndex + 1} / {total}
            </p>

            <p className="bodyText">
              Score: {score} / {total}
            </p>
          </div>
        )}

        {currentQuestionIndex < total && currentQuestion && (
          <QuestionQuiz
            questionData={currentQuestion}
            onAnswered={handleAnswered}
            onNext={nextQuestion}
          />
        )}

        {currentQuestionIndex >= total && (
          <ResultsQuiz score={score} total={total} rows={rows} onRestart={restartQuiz} />
        )}
      </main>
    </div>
  );
}