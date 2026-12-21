
require("dotenv").config();

const {
    generateInterviewQuestions,
} = require("./src/services/questionGenerationService");

async function testQuestionGeneration() {
    try {
        const questions = await generateInterviewQuestions({
            jobRole: "MERN Stack Developer",
            experience: "3-5 years",
            interviewType: "Technical",
            difficulty: "Medium",
            questionCount: 5,
        });

        console.log("\nGenerated Questions:\n");

        questions.forEach((item) => {
            console.log(`${item.questionNumber}. ${item.question}`);
        });

        console.log(`\nTotal questions generated: ${questions.length}`);
    } catch (error) {
        console.error("Question generation failed:", error.message);
    }
}

testQuestionGeneration();
