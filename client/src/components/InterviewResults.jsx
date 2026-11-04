
function InterviewResults({ interviewConfig, answers, onBackToDashboard }) {
    const totalQuestions = interviewConfig.questionCount;
    const answeredQuestions = answers.length;

    return (
        <div className="interview-results">
            <header className="results-header">
                <h1>Interview Completed!</h1>
                <p>Great effort! Here's a summary of your interview.</p>
            </header>

            <section className="results-summary">
                <div className="results-stat-card">
                    <h3>Job Role</h3>
                    <p>{interviewConfig.jobRole}</p>
                </div>

                <div className="results-stat-card">
                    <h3>Total Questions</h3>
                    <p>{totalQuestions}</p>
                </div>

                <div className="results-stat-card">
                    <h3>Answered</h3>
                    <p>{answeredQuestions}</p>
                </div>
            </section>

            <section className="results-feedback">
                <h2>Performance Overview</h2>
                <p>
                    Your answers have been recorded successfully.
                    AI-powered evaluation will be available in the next stage.
                </p>

                <div className="results-placeholder">
                    <h3>AI Evaluation Pending</h3>
                    <p>
                        Your score, strengths, weaknesses and improvement
                        suggestions will appear here once AI evaluation
                        is integrated.
                    </p>
                </div>
            </section>

            <section className="answer-review">
                <h2>Answer Review</h2>

                {answers.map((item, index) => (
                    <div className="answer-review-card" key={index}>
                        <h3>Question {index + 1}</h3>
                        <p className="review-question">{item.question}</p>

                        <h4>Your Answer</h4>
                        <p className="review-answer">
                            {item.answer || "No answer provided"}
                        </p>
                    </div>
                ))}
            </section>

            <button onClick={onBackToDashboard}>
                Back to Dashboard
            </button>
        </div>
    );
}

export default InterviewResults;
