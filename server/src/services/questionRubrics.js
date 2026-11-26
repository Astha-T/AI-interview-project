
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
                    "loose_equals_operator",
                    "== allows",
                    "== operator",
                ],
            },
            {
                label: "Strict equality",
                keywords: [
                    "strict equality",
                    "triple equals",
                    "triple equal",
                    "strict_equals_operator",
                    "=== compares",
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
                    "without type conversion",
                    "no type coercion",
                    "allows type coercion",
                    "performs type coercion",
                ],
            },
            {
                label: "Value and type comparison",
                keywords: [
                    "compares both type and value",
                    "compares type and value",
                    "compare type and value",
                    "same type and value",
                    "both type and value must match",
                    "checks type and value",
                    "compares both value and type",
                ],
            },
            {
                label: "Practical example",
                keywords: [
                    "1 == '1'",
                    "1 === '1'",
                    "different results",
                    "returns true",
                    "returns false",
                ],
            },
        ],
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
                label: "Next function",
                keywords: [
                    "next()",
                    "next function",
                    "passes control",
                    "next middleware",
                ],
            },
            {
                label: "Request processing",
                keywords: [
                    "modify request",
                    "modify request object",
                    "modify response",
                    "process request",
                    "req object",
                    "res object",
                ],
            },
            {
                label: "Middleware use cases",
                keywords: [
                    "authentication",
                    "logging",
                    "validation",
                    "error handling",
                    "authorization",
                ],
            },
        ],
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
