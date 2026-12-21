const express = require("express");
const mongoose = require("mongoose");
const Interview = require("../models/Interview");
const authMiddleware = require("../middleware/authMiddleware");
const { evaluateInterview } = require("../services/aiEvaluationService");
const { generateInterviewQuestions } = require("../services/questionGenerationService");

const router = express.Router();

// Generate AI interview questions
router.post("/generate-questions", authMiddleware, async (req, res) => {
    try {
        const questions = await generateInterviewQuestions(req.body);

        return res.status(200).json({
            success: true,
            message: "Interview questions generated successfully",
            data: {
                questions,
            },
        });
    } catch (error) {
        console.error("Generate interview questions error:", error.message);

        if (error.message === "Invalid interview configuration") {
            return res.status(400).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to generate interview questions",
        });
    }
});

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

// Save a completed interview
router.post("/", authMiddleware, async (req, res) => {
    try {
        const {
            jobRole,
            experience,
            interviewType,
            difficulty,
            questionCount,
            answers,
        } = req.body;

        if (
            !jobRole ||
            !experience ||
            !interviewType ||
            !difficulty ||
            !Number.isInteger(questionCount) ||
            !Array.isArray(answers)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid interview details",
            });
        }

        if (answers.length !== questionCount) {
            return res.status(400).json({
                success: false,
                message: "Number of answers must match question count",
            });
        }

        const hasInvalidAnswer = answers.some((answer) => {
            if (
                !answer ||
                typeof answer.question !== "string" ||
                !answer.question.trim() ||
                typeof answer.answer !== "string" ||
                !answer.answer.trim()
            ) {
                return true;
            }

            if (answer.questionRubric === undefined) {
                return false;
            }

            if (!isValidQuestionRubric(answer.questionRubric)) {
                return true;
            }

            const category = answer.questionRubric.category;

            if (
                (interviewType === "Technical" && category !== "Technical") ||
                (interviewType === "HR" && category !== "HR")
            ) {
                return true;
            }

            return false;
        });

        if (hasInvalidAnswer) {
            return res.status(400).json({
                success: false,
                message: "One or more interview answers or evaluation rubrics are invalid",
            });
        }

        const hasCompleteRubrics = answers.every(
            (answer) => answer.questionRubric !== undefined
        );

        if (interviewType === "Mixed" && hasCompleteRubrics) {
            const technicalCount = answers.filter(
                (answer) =>
                    answer.questionRubric.category === "Technical"
            ).length;

            const hrCount = answers.filter(
                (answer) => answer.questionRubric.category === "HR"
            ).length;

            if (
                technicalCount === 0 ||
                hrCount === 0 ||
                Math.abs(technicalCount - hrCount) > 1
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Mixed interviews must contain a balanced set of Technical and HR questions",
                });
            }
        }

        // Evaluate interview answers using the AI evaluation service
        const evaluation = await evaluateInterview(answers, {
            jobRole,
            experience,
            interviewType,
            difficulty,
        });

        // Save interview with evaluation
        const interview = await Interview.create({
            user: req.user.userId,
            jobRole,
            experience,
            interviewType,
            difficulty,
            questionCount,
            answers: evaluation.answers,
            overallEvaluation: evaluation.overallEvaluation,
            evaluationStatus: evaluation.evaluationStatus,
        });

        return res.status(201).json({
            success: true,
            message: "Interview saved successfully",
            data: interview,
        });
    } catch (error) {
        console.error("Save interview error:", error.message);

        if (error instanceof mongoose.Error.ValidationError) {
            return res.status(400).json({
                success: false,
                message: "Invalid interview data",
                errors: Object.values(error.errors).map(
                    (item) => item.message
                ),
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to save interview",
        });
    }
});

// Get logged-in user's interview history
router.get("/", authMiddleware, async (req, res) => {
    try {
        const interviews = await Interview.find({
            user: req.user.userId,
        })
            .select("-answers")
            .sort({ completedAt: -1 });

        return res.status(200).json({
            success: true,
            count: interviews.length,
            data: interviews,
        });
    } catch (error) {
        console.error("Get interview history error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch interview history",
        });
    }
});

// Get details of a specific interview
router.get("/:id", authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid interview ID",
            });
        }

        // Find interview belonging to the logged-in user
        const interview = await Interview.findOne({
            _id: id,
            user: req.user.userId,
        });

        if (!interview) {
            return res.status(404).json({
                success: false,
                message: "Interview not found",
            });
        }

        return res.status(200).json({
            success: true,
            data: interview,
        });
    } catch (error) {
        console.error("Get interview details error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch interview details",
        });
    }
});

module.exports = router;