const express = require("express");
const mongoose = require("mongoose");
const Interview = require("../models/Interview");
const authMiddleware = require("../middleware/authMiddleware");
const { evaluateInterview } = require("../services/mockEvaluationService");

const router = express.Router();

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

        // Generate mock evaluation
        const evaluation = evaluateInterview(answers);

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