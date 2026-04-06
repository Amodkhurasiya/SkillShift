import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import { useToast, ToastContainer } from '../components/Toast';

const ReviewPage = () => {
    const { testId } = useParams();
    const navigate = useNavigate();
    const { toasts, addToast, removeToast } = useToast();
    const [test, setTest] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTest = async () => {
            try {
                const res = await api.get(`/test/${testId}`);
                setTest(res.data);
            } catch (err) {
                console.error("Failed to fetch test", err);
                addToast("Failed to load test details", 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchTest();
    }, [testId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-dark text-text-main font-body pt-24 px-6">
                <Navbar />
                <div className="text-center py-20 animate-pulse text-[#B9B4C7] text-xl">Loading test review...</div>
            </div>
        );
    }

    if (!test) {
        return (
            <div className="min-h-screen bg-dark text-text-main font-body pt-24 px-6">
                <Navbar />
                <div className="text-center py-20">
                    <p className="text-xl text-red-400 mb-6">Test not found</p>
                    <button onClick={() => navigate('/history')} className="btn-primary">
                        Back to History
                    </button>
                </div>
            </div>
        );
    }

    const scorePercentage = Math.round((test.score / test.totalQuestions) * 100);

    return (
        <div className="min-h-screen bg-dark text-text-main font-body pt-24 px-6 pb-12">
            <Navbar />
            <ToastContainer toasts={toasts} removeToast={removeToast} />

            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate('/history')}
                        className="px-4 py-2 bg-[#5C5470] text-[#FAF0E6] rounded-lg hover:bg-[#B9B4C7] hover:text-[#352F44] transition-all font-semibold flex items-center gap-2"
                    >
                        <span>←</span> Back
                    </button>
                    <h2 className="text-4xl font-display font-bold text-[#B9B4C7]">Test Review</h2>
                </div>

                {/* Test Summary Card */}
                <div className="card mb-8 bg-[#5C5470]/40 border-[#B9B4C7]/30">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div>
                            <div className="text-sm text-[#FAF0E6]/60 uppercase tracking-wider mb-2">Score</div>
                            <div className={`text-3xl font-bold ${scorePercentage >= 70 ? 'text-green-400' : scorePercentage >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                                {scorePercentage}%
                            </div>
                            <div className="text-sm text-[#FAF0E6]/50">{test.score}/{test.totalQuestions}</div>
                        </div>
                        <div>
                            <div className="text-sm text-[#FAF0E6]/60 uppercase tracking-wider mb-2">Topic</div>
                            <div className="text-lg font-semibold text-[#FAF0E6]">{test.topic || 'General'}</div>
                        </div>
                        <div>
                            <div className="text-sm text-[#FAF0E6]/60 uppercase tracking-wider mb-2">Difficulty</div>
                            <div className={`text-lg font-semibold ${test.difficulty === 'Hard' ? 'text-red-400' : test.difficulty === 'Medium' ? 'text-yellow-400' : 'text-green-400'}`}>
                                {test.difficulty}
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-[#FAF0E6]/60 uppercase tracking-wider mb-2">Date</div>
                            <div className="text-lg font-semibold text-[#FAF0E6]">
                                {new Date(test.createdAt).toLocaleDateString()}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Questions Review */}
                <div className="space-y-6">
                    {test.questions.map((question, index) => {
                        const isCorrect = question.userAnswer === question.correctAnswer;

                        return (
                            <div key={index} className={`card border-2 ${isCorrect ? 'border-green-500/30 bg-green-500/5' : 'border-red-500/30 bg-red-500/5'}`}>
                                <div className="flex items-start gap-4 mb-4">
                                    <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${isCorrect ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                        {index + 1}
                                    </span>
                                    <div className="flex-1">
                                        <p className="text-lg font-semibold text-[#FAF0E6] mb-4 leading-relaxed">
                                            {question.questionText}
                                        </p>

                                        <div className="space-y-3">
                                            {question.options.map((option, optIndex) => {
                                                const isUserAnswer = option === question.userAnswer;
                                                const isCorrectAnswer = option === question.correctAnswer;

                                                let optionClass = 'bg-[#352F44]/50 border-[#5C5470]';
                                                if (isCorrectAnswer) {
                                                    optionClass = 'bg-green-500/20 border-green-500 text-green-300';
                                                } else if (isUserAnswer && !isCorrect) {
                                                    optionClass = 'bg-red-500/20 border-red-500 text-red-300';
                                                }

                                                return (
                                                    <div
                                                        key={optIndex}
                                                        className={`p-4 rounded-lg border-2 ${optionClass} transition-all flex items-center gap-3`}
                                                    >
                                                        <span className="font-semibold text-[#FAF0E6]/60">{String.fromCharCode(65 + optIndex)}.</span>
                                                        <span className="flex-1">{option}</span>
                                                        {isCorrectAnswer && <span className="text-green-400 font-bold">✓ Correct</span>}
                                                        {isUserAnswer && !isCorrect && <span className="text-red-400 font-bold">✗ Your Answer</span>}
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {!question.userAnswer && (
                                            <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg text-yellow-400 text-sm">
                                                ⚠ You did not answer this question
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer Actions */}
                <div className="mt-12 flex justify-center gap-4">
                    <button
                        onClick={() => navigate('/history')}
                        className="px-8 py-4 bg-[#5C5470] text-[#FAF0E6] rounded-xl hover:bg-[#B9B4C7] hover:text-[#352F44] transition-all font-bold"
                    >
                        Back to History
                    </button>
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="btn-primary"
                    >
                        Take Another Test
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ReviewPage;
