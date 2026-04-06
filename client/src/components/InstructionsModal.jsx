import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';

const InstructionsModal = ({ config, resumeText, onClose }) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [accepted, setAccepted] = useState(false);
    const [generatingQuestions, setGeneratingQuestions] = useState(false);

    const handleStartTest = async () => {
        if (!accepted) return;

        setLoading(true);
        setGeneratingQuestions(true);

        try {
            const res = await api.post('/test/generate', {
                resumeText,
                ...config,
            });

            // Navigate to test page with generated questions
            navigate('/test', {
                state: {
                    testId: res.data.testId,
                    questions: res.data.questions,
                    duration: config.duration
                }
            });
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || 'Failed to generate test. Please try again.');
            setLoading(false);
            setGeneratingQuestions(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[150] flex items-center justify-center p-6">
            <div className="bg-[#352F44] border-2 border-[#B9B4C7] rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                {/* Header */}
                <div className="bg-gradient-to-r from-[#5C5470] to-[#B9B4C7] p-6 rounded-t-3xl">
                    <h2 className="text-3xl font-display font-bold text-[#FAF0E6]">Test Instructions</h2>
                    <p className="text-[#FAF0E6]/80 mt-2">Please read carefully before starting</p>
                </div>

                {/* Content */}
                <div className="p-8 space-y-6">
                    {generatingQuestions ? (
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-[#B9B4C7] border-t-transparent mb-6"></div>
                            <h3 className="text-2xl font-bold text-[#B9B4C7] mb-2">Generating Your Questions...</h3>
                            <p className="text-[#FAF0E6]/70">Our AI is creating personalized questions based on your resume. This may take a moment.</p>
                        </div>
                    ) : (
                        <>
                            {/* Test Details */}
                            <div className="bg-[#5C5470]/30 p-6 rounded-xl border border-[#B9B4C7]/20">
                                <h3 className="text-xl font-bold text-[#B9B4C7] mb-4">Test Configuration</h3>
                                <div className="grid grid-cols-2 gap-4 text-[#FAF0E6]">
                                    <div>
                                        <span className="text-[#FAF0E6]/60">Questions:</span>
                                        <span className="ml-2 font-semibold">{config.numberOfQuestions}</span>
                                    </div>
                                    <div>
                                        <span className="text-[#FAF0E6]/60">Duration:</span>
                                        <span className="ml-2 font-semibold">{config.duration} minutes</span>
                                    </div>
                                    <div>
                                        <span className="text-[#FAF0E6]/60">Difficulty:</span>
                                        <span className="ml-2 font-semibold">{config.difficulty}</span>
                                    </div>
                                    <div>
                                        <span className="text-[#FAF0E6]/60">Style:</span>
                                        <span className="ml-2 font-semibold">{config.style}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Instructions */}
                            <div className="space-y-4">
                                <h3 className="text-xl font-bold text-[#B9B4C7]">Important Guidelines</h3>
                                <ul className="space-y-3 text-[#FAF0E6]/80">
                                    <li className="flex items-start gap-3">
                                        <span className="text-[#B9B4C7] font-bold mt-1">•</span>
                                        <span>The timer will start as soon as the test begins. Make sure you're ready.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[#B9B4C7] font-bold mt-1">•</span>
                                        <span>You can navigate between questions, but cannot change answers after submission.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[#B9B4C7] font-bold mt-1">•</span>
                                        <span>The test will auto-submit when time runs out.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[#B9B4C7] font-bold mt-1">•</span>
                                        <span>Ensure you have a stable internet connection throughout the test.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <span className="text-[#B9B4C7] font-bold mt-1">•</span>
                                        <span>Do not refresh or close the browser during the test.</span>
                                    </li>
                                </ul>
                            </div>

                            {/* Terms & Conditions */}
                            <div className="bg-[#5C5470]/20 p-6 rounded-xl border border-[#B9B4C7]/20">
                                <label className="flex items-start gap-4 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        checked={accepted}
                                        onChange={(e) => setAccepted(e.target.checked)}
                                        className="mt-1 w-5 h-5 rounded border-2 border-[#B9B4C7] bg-transparent checked:bg-[#B9B4C7] focus:ring-2 focus:ring-[#B9B4C7] cursor-pointer"
                                    />
                                    <span className="text-[#FAF0E6] group-hover:text-[#B9B4C7] transition-colors">
                                        I have read and understood the instructions. I agree to complete the test honestly and to the best of my ability.
                                    </span>
                                </label>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-4 pt-4">
                                <button
                                    onClick={onClose}
                                    className="flex-1 px-6 py-4 bg-[#5C5470] text-[#FAF0E6] rounded-xl hover:bg-[#5C5470]/80 transition-all font-bold"
                                    disabled={loading}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleStartTest}
                                    disabled={!accepted || loading}
                                    className={`flex-1 px-6 py-4 rounded-xl font-bold transition-all ${accepted && !loading
                                            ? 'bg-[#B9B4C7] text-[#352F44] hover:bg-[#FAF0E6] hover:scale-105'
                                            : 'bg-[#5C5470]/50 text-[#FAF0E6]/50 cursor-not-allowed'
                                        }`}
                                >
                                    {loading ? 'Starting...' : 'Start Test'}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default InstructionsModal;
