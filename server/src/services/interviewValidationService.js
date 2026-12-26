function isValidQuestionRubric(rubric) {
    if (
        !rubric ||
        !["Technical", "HR"].includes(rubric.category) ||
        !Array.isArray(rubric.concepts) ||
        rubric.concepts.length < 3 ||
        rubric.concepts.length > 6
    ) {
        return false;
    }

    const labels = rubric.concepts.map((concept) =>
        typeof concept?.label === "string"
            ? concept.label.trim().toLowerCase()
            : ""
    );

    if (
        rubric.concepts.some(
            (concept) =>
                !concept ||
                typeof concept.label !== "string" ||
                !concept.label.trim() ||
                typeof concept.description !== "string" ||
                !concept.description.trim()
        ) ||
        new Set(labels).size !== labels.length
    ) {
        return false;
    }

    const guidance = rubric.evaluationGuidance;
    const expectations = guidance?.fullCreditExpectations;

    const invalidExpectations =
        !Array.isArray(expectations) ||
        expectations.length < 2 ||
        expectations.length > 5 ||
        expectations.some((item) => {
            if (rubric.category === "Technical") {
                return typeof item !== "string" || !item.trim();
            }

            return (
                !item ||
                typeof item !== "object" ||
                !["relevance", "ownership", "evidence", "reflection"].includes(
                    item.criterion
                ) ||
                typeof item.description !== "string" ||
                !item.description.trim()
            );
        });

    if (
        !guidance ||
        invalidExpectations ||
        !Array.isArray(guidance.commonMisconceptions)
    ) {
        return false;
    }

    if (
        rubric.category === "HR" &&
        new Set(expectations.map((item) => item.criterion)).size !==
            expectations.length
    ) {
        return false;
    }

    const validSeverities = ["minor", "moderate", "major"];

    const claims = guidance.commonMisconceptions.map((item) =>
        typeof item?.claim === "string"
            ? item.claim.trim().toLowerCase()
            : ""
    );

    return (
        !guidance.commonMisconceptions.some(
            (item) =>
                !item ||
                typeof item.claim !== "string" ||
                !item.claim.trim() ||
                !validSeverities.includes(item.severity)
        ) &&
        new Set(claims).size === claims.length
    );
}

module.exports = {
    isValidQuestionRubric,
};
