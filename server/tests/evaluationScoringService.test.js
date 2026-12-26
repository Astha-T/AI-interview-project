const test = require("node:test");
const assert = require("node:assert/strict");

const scoring = require("../src/services/evaluationScoringService");

test("normalizeQuestion normalizes case, punctuation and whitespace", () => {
    assert.equal(
        scoring.normalizeQuestion("  What IS React.js?  "),
        "what is reactjs"
    );
});

test("normalizeStringArray filters invalid and empty values", () => {
    assert.deepEqual(
        scoring.normalizeStringArray([" React ", "", 42, null, " Node.js "]),
        ["React", "Node.js"]
    );
});

test("validateCriterionScore accepts valid scores", () => {
    assert.equal(scoring.validateCriterionScore("1.5", 2, "depth"), 1.5);
});

test("validateCriterionScore rejects scores outside the allowed range", () => {
    assert.throws(
        () => scoring.validateCriterionScore(3, 2, "depth"),
        /invalid depth score/
    );
});

test("roundScore rounds to one decimal place", () => {
    assert.equal(scoring.roundScore(1.26), 1.3);
});

test("calculateConceptScore awards full and partial credit", () => {
    const result = scoring.calculateConceptScore(
        [
            { label: "Hooks", status: "demonstrated" },
            { label: "State", status: "partial" },
            { label: "Props", status: "missing" },
        ],
        [
            { label: "Hooks" },
            { label: "State" },
            { label: "Props" },
        ]
    );

    assert.equal(result, 1);
});

test("calculateConceptScore gives zero when no expected concepts are demonstrated", () => {
    assert.equal(
        scoring.calculateConceptScore(
            [{ label: "Hooks", status: "missing" }],
            [{ label: "Hooks" }, { label: "State" }]
        ),
        0
    );
});

test("calculateTechnicalCorrectness applies rubric severity deductions", () => {
    const result = scoring.calculateTechnicalCorrectness(
        [
            { claim: "Closure issue", status: "present" },
            { claim: "Memory leak", status: "present" },
        ],
        [
            { claim: "Closure issue", severity: "minor" },
            { claim: "Memory leak", severity: "major" },
        ]
    );

    assert.equal(result, 1.5);
});

test("calculateTechnicalCorrectness ignores claims outside the rubric", () => {
    assert.equal(
        scoring.calculateTechnicalCorrectness(
            [{ claim: "Unlisted issue", status: "present", severity: "major" }],
            [{ claim: "Expected issue", severity: "major" }]
        ),
        4
    );
});

test("calculateTechnicalCorrectness does not deduct duplicate claims twice", () => {
    assert.equal(
        scoring.calculateTechnicalCorrectness(
            [
                { claim: "Type coercion", status: "present" },
                { claim: "Type conversion", status: "present" },
            ],
            [{ claim: "Type conversion", severity: "moderate" }]
        ),
        3
    );
});

test("calculateBehavioralEvidence awards full and partial credit", () => {
    const criteria = [
        { label: "relevance" },
        { label: "ownership" },
        { label: "evidence" },
        { label: "reflection" },
    ];

    const assessments = [
        { label: "relevance", status: "demonstrated", evidence: "Relevant example" },
        { label: "ownership", status: "demonstrated", evidence: "Owned the task" },
        { label: "evidence", status: "partial", evidence: "Some measurable detail" },
        { label: "reflection", status: "missing", evidence: "No reflection provided" },
    ];

    const result = scoring.calculateBehavioralEvidence(
        assessments,
        criteria
    );

    assert.equal(result.score, 2.5);
    assert.equal(result.assessments.length, 4);
    assert.deepEqual(result.expectationAssessments, []);
});

test("calculateBehavioralEvidence applies missing expectation caps", () => {
    const criteria = [
        { label: "relevance" },
        { label: "ownership" },
        { label: "evidence" },
        { label: "reflection" },
    ];

    const assessments = criteria.map((criterion) => ({
        label: criterion.label,
        status: "demonstrated",
        evidence: "Supporting example",
    }));

    const expectations = [
        { criterion: "ownership", description: "Explain personal responsibility" },
    ];

    const result = scoring.calculateBehavioralEvidence(
        assessments,
        criteria,
        [
            {
                expectationIndex: 0,
                criterion: "ownership",
                status: "missing",
                evidence: "No personal responsibility described",
            },
        ],
        expectations
    );

    assert.equal(result.score, 3);
    assert.equal(
        result.assessments.find((item) => item.label === "ownership").status,
        "missing"
    );
});

