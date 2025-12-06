// Simple JavaScript Quiz (run in browser console)

// 1. Predefined questions and answers
const questions = [
  "What is the capital of India?",
  "Which keyword declares a constant in JavaScript?",
  "What is 5 + 7?",
  "Which company created JavaScript?"
];

const answers = [
  "new delhi",
  "const",
  "12",
  "netscape"
];

// 2. Quiz function
function runQuiz() {
  let score = 0;

  for (let i = 0; i < questions.length; i++) {
    // prompt user
    let userInput =
 prompt(questions[i]);

    // if user pressed Cancel, treat as empty string
    if (userInput === null) {
      userInput = "";
    }

    // normalize input: trim spaces and ignore case
    userInput = 
userInput.trim().toLowerCase();

    // check answer
    if (userInput === answers[i]) {
      score++;
      alert("Correct!");
    } else {
      alert("Wrong! Correct answer is: " + answers[i]);
    }
  }

  // 3. Final score
  alert("Quiz finished! You scored " + score + " out of " + questions.length);
}

// run this in console to start quiz:
runQuiz();