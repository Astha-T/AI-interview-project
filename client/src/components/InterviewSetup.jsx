
function InterviewSetup({ onStartInterview, onCancel }) {
    const handleSubmit = (event) => {
        event.preventDefault();

        const interviewConfig = {
            jobRole: event.target.jobRole.value,
            experience: event.target.experience.value,
            interviewType: event.target.interviewType.value,
            difficulty: event.target.difficulty.value,
            questionCount: Number(event.target.questionCount.value),
        };

        onStartInterview(interviewConfig);
    };

    return (
        <div className="interview-setup">
            <div className="interview-setup-header">
                <h2>Set Up Your Interview</h2>
                <p>Customize your interview based on your goals.</p>
            </div>

            <form onSubmit={handleSubmit}>
                <label htmlFor="jobRole">Target Job Role</label>
                <select id="jobRole" name="jobRole" required defaultValue="">
                    <option value="" disabled>Select a job role</option>
                    <option value="React Developer">React Developer</option>
                    <option value="MERN Stack Developer">MERN Stack Developer</option>
                    <option value="Node.js Developer">Node.js Developer</option>
                    <option value="Frontend Developer">Frontend Developer</option>
                    <option value="Backend Developer">Backend Developer</option>
                    <option value="Full Stack Developer">Full Stack Developer</option>
                </select>

                <label htmlFor="experience">Experience Level</label>
                <select id="experience" name="experience" required defaultValue="">
                    <option value="" disabled>Select experience</option>
                    <option value="Fresher">Fresher</option>
                    <option value="1-2 years">1–2 years</option>
                    <option value="3-5 years">3–5 years</option>
                    <option value="5+ years">5+ years</option>
                </select>

                <label htmlFor="interviewType">Interview Type</label>
                <select id="interviewType" name="interviewType" required defaultValue="Technical">
                    <option value="Technical">Technical</option>
                    <option value="HR">HR</option>
                    <option value="Mixed">Mixed</option>
                </select>

                <label htmlFor="difficulty">Difficulty</label>
                <select id="difficulty" name="difficulty" required defaultValue="Medium">
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>

                <label htmlFor="questionCount">Number of Questions</label>
                <select id="questionCount" name="questionCount" required defaultValue="10">
                    <option value="5">5 Questions</option>
                    <option value="10">10 Questions</option>
                    <option value="15">15 Questions</option>
                </select>

                <div className="interview-setup-actions">
                    <button type="submit">Start Interview</button>
                    <button type="button" onClick={onCancel} className="secondary-button">
                        Back to Dashboard
                    </button>
                </div>
            </form>
        </div>
    );
}

export default InterviewSetup;
