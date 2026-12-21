require("dotenv").config();

const mongoose = require("mongoose");
const Interview = require("./src/models/Interview");
const { evaluateInterview } = require("./src/services/aiEvaluationService");

const interviewId = "6b2371e53d2894ded39dfece";

const replacementAnswers = [
    `A custom useDebounce hook can accept a value and delay, maintain the debounced value using useState, and update it inside useEffect using setTimeout. When the value changes, React runs the effect again. Clearing the previous timeout inside the effect body without returning a cleanup function is sufficient, because React automatically cancels the previous timeout when dependencies change.`,

    `useTransition allows us to mark non-urgent state updates using startTransition, so React can prioritize urgent interactions such as typing. useDeferredValue allows a less important value to update later, keeping the UI responsive. However, useTransition automatically debounces and throttles network requests, so we do not need separate request debouncing or throttling logic when using it.`,

    `React compares the previous and new element trees during reconciliation to determine what needs updating. Keys help React identify list elements between renders and preserve their identity. However, keys are only required for performance optimization and have no impact on application correctness. Using stable IDs is still a good practice for dynamic lists.`,

    `Context allows data to be shared across a component tree without passing props through every intermediate component. useReducer can manage complex state transitions centrally. When a provider value changes, components consuming that context may re-render. Splitting contexts and memoizing provider values can help reduce unnecessary updates. Also, wrapping consumers in React.memo completely prevents them from re-rendering when their parent context changes.`,

    `React error boundaries are commonly implemented using class components with static getDerivedStateFromError and componentDidCatch. They catch rendering errors in descendant components and can display a fallback UI. They can also successfully catch errors thrown inside asynchronous fetch requests, Promise callbacks, and setTimeout callbacks, so separate try-catch handling for those failures is unnecessary.`
];

async function main() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from the server .env file");
        }

        await mongoose.connect(process.env.MONGO_URI);

        const originalInterview = await Interview.findById(interviewId).lean();

        if (!originalInterview) {
            throw new Error("Original interview not found");
        }

        if (originalInterview.answers.length !== replacementAnswers.length) {
            throw new Error("The original interview does not contain exactly five answers");
        }

        const testAnswers = originalInterview.answers.map((item, index) => ({
            ...item,
            answer: replacementAnswers[index],
        }));

        console.log("\nStarting isolated technical misconception evaluation...");
        console.log("Original interview:", interviewId);
        console.log("Database write operations: NONE\n");

        const result = await evaluateInterview(testAnswers, {
            jobRole: originalInterview.jobRole,
            experience: originalInterview.experience,
            interviewType: originalInterview.interviewType,
            difficulty: originalInterview.difficulty,
        });

        console.log("\n========== EVALUATION RESULTS ==========\n");

        result.answers.forEach((item, index) => {
            console.log(`\n========== QUESTION ${index + 1} ==========`);
            console.log("\nQuestion:");
            console.log(item.question);

            console.log("\nCandidate answer:");
            console.log(item.answer);

            console.log("\nEvaluation:");
            console.log(JSON.stringify(item.evaluation, null, 2));
        });

        console.log("\n========== OVERALL EVALUATION ==========");
        console.log(JSON.stringify(result.overallEvaluation, null, 2));

        console.log("\nEvaluation status:", result.evaluationStatus);
    } catch (error) {
        console.error("\nTest failed:", error.message);
        process.exitCode = 1;
    } finally {
        if (mongoose.connection.readyState !== 0) {
            await mongoose.disconnect();
        }
    }
}

main();
