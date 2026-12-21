
import { useState } from "react";

function InterviewSession({
    interviewConfig,
    questions,
    onComplete,
    onExit,
    isSaving,
    saveError
}) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answer, setAnswer] = useState("");
    const [answers, setAnswers] = useState([]);
    const totalQuestions = questions.length;
    const currentQuestion = questions[currentQuestionIndex]?.question;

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
                answer: answer.trim(),
                questionRubric: questions[currentQuestionIndex].questionRubric,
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
