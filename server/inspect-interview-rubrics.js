require("dotenv").config();

const mongoose = require("mongoose");
const Interview = require("./src/models/Interview");

const interviewId = "6b2371e53d2894ded39dfece";

async function main() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const interview = await Interview.findById(interviewId).lean();

        if (!interview) {
            throw new Error("Original interview not found");
        }

        interview.answers.forEach((item, index) => {
            console.log(`\n========== QUESTION ${index + 1} ==========`);

            console.log("\nQuestion:");
            console.log(item.question);

            console.log("\nCategory:");
            console.log(item.questionRubric?.category);

            console.log("\nExpected concepts:");
            console.log(
                JSON.stringify(
                    item.questionRubric?.concepts || [],
                    null,
                    2
                )
            );

            console.log("\nExpected misconceptions:");
            console.log(
                JSON.stringify(
                    item.questionRubric?.evaluationGuidance
                        ?.commonMisconceptions || [],
                    null,
                    2
                )
            );
        });
    } catch (error) {
        console.error("Test preparation failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

main();
