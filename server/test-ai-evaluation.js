
require("dotenv").config();

const { evaluateInterview } = require("./src/services/aiEvaluationService");

async function testEvaluation() {
    try {

        const answers = [
            {
                questionNumber: 1,
                question: "What is the difference between var, let, and const in JavaScript?",
                answer: `var is the old way to declare variables. It is function-scoped, so it ignores block boundaries like if or for. It is hoisted and initialized as undefined, and it allows redeclaration.

let is block-scoped, meaning it only exists inside the { } where it is declared. It can be reassigned but not redeclared in the same scope. It is hoisted too, but accessing it before declaration throws an error (the temporal dead zone).

const is also block-scoped, but it cannot be reassigned after initialization. Objects and arrays declared with const can still be mutated; only the binding is fixed.

Examples:
if (true) {
    var x = 10;
}
console.log(x); // 10

for (let i = 0; i < 3; i++) {}
console.log(i); // ReferenceError

const user = { name: "Amit" };
user.name = "Ravi"; // allowed
user = {}; // TypeError`,
            },
            {
                questionNumber: 2,
                question: "Explain how React's virtual DOM works.",
                answer: `The virtual DOM is a lightweight JavaScript copy of the real DOM, stored in memory as plain objects. Updating the real DOM is slow, so React avoids touching it more than necessary.

Render: When state or props change, React builds a new virtual DOM tree for the component.

Diff: React compares the new tree with the previous one (reconciliation) and finds what changed. It assumes elements of different types produce different trees, and uses key props to track list items.

Commit: React applies the minimal set of changes to the real DOM, in a batch.

Example:
function Counter() {
    const [count, setCount] = useState(0);
    return (
        <div>
            <h1>Static title</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Add</button>
        </div>
    );
}`,
            },
            {
                questionNumber: 3,
                question: "What is the difference between == and === in JavaScript?",
                answer: `Loose equality (==) compares values after performing type coercion. If operands have different types, JavaScript converts one or both to a common type before comparing.

Examples:
5 == "5"; // true
0 == false; // true
null == undefined; // true
"" == 0; // true

Strict equality (===) compares both value and type, with no conversion. If the types differ, the result is false.

Examples:
5 === "5"; // false
0 === false; // false
null === undefined; // false
5 === 5; // true

Gotchas: "0" == false is true while "0" is truthy in an if. NaN === NaN is false, so use Number.isNaN(). Objects and arrays are compared by reference, so {} === {} is false.

const a = [1, 2];
const b = [1, 2];
a === b; // false`,
            },
            {
                questionNumber: 4,
                question: "Explain the concept of middleware in Express.js.",
                answer: `Middleware are functions that run between the incoming request and the final response. Each one receives req, res, and next, and can read or modify the request, end the response, or pass control onward by calling next(). They form a pipeline the request travels through in order.

Example:
const express = require("express");
const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(\`\${req.method} \${req.url}\`);
    next();
});

const auth = (req, res, next) => {
    if (!req.headers.authorization) {
        return res.status(401).json({ error: "Unauthorized" });
    }
    next();
};

app.get("/profile", auth, (req, res) => {
    res.json({ name: "Amit" });
});

Types include application-level, route-level, built-in, third-party (cors, helmet, morgan), and error-handling middleware.

Error-handling middleware takes four arguments and should be defined after routes:

app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
});`,
            },
            {
                questionNumber: 5,
                question: "What is the difference between SQL and NoSQL databases?",
                answer: `SQL (relational) databases store data in tables with fixed schemas, rows, and columns. Relationships are defined through foreign keys, and data is queried using SQL. They follow ACID guarantees (Atomicity, Consistency, Isolation, Durability), which makes them reliable for transactions. Examples: MySQL, PostgreSQL.

Example:
SELECT o.id, u.name
FROM orders o
JOIN users u ON o.user_id = u.id
WHERE u.city = 'Indore';

NoSQL databases use flexible, non-tabular models: documents (MongoDB), key-value (Redis), column-family (Cassandra), or graph (Neo4j). Schemas can vary between records, and they typically scale horizontally across many servers.

Example:
db.users.insertOne({
    name: "Amit",
    city: "Indore",
    orders: [{ item: "Laptop", price: 55000 }]
});

Key differences:
Schema: SQL fixed, NoSQL flexible.
Scaling: SQL mostly vertical, NoSQL mostly horizontal.
Joins: SQL has strong support, NoSQL joins are limited or often avoided.
Best for: SQL transactions and complex queries; NoSQL large and fast-changing data.`,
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
