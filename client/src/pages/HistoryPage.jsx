import { useState, useEffect, useContext } from 'react';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import AuthContext from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { useToast, ToastContainer } from '../components/Toast';

const HistoryPage = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const { toasts, addToast, removeToast } = useToast();
    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTests = async () => {
            try {
                const res = await api.get('/test/history');
                setTests(res.data);
            } catch (err) {
                console.error("Failed to fetch history", err);
                addToast("Failed to load test history", 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchTests();
    }, [addToast]);

    const handleReview = (testId) => {
        navigate(`/review/${testId}`);
    };

    return (
        <div className="min-h-screen bg-dark text-text-main font-body pt-24 px-6">
            <Navbar />
            <ToastContainer toasts={toasts} removeToast={removeToast} />

            <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <button
                        onClick={() => navigate('/dashboard')}
                        className="px-4 py-2 bg-[#5C5470] text-[#FAF0E6] rounded-lg hover:bg-[#B9B4C7] hover:text-[#352F44] transition-all font-semibold flex items-center gap-2"
                    >
                        <span>←</span> Back to Dashboard
                    </button>
                    <h2 className="text-4xl font-display font-bold text-[#B9B4C7]">Assessment History</h2>
                </div>

                {loading ? (
                    <div className="text-center py-20 animate-pulse">Loading assessments...</div>
                ) : tests.length === 0 ? (
                    <div className="text-center py-20 bg-[#5C5470]/20 rounded-3xl border border-[#B9B4C7]/20">
                        <p className="text-xl mb-6">You haven't taken any tests yet.</p>
                        <Link to="/dashboard" className="btn-primary inline-block">Start Your First Test</Link>
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {tests.map((test) => (
                            <div key={test._id} className="card flex flex-col md:flex-row items-center justify-between gap-6 group hover-lift">
                                <div>
                                    <h3 className="text-2xl font-bold text-[#FAF0E6] mb-2 group-hover:text-[#B9B4C7] transition-colors">
                                        {test.topic || 'General Assessment'}
                                    </h3>
                                    <div className="flex gap-4 text-sm text-[#FAF0E6]/60">
                                        <span>Date: {new Date(test.createdAt).toLocaleDateString()}</span>
                                        <span>Duration: {test.duration || 15} mins</span>
                                        <span className={`capitalize ${test.difficulty === 'Hard' ? 'text-red-400' : test.difficulty === 'Medium' ? 'text-yellow-400' : 'text-green-400'}`}>
                                            {test.difficulty}
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end">
                                    <div className="text-center">
                                        <div className="text-3xl font-bold text-[#FAF0E6]">
                                            {test.score !== undefined ? Math.round((test.score / test.totalQuestions) * 100) : 0}%
                                        </div>
                                        <div className="text-xs uppercase tracking-wider text-[#FAF0E6]/50">Score</div>
                                    </div>

                                    <button
                                        onClick={() => handleReview(test._id)}
                                        className="px-6 py-3 border-2 border-[#B9B4C7] text-[#B9B4C7] rounded-xl hover:bg-[#B9B4C7] hover:text-[#352F44] transition-all font-bold"
                                    >
                                        Review
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HistoryPage;
