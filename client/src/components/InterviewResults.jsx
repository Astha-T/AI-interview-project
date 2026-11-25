
function InterviewResults({
    interviewConfig,
    answers,
    onBackToDashboard,
    isPreviousInterview = false,
}) {
    const totalQuestions = interviewConfig.questionCount;
    const answeredQuestions = answers.length;
    const overallEvaluation = interviewConfig.overallEvaluation;
    const evaluationStatus = interviewConfig.evaluationStatus;
    const hasEvaluation = evaluationStatus === "completed" && overallEvaluation;

    return (
        <div className="interview-results">
            <header className="results-header">
                <h1>
                    {isPreviousInterview
                        ? "Interview Review"
                        : "Interview Completed!"}
                </h1>

                <p>
                    {isPreviousInterview
                        ? "Review your previously submitted interview answers."
                        : "Great effort! Here's a summary of your interview."}
                </p>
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
                    {isPreviousInterview
                        ? "These are the answers you submitted during this interview."
                        : "Your answers have been recorded successfully."}
                </p>

                {hasEvaluation ? (
                    <div className="results-placeholder">
                        <h3>
                            Overall Score: {overallEvaluation.score}/10
                        </h3>

                        <p>{overallEvaluation.summary}</p>

                        <h3>Strengths</h3>
                        {overallEvaluation.strengths?.length > 0 ? (
                            <ul>
                                {overallEvaluation.strengths.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        ) : (
                            <p>No strengths identified.</p>
                        )}

                        <h3>Areas to Improve</h3>
                        {overallEvaluation.weaknesses?.length > 0 ? (
                            <ul>
                                {overallEvaluation.weaknesses.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        ) : (
                            <p>No improvement areas identified.</p>
                        )}

                        <h3>Suggestions</h3>
                        {overallEvaluation.suggestions?.length > 0 ? (
                            <ul>
                                {overallEvaluation.suggestions.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        ) : (
                            <p>No suggestions available.</p>
                        )}
                    </div>
                ) : (
                    <div className="results-placeholder">
                        <h3>
                            {evaluationStatus === "failed"
                                ? "Evaluation Failed"
                                : "Evaluation Pending"}
                        </h3>
                        <p>
                            {isPreviousInterview
                                ? "This interview does not have a completed evaluation."
                                : "Your interview was saved, but evaluation is not available yet."}
                        </p>
                    </div>
                )}
            </section>


            <section className="answer-review">
                <h2>Answer Review</h2>

                {answers.map((item, index) => (
                    <div
                        className="answer-review-card"
                        key={item.questionNumber || index}
                    >
                        <h3>
                            Question {item.questionNumber || index + 1}
                        </h3>

                        <p className="review-question">
                            {item.question}
                        </p>

                        <h4>Your Answer</h4>

                        <p className="review-answer">
                            {item.answer || "No answer provided"}
                        </p>

                        {item.evaluation ? (
                            <div className="answer-evaluation">
                                <h4>
                                    Score: {item.evaluation.score}/10
                                </h4>

                                <p>{item.evaluation.feedback}</p>

                                <h4>Strengths</h4>

                                {item.evaluation.strengths?.length > 0 ? (
                                    <ul>
                                        {item.evaluation.strengths.map(
                                            (strength, strengthIndex) => (
                                                <li key={strengthIndex}>
                                                    {strength}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                ) : (
                                    <p>No strengths identified.</p>
                                )}

                                <h4>Areas to Improve</h4>

                                {item.evaluation.improvements?.length > 0 ? (
                                    <ul>
                                        {item.evaluation.improvements.map(
                                            (improvement, improvementIndex) => (
                                                <li key={improvementIndex}>
                                                    {improvement}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                ) : (
                                    <p>No improvement areas identified.</p>
                                )}
                            </div>
                        ) : (
                            <p>Individual evaluation is not available.</p>
                        )}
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
