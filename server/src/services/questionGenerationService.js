const { GoogleGenAI } = require("@google/genai");

function getGeminiClient() {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error("GEMINI_API_KEY is not configured");
    }

    if (!process.env.GEMINI_MODEL) {
        throw new Error("GEMINI_MODEL is not configured");
    }

    return new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
    });
}

const questionResponseSchema = {
    type: "OBJECT",
    properties: {
        questions: {
            type: "ARRAY",
            items: {
                type: "OBJECT",
                properties: {
                    questionNumber: {
                        type: "INTEGER",
                    },
                    question: {
                        type: "STRING",
                    },
                    questionRubric: {
                        type: "OBJECT",
                        properties: {
                            category: {
                                type: "STRING",
                                enum: ["Technical", "HR"],
                            },
                            concepts: {
                                type: "ARRAY",
                                items: {
                                    type: "OBJECT",
                                    properties: {
                                        label: {
                                            type: "STRING",
                                        },
                                        description: {
                                            type: "STRING",
                                        },
                                    },
                                    required: ["label", "description"],
                                },
                            },
                            evaluationGuidance: {
                                type: "OBJECT",
                                properties: {
                                    fullCreditExpectations: {
                                        type: "ARRAY",
                                        items: {
                                            anyOf: [
                                                {
                                                    type: "STRING",
                                                },
                                                {
                                                    type: "OBJECT",
                                                    properties: {
                                                        criterion: {
                                                            type: "STRING",
                                                            enum: [
                                                                "relevance",
                                                                "ownership",
                                                                "evidence",
                                                                "reflection",
                                                            ],
                                                        },
                                                        description: {
                                                            type: "STRING",
                                                        },
                                                    },
                                                    required: ["criterion", "description"],
                                                },
                                            ],
                                        },
                                    },
                                    behavioralCriteria: {
                                        type: "ARRAY",
                                        items: {
                                            type: "OBJECT",
                                            properties: {
                                                label: {
                                                    type: "STRING",
                                                    enum: [
                                                        "relevance",
                                                        "ownership",
                                                        "evidence",
                                                        "reflection",
                                                    ],
                                                },
                                                description: {
                                                    type: "STRING",
                                                },
                                            },
                                            required: ["label", "description"],
                                        },
                                    },
                                    commonMisconceptions: {
                                        type: "ARRAY",
                                        items: {
                                            type: "OBJECT",
                                            properties: {
                                                claim: {
                                                    type: "STRING",
                                                },
                                                severity: {
                                                    type: "STRING",
                                                    enum: [
                                                        "minor",
                                                        "moderate",
                                                        "major",
                                                    ],
                                                },
                                            },
                                            required: ["claim", "severity"],
                                        },
                                    },
                                },
                                required: [
                                    "fullCreditExpectations",
                                    "behavioralCriteria",
                                    "commonMisconceptions",
                                ],
                            },
                        },
                        required: [
                            "category",
                            "concepts",
                            "evaluationGuidance",
                        ],
                    },
                },
                required: [
                    "questionNumber",
                    "question",
                    "questionRubric",
                ],
            },
        },
    },
    required: ["questions"],
};

function validateInterviewConfig(config) {
    const {
        jobRole,
        experience,
        interviewType,
        difficulty,
        questionCount,
    } = config || {};

    const validInterviewTypes = ["Technical", "HR", "Mixed"];
    const validDifficulties = ["Easy", "Medium", "Hard"];
    const validQuestionCounts = [5, 10, 15];

    if (
        typeof jobRole !== "string" ||
        !jobRole.trim() ||
        typeof experience !== "string" ||
        !experience.trim() ||
        !validInterviewTypes.includes(interviewType) ||
        !validDifficulties.includes(difficulty) ||
        !validQuestionCounts.includes(questionCount)
    ) {
        throw new Error("Invalid interview configuration");
    }
}

