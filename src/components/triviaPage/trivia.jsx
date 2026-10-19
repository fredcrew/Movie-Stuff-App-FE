import { useCallback, useEffect, useState } from "react";
import { Button, Text, TouchableOpacity, View } from "react-native";
import { styles } from "./triviaStyles";

const TriviaMain = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [showIntroduction, setShowIntroduction] = useState(true);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isCorrect, setIsCorrect] = useState("Correct, you're Awesome!");
  const [shuffledOptions, setShuffledOptions] = useState([]);

  const [questionLengthIndex, setQuestionLengthIndex] = useState(0);
  const [questionLength, setQuestionLength] = useState(5);
  const [questionDifficultyIndex, setQuestionDifficultyIndex] = useState(1);
  const [questionDifficulty, setQuestionDifficulty] = useState("medium");

  const questionLengths = [5, 10, 15, 20];
  const questionDifficultys = ["easy", "medium", "hard"];

  const fetchQuestions = useCallback(async () => {
    setQuestions([]);
    try {
      const response = await fetch(
        `https://opentdb.com/api.php?amount=${questionLength}&category=11&difficulty=${questionDifficulty}`,
      );
      const data = await response.json();

      if (data.results === undefined) {
        return fetchQuestions();
      }

      setQuestions(data.results);
    } catch (error) {
      throw error;
    }
  }, [questionDifficulty, questionLength]);

  useEffect(() => {
    fetchQuestions();
  }, [questionLength, questionDifficulty, fetchQuestions]);

  useEffect(() => {
    if (questions.length > 0 && currentQuestionIndex < questions.length) {
      const currentQuestion = questions[currentQuestionIndex];
      const allOptions = [
        ...currentQuestion.incorrect_answers,
        currentQuestion.correct_answer,
      ];
      setShuffledOptions(shuffleArray(allOptions));
    }
  }, [currentQuestionIndex, questions]);

  const shuffleArray = (array) => {
    let currentIndex = array.length;
    let randomIndex;

    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }

    return array;
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
  };

  const handleNextQuestion = () => {
    if (selectedOption === questions[currentQuestionIndex].correct_answer) {
      setScore(score + 1);
      setIsCorrect("Correct, you're Awesome!");
    } else {
      setIsCorrect("Not Quite Right, maybe next time!");
    }
    setSelectedOption("");
    setShowAnswer(true);
  };

  const handleRedoQuiz = () => {
    setCurrentQuestionIndex(0);
    setSelectedOption("");
    setScore(0);
    setQuizCompleted(false);
    setShowAnswer(false);
  };

  const handleStartQuiz = () => {
    setShowIntroduction(false);
  };

  const renderOptions = (options) => {
    return options.map((option, index) => (
      <TouchableOpacity
        key={index}
        onPress={() => handleOptionSelect(option)}
        style={[
          styles.option,
          selectedOption === option && styles.selectedOption,
        ]}
      >
        <Text>{option}</Text>
      </TouchableOpacity>
    ));
  };

  const renderQuestion = () => {
    const currentQuestion = questions[currentQuestionIndex];

    const decodedQuestion = currentQuestion.question
      .replace(/&quot;/g, '"')
      .replace(/&#039;/g, "'")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&apos;/g, "'");

    return (
      <View>
        <Text style={styles.question}>{decodedQuestion}</Text>
        <View style={styles.optionsContainer}>
          {renderOptions(shuffledOptions)}
        </View>
        <Button title="Next" onPress={handleNextQuestion} />
      </View>
    );
  };

  const renderResult = () => {
    return (
      <View style={styles.completeMain}>
        <Text style={styles.completeText}>Quiz Completed!</Text>
        <Text style={styles.completeText}>
          Your Score: {score}/{questions.length}
        </Text>
        <Button title="Redo Quiz" onPress={handleRedoQuiz} />
      </View>
    );
  };

  const removeShowAnswer = () => {
    setShowAnswer(false);
    setCurrentQuestionIndex(currentQuestionIndex + 1);
    if (currentQuestionIndex >= questions.length - 1) {
      setQuizCompleted(true);
    }
  };

  const changeQuestionLength = () => {
    setQuestionLengthIndex((prev) => (prev + 1) % questionLengths.length);
    setQuestionLength(
      questionLengths[(questionLengthIndex + 1) % questionLengths.length],
    );
  };

  const changeDifficulty = () => {
    setQuestionDifficultyIndex(
      (prev) => (prev + 1) % questionDifficultys.length,
    );
    setQuestionDifficulty(
      questionDifficultys[
        (questionDifficultyIndex + 1) % questionDifficultys.length
      ],
    );
  };

  const showAnswerSection = () => {
    return (
      <View style={styles.answerSectionMain}>
        <Text style={styles.answerHeading}>{isCorrect}</Text>
        <Text style={styles.answerScore}>
          Your score is: {score}/{currentQuestionIndex + 1}
        </Text>
        <Button title="Next Question" onPress={removeShowAnswer} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {showIntroduction && (
        <View style={styles.introductionOverlay}>
          <Text style={styles.introductionText}>Welcome to Film Trivia</Text>
          <Text style={styles.introductionText}>
            Test your knowledge of film with our trivia quiz!
          </Text>
          <Button
            title={questions.length === 0 ? "Fetching..." : "Start Quiz"}
            onPress={handleStartQuiz}
            disabled={questions.length === 0}
          />
          <View style={styles.adjustSettings}>
            <Text style={styles.settingsText}>Question Length: </Text>

            <Button
              title={questionLengths[questionLengthIndex].toString()}
              onPress={changeQuestionLength}
              disabled={questions.length === 0}
            />
            <Text style={styles.settingsText}>Difficulty:</Text>

            <Button
              title={questionDifficulty}
              onPress={changeDifficulty}
              disabled={questions.length === 0}
            />
          </View>
        </View>
      )}
      {!showIntroduction && (
        <View style={styles.quiz}>
          <Text style={styles.quizTitle}>Film Trivia</Text>
          <View style={styles.questionAnswer}>
            {questions.length > 0 &&
            !quizCompleted &&
            currentQuestionIndex < questions.length
              ? renderQuestion()
              : renderResult()}
            <Text style={styles.currentScoreTitle}>Current score: {score}</Text>
          </View>
        </View>
      )}
      {showAnswer && showAnswerSection()}
    </View>
  );
};

export default TriviaMain;
