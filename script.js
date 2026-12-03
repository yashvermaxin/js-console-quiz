// Quiz questions array (minimum 5 questions as required)
const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Who is the President of Russia?", answer: "vladimir putin" },
  { question: "Which language is primarily used for web page interactivity?", answer: "javascript" }
];

// Function to run the quiz
function runQuiz() {
  let score = 0; // Initialize score

  // Loop through each question
  for (let i = 0; i < quizQuestions.length; i++) {
    // Prompt user for input
    const userAnswer = prompt(quizQuestions[i].question);

    // Handle case where user clicks "Cancel" on the prompt
    if (userAnswer === null) {
      alert("Quiz cancelled.");
      return;
    }

    // Normalize input and check against the correct answer
    if (userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()) {
      alert("Correct!");
      score++;
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Display final score
  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

// Start the quiz
runQuiz();