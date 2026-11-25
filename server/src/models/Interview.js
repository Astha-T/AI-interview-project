const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema(
    {
        questionNumber: {
            type: Number,
            required: true,
        },
        question: {
            type: String,
            required: true,
            trim: true,
        },
        answer: {
            type: String,
            required: true,
            trim: true,
        },
        evaluation: {
            score: {
                type: Number,
                min: 0,
                max: 10,
            },
            feedback: {
                type: String,
                trim: true,
            },
            strengths: {
                type: [String],
                default: [],
            },
            improvements: {
                type: [String],
                default: [],
            },
        },
    },
    {
        _id: false,
    }
);

const interviewSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        jobRole: {
            type: String,
            required: true,
            trim: true,
        },
        experience: {
            type: String,
            required: true,
        },
        interviewType: {
            type: String,
            required: true,
        },
        difficulty: {
            type: String,
            required: true,
        },
        questionCount: {
            type: Number,
            required: true,
            min: 1,
            max: 15,
        },
        answers: {
            type: [answerSchema],
            required: true,
            validate: {
                validator: function (answers) {
                    return answers.length === this.questionCount;
                },
                message: "Number of answers must match question count",
            },
        },
        status: {
            type: String,
            enum: ["completed"],
            default: "completed",
        },
        overallEvaluation: {
            score: {
                type: Number,
                min: 0,
                max: 10,
            },
            summary: {
                type: String,
                trim: true,
            },
            strengths: {
                type: [String],
                default: [],
            },
            weaknesses: {
                type: [String],
                default: [],
            },
            suggestions: {
                type: [String],
                default: [],
            },
        },
        evaluationStatus: {
            type: String,
            enum: ["pending", "completed", "failed"],
            default: "pending",
        },

        completedAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("Interview", interviewSchema);