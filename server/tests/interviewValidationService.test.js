const test = require("node:test");
const assert = require("node:assert/strict");

const { isValidQuestionRubric } = require("../src/services/interviewValidationService");

function createTechnicalRubric() {
    return {
        category: "Technical",
        concepts: [
            { label: "Hooks", description: "Understanding React Hooks" },
            { label: "State", description: "Managing component state" },
            { label: "Effects", description: "Handling side effects" },
        ],
        evaluationGuidance: {
            fullCreditExpectations: [
                "Explain the concept correctly",
                "Provide a relevant example",
            ],
            commonMisconceptions: [
                { claim: "Hooks work in class components", severity: "major" },
            ],
        },
    };
}

function createHRRubric() {
    return {
        category: "HR",
        concepts: [
            { label: "Communication", description: "Clear communication" },
            { label: "Ownership", description: "Taking responsibility" },
            { label: "Reflection", description: "Learning from experience" },
        ],
        evaluationGuidance: {
            fullCreditExpectations: [
                { criterion: "relevance", description: "Relevant situation" },
                { criterion: "ownership", description: "Personal contribution" },
                { criterion: "evidence", description: "Concrete evidence" },
                { criterion: "reflection", description: "Learning demonstrated" },
            ],
            commonMisconceptions: [],
        },
    };
}

test("accepts a valid Technical rubric", () => {
    assert.equal(isValidQuestionRubric(createTechnicalRubric()), true);
});

test("accepts a valid HR rubric", () => {
    assert.equal(isValidQuestionRubric(createHRRubric()), true);
});

test("rejects a missing rubric or invalid category", () => {
    assert.equal(isValidQuestionRubric(null), false);

    const rubric = createTechnicalRubric();
    rubric.category = "Mixed";

    assert.equal(isValidQuestionRubric(rubric), false);
});

test("rejects concept counts outside the allowed range", () => {
    const rubric = createTechnicalRubric();
    rubric.concepts = rubric.concepts.slice(0, 2);

    assert.equal(isValidQuestionRubric(rubric), false);
});

test("rejects empty or duplicate concept labels", () => {
    const emptyLabel = createTechnicalRubric();
    emptyLabel.concepts[0].label = " ";

    assert.equal(isValidQuestionRubric(emptyLabel), false);

    const duplicateLabel = createTechnicalRubric();
    duplicateLabel.concepts[1].label = " hooks ";

    assert.equal(isValidQuestionRubric(duplicateLabel), false);
});

test("rejects invalid Technical expectations", () => {
    const rubric = createTechnicalRubric();
    rubric.evaluationGuidance.fullCreditExpectations[0] = "";

    assert.equal(isValidQuestionRubric(rubric), false);
});

test("rejects duplicate HR expectation criteria", () => {
    const rubric = createHRRubric();
    rubric.evaluationGuidance.fullCreditExpectations[1].criterion = "relevance";

    assert.equal(isValidQuestionRubric(rubric), false);
});

test("rejects invalid misconception severity", () => {
    const rubric = createTechnicalRubric();
    rubric.evaluationGuidance.commonMisconceptions[0].severity = "critical";

    assert.equal(isValidQuestionRubric(rubric), false);
});

test("rejects duplicate misconception claims", () => {
    const rubric = createTechnicalRubric();
    rubric.evaluationGuidance.commonMisconceptions.push({
        claim: " hooks work in class components ",
        severity: "minor",
    });

    assert.equal(isValidQuestionRubric(rubric), false);
});

test("rejects missing misconception claims", () => {
    const rubric = createTechnicalRubric();
    rubric.evaluationGuidance.commonMisconceptions[0].claim = " ";

    assert.equal(isValidQuestionRubric(rubric), false);
});
