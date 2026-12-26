function normalizeQuestion(question) {
    return String(question || "")
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

function normalizeStringArray(value) {
    if (!Array.isArray(value)) {
        return [];
    }

    return value
        .filter((item) => typeof item === "string")
        .map((item) => item.trim())
        .filter(Boolean);
}

function validateCriterionScore(value, maximum, criterionName) {
    const score = Number(value);

    if (
        !Number.isFinite(score) ||
        score < 0 ||
        score > maximum
    ) {
        throw new Error(
            `Gemini returned an invalid ${criterionName} score`
        );
    }

    return score;
}

function roundScore(score) {
    return Math.round((score + Number.EPSILON) * 10) / 10;
}

function calculateConceptScore(conceptAssessments, expectedConcepts) {
    if (!Array.isArray(conceptAssessments)) {
        throw new Error("Invalid concept assessments");
    }

    const conceptsToEvaluate =
        Array.isArray(expectedConcepts) && expectedConcepts.length > 0
            ? expectedConcepts
            : conceptAssessments.map((item) => ({
                label: item.label,
            }));

    if (conceptsToEvaluate.length === 0) {
        throw new Error("No concepts available for evaluation");
    }

    const assessmentMap = new Map(
        conceptAssessments.map((item) => [
            normalizeQuestion(item.label),
            item,
        ])
    );

    let totalPoints = 0;

    conceptsToEvaluate.forEach((concept) => {
        const assessment = assessmentMap.get(
            normalizeQuestion(concept.label)
        );

        if (!assessment) {
            return;
        }

        if (assessment?.status === "demonstrated") {
            totalPoints += 1;
        } else if (assessment?.status === "partial") {
            totalPoints += 0.5;
        }
    });

    return roundScore(
        (totalPoints / conceptsToEvaluate.length) * 2
    );
}

function normalizeMisconceptionClaim(claim) {
    return claim
        .toLowerCase()
        .replace(/\btype coercion\b/g, "type conversion")
        .replace(/[^a-z0-9\s]/g, "")
        .replace(/\s+/g, " ")
        .trim();
}

function calculateTechnicalCorrectness(
    misconceptions,
    expectedMisconceptions = []
) {
    if (!Array.isArray(misconceptions)) {
        throw new Error("Invalid misconception assessments");
    }

    const deductions = {
        minor: 0.5,
        moderate: 1,
        major: 2,
    };

    const rubricClaims = new Map();

    expectedMisconceptions.forEach((item) => {
        const claim =
            typeof item === "string" ? item : item?.claim;

        if (typeof claim !== "string" || !claim.trim()) {
            return;
        }

        const normalizedClaim = normalizeMisconceptionClaim(claim);

        const severity =
            typeof item === "object" && item !== null
                ? item.severity
                : null;

        rubricClaims.set(normalizedClaim, severity);
    });

    let totalDeduction = 0;
    const assessedClaims = new Set();

    misconceptions.forEach((item) => {
        if (!["present", "absent", "uncertain"].includes(item.status)) {
            throw new Error("Invalid misconception status");
        }

        const normalizedClaim = normalizeMisconceptionClaim(item.claim);

        if (!normalizedClaim) {
            throw new Error("Invalid misconception claim");
        }

        if (assessedClaims.has(normalizedClaim)) {
            return;
        }

        assessedClaims.add(normalizedClaim);

        // Ignore claims that are not defined in this question's rubric.
        if (!rubricClaims.has(normalizedClaim)) {
            return;
        }

        // Use rubric-defined severity for object-based rubric claims.
        // Preserve Gemini severity for matching legacy string claims.
        const rubricSeverity = rubricClaims.get(normalizedClaim);
        const severity = rubricSeverity || item.severity;

        if (!Object.prototype.hasOwnProperty.call(deductions, severity)) {
            throw new Error(
                `Invalid severity for misconception: ${item.claim}`
            );
        }

        if (item.status === "present") {
            totalDeduction += deductions[severity];
        }
    });

    return roundScore(Math.max(0, 4 - totalDeduction));
}

function calculateBehavioralEvidence(
    behavioralAssessments,
    expectedBehavioralCriteria,
    expectationAssessments = [],
    expectedFullCreditExpectations = []
) {
    if (
        !Array.isArray(expectedBehavioralCriteria) ||
        expectedBehavioralCriteria.length !== 4
    ) {
        throw new Error(
            "HR evaluation requires exactly four behavioral criteria"
        );
    }

    if (
        !Array.isArray(behavioralAssessments) ||
        behavioralAssessments.length !== 4
    ) {
        throw new Error(
            "Gemini must assess all four HR behavioral criteria"
        );
    }

    const allowedLabels = new Set([
        "relevance",
        "ownership",
        "evidence",
        "reflection",
    ]);

    const expectedLabelList = expectedBehavioralCriteria.map((criterion) =>
        String(criterion?.label || "").trim().toLowerCase()
    );

    const expectedLabels = new Set(expectedLabelList);

    if (
        expectedLabels.size !== 4 ||
        expectedLabelList.some((label) => !allowedLabels.has(label))
    ) {
        throw new Error(
            "HR evaluation requires four unique, valid behavioral criteria"
        );
    }

    const structuredExpectations = expectedFullCreditExpectations.filter(
        (expectation) =>
            expectation &&
            typeof expectation === "object" &&
            !Array.isArray(expectation)
    );

    const expectationStatusMap = new Map();
    const normalizedExpectationAssessments = [];

    if (structuredExpectations.length > 0) {
        if (
            structuredExpectations.length !== expectedFullCreditExpectations.length ||
            !Array.isArray(expectationAssessments) ||
            expectationAssessments.length !== structuredExpectations.length
        ) {
            throw new Error(
                "Gemini must assess every structured HR full-credit expectation"
            );
        }

        for (const assessment of expectationAssessments) {
            const index = assessment?.expectationIndex;
            const expected = structuredExpectations[index];

            if (
                !Number.isInteger(index) ||
                index < 0 ||
                index >= structuredExpectations.length ||
                expectationStatusMap.has(index)
            ) {
                throw new Error(
                    "Gemini returned an invalid or duplicate HR expectation index"
                );
            }

            if (
                assessment?.criterion !== expected.criterion ||
                !["demonstrated", "partial", "missing"].includes(
                    assessment?.status
                )
            ) {
                throw new Error(
                    `Invalid HR expectation assessment at index ${index}`
                );
            }

            if (
                typeof assessment?.evidence !== "string" ||
                !assessment.evidence.trim()
            ) {
                throw new Error(
                    `Missing evidence for HR expectation at index ${index}`
                );
            }

            expectationStatusMap.set(index, assessment.status);

            normalizedExpectationAssessments.push({
                expectationIndex: index,
                criterion: expected.criterion,
                status: assessment.status,
                evidence: assessment.evidence.trim(),
            });
        }

        if (expectationStatusMap.size !== structuredExpectations.length) {
            throw new Error(
                "Gemini did not assess every HR full-credit expectation"
            );
        }

        normalizedExpectationAssessments.sort(
            (a, b) => a.expectationIndex - b.expectationIndex
        );
    } else if (
        !Array.isArray(expectationAssessments) ||
        expectationAssessments.length !== 0
    ) {
        throw new Error(
            "Expectation assessments must be empty for legacy HR rubrics"
        );
    }

    const assessmentMap = new Map();

    for (const assessment of behavioralAssessments) {
        const label = String(assessment?.label || "").trim().toLowerCase();

        if (
            !label ||
            !expectedLabels.has(label) ||
            assessmentMap.has(label)
        ) {
            throw new Error(
                "Gemini returned invalid or duplicate HR behavioral criteria"
            );
        }

        if (
            !["demonstrated", "partial", "missing"].includes(
                assessment?.status
            )
        ) {
            throw new Error(
                `Invalid HR behavioral assessment status for ${label}`
            );
        }

        if (
            typeof assessment?.evidence !== "string" ||
            !assessment.evidence.trim()
        ) {
            throw new Error(
                `Missing supporting evidence for HR criterion: ${label}`
            );
        }

        assessmentMap.set(label, {
            label,
            status: assessment.status,
            evidence: assessment.evidence.trim(),
        });
    }

    if (assessmentMap.size !== expectedLabels.size) {
        throw new Error(
            "Gemini did not assess every expected HR behavioral criterion"
        );
    }

    // Apply expectation-level caps to their corresponding criteria.
    for (const [index, status] of expectationStatusMap.entries()) {
        const criterion = structuredExpectations[index].criterion;
        const assessment = assessmentMap.get(criterion);

        if (!assessment) {
            throw new Error(
                `Missing behavioral assessment for expectation criterion: ${criterion}`
            );
        }

        if (status === "missing") {
            assessment.status = "missing";
        } else if (
            status === "partial" &&
            assessment.status === "demonstrated"
        ) {
            assessment.status = "partial";
        }
    }

    const normalizedAssessments = expectedBehavioralCriteria.map(
        (criterion) =>
            assessmentMap.get(
                String(criterion.label || "").trim().toLowerCase()
            )
    );

    const score = roundScore(
        normalizedAssessments.reduce((total, assessment) => {
            if (assessment.status === "demonstrated") {
                return total + 1;
            }

            if (assessment.status === "partial") {
                return total + 0.5;
            }

            return total;
        }, 0)
    );

    return {
        score,
        assessments: normalizedAssessments,
        expectationAssessments: normalizedExpectationAssessments,
    };
}

function normalizeAnswerEvaluation(
    evaluation,
    expectedConcepts,
    expectedMisconceptions,
    category = "Technical",
    expectedBehavioralCriteria = [],
    expectedFullCreditExpectations = []
) {
    if (!evaluation || typeof evaluation !== "object") {
        throw new Error("Gemini returned an invalid answer evaluation");
    }

    if (!["Technical", "HR"].includes(category)) {
        throw new Error(`Unsupported interview category: ${category}`);
    }

    if (
        typeof evaluation.feedback !== "string" ||
        !evaluation.feedback.trim()
    ) {
        throw new Error("Gemini returned missing answer feedback");
    }

    if (
        !evaluation.scoreRationale ||
        typeof evaluation.scoreRationale !== "object" ||
        !["depthOfUnderstanding", "clarity", "practicalApplication"].every(
            (criterion) =>
                typeof evaluation.scoreRationale[criterion] === "string" &&
                evaluation.scoreRationale[criterion].trim()
        )
    ) {
        throw new Error("Gemini returned incomplete score rationales");
    }

    // Technical correctness requires positive evidence of relevant knowledge.
    // No demonstrated or partially demonstrated concepts means no correctness credit.
    const expectedConceptLabels = new Set(
        (Array.isArray(expectedConcepts) ? expectedConcepts : [])
            .map((concept) => normalizeQuestion(concept?.label))
            .filter(Boolean)
    );

    const hasRelevantTechnicalEvidence =
        Array.isArray(evaluation.conceptAssessments) &&
        evaluation.conceptAssessments.some(
            (assessment) =>
                expectedConceptLabels.has(
                    normalizeQuestion(assessment?.label)
                ) &&
                ["demonstrated", "partial"].includes(assessment?.status)
        );
    const technicalCorrectness =
        category === "Technical"
            ? hasRelevantTechnicalEvidence
                ? calculateTechnicalCorrectness(
                    evaluation.misconceptions,
                    expectedMisconceptions
                )
                : 0
            : 0;

    // Concept coverage represents technical concepts or HR competencies.
    const conceptCoverage = calculateConceptScore(
        evaluation.conceptAssessments,
        expectedConcepts
    );

    // HR receives four points for behavioral evidence instead of
    // technical correctness.
    const behavioralResult =
        category === "HR"
            ? calculateBehavioralEvidence(
                evaluation.behavioralAssessments,
                expectedBehavioralCriteria,
                evaluation.expectationAssessments,
                expectedFullCreditExpectations
            )
            : {
                score: 0,
                assessments: [],
                expectationAssessments: [],
            };

    const depthOfUnderstanding = validateCriterionScore(
        evaluation.depthOfUnderstanding,
        2,
        "depth of understanding"
    );

    const clarity = validateCriterionScore(
        evaluation.clarity,
        1,
        "clarity"
    );

    const practicalApplication = validateCriterionScore(
        evaluation.practicalApplication,
        1,
        "practical application"
    );

    const score = roundScore(
        technicalCorrectness +
        behavioralResult.score +
        conceptCoverage +
        depthOfUnderstanding +
        clarity +
        practicalApplication
    );

    return {
        score,
        breakdown: {
            technicalCorrectness,
            behavioralEvidence: behavioralResult.score,
            conceptCoverage,
            depthOfUnderstanding,
            clarity,
            practicalApplication,
        },
        conceptAssessments: Array.isArray(evaluation.conceptAssessments)
            ? evaluation.conceptAssessments.map((assessment) => ({
                label: String(assessment.label || "").trim(),
                status: assessment.status,
                evidence: String(assessment.evidence || "").trim(),
            }))
            : [],
        misconceptions: Array.isArray(evaluation.misconceptions)
            ? evaluation.misconceptions.map((misconception) => ({
                claim: String(misconception.claim || "").trim(),
                explanation: String(misconception.explanation || "").trim(),
                status: misconception.status,
                severity: misconception.severity,
                evidence: String(misconception.evidence || "").trim(),
            }))
            : [],
        behavioralAssessments: behavioralResult.assessments,
        expectationAssessments: behavioralResult.expectationAssessments,
        scoreRationale: {
            depthOfUnderstanding:
                evaluation.scoreRationale.depthOfUnderstanding.trim(),
            clarity: evaluation.scoreRationale.clarity.trim(),
            practicalApplication:
                evaluation.scoreRationale.practicalApplication.trim(),
        },
        feedback: evaluation.feedback.trim(),
        strengths: normalizeStringArray(evaluation.strengths),
        improvements: normalizeStringArray(evaluation.improvements),
    };
}

function normalizeOverallEvaluation(evaluation, calculatedScore) {
    if (!evaluation || typeof evaluation !== "object") {
        throw new Error("Gemini returned an invalid overall evaluation");
    }

    if (
        typeof evaluation.summary !== "string" ||
        !evaluation.summary.trim()
    ) {
        throw new Error("Gemini returned a missing overall summary");
    }

    return {
        score: calculatedScore,
        summary: evaluation.summary.trim(),
        strengths: normalizeStringArray(evaluation.strengths),
        weaknesses: normalizeStringArray(evaluation.weaknesses),
        suggestions: normalizeStringArray(evaluation.suggestions),
    };
}

module.exports = {
    normalizeQuestion,
    normalizeStringArray,
    validateCriterionScore,
    roundScore,
    calculateConceptScore,
    normalizeMisconceptionClaim,
    calculateTechnicalCorrectness,
    calculateBehavioralEvidence,
    normalizeAnswerEvaluation,
    normalizeOverallEvaluation,
};
