import { useMemo, useState } from "react";
import type { Question } from "../types/quiz";

type Props = {
  questionData: Question;
  onAnswered: (selected: string, isCorrect: boolean) => void;
  onNext: () => void;
};

export default function QuestionQuiz({ questionData, onAnswered, onNext }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);

  const feedbackMessage = useMemo(() => {
    if (!selected) return "";
    return isCorrect
      ? "Correct answer!"
      : `Incorrect! The correct answer was: ${questionData.answer}`;
  }, [isCorrect, questionData.answer, selected]);

  const selectAnswer = (option: string) => {
    if (selected) return;
    const correct = option === questionData.answer;
    setSelected(option);
    setIsCorrect(correct);
    onAnswered(option, correct);
  };

  const handleNextQuestion = () => {
    onNext();
    setSelected(null);
    setIsCorrect(false);
  };

  return (
    <div className="questionContainer">
      <h1>{questionData.question}</h1>

      <div className="optionsWrapper">
        <div className="optionsContainer">
          {questionData.options.map((option) => {
            const classes =
              selected === option ? (isCorrect ? "correct" : "incorrect") : "";
            return (
              <button
                key={option}
                onClick={() => selectAnswer(option)}
                disabled={selected !== null}
                className={classes}
                type="button"
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="feedbackContainer">
        {selected && <p>{feedbackMessage}</p>}
        {selected && (
          <button className="nextButton" onClick={handleNextQuestion} type="button">
            Next
          </button>
        )}
      </div>
    </div>
  );
}