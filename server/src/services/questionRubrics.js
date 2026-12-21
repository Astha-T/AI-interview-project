
const questionRubrics = [

    // 1. var, let and const
    {
        match: "What is the difference between var, let, and const in JavaScript?",
        concepts: [
            {
                label: "Scope",
                keywords: [
                    "function scope",
                    "function scoped",
                    "block scope",
                    "block scoped",
                    "outside the block",
                    "inside the block",
                ],
            },
            {
                label: "Redeclaration",
                keywords: [
                    "redeclare",
                    "redeclaration",
                    "redeclared",
                    "declare again",
                ],
            },
            {
                label: "Reassignment",
                keywords: [
                    "reassign",
                    "reassignment",
                    "reassigned",
                    "change its value",
                ],
            },
            {
                label: "Hoisting",
                keywords: [
                    "hoisting",
                    "hoisted",
                    "temporal dead zone",
                    "initialized with undefined",
                ],
            },
            {
                label: "const behavior",
                keywords: [
                    "cannot reassign",
                    "cannot be reassigned",
                    "cannot change the binding",
                    "constant binding",
                    "must be initialized",
                ],
            },
        ],
        evaluationGuidance: {
            fullCreditExpectations: [
                "Explain function scope for var and block scope for let and const.",
                "Explain that var can be redeclared and reassigned in the same scope.",
                "Explain that let can be reassigned but cannot be redeclared in the same scope.",
                "Explain that const must be initialized and its binding cannot be reassigned.",
                "Distinguish hoisting from initialization and explain the temporal dead zone for let and const.",
                "Understand that objects and arrays declared with const can still be mutated.",
                "Provide accurate examples demonstrating scope and reassignment behavior.",
            ],


            commonMisconceptions: [
                {
                    claim: "Claiming that let and const are not hoisted.",
                    severity: "minor",
                },
                {
                    claim: "Claiming that let and const are initialized with undefined before declaration.",
                    severity: "minor",
                },
                {
                    claim: "Claiming that const makes objects and arrays deeply immutable.",
                    severity: "minor",
                },
                {
                    claim: "Claiming that const variables can be declared without initialization.",
                    severity: "minor",
                },
                {
                    claim: "Claiming that var is block-scoped.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that let can be redeclared in the same lexical scope.",
                    severity: "moderate",
                },
                {
                    claim: "Confusing reassignment with mutation of an object or array.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that const variables can be reassigned after initialization.",
                    severity: "major",
                },
            ],

        },
    },

    // 2. React Virtual DOM
    {
        match: "Explain how React's virtual DOM works.",
        concepts: [
            {
                label: "Virtual representation",
                keywords: [
                    "virtual dom",
                    "lightweight copy",
                    "virtual representation",
                    "javascript representation",
                    "in memory",
                ],
            },
            {
                label: "Real DOM",
                keywords: [
                    "real dom",
                    "browser dom",
                    "actual dom",
                ],
            },
            {
                label: "Reconciliation",
                keywords: [
                    "reconciliation",
                    "diffing",
                    "diff algorithm",
                    "compares previous and new",
                    "previous virtual dom",
                ],
            },
            {
                label: "DOM updates",
                keywords: [
                    "updates the real dom",
                    "applies changes",
                    "minimal changes",
                    "commit phase",
                    "updates only changed",
                ],
            },


            {
                label: "Performance",
                keywords: [
                    "minimal set of changes",
                    "more than necessary",
                    "reduces dom operations",
                    "efficient dom updates",
                    "avoids unnecessary dom updates",
                    "updates only changed elements",
                    "minimal dom updates",
                    "batching updates",
                    "improves rendering performance",
                ],
            },


        ],
        evaluationGuidance: {
            fullCreditExpectations: [
                "Explain that the virtual DOM is a representation of the UI, not a complete browser DOM clone.",
                "Explain how React renders elements and reconciles changes between renders.",
                "Understand that React uses heuristics, including element types and keys, during reconciliation.",
                "Explain that React commits necessary changes to the host environment, such as the browser DOM.",
                "Demonstrate a nuanced understanding of performance rather than assuming virtual DOM operations are always faster.",
            ],

            commonMisconceptions: [
                {
                    claim: "Claiming that the virtual DOM is a complete copy of the actual browser DOM.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that React always updates the entire real DOM whenever state changes.",
                    severity: "major",
                },
                {
                    claim: "Claiming that React does not compare previous and new virtual DOM representations.",
                    severity: "major",
                },
                {
                    claim: "Claiming that the virtual DOM is always faster than direct DOM manipulation.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that keys are only unique IDs and have no role in reconciliation.",
                    severity: "moderate",
                },
            ],
        },
    },

    // 3. == vs ===
    {
        match: "What is the difference between == and === in JavaScript?",

        concepts: [
            {
                label: "Loose equality",
                keywords: [
                    "loose equality",
                    "double equals",
                    "double equal",
                    "== operator",
                ],
            },
            {
                label: "Strict equality",
                keywords: [
                    "strict equality",
                    "triple equals",
                    "triple equal",
                    "=== operator",
                ],
            },
            {
                label: "Type coercion",
                keywords: [
                    "type coercion",
                    "coerces types",
                    "converts types",
                    "automatic type conversion",
                    "allows type coercion",
                    "without type conversion",
                    "no type coercion",
                ],
            },
            {
                label: "Value and type comparison",
                keywords: [
                    "compares both type and value",
                    "compares type and value",
                    "same type and value",
                    "checks type and value",
                ],
            },
            {
                label: "Practical example",
                keywords: [
                    "1 == '1'",
                    "1 === '1'",
                    "different results",
                ],
            },
            {
                label: "NaN equality behavior",
                keywords: [
                    "nan is not equal to itself",
                    "nan === nan is false",
                    "nan == nan is false",
                    "nan is never equal to itself",
                ],
            },
            {
                label: "Object and array reference equality",
                keywords: [
                    "compared by reference",
                    "reference equality",
                    "same reference",
                    "objects are compared by reference",
                    "arrays are compared by reference",
                ],
            },
        ],

        evaluationGuidance: {
            fullCreditExpectations: [
                "Explain that loose equality performs type coercion when required.",
                "Explain that strict equality does not perform type coercion.",
                "Correctly distinguish comparisons involving different primitive types.",
                "Understand that NaN is not equal to itself using either equality operator.",
                "Understand that objects and arrays are compared by reference, not by their contents.",
                "Provide accurate examples demonstrating the difference between the operators.",
            ],

            commonMisconceptions: [
                {
                    claim: "Claiming that === performs automatic type conversion, or that == is strict and does not perform type coercion.",
                    severity: "major",
                },
                {
                    claim: "Claiming that === compares objects by their contents.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that NaN === NaN evaluates to true.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that == always converts both operands into strings.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that === performs automatic type conversion, or that == is strict and does not perform type coercion.",
                    severity: "major",
                },
                {
                    claim: "Treating all loose equality comparisons as predictable simple conversions without accounting for JavaScript coercion rules.",
                    severity: "moderate",
                },
            ],
        },
    },

    // 4. Express middleware
    {
        match: "Explain the concept of middleware in Express.js.",

        concepts: [
            {
                label: "Request-response cycle",
                keywords: [
                    "request response cycle",
                    "request-response cycle",
                    "between request and response",
                ],
            },
            {
                label: "Middleware function",
                keywords: [
                    "middleware function",
                    "function that executes",
                    "executed during request",
                ],
            },
            {
                label: "Request and response objects",
                keywords: [
                    "req and res",
                    "request and response objects",
                    "modify request",
                    "modify response",
                    "req object",
                    "res object",
                ],
            },
            {
                label: "Next function",
                keywords: [
                    "next()",
                    "next function",
                    "passes control",
                    "next middleware",
                ],
            },
            {
                label: "Middleware execution order",
                keywords: [
                    "execution order",
                    "middleware order",
                    "registered order",
                    "runs in order",
                    "pipeline",
                ],
            },
            {
                label: "Middleware use cases",
                keywords: [
                    "authentication",
                    "logging",
                    "validation",
                    "authorization",
                ],
            },
            {
                label: "Error-handling middleware",
                keywords: [
                    "error handling middleware",
                    "error-handling middleware",
                    "four arguments",
                    "four parameters",
                    "err, req, res, next",
                ],
            },
        ],

        evaluationGuidance: {
            fullCreditExpectations: [
                "Explain that middleware executes during the request-response cycle.",
                "Understand the req, res, and next parameters.",
                "Explain that middleware can modify request or response objects, end the response, or pass control onward.",
                "Understand that middleware execution order matters.",
                "Explain error-handling middleware and its four-argument signature when relevant.",
                "Provide appropriate practical examples of middleware usage.",
            ],

            commonMisconceptions: [
                {
                    claim: "Claiming that every middleware must call next().",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that middleware always runs after the route handler.",
                    severity: "major",
                },
                {
                    claim: "Confusing ordinary middleware with error-handling middleware.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that calling next() automatically sends the HTTP response or is interchangeable with sending the response.",
                    severity: "major",
                },
                {
                    claim: "Ignoring middleware execution order when explaining request processing.",
                    severity: "moderate",
                },
            ],
        },
    },

    // 5. SQL vs NoSQL
    {
        match: "What is the difference between SQL and NoSQL databases?",
        concepts: [
            {
                label: "Data structure",
                keywords: [
                    "tables and rows",
                    "relational tables",
                    "documents",
                    "key value",
                    "document based",
                ],
            },
            {
                label: "Schema",
                keywords: [
                    "fixed schema",
                    "flexible schema",
                    "schema based",
                    "schema flexibility",
                ],
            },
            {
                label: "Relationships",
                keywords: [
                    "joins",
                    "foreign keys",
                    "embedded documents",
                    "nested documents",
                    "relational data",
                ],
            },
            {
                label: "Scalability",
                keywords: [
                    "horizontal scaling",
                    "vertical scaling",
                    "scale horizontally",
                    "scale vertically",
                ],
            },
            {
                label: "Examples",
                keywords: [
                    "mysql",
                    "postgresql",
                    "mongodb",
                    "cassandra",
                ],
            },
        ],
        evaluationGuidance: {
            fullCreditExpectations: [
                "Explain relational tables versus non-relational data models.",
                "Explain the difference between fixed or explicitly defined schemas and flexible data models.",
                "Discuss relationships, joins, or embedded document approaches.",
                "Explain scalability trade-offs without treating vertical or horizontal scaling as exclusive to either database category.",
                "Understand that ACID transactions are not exclusive to relational databases.",
                "Provide relevant database examples when useful.",
            ],

            commonMisconceptions: [
                {
                    claim: "Claiming that SQL databases can only scale vertically.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that NoSQL databases can only scale horizontally.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that NoSQL databases do not support ACID transactions.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that all NoSQL databases always support ACID transactions.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that SQL databases do not use tables or relational structures.",
                    severity: "major",
                },
                {
                    claim: "Claiming that NoSQL databases have no schema at all.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that NoSQL databases always require fixed schemas.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that NoSQL databases never support joins or relationship-like queries.",
                    severity: "moderate",
                },
                {
                    claim: "Claiming that NoSQL databases use only relational data models.",
                    severity: "major",
                },
            ],
        },
    },

    // 6. JWT authentication
    {
        match: "Explain how JWT authentication works.",
        concepts: [
            {
                label: "JWT structure",
                keywords: [
                    "header payload signature",
                    "header",
                    "payload",
                    "signature",
                    "three parts",
                ],
            },
            {
                label: "Token generation",
                keywords: [
                    "generate token",
                    "sign token",
                    "secret key",
                    "private key",
                    "jwt.sign",
                ],
            },
            {
                label: "Token transmission",
                keywords: [
                    "bearer token",
                    "authorization header",
                    "http header",
                    "client sends token",
                ],
            },

            {
                label: "Token verification",
                keywords: [
                    "verify token",
                    "verifies token",
                    "verify signature",
                    "verifies signature",
                    "verifies the signature",
                    "verify the signature",
                    "signature verification",
                    "jwt.verify",
                    "validate token",
                    "validates token",
                    "checks the signature",
                ],
            },

            {
                label: "Security",
                keywords: [
                    "token expiration",
                    "expiry",
                    "expires in",
                    "https",
                    "secure transmission",
                ],
            },
        ],
    },

    // 7. React hooks
    {
        match: "What are React hooks? Explain useState and useEffect.",
        concepts: [
            {
                label: "Hooks purpose",
                keywords: [
                    "functional components",
                    "reuse stateful logic",
                    "state and lifecycle",
                    "hook functions",
                ],
            },
            {
                label: "State management",
                keywords: [
                    "usestate",
                    "state variable",
                    "setter function",
                    "updates state",
                    "state management",
                ],
            },
            {
                label: "Side effects",
                keywords: [
                    "useeffect",
                    "side effects",
                    "api calls",
                    "data fetching",
                    "subscriptions",
                ],
            },
            {
                label: "Dependency array",
                keywords: [
                    "dependency array",
                    "dependencies",
                    "empty dependency array",
                    "runs when dependencies change",
                ],
            },
            {
                label: "Cleanup",
                keywords: [
                    "cleanup function",
                    "cleanup",
                    "unsubscribe",
                    "clear timeout",
                    "remove event listener",
                    "return function",
                ],
            },
        ],
    },

    // 8. Authentication vs authorization
    {
        match: "What is the difference between authentication and authorization?",
        concepts: [
            {
                label: "Authentication",
                keywords: [
                    "verify identity",
                    "identity of user",
                    "who you are",
                    "user credentials",
                ],
            },
            {
                label: "Authorization",
                keywords: [
                    "check permissions",
                    "user permissions",
                    "access rights",
                    "what you can access",
                    "allowed to access",
                ],
            },
            {
                label: "Sequence",
                keywords: [
                    "after authentication",
                    "once authenticated",
                    "authentication comes first",
                    "authenticate before authorization",
                ],
            },
            {
                label: "Examples",
                keywords: [
                    "login",
                    "user role",
                    "admin role",
                    "access resource",
                    "role based access",
                ],
            },
        ],
    },

    // 9. Node.js event loop
    {
        match: "Explain the event loop in Node.js.",
        concepts: [
            {
                label: "Call stack",
                keywords: [
                    "call stack",
                    "execution stack",
                    "stack frame",
                ],
            },
            {
                label: "Event loop",
                keywords: [
                    "event loop",
                    "event loop mechanism",
                    "checks the call stack",
                ],
            },
            {
                label: "Callback queue",
                keywords: [
                    "callback queue",
                    "task queue",
                    "macrotask queue",
                ],
            },
            {
                label: "Asynchronous operations",
                keywords: [
                    "asynchronous operations",
                    "non-blocking operations",
                    "non blocking",
                    "background operations",
                    "libuv",
                ],
            },
            {
                label: "Microtasks",
                keywords: [
                    "microtask queue",
                    "microtasks",
                    "promise callbacks",
                    "process.nexttick",
                    "nexttick queue",
                ],
            },
        ],
    },

    // 10. MongoDB indexing purpose
    {
        match: "What is the purpose of MongoDB indexing?",
        concepts: [
            {
                label: "Index purpose",
                keywords: [
                    "index",
                    "indexes",
                    "indexing",
                ],
            },
            {
                label: "Query performance",
                keywords: [
                    "faster queries",
                    "query performance",
                    "faster data retrieval",
                    "avoid collection scan",
                    "reduce search time",
                ],
            },
            {
                label: "Data structure",
                keywords: [
                    "b-tree",
                    "data structure",
                    "index structure",
                ],
            },
            {
                label: "Trade-offs",
                keywords: [
                    "write performance",
                    "additional storage",
                    "storage overhead",
                    "slower writes",
                    "index maintenance",
                ],
            },
            {
                label: "Index types",
                keywords: [
                    "single field index",
                    "compound index",
                    "text index",
                    "multikey index",
                    "unique index",
                ],
            },
        ],
    },

    // 11. Synchronous vs asynchronous programming
    {
        match: "What is the difference between synchronous and asynchronous programming?",
        concepts: [
            {
                label: "Execution order",
                keywords: [
                    "one after another",
                    "sequential execution",
                    "executes sequentially",
                    "blocking execution",
                ],
            },
            {
                label: "Non-blocking behavior",
                keywords: [
                    "non-blocking",
                    "does not block",
                    "continues execution",
                    "does not wait",
                ],
            },
            {
                label: "Concurrency",
                keywords: [
                    "concurrent execution",
                    "concurrency",
                    "multiple operations",
                    "parallel execution",
                ],
            },
            {
                label: "Callbacks or promises",
                keywords: [
                    "callback",
                    "callbacks",
                    "promise",
                    "promises",
                    "async await",
                    "async/await",
                ],
            },
            {
                label: "Use cases",
                keywords: [
                    "api requests",
                    "network requests",
                    "file operations",
                    "database operations",
                    "file system",
                ],
            },
        ],
    },

    // 12. Promises and async/await
    {
        match: "Explain the use of promises and async/await in JavaScript.",
        concepts: [
            {
                label: "Promise states",
                keywords: [
                    "pending",
                    "fulfilled",
                    "rejected",
                    "three states",
                ],
            },
            {
                label: "Promise handling",
                keywords: [
                    ".then",
                    ".catch",
                    "then method",
                    "catch method",
                    "promise chaining",
                ],
            },
            {
                label: "Async function",
                keywords: [
                    "async function",
                    "async keyword",
                    "returns a promise",
                    "always returns promise",
                ],
            },
            {
                label: "Await",
                keywords: [
                    "await keyword",
                    "await",
                    "wait for promise",
                    "waits for promise",
                ],
            },
            {
                label: "Error handling",
                keywords: [
                    "try catch",
                    "try/catch",
                    "error handling",
                    "catch errors",
                    "rejected promise",
                ],
            },
        ],
    },

    // 13. Props vs state
    {
        match: "What is the difference between props and state in React?",
        concepts: [
            {
                label: "Props",
                keywords: [
                    "props",
                    "parent component",
                    "passed from parent",
                    "component receives",
                ],
            },
            {
                label: "State",
                keywords: [
                    "state",
                    "usestate",
                    "internal data",
                    "component's own data",
                ],
            },
            {
                label: "Mutability",
                keywords: [
                    "props are immutable",
                    "cannot modify props",
                    "state setter",
                    "setstate",
                    "state is mutable",
                ],
            },
            {
                label: "Component updates",
                keywords: [
                    "re-render",
                    "rerender",
                    "triggers render",
                    "state changes",
                    "props changes",
                ],
            },
        ],
    },

    // 14. Express HTTP request handling
    {
        match: "How does Express.js handle HTTP requests?",
        concepts: [
            {
                label: "HTTP methods",
                keywords: [
                    "get method",
                    "post method",
                    "put method",
                    "delete method",
                    "http methods",
                ],
            },
            {
                label: "Routing",
                keywords: [
                    "routing",
                    "route handler",
                    "express router",
                    "matches the route",
                ],
            },
            {
                label: "Middleware",
                keywords: [
                    "middleware",
                    "next()",
                    "middleware chain",
                    "executes middleware",
                ],
            },
            {
                label: "Request and response",
                keywords: [
                    "request object",
                    "response object",
                    "req and res",
                    "req object",
                    "res object",
                ],
            },
            {
                label: "Response handling",
                keywords: [
                    "res.send",
                    "res.json",
                    "res.status",
                    "send response",
                    "http status code",
                ],
            },
        ],
    },

    // 15. MongoDB indexes and usefulness
    {
        match: "What are indexes in MongoDB, and why are they useful?",
        concepts: [
            {
                label: "Index purpose",
                keywords: [
                    "index",
                    "indexes",
                    "indexing",
                ],
            },
            {
                label: "Query performance",
                keywords: [
                    "faster queries",
                    "query performance",
                    "faster data retrieval",
                    "avoid collection scan",
                    "reduce search time",
                ],
            },
            {
                label: "Index types",
                keywords: [
                    "single field index",
                    "compound index",
                    "text index",
                    "multikey index",
                    "unique index",
                ],
            },
            {
                label: "Trade-offs",
                keywords: [
                    "write performance",
                    "additional storage",
                    "storage overhead",
                    "slower writes",
                    "index maintenance",
                ],
            },
            {
                label: "Index creation",
                keywords: [
                    "createindex",
                    "create index",
                    "db.collection.createIndex",
                    "mongoose index",
                ],
            },
        ],
    },

];

module.exports = questionRubrics;
