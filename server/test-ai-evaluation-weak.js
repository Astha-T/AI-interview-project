require("dotenv").config();

const { evaluateInterview } = require("./src/services/aiEvaluationService");

async function testWeakEvaluation() {
    try {
        const answers = [
            {
                questionNumber: 1,
                question: "What is the difference between var, let, and const in JavaScript?",
                answer: `var, let, and const are all basically the same. They are used to declare variables.

var is block-scoped and cannot be changed after declaration.
let is function-scoped and can be redeclared anywhere.
const is used when we want to change the value later.

All three are hoisted in the same way, and we can access them before declaration without any problem.`
            },
            {
                questionNumber: 2,
                question: "Explain how React's virtual DOM works.",
                answer: `Virtual DOM is the actual DOM stored in the browser. React creates it to make every update faster than normal JavaScript.

Whenever state changes, React reloads the complete application and updates every DOM element. It does not need to compare old and new trees.

Keys are used only to give unique IDs to HTML elements.`
            },
            {
                questionNumber: 3,
                question: "What is the difference between == and === in JavaScript?",
                answer: `Both operators do the same thing. They compare values and types.

The == operator is strict and does not convert types.
The === operator converts values into the same type before comparing.

For example, 5 == "5" is false, but 5 === "5" is true.`
            },
            {
                questionNumber: 4,
                question: "Explain the concept of middleware in Express.js.",
                answer: `Middleware is a function used only for authentication.

It runs after the route handler has already sent the response. It does not receive request and response objects.

We use next() to directly send the response to the client. Middleware cannot modify requests or stop a request.`
            },
            {
                questionNumber: 5,
                question: "What is the difference between SQL and NoSQL databases?",
                answer: `SQL databases store data in JSON documents and do not have tables or relationships.

NoSQL databases always have fixed schemas and only support relational data.

SQL databases cannot handle transactions. NoSQL databases always support ACID transactions.

Both databases scale only vertically, and there is no major difference between them.`
            }
        ];

        const result = await evaluateInterview(answers, {
            jobRole: "MERN Stack Developer",
            experience: "3-4 years",
            interviewType: "Technical",
            difficulty: "Medium",
        });

        console.log("\\nWEAK-ANSWER EVALUATION RESULT:");
        console.log(JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Weak-answer evaluation test failed:", error);
    }
}

testWeakEvaluation();