async function generateInterviewQuestions(config) {
    validateInterviewConfig(config);

    const ai = getGeminiClient();

    const {
        jobRole,
        experience,
        interviewType,
        difficulty,
        questionCount,
    } = config;

    const prompt = `
You are an experienced interviewer and assessment-rubric designer.

Generate ${questionCount} unique interview questions using these details:

Job Role: ${jobRole}
Candidate Experience: ${experience}
Interview Type: ${interviewType}
Difficulty: ${difficulty}

For EACH question, generate a question-specific evaluation rubric.

QUESTION REQUIREMENTS:

1. Generate exactly ${questionCount} questions.
2. Make every question relevant to the specified job role.
3. Match the technical depth to the candidate's experience.
4. Match the complexity to the selected difficulty.
5. For Technical interviews, focus on technical knowledge,
   problem-solving, architecture, and practical experience.
6. For HR interviews, focus on behavioral questions,
   communication, teamwork, and professional experience.
7. For Mixed interviews, include a balanced combination
   of technical and HR questions.

8. Assign exactly one category to every question:
   - Technical: questions assessing technical knowledge,
     programming, architecture, problem-solving, or technical decisions.
   - HR: questions assessing behavioral competencies,
     teamwork, communication, conflict resolution, motivation,
     ownership, or professional experience.

9. For Technical interviews, every question category must be Technical.
10. For HR interviews, every question category must be HR.
11. For Mixed interviews, include a balanced combination of
    Technical and HR questions. Do not label a question HR merely
    because it asks about professional experience if its primary
    purpose is to assess technical knowledge.

12. Avoid repetitive questions.
13. Make questions clear, realistic, and suitable for actual interviews.
14. Do not include answers, explanations, or hints in the question itself.

RUBRIC REQUIREMENTS:

15. Every question must have 3 to 6 distinct expected concepts.
16. Each concept must have a unique, concise label.
17. Each concept description must explain what a good candidate
    should demonstrate.
18. Provide 2 to 5 specific full-credit expectations.
19. Include relevant common misconceptions when applicable.
20. Each misconception must describe one distinct, objectively
    incorrect belief.
21. Assign severity accurately:
    - minor: small factual misunderstanding.
    - moderate: meaningful misunderstanding affecting part of the answer.
    - major: fundamental misunderstanding of the concept.
22. Do not create overlapping misconceptions for the same underlying error.
23. Do not invent misconceptions merely to fill the list.
24. For HR questions, assess relevant behaviors and reasoning rather
    than inventing technical misconceptions.
25. Rubrics must be specific to their corresponding questions.
26. Do not include expected answers or complete model responses.
27. Do not use vague concepts such as "knowledge", "understanding",
    or "communication" without explaining what should be demonstrated.
    28. For every HR question, generate exactly four behavioralCriteria
    using these exact labels:
    - relevance
    - ownership
    - evidence
    - reflection

29. Each behavioral criterion must have a specific description
    explaining what a strong candidate should demonstrate
    in the context of that particular question.

30. Apply the criteria as follows:
    - relevance: How directly the answer addresses the competency
      and situation asked about.
    - ownership: Whether the candidate clearly explains their
      own actions, decisions, and responsibilities.
    - evidence: Whether the answer includes specific actions,
      examples, outcomes, or supporting details.
    - reflection: Whether the candidate demonstrates reasoning,
      learning, judgment, or meaningful reflection where relevant.

31. Do not generate generic or interchangeable descriptions.
    Tailor all four criteria to the individual question.

32. For Technical questions, return an empty behavioralCriteria array.
    Do not use behavioral criteria to evaluate technical knowledge.

33. Do not use commonMisconceptions to describe personal or
    behavioral shortcomings. HR answers must be evaluated using
    behavioralCriteria instead.

34. Do not imply that a candidate's personal claims have been
    independently verified. Assess specificity, internal consistency,
    ownership, and supporting evidence only.

35. For HR questions, return an empty commonMisconceptions array.
    Evaluate HR answers exclusively through behavioralCriteria,
    concept coverage, reasoning, clarity, and practical examples.

36. For Technical questions, fullCreditExpectations must be
    an array of 2 to 5 non-empty strings.

37. For HR questions, fullCreditExpectations must be an array
    of 2 to 5 objects. Every object must contain:
    - criterion: exactly one of relevance, ownership, evidence,
      or reflection.
    - description: a specific, non-empty description of the
      evidence required for full credit.

38. Map every HR full-credit expectation to the behavioral
    criterion it directly supports.

39. Do not repeat a criterion within fullCreditExpectations.
    Use only criteria relevant to the question.

40. An expectation describing a required outcome must distinguish
    between an action being attempted and an outcome actually
    being achieved. Do not treat discussion, agreement, or testing
    alone as proof of an improved outcome.

Return question numbers sequentially, starting from 1.

Return only JSON matching the supplied response schema.
`;

    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseJsonSchema: questionResponseSchema,
            temperature: 0.7,
        },
    });

    let result;

    const responseText = response.text;

    if (!responseText) {
        throw new Error("Gemini returned an empty response");
    }

    try {
        result = JSON.parse(responseText);
    } catch {
        throw new Error("Gemini returned an invalid question response");
    }

    if (
        !result ||
        !Array.isArray(result.questions) ||
        result.questions.length !== questionCount
    ) {
        throw new Error(
            "Gemini returned an incorrect number of questions"
        );
    }

    const questions = result.questions.map((item, index) => {
        if (
            !item ||
            typeof item.question !== "string" ||
            !item.question.trim()
        ) {
            throw new Error("Gemini returned an invalid question");
        }

        if (
            !item.questionRubric ||
            !Array.isArray(item.questionRubric.concepts) ||
            item.questionRubric.concepts.length < 3 ||
            item.questionRubric.concepts.length > 6
        ) {
            throw new Error(
                `Gemini returned an invalid rubric for question ${index + 1}`
            );
        }

        const {
            category,
            concepts,
            evaluationGuidance,
        } = item.questionRubric;

        const behavioralCriteria = evaluationGuidance?.behavioralCriteria;

        if (
            !["Technical", "HR"].includes(category) ||
            (interviewType === "Technical" && category !== "Technical") ||
            (interviewType === "HR" && category !== "HR")
        ) {
            throw new Error(
                `Gemini returned an invalid question category for question ${index + 1}`
            );
        }

        const conceptLabels = concepts.map((concept) =>
            typeof concept?.label === "string"
                ? concept.label.trim().toLowerCase()
                : ""
        );

        const requiredBehavioralLabels = [
            "relevance",
            "ownership",
            "evidence",
            "reflection",
        ];

        if (!Array.isArray(behavioralCriteria)) {
            throw new Error(
                `Gemini returned invalid behavioral criteria for question ${index + 1}`
            );
        }

        if (category === "HR") {
            const behavioralLabels = behavioralCriteria.map(
                (criterion) => criterion?.label
            );

            if (
                behavioralCriteria.length !== 4 ||
                requiredBehavioralLabels.some(
                    (label) => !behavioralLabels.includes(label)
                ) ||
                new Set(behavioralLabels).size !== 4 ||
                behavioralCriteria.some(
                    (criterion) =>
                        !criterion ||
                        typeof criterion.description !== "string" ||
                        !criterion.description.trim()
                )
            ) {
                throw new Error(
                    `Gemini returned incomplete or invalid HR behavioral criteria for question ${index + 1}`
                );
            }
        } else if (behavioralCriteria.length !== 0) {
            throw new Error(
                `Technical question ${index + 1} must not contain behavioral criteria`
            );
        }

        if (
            concepts.some(
                (concept) =>
                    !concept ||
                    typeof concept.label !== "string" ||
                    !concept.label.trim() ||
                    typeof concept.description !== "string" ||
                    !concept.description.trim()
            ) ||
            new Set(conceptLabels).size !== concepts.length
        ) {
            throw new Error(
                `Gemini returned invalid or duplicate concepts for question ${index + 1}`
            );
        }

        const fullCreditExpectations =
            evaluationGuidance?.fullCreditExpectations;

        const invalidExpectations =
            !Array.isArray(fullCreditExpectations) ||
            fullCreditExpectations.length < 2 ||
            fullCreditExpectations.length > 5 ||
            fullCreditExpectations.some((expectation) => {
                if (category === "Technical") {
                    return (
                        typeof expectation !== "string" ||
                        !expectation.trim()
                    );
                }

                return (
                    !expectation ||
                    typeof expectation !== "object" ||
                    typeof expectation.criterion !== "string" ||
                    !requiredBehavioralLabels.includes(
                        expectation.criterion
                    ) ||
                    typeof expectation.description !== "string" ||
                    !expectation.description.trim()
                );
            });

        if (
            invalidExpectations ||
            !Array.isArray(evaluationGuidance.commonMisconceptions)
        ) {
            throw new Error(
                `Gemini returned invalid evaluation guidance for question ${index + 1}`
            );
        }

        if (
            category === "HR" &&
            new Set(
                fullCreditExpectations.map(
                    (expectation) => expectation.criterion
                )
            ).size !== fullCreditExpectations.length
        ) {
            throw new Error(
                `HR question ${index + 1} contains duplicate expectation criteria`
            );
        }

        if (
            category === "HR" &&
            evaluationGuidance.commonMisconceptions.length !== 0
        ) {
            throw new Error(
                `HR question ${index + 1} must not contain common misconceptions`
            );
        }

        const validSeverities = ["minor", "moderate", "major"];

        const misconceptionClaims =
            evaluationGuidance.commonMisconceptions.map((item) =>
                typeof item?.claim === "string"
                    ? item.claim.trim().toLowerCase()
                    : ""
            );

        if (
            evaluationGuidance.commonMisconceptions.some(
                (misconception) =>
                    !misconception ||
                    typeof misconception.claim !== "string" ||
                    !misconception.claim.trim() ||
                    !validSeverities.includes(misconception.severity)
            ) ||
            new Set(misconceptionClaims).size !==
            misconceptionClaims.length
        ) {
            throw new Error(
                `Gemini returned invalid or duplicate misconceptions for question ${index + 1}`
            );
        }

        return {
            questionNumber: index + 1,
            question: item.question.trim(),
            questionRubric: {
                category,
                concepts: concepts.map((concept) => ({
                    label: concept.label.trim(),
                    description: concept.description.trim(),
                })),
                evaluationGuidance: {
                    fullCreditExpectations:
                        evaluationGuidance.fullCreditExpectations.map(
                            (expectation) => {
                                if (category === "Technical") {
                                    return expectation.trim();
                                }

                                return {
                                    criterion: expectation.criterion,
                                    description: expectation.description.trim(),
                                };
                            }
                        ),
                    behavioralCriteria: behavioralCriteria.map((criterion) => ({
                        label: criterion.label,
                        description: criterion.description.trim(),
                    })),
                    commonMisconceptions:
                        evaluationGuidance.commonMisconceptions.map(
                            (misconception) => ({
                                claim: misconception.claim.trim(),
                                severity: misconception.severity,
                            })
                        ),
                },
            },
        };
    });

    if (interviewType === "Mixed") {
        const technicalCount = questions.filter(
            (item) => item.questionRubric.category === "Technical"
        ).length;

        const hrCount = questions.filter(
            (item) => item.questionRubric.category === "HR"
        ).length;

        if (
            technicalCount === 0 ||
            hrCount === 0 ||
            Math.abs(technicalCount - hrCount) > 1
        ) {
            throw new Error(
                "Gemini returned an unbalanced set of Mixed interview questions"
            );
        }
    }

    const uniqueQuestions = new Set(
        questions.map((item) => item.question.toLowerCase())
    );

    if (uniqueQuestions.size !== questionCount) {
        throw new Error("Gemini returned duplicate questions");
    }

    return questions;
}

module.exports = {
    generateInterviewQuestions,
};