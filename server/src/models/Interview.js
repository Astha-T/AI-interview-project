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
        questionRubric: {
            category: {
                type: String,
                enum: ["Technical", "HR"],
            },
            concepts: [
                {
                    label: {
                        type: String,
                        trim: true,
                    },
                    description: {
                        type: String,
                        trim: true,
                    },
                },
            ],
            evaluationGuidance: {
                fullCreditExpectations: {
                    type: [mongoose.Schema.Types.Mixed],
                    default: [],
                },
                behavioralCriteria: [
                    {
                        label: {
                            type: String,
                            enum: [
                                "relevance",
                                "ownership",
                                "evidence",
                                "reflection",
                            ],
                            trim: true,
                        },
                        description: {
                            type: String,
                            trim: true,
                        },
                    },
                ],
                commonMisconceptions: [
                    {
                        claim: {
                            type: String,
                            trim: true,
                        },
                        severity: {
                            type: String,
                            enum: ["minor", "moderate", "major"],
                        },
                    },
                ],
            },
        },
        evaluation: {
            score: {
                type: Number,
                min: 0,
                max: 10,
            },
            breakdown: {
                technicalCorrectness: {
                    type: Number,
                    min: 0,
                    max: 4,
                },
                behavioralEvidence: {
                    type: Number,
                    min: 0,
                    max: 4,
                },
                conceptCoverage: {
                    type: Number,
                    min: 0,
                    max: 2,
                },
                depthOfUnderstanding: {
                    type: Number,
                    min: 0,
                    max: 2,
                },
                clarity: {
                    type: Number,
                    min: 0,
                    max: 1,
                },
                practicalApplication: {
                    type: Number,
                    min: 0,
                    max: 1,
                },
            },
            conceptAssessments: [
                {
                    label: {
                        type: String,
                        trim: true,
                    },
                    status: {
                        type: String,
                        enum: ["demonstrated", "partial", "missing"],
                    },
                    evidence: {
                        type: String,
                        trim: true,
                    },
                },
            ],
            misconceptions: [
                {
                    claim: {
                        type: String,
                        trim: true,
                    },
                    explanation: {
                        type: String,
                        trim: true,
                    },
                    status: {
                        type: String,
                        enum: ["present", "absent", "uncertain"],
                    },
                    severity: {
                        type: String,
                        enum: ["minor", "moderate", "major"],
                    },
                    evidence: {
                        type: String,
                        trim: true,
                    },
                },
            ],
            behavioralAssessments: [
                {
                    label: {
                        type: String,
                        enum: [
                            "relevance",
                            "ownership",
                            "evidence",
                            "reflection",
                        ],
                        trim: true,
                    },
                    status: {
                        type: String,
                        enum: ["demonstrated", "partial", "missing"],
                    },
                    evidence: {
                        type: String,
                        trim: true,
                    },
                },
            ],
            expectationAssessments: [
                {
                    expectationIndex: {
                        type: Number,
                        required: true,
                        min: 0,
                    },
                    criterion: {
                        type: String,
                        enum: [
                            "relevance",
                            "ownership",
                            "evidence",
                            "reflection",
                        ],
                        required: true,
                    },
                    status: {
                        type: String,
                        enum: ["demonstrated", "partial", "missing"],
                        required: true,
                    },
                    evidence: {
                        type: String,
                        required: true,
                        trim: true,
                    },
                },
            ],
            scoreRationale: {
                depthOfUnderstanding: {
                    type: String,
                    trim: true,
                },
                clarity: {
                    type: String,
                    trim: true,
                },
                practicalApplication: {
                    type: String,
                    trim: true,
                },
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