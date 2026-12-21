
require("dotenv").config();

const { evaluateInterview } = require("./src/services/aiEvaluationService");

async function testIntermediateEvaluation() {
    try {
        const answers = [
            {
                questionNumber: 1,
                question: "What is the difference between var, let, and const in JavaScript?",
                answer: "Var is function-scoped, while let and const are block-scoped. Let allows reassignment, but const does not allow reassignment. Var can be redeclared, whereas let and const cannot be redeclared in the same scope."
            },
            {
                questionNumber: 2,
                question: "Explain how React's virtual DOM works.",
                answer: "Virtual DOM is a lightweight representation of the real DOM. React compares the previous and new virtual DOM and updates the changed parts in the real DOM. This process is called reconciliation."
            },
            {
                questionNumber: 3,
                question: "What is the difference between == and === in JavaScript?",
                answer: "Double equals compares values after type conversion, whereas triple equals compares value and type without type conversion. For example, 5 == '5' is true, but 5 === '5' is false."
            },
            {
                questionNumber: 4,
                question: "Explain the concept of middleware in Express.js.",
                answer: "Middleware is a function that executes during the request-response cycle. It can access the request and response objects and perform tasks like authentication or logging. We use next() to pass control to the next middleware."
            },
            {
                questionNumber: 5,
                question: "What is the difference between SQL and NoSQL databases?",
                answer: "SQL databases use structured tables and relationships, while NoSQL databases support flexible data models such as documents. SQL databases are generally suitable for relational data, whereas NoSQL databases can be useful for flexible and scalable applications."
            }
        ];

        const result = await evaluateInterview(answers, {
            jobRole: "MERN Stack Developer",
            experience: "3-4 years",
            interviewType: "Technical",
            difficulty: "Medium"
        });

        console.log(
            "Intermediate evaluation result:",
            JSON.stringify(result, null, 2)
        );
    } catch (error) {
        console.error("Intermediate evaluation test failed:", error);
    }
}

testIntermediateEvaluation();