test("normalizeAnswerEvaluation gives no technical correctness without concept evidence", () => {
    const result = scoring.normalizeAnswerEvaluation(
        {
            conceptAssessments: [
                { label: "Hooks", status: "missing", evidence: "Not explained" },
            ],
            misconceptions: [],
            depthOfUnderstanding: 1,
            clarity: 1,
            practicalApplication: 1,
            scoreRationale: {
                depthOfUnderstanding: "Limited depth",
                clarity: "Clear response",
                practicalApplication: "Some practical detail",
            },
            feedback: "Needs more explanation",
        },
        [{ label: "Hooks" }],
        [],
        "Technical"
    );

    assert.equal(result.breakdown.technicalCorrectness, 0);
    assert.equal(result.score, 3);
});

test("normalizeAnswerEvaluation ignores unrelated demonstrated concepts", () => {
    const result = scoring.normalizeAnswerEvaluation(
        {
            conceptAssessments: [
                { label: "Unrelated topic", status: "demonstrated", evidence: "Explained clearly" },
            ],
            misconceptions: [],
            depthOfUnderstanding: 1,
            clarity: 1,
            practicalApplication: 1,
            scoreRationale: {
                depthOfUnderstanding: "Some depth",
                clarity: "Clear response",
                practicalApplication: "Some practical detail",
            },
            feedback: "Needs to address the expected concept",
        },
        [{ label: "Hooks" }],
        [],
        "Technical"
    );

    assert.equal(result.breakdown.technicalCorrectness, 0);
});
test("normalizeOverallEvaluation uses the server-calculated score", () => {
    const result = scoring.normalizeOverallEvaluation(
        {
            score: 10,
            summary: "  Good performance  ",
            strengths: [" React ", "", 42],
            weaknesses: ["Testing"],
            suggestions: ["Practice testing"],
        },
        7.5
    );

    assert.equal(result.score, 7.5);
    assert.equal(result.summary, "Good performance");
    assert.deepEqual(result.strengths, ["React"]);
});

test("calculateTechnicalCorrectness rejects invalid misconception statuses", () => {
    assert.throws(
        () => scoring.calculateTechnicalCorrectness(
            [{ claim: "Expected issue", status: "unknown" }],
            [{ claim: "Expected issue", severity: "major" }]
        ),
        /Invalid misconception status/
    );
});

test("calculateBehavioralEvidence rejects incomplete HR assessments", () => {
    assert.throws(
        () => scoring.calculateBehavioralEvidence(
            [
                { label: "relevance", status: "demonstrated", evidence: "Relevant" },
            ],
            [
                { label: "relevance" },
                { label: "ownership" },
                { label: "evidence" },
                { label: "reflection" },
            ]
        ),
        /all four HR behavioral criteria/
    );
});

test("calculateTechnicalCorrectness rejects invalid misconception severity", () => {
    assert.throws(
        () => scoring.calculateTechnicalCorrectness(
            [{ claim: "Expected issue", status: "present" }],
            [{ claim: "Expected issue", severity: "critical" }]
        ),
        /Invalid severity for misconception/
    );
});

test("calculateBehavioralEvidence rejects duplicate HR expectation indexes", () => {
    const criteria = [
        { label: "relevance" },
        { label: "ownership" },
        { label: "evidence" },
        { label: "reflection" },
    ];

    const assessments = criteria.map((criterion) => ({
        label: criterion.label,
        status: "demonstrated",
        evidence: "Supporting example",
    }));

    const expectations = [
        { criterion: "ownership", description: "Explain responsibility" },
        { criterion: "evidence", description: "Provide supporting evidence" },
    ];

    assert.throws(
        () => scoring.calculateBehavioralEvidence(
            assessments,
            criteria,
            [
                {
                    expectationIndex: 0,
                    criterion: "ownership",
                    status: "demonstrated",
                    evidence: "Owned the task",
                },
                {
                    expectationIndex: 0,
                    criterion: "ownership",
                    status: "partial",
                    evidence: "Duplicate assessment",
                },
            ],
            expectations
        ),
        /invalid or duplicate HR expectation index/
    );
});
