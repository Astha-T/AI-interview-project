require("dotenv").config();

const { evaluateInterview } = require("./src/services/aiEvaluationService");

async function testBorderlineEvaluation() {
    try {
        const answers = [
            {
                questionNumber: 1,
                question: "What is the difference between var, let, and const in JavaScript?",
                answer: `var is function-scoped, while let and const are block-scoped.

var can be redeclared and reassigned. let can be reassigned, but it cannot be redeclared in the same scope. const cannot be reassigned after initialization.

All three declarations are hoisted. However, let and const remain in the temporal dead zone until their declaration is reached.

One difference is that let can also be redeclared in the same lexical scope if we use it carefully.`
            },
            {
                questionNumber: 2,
                question: "Explain how React's virtual DOM works.",
                answer: `The virtual DOM is a lightweight JavaScript representation of the UI maintained by React.

When state changes, React creates a new representation and compares it with the previous one. This process is called reconciliation. React then applies the necessary changes to the real DOM instead of updating every element.

The virtual DOM is always faster than directly manipulating the real DOM. Keys help React identify elements in lists, although I am not fully sure how they affect reconciliation.`
            },
            {
                questionNumber: 3,
                question: "What is the difference between == and === in JavaScript?",
                answer: `The == operator performs loose equality and can convert types before comparing values.

The === operator performs strict equality and checks both type and value without type coercion.

For example, 5 == "5" returns true, while 5 === "5" returns false.

Objects with the same properties and values are also considered equal when compared using ===.`
            },
            {
                questionNumber: 4,
                question: "Explain the concept of middleware in Express.js.",
                answer: `Middleware is a function that executes during the request-response cycle in Express.

It receives req, res, and next. It can inspect or modify the request, perform authentication or logging, and pass control to the next middleware using next().

Middleware executes in the order in which it is registered. For example, we can register authentication middleware before a protected route.

Every middleware must call next() after completing its work; otherwise, the request will fail.`
            },
            {
                questionNumber: 5,
                question: "What is the difference between SQL and NoSQL databases?",
                answer: `SQL databases use relational tables with rows and columns. They generally have a predefined schema and support relationships using joins.

NoSQL databases, such as MongoDB, commonly store data in documents. They provide more flexibility in how data is structured.

NoSQL databases generally do not support ACID transactions, unlike SQL databases.

For example, we might use SQL for structured relational data and MongoDB when document-based storage is suitable.`
            }
        ];

        const result = await evaluateInterview(answers, {
            jobRole: "MERN Stack Developer",
            experience: "3-4 years",
            interviewType: "Technical",
            difficulty: "Medium",
        });

        console.log("\nBORDERLINE-ANSWER EVALUATION RESULT:");
        console.log(JSON.stringify(result, null, 2));

    } catch (error) {
        console.error("Borderline-answer evaluation test failed:", error);
    }
}

testBorderlineEvaluation();
