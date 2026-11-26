
const questionRubrics = require("./questionRubrics");

// Normalize text so matching works regardless of capitalization
// and common punctuation.
function normalizeText(text) {
    return String(text || "")
        .toLowerCase()
        .replace(/===/g, " strict_equals_operator ")
        .replace(/==/g, " loose_equals_operator ")
        .replace(/[^a-z0-9_\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

// Check whether an expected keyword or phrase exists in the answer.
function containsKeyword(answerText, keyword) {
    const normalizedAnswer = ` ${normalizeText(answerText)} `;
    const normalizedKeyword = ` ${normalizeText(keyword)} `;

    return normalizedAnswer.includes(normalizedKeyword);
}

// Find the rubric belonging to a particular interview question.
function findQuestionRubric(question) {
    const normalizedQuestion = normalizeText(question);

    return questionRubrics.find(
        (rubric) =>
            normalizeText(rubric.match) === normalizedQuestion
    );
}

function findContradictions(answerText, question) {
    const targetQuestion =
        "What is the difference between == and === in JavaScript?";

    if (normalizeText(question) !== normalizeText(targetQuestion)) {
        return [];
    }

    const text = String(answerText || "").toLowerCase();
    const contradictions = [];

    // Both operators cannot be described as behaving identically.
    const claimsSameBehavior = [
        /\b(?:both operators|both equality operators|loose equality and strict equality)\b.{0,60}\b(?:are the same|work the same|behave the same|are identical|behave identically)\b/i,
        /\b(?:are the same|work the same|behave the same|are identical|behave identically)\b.{0,60}\b(?:both operators|both equality operators|loose equality and strict equality)\b/i,
    ].some((pattern) => pattern.test(text));

    if (claimsSameBehavior) {
        contradictions.push(
            "Incorrectly states that loose equality (==) and strict equality (===) behave identically."
        );
    }

    // Strict equality does not perform type coercion.
    if (
        /(?:===|strict equality).{0,50}\b(?:performs?|uses?|allows?)\s+(?:automatic\s+)?type coercion\b/i.test(text)
    ) {
        contradictions.push(
            "Incorrectly states that strict equality (===) performs type coercion."
        );
    }

    // Loose equality can perform type coercion.
    if (
        /(?:==|loose equality).{0,50}\b(?:does not|doesn't|never|cannot|can't)\s+(?:perform|use|allow)\s+(?:automatic\s+)?type coercion\b/i.test(text)
    ) {
        contradictions.push(
            "Incorrectly states that loose equality (==) does not perform type coercion."
        );
    }

    return contradictions;
}

// Evaluate answers for questions with a known technical rubric.
function evaluateWithRubric(answerText, rubric, question) {
    const wordCount = normalizeText(answerText)
        .split(" ")
        .filter(Boolean).length;

    const matchedConcepts = [];
    const missingConcepts = [];

    rubric.concepts.forEach((concept) => {
        const isPresent = concept.keywords.some((keyword) =>
            containsKeyword(answerText, keyword)
        );

        if (isPresent) {
            matchedConcepts.push(concept.label);
        } else {
            missingConcepts.push(concept.label);
        }
    });

    // Maximum 7 points for technical concept coverage.
    const conceptScore =
        (matchedConcepts.length / rubric.concepts.length) * 7;

    // Maximum 2 points for explanation depth.
    let depthScore = 0;

    if (wordCount >= 80) {
        depthScore = 2;
    } else if (wordCount >= 40) {
        depthScore = 1.5;
    } else if (wordCount >= 20) {
        depthScore = 1;
    } else if (wordCount >= 10) {
        depthScore = 0.5;
    }

    // Maximum 1 point for a practical example or illustration.
    const exampleKeywords = [
        "example",
        "for instance",
        "such as",
        "e g",
        "implementation",
        "code"
    ];

    const hasWrittenExample = exampleKeywords.some((keyword) =>
        containsKeyword(answerText, keyword)
    );

    const hasCodeSnippet =
        /\b(const|let|var)\s+[A-Za-z_$][\w$]*\s*=\s*[^;\n]+(?:;|$)/.test(answerText) ||
        /\bfunction\s+\w+\s*\(/.test(answerText) ||
        /\bconsole\.log\s*\(/.test(answerText) ||
        /\bapp\.use\s*\(/.test(answerText) ||
        /\basync\s+function\b/.test(answerText) ||
        /\bSELECT\s+.+\s+FROM\b/i.test(answerText);

    const hasExample = hasWrittenExample || hasCodeSnippet;
    const exampleScore = hasExample ? 1 : 0;

    const contradictions = findContradictions(answerText, question);

    const baseScore = Math.min(
        10,
        conceptScore + depthScore + exampleScore
    );

    // Apply a penalty for detected technical contradictions.
    const contradictionPenalty = Math.min(
        4,
        contradictions.length * 3
    );

    const score = Number(
        Math.max(0, baseScore - contradictionPenalty).toFixed(1)
    );

    const strengths = [];
    const improvements = [];

    if (matchedConcepts.length > 0) {
        strengths.push(
            `Covered these expected concepts: ${matchedConcepts.join(", ")}.`
        );
    }

    if (wordCount >= 40) {
        strengths.push("Provided a reasonably detailed explanation.");
    }

    if (hasExample) {
        strengths.push("Included a practical example or implementation detail.");
    }

    if (contradictions.length > 0) {
        improvements.push(...contradictions);
    }

    if (missingConcepts.length > 0) {
        improvements.push(
            `Consider explaining these missing concepts: ${missingConcepts.join(", ")}.`
        );
    }

    if (wordCount < 40) {
        improvements.push("Expand your explanation with more technical details.");
    }

    if (!hasExample) {
        improvements.push("Include a practical example or code illustration.");
    }

    if (strengths.length === 0) {
        strengths.push("Submitted a response for this question.");
    }

    return {
        score,
        feedback:
            `Matched ${matchedConcepts.length} out of ${rubric.concepts.length} expected concepts. ` +
            `Explanation length: ${wordCount} words. ` +
            (
                contradictions.length > 0
                    ? `Potential technical issue detected: ${contradictions.join(" ")} `
                    : "No known contradiction patterns were detected. "
            ) +
            "This is a rule-based evaluation and does not independently verify technical correctness.",
        strengths,
        improvements,
    };
}

// Fallback for questions that do not have a predefined rubric.
function evaluateWithoutRubric(answerText) {
    const wordCount = normalizeText(answerText)
        .split(" ")
        .filter(Boolean).length;

    let score = 0;

    if (wordCount >= 80) {
        score = 6;
    } else if (wordCount >= 40) {
        score = 4;
    } else if (wordCount >= 20) {
        score = 3;
    } else if (wordCount > 0) {
        score = 1;
    }

    const hasExample = [
        "example",
        "for instance",
        "such as",
        "implementation"
    ].some((keyword) => containsKeyword(answerText, keyword));

    if (hasExample) {
        score = Math.min(score + 1, 7);
    }

    return {
        score,
        feedback:
            "No question-specific rubric is available. This preliminary score considers answer length and examples only; technical relevance and correctness have not been evaluated.",
        strengths:
            wordCount >= 20
                ? ["Provided an explanation."]
                : [],
        improvements: [
            "A question-specific evaluation rubric is not available for this question.",
            "Include relevant technical concepts and practical examples."
        ],
    };
}

// Evaluate one answer.
function evaluateAnswer(answer) {
    const answerText =
        typeof answer.answer === "string"
            ? answer.answer.trim()
            : "";

    if (!answerText) {
        return {
            score: 0,
            feedback: "No answer was provided.",
            strengths: [],
            improvements: ["Provide an answer to the question."],
        };
    }

    const rubric = findQuestionRubric(answer.question);

    if (!rubric) {
        return evaluateWithoutRubric(answerText);
    }

    return evaluateWithRubric(answerText, rubric, answer.question);
}

// Evaluate all answers in an interview.
function evaluateInterview(answers) {
    const evaluatedAnswers = answers.map((answer) => ({
        ...answer,
        evaluation: evaluateAnswer(answer),
    }));

    const totalScore = evaluatedAnswers.reduce(
        (sum, answer) => sum + answer.evaluation.score,
        0
    );

    const averageScore =
        evaluatedAnswers.length > 0
            ? Number(
                (totalScore / evaluatedAnswers.length).toFixed(1)
            )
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
                "This preliminary evaluation uses question-specific keyword matching, explanation length, and practical example detection where a rubric is available. It does not independently verify technical accuracy.",
            strengths: [...new Set(allStrengths)],
            weaknesses: [...new Set(allImprovements)],
            suggestions: [
                "Cover the important technical concepts relevant to each question.",
                "Explain how concepts work instead of only listing their names.",
                "Include practical examples or code snippets where appropriate.",
                "Review missing concepts and improve the depth of your explanations."
            ],
        },
        evaluationStatus: "completed",
    };
}

module.exports = {
    evaluateInterview,
};
