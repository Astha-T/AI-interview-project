
function evaluateAnswer(answer, index) {
    const answerText = answer.answer.trim();
    const wordCount = answerText
        ? answerText.split(/\s+/).length
        : 0;

    let score = 0;
    const strengths = [];
    const improvements = [];

    if (wordCount === 0) {
        score = 0;
        improvements.push("Provide an answer to the question.");
    } else {
        // Basic mock scoring based on answer length
        if (wordCount >= 50) {
            score += 4;
            strengths.push("Provided a detailed response.");
        } else if (wordCount >= 20) {
            score += 3;
            strengths.push("Provided a reasonable explanation.");
        } else {
            score += 1;
            improvements.push("Expand your answer with more details.");
        }

        if (wordCount >= 30) {
            score += 2;
        }

        if (wordCount >= 60) {
            score += 2;
            strengths.push("Demonstrated good explanation depth.");
        }

        if (answerText.includes("example")) {
            score += 1;
            strengths.push("Included an example in the explanation.");
        } else {
            improvements.push("Consider including practical examples.");
        }

        if (answerText.length > 0) {
            score += 1;
        }

        score = Math.min(score, 10);
    }

    return {
        score,
        feedback:
            wordCount === 0
                ? "No answer was provided."
                : `Mock evaluation: Your answer contains ${wordCount} words. This score is based on basic response-length heuristics, not actual technical correctness.`,
        strengths,
        improvements,
    };
}

function evaluateInterview(answers) {
    const evaluatedAnswers = answers.map((answer, index) => ({
        ...answer,
        evaluation: evaluateAnswer(answer, index),
    }));

    const totalScore = evaluatedAnswers.reduce(
        (sum, answer) => sum + answer.evaluation.score,
        0
    );

    const averageScore =
        evaluatedAnswers.length > 0
            ? Number((totalScore / evaluatedAnswers.length).toFixed(1))
            : 0;

    const allStrengths = evaluatedAnswers.flatMap(
        (answer) => answer.evaluation.strengths
    );

    const allImprovements = evaluatedAnswers.flatMap(
        (answer) => answer.evaluation.improvements
    );

    return {
        answers: evaluatedAnswers,
        overallEvaluation: {
            score: averageScore,
            summary:
                "This is a preliminary mock evaluation based on answer length and simple text checks. It does not assess technical accuracy.",
            strengths: [...new Set(allStrengths)],
            weaknesses: [...new Set(allImprovements)],
            suggestions: [
                "Explain technical concepts with clear examples.",
                "Include practical implementation details.",
                "Structure answers into clear, understandable steps.",
            ],
        },
        evaluationStatus: "completed",
    };
}

module.exports = {
    evaluateInterview,
};
