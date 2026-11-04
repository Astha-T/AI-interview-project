
import { useState } from "react";

function InterviewSession({
    interviewConfig,
    onComplete,
    onExit,
    isSaving,
    saveError
}) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answer, setAnswer] = useState("");
    const [answers, setAnswers] = useState([]);

    // Temporary sample questions.
    // Later, these will come from our AI backend.
    const questions = [
        "What is the difference between var, let, and const in JavaScript?",
        "Explain how React's virtual DOM works.",
        "What is the difference between == and === in JavaScript?",
        "Explain the concept of middleware in Express.js.",
        "What is the difference between SQL and NoSQL databases?",
        "Explain how JWT authentication works.",
        "What are React hooks? Explain useState and useEffect.",
        "What is the difference between authentication and authorization?",
        "Explain the event loop in Node.js.",
        "What is the purpose of MongoDB indexing?",
        "What is the difference between synchronous and asynchronous programming?",
        "Explain the use of promises and async/await in JavaScript.",
        "What is the difference between props and state in React?",
        "How does Express.js handle HTTP requests?",
        "What are indexes in MongoDB, and why are they useful?"
    ];

    const totalQuestions = interviewConfig.questionCount;
    const currentQuestion = questions[currentQuestionIndex];

    const handleNextQuestion = () => {
        if (!answer.trim()) {
            alert("Please enter your answer before continuing.");
            return;
        }

        const updatedAnswers = [
            ...answers,
            {
                questionNumber: currentQuestionIndex + 1,
                question: currentQuestion,
                answer: answer.trim()
            }
        ];

        // If this is the last question, save the interview.
        // Keep the final answer on screen until saving succeeds.
        if (currentQuestionIndex + 1 === totalQuestions) {
            onComplete(updatedAnswers);
            return;
        }

        setAnswers(updatedAnswers);
        setAnswer("");

        setCurrentQuestionIndex((previous) => previous + 1);
    };

    return (
        <div className="interview-session">
            <header className="interview-session-header">
                <div>
                    <h2>{interviewConfig.jobRole} Interview</h2>
                    <p>
                        {interviewConfig.experience} | {interviewConfig.interviewType} | {interviewConfig.difficulty}
                    </p>
                </div>

                <button
                    className="secondary-button"
                    onClick={onExit}
                    disabled={isSaving}
                >
                    Exit Interview
                </button>
            </header>

            <section className="interview-progress">
                <div className="progress-info">
                    <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
                    <span>
                        {Math.round(
                            ((currentQuestionIndex + 1) / totalQuestions) * 100
                        )}%
                    </span>
                </div>

                <div className="progress-track">
                    <div
                        className="progress-fill"
                        style={{
                            width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%`
                        }}
                    />
                </div>
            </section>

            <section className="interview-question-card">
                <h3>Question {currentQuestionIndex + 1}</h3>
                <p>{currentQuestion}</p>

                <label htmlFor="interviewAnswer">Your Answer</label>

                <textarea
                    id="interviewAnswer"
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    placeholder="Type your answer here..."
                    rows={8}
                    disabled={isSaving}
                />

                {saveError && (
                    <p className="error-message" role="alert">
                        {saveError}
                        Please try again.
                    </p>
                )}

                <div className="interview-session-actions">
                    <button
                        onClick={handleNextQuestion}
                        disabled={isSaving}
                    >
                        {isSaving
                            ? "Saving Interview..."
                            : currentQuestionIndex + 1 === totalQuestions
                                ? "Finish Interview"
                                : "Next Question"}
                    </button>
                </div>
            </section>
        </div>
    );
}

export default InterviewSession;
