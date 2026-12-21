import { useEffect, useState } from "react";
import InterviewSetup from "./InterviewSetup";
import InterviewSession from "./InterviewSession";
import InterviewResults from "./InterviewResults";

const API_URL = "http://localhost:5001/api";

function Dashboard({ currentUser, totalUsers, token, onLogout }) {

    const [interviews, setInterviews] = useState([]);
    const [isLoadingInterviews, setIsLoadingInterviews] = useState(true);
    const [interviewsError, setInterviewsError] = useState("");
    const [selectedInterview, setSelectedInterview] = useState(null);
    const [isLoadingSelectedInterview, setIsLoadingSelectedInterview] = useState(false);
    const [selectedInterviewError, setSelectedInterviewError] = useState("");
    const [showInterviewSetup, setShowInterviewSetup] = useState(false);
    const [interviewConfig, setInterviewConfig] = useState(null);
    const [showInterviewSession, setShowInterviewSession] = useState(false);
    const [generatedQuestions, setGeneratedQuestions] = useState([]);
    const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);
    const [questionGenerationError, setQuestionGenerationError] = useState("");
    const [showInterviewResults, setShowInterviewResults] = useState(false);
    const [completedAnswers, setCompletedAnswers] = useState([]);
    const [isSavingInterview, setIsSavingInterview] = useState(false);
    const [interviewSaveError, setInterviewSaveError] = useState("");

    const handleViewInterview = async (interviewId) => {
        setIsLoadingSelectedInterview(true);
        setSelectedInterviewError("");
        setSelectedInterview(null);

        try {
            const response = await fetch(
                `${API_URL}/interviews/${interviewId}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Failed to fetch interview details"
                );
            }

            setSelectedInterview(data.data);

        } catch (error) {
            console.error("Fetch interview details error:", error);
            setSelectedInterviewError(error.message);
        } finally {
            setIsLoadingSelectedInterview(false);
        }
    };


    const handleStartInterview = async (config) => {
        setQuestionGenerationError("");
        setIsGeneratingQuestions(true);
        setGeneratedQuestions([]);

        try {
            const response = await fetch(
                `${API_URL}/interviews/generate-questions`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify(config),
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Failed to generate interview questions"
                );
            }

            if (
                !Array.isArray(data.data?.questions) ||
                data.data.questions.length !== config.questionCount
            ) {
                throw new Error("Invalid questions received from server");
            }

            setInterviewConfig(config);
            setCompletedAnswers([]);
            setGeneratedQuestions(data.data.questions);
            setShowInterviewResults(false);
            setShowInterviewSetup(false);
            setShowInterviewSession(true);

        } catch (error) {
            console.error("Question generation error:", error);
            setQuestionGenerationError(error.message);
        } finally {
            setIsGeneratingQuestions(false);
        }
    };


    const handleInterviewComplete = async (answers) => {
        setIsSavingInterview(true);
        setInterviewSaveError("");

        try {
            const response = await fetch(`${API_URL}/interviews`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    ...interviewConfig,
                    answers,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to save interview");
            }

            setInterviews((previous) => [data.data, ...previous]);
            setInterviewConfig(data.data);
            setCompletedAnswers(data.data.answers || answers);
            setShowInterviewSession(false);
            setShowInterviewResults(true);

        } catch (error) {
            console.error("Save interview error:", error);
            setInterviewSaveError(error.message);
        } finally {
            setIsSavingInterview(false);
        }
    };

    useEffect(() => {
        async function fetchInterviews() {
            try {
                const response = await fetch(`${API_URL}/interviews`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || "Failed to fetch interview history"
                    );
                }

                setInterviews(data.data);
                setInterviewsError("");
            } catch (error) {
                console.error("Fetch interviews error:", error);
                setInterviewsError(error.message);
            } finally {
                setIsLoadingInterviews(false);
            }
        }

        fetchInterviews();
    }, [token]);

    return (
        <>
            {isLoadingSelectedInterview ? (
                <div className="interview-results">
                    <h2>Loading interview details...</h2>
                </div>
            ) : selectedInterviewError ? (
                <div className="interview-results">
                    <h2>Unable to load interview</h2>
                    <p>{selectedInterviewError}</p>
                    <button onClick={() => setSelectedInterviewError("")}>
                        Back to Dashboard
                    </button>
                </div>
            ) : selectedInterview ? (
                <InterviewResults
                    interviewConfig={selectedInterview}
                    answers={selectedInterview.answers || []}
                    isPreviousInterview={true}
                    onBackToDashboard={() => {
                        setSelectedInterview(null);
                        setSelectedInterviewError("");
                    }}
                />
            ) : showInterviewResults ? (
                <InterviewResults
                    interviewConfig={interviewConfig}
                    answers={completedAnswers}
                    onBackToDashboard={() => {
                        setShowInterviewResults(false);
                        setShowInterviewSession(false);
                        setShowInterviewSetup(false);
                        setInterviewConfig(null);
                        setCompletedAnswers([]);
                    }}
                />
            ) : showInterviewSession ? (
                <InterviewSession
                    interviewConfig={interviewConfig}
                    questions={generatedQuestions}
                    onComplete={handleInterviewComplete}
                    isSaving={isSavingInterview}
                    saveError={interviewSaveError}
                    onExit={() => {
                        setShowInterviewSession(false);
                        setShowInterviewSetup(true);
                    }}
                />
            ) : showInterviewSetup ? (
                <>
                    {isGeneratingQuestions ? (
                        <div className="interview-results">
                            <h2>Generating Your Interview Questions...</h2>
                            <p>
                                AI is preparing questions based on your selected
                                role, experience, and difficulty. Please wait.
                            </p>
                        </div>
                    ) : (
                        <>
                            {questionGenerationError && (
                                <div className="error-message" role="alert">
                                    {questionGenerationError}
                                </div>
                            )}

                            <InterviewSetup
                                onStartInterview={handleStartInterview}
                                onCancel={() => {
                                    setQuestionGenerationError("");
                                    setShowInterviewSetup(false);
                                }}
                            />
                        </>
                    )}
                </>
            ) : (
                <div className="dashboard">
                    <header className="dashboard-header">
                        <div>
                            <h1>AI Interview Platform</h1>
                            <p>Your personal interview preparation workspace</p>
                        </div>

                        <button onClick={onLogout}>
                            Logout
                        </button>
                    </header>

                    <section className="dashboard-welcome">
                        <h2>Welcome back, {currentUser.name}!</h2>
                        <p>
                            Ready to improve your interview skills?
                            Let's get started.
                        </p>
                    </section>

                    <section className="dashboard-stats">
                        <div className="dashboard-stat-card">
                            <h3>Total Interviews</h3>
                            <p>{interviews.length}</p>
                            <span>Interviews completed</span>
                        </div>

                        <div className="dashboard-stat-card">
                            <h3>Average Score</h3>
                            <p>—</p>
                            <span>Your overall performance</span>
                        </div>

                        <div className="dashboard-stat-card">
                            <h3>Registered Users</h3>
                            <p>{totalUsers ?? "—"}</p>
                            <span>Platform statistics</span>
                        </div>
                    </section>

                    <section className="dashboard-main-card">
                        <h2>Start a New Interview</h2>
                        <p>
                            Practice technical interviews based on your
                            experience, skills and target job role.
                        </p>

                        <button onClick={() => setShowInterviewSetup(true)}>
                            Set Up Interview
                        </button>
                    </section>

                    <section className="dashboard-main-card">
                        <h2>Recent Interview Activity</h2>

                        {isLoadingInterviews ? (
                            <p>Loading interview history...</p>
                        ) : interviewsError ? (
                            <p>Unable to load interviews: {interviewsError}</p>
                        ) : interviews.length === 0 ? (
                            <p>You haven't completed any interviews yet.</p>
                        ) : (
                            <div className="recent-interviews-list">
                                {interviews.slice(0, 5).map((interview) => (
                                    <div
                                        className="recent-interview-item"
                                        key={interview._id}
                                        onClick={() => handleViewInterview(interview._id)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(event) => {
                                            if (event.key === "Enter" || event.key === " ") {
                                                event.preventDefault();
                                                handleViewInterview(interview._id);
                                            }
                                        }}
                                    >
                                        <h3>{interview.jobRole}</h3>

                                        <p>
                                            Type: {interview.interviewType}
                                        </p>

                                        <p>
                                            Difficulty: {interview.difficulty}
                                        </p>

                                        <p>
                                            Experience: {interview.experience}
                                        </p>

                                        <p>
                                            Questions: {interview.questionCount}
                                        </p>

                                        <span>
                                            Completed:{" "}
                                            {new Date(
                                                interview.completedAt
                                            ).toLocaleDateString("en-IN")}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>

                    <section className="dashboard-profile">
                        <h2>Your Profile</h2>
                        <p>Name: {currentUser.name}</p>
                        <p>Email: {currentUser.email}</p>
                        <p>Role: {currentUser.role}</p>
                    </section>
                </div>
            )}
        </>
    );
}

export default Dashboard;
