export type Question = {
    id: string;
    question: string;
    options: string[];
    answer: string;
  };
  
  export type AnswerRow = {
    questionId: string;
    question: string;
    selected: string;
    correctAnswer: string;
    isCorrect: boolean;
  };