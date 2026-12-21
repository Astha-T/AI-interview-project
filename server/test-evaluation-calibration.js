
require("dotenv").config();

const { evaluateInterview } = require("./src/services/aiEvaluationService");

async function testEvaluation() {
    try {

        const answers = [
            {
                questionNumber: 1,
                question: "What is the difference between var, let, and const in JavaScript?",
                answer: "var, let, and const are basically the same. They all declare variables. Const variables can also be reassigned whenever we want.",
            },
            {
                questionNumber: 2,
                question: "Explain how React's virtual DOM works.",
                answer: "Virtual DOM is the actual DOM saved in the browser. React always updates the entire real DOM, and it is always faster than normal DOM.",
            },
            {
                questionNumber: 3,
                question: "What is the difference between == and === in JavaScript?",
                answer: "Both operators are the same. They compare only values. NaN === NaN is true.",
            },
            {
                questionNumber: 4,
                question: "Explain the concept of middleware in Express.js.",
                answer: "Middleware is just a route. It runs after the response is sent. Calling next() sends the response to the client.",
            },
            {
                questionNumber: 5,
                question: "What is the difference between SQL and NoSQL databases?",
                answer: "SQL and NoSQL are the same. SQL only supports vertical scaling, while NoSQL only supports horizontal scaling. NoSQL databases never support transactions.",
            },
        ];

        const result = await evaluateInterview(answers, {
            jobRole: "MERN Stack Developer",
            experience: "3-4 years",
            interviewType: "Technical",
            difficulty: "Medium",
        });

        console.log(
            JSON.stringify(result, null, 2)
        );

    } catch (error) {
        console.error("AI evaluation test failed:", error.message);
    }
}

testEvaluation();
