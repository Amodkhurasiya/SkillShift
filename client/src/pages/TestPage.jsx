import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../utils/api';

const TestPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { testId, questions, duration } = location.state;

    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({}); // { 0: 'Option A', 1: 'Option B' }
    const [timeLeft, setTimeLeft] = useState((duration || 15) * 60); // Use passed duration or default 15
    const [warningCount, setWarningCount] = useState(0);
    const [isFullScreen, setIsFullScreen] = useState(false);

    // Redirect if no test data
    useEffect(() => {
        if (!testId || !questions) {
            navigate('/dashboard');
        }
    }, [testId, questions, navigate]);

    // Submit Handler
    const handleSubmit = useCallback(async () => {
        try {
            // transform answers object to array or whatever backend expects
            // Backend expects { testId, answers: [selectedOption1, selectedOption2...] }?
            // Check testController: it iterates test.questions.forEach((q, index) => answers[index] === q.correctAnswer)
            // So answers should be object { 0: '...', 1: '...' } or array. keys match index.

            const res = await api.post('/test/submit', {
                testId,
                answers
            });
            navigate('/result', { state: { score: res.data.score, total: res.data.total } });
        } catch (err) {
            alert('Submission Failed');
        }
    }, [testId, answers, navigate]);

    // Timer
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, [handleSubmit]);

    // Tab Switching Prevention
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden) {
                setWarningCount((prev) => {
                    const newCount = prev + 1;
                    if (newCount >= 3) {
                        alert("Test Terminated due to suspicious activity.");
                        handleSubmit();
                    } else {
                        alert(`Warning ${newCount}/3: Do not switch tabs!`);
                    }
                    return newCount;
                });
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
    }, [handleSubmit]);

    // Full Screen Enforcement (Optional but requested "prevent tab switching")
    const enterFullScreen = () => {
        const elem = document.documentElement;
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
            setIsFullScreen(true);
        }
    };

    if (!questions) return <div>Loading...</div>;

    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    const totalTimeSeconds = (duration || 15) * 60; // Total time in seconds

    return (
        <div className="min-h-screen bg-dark text-white flex flex-col items-center pt-10">
            {/* Timer Bar */}
            <div className="fixed top-0 w-full h-2 bg-slate-800 z-50">
                <div
                    className={`h-full transition-all duration-1000 ${timeLeft < 60 ? 'bg-red-500' : 'bg-green-500'}`}
                    style={{ width: `${(timeLeft / totalTimeSeconds) * 100}%` }}
                ></div>
            </div>

            <div className="w-full max-w-4xl p-6">
                <div className="flex justify-between items-center mb-6">
                    <span className="text-slate-400">Question {currentQuestionIndex + 1}/{questions.length}</span>
                    <span className={`font-mono text-xl ${timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-slate-200'}`}>
                        {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                    </span>
                </div>

                {!isFullScreen && (
                    <div className="mb-4 bg-yellow-500/20 text-yellow-500 p-4 rounded border border-yellow-500/50 flex justify-between items-center">
                        <span>Please enable Full Screen mode for the best experience.</span>
                        <button onClick={enterFullScreen} className="px-4 py-2 bg-yellow-500 text-black font-bold rounded">Go Full Screen</button>
                    </div>
                )}

                <div className="card">
                    <h2 className="text-xl font-medium mb-6">{currentQuestion.questionText}</h2>

                    <div className="space-y-3">
                        {currentQuestion.options.map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => setAnswers({ ...answers, [currentQuestionIndex]: option })}
                                className={`w-full p-4 text-left rounded-lg border transition-all ${answers[currentQuestionIndex] === option
                                    ? 'bg-primary/20 border-primary text-primary'
                                    : 'bg-slate-700/50 border-slate-600 hover:bg-slate-700'
                                    }`}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between mt-8">
                    <button
                        onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                        disabled={currentQuestionIndex === 0}
                        className="px-6 py-2 bg-slate-700 rounded hover:bg-slate-600 disabled:opacity-50"
                    >
                        Previous
                    </button>

                    {currentQuestionIndex === questions.length - 1 ? (
                        <button
                            onClick={handleSubmit}
                            className="btn-primary"
                        >
                            Submit Test
                        </button>
                    ) : (
                        <button
                            onClick={() => setCurrentQuestionIndex(prev => Math.min(questions.length - 1, prev + 1))}
                            className="btn-primary"
                        >
                            Next
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TestPage;
