import { useState, useContext, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../utils/api';
import { useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import { useToast, ToastContainer } from '../components/Toast';
import InstructionsModal from '../components/InstructionsModal';
import useScrollReveal from '../hooks/useScrollReveal';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const { toasts, addToast, removeToast } = useToast();
    useScrollReveal(); // Enable scroll animations
    const [file, setFile] = useState(null);
    const [resumeText, setResumeText] = useState('');
    const [loading, setLoading] = useState(false);
    const [showInstructions, setShowInstructions] = useState(false);
    const [config, setConfig] = useState({
        difficulty: 'Medium',
        numberOfQuestions: 5,
        topic: 'General Tech',
        duration: 15, // Default 15 mins
        style: 'Conceptual' // Default style
    });

    const [history, setHistory] = useState([]);

    // Load saved resume and history on mount
    useEffect(() => {
        if (user && user.resumeText) {
            // resume logic
        }

        const fetchHistory = async () => {
            try {
                const res = await api.get('/test/history');
                setHistory(res.data);
            } catch (err) {
                console.error("Failed to load history", err);
            }
        };
        if (user) fetchHistory();
    }, [user]);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleUpload = async () => {
        if (!file) return;
        setLoading(true);
        const formData = new FormData();
        formData.append('resume', file);

        try {
            const res = await api.post('/resume/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setResumeText(res.data.text);
            addToast('Resume uploaded & saved to profile!', 'success');
        } catch (err) {
            console.error(err);
            addToast(err.response?.data?.message || 'Upload failed', 'error');
        } finally {
            setLoading(false);
        }
    };

    const useSavedResume = () => {
        if (user?.resumeText) {
            setResumeText(user.resumeText);
            addToast('Loaded resume from profile!', 'success');
        } else {
            addToast('No saved resume found.', 'error');
        }
    };

    const handleGenerate = async (e) => {
        e.preventDefault();
        if (!resumeText) {
            addToast("Please upload a resume or use your saved one.", 'error');
            return;
        }

        // Show instructions modal instead of directly generating
        setShowInstructions(true);
    };

    return (
        <div className="min-h-screen bg-dark text-text-main font-body footer-fix">
            <Navbar />
            <ToastContainer toasts={toasts} removeToast={removeToast} />

            {showInstructions && (
                <InstructionsModal
                    config={config}
                    resumeText={resumeText}
                    onClose={() => setShowInstructions(false)}
                />
            )}

            {/* Main Dashboard Hero */}
            <div className="pt-40 pb-20 px-6 max-w-7xl mx-auto min-h-[90vh] flex flex-col justify-center">
                <div className="mb-16 text-center animate-fade-in">
                    <h2 className="text-6xl md:text-7xl font-extrabold mb-6 font-display text-[#FAF0E6] drop-shadow-2xl text-glow-hover cursor-default">
                        Ready to Skill Up, {user?.name}?
                    </h2>
                    <p className="text-xl md:text-2xl text-[#B9B4C7] max-w-3xl mx-auto font-light animate-float">
                        Upload your resume, customize your assessment, and master your technical skills with our AI-powered platform.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    {/* Upload Section */}
                    <div className="card group relative overflow-hidden">
                        <div className="absolute inset-0 bg-[#B9B4C7]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        <h3 className="text-3xl font-bold mb-6 flex items-center gap-3 font-display text-white">
                            Upload Resume
                        </h3>
                        <div className="space-y-6 relative z-10">
                            <div className="border-2 border-dashed border-[#5C5470] rounded-2xl p-10 text-center hover:border-[#B9B4C7] hover:bg-[#2a2438] transition-all duration-300 group-hover:scale-[1.01]">
                                <input type="file" accept=".pdf" onChange={handleFileChange} className="hidden" id="resume-upload" />
                                <label htmlFor="resume-upload" className="cursor-pointer flex flex-col items-center gap-4">
                                    <span className="text-lg font-medium text-[#FAF0E6] group-hover:text-[#B9B4C7] transition-colors">
                                        {file ? file.name : "Drop your PDF here or click to browse"}
                                    </span>
                                </label>
                            </div>
                            <button
                                onClick={handleUpload}
                                disabled={!file || loading}
                                className={`w-full btn-primary ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {loading ? 'Processing...' : 'Analyze Resume'}
                            </button>

                            {user?.resumeText && (
                                <div className="text-center pt-2">
                                    <span className="text-sm text-[#FAF0E6]/60 uppercase tracking-widest font-bold">OR</span>
                                    <button type="button" onClick={useSavedResume} className="block w-full mt-4 py-4 border border-[#5C5470] rounded-xl text-[#FAF0E6] hover:bg-[#5C5470] hover:text-white transition-all font-semibold">
                                        Load Saved Resume
                                    </button>
                                </div>
                            )}
                        </div>
                        {resumeText && <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-xl text-green-400 text-sm flex items-center gap-3 font-bold animate-fade-in">Resume successfully analyzed</div>}
                    </div>

                    {/* Configuration Section */}
                    <div className="card group">
                        <h3 className="text-3xl font-bold mb-6 flex items-center gap-3 font-display text-white">
                            Configuration
                        </h3>
                        <form onSubmit={handleGenerate} className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold uppercase tracking-wider text-[#FAF0E6]/60 mb-2">Difficulty</label>
                                <select
                                    className="input-field"
                                    value={config.difficulty}
                                    onChange={(e) => setConfig({ ...config, difficulty: e.target.value })}
                                >
                                    <option>Easy</option>
                                    <option>Medium</option>
                                    <option>Hard</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold uppercase tracking-wider text-[#FAF0E6]/60 mb-2">Question Style</label>
                                <select
                                    className="input-field"
                                    value={config.style}
                                    onChange={(e) => setConfig({ ...config, style: e.target.value })}
                                >
                                    <option>Conceptual</option>
                                    <option>Practical / Scenario-based</option>
                                    <option>Code Snippet Analysis</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-bold uppercase tracking-wider text-[#FAF0E6]/60 mb-2">Questions</label>
                                    <input
                                        type="number"
                                        min="3"
                                        max="20"
                                        className="input-field"
                                        value={config.numberOfQuestions}
                                        onChange={(e) => setConfig({ ...config, numberOfQuestions: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold uppercase tracking-wider text-[#FAF0E6]/60 mb-2">Topic</label>
                                    <input
                                        type="text"
                                        placeholder="Auto-detected"
                                        className="input-field placeholder:italic"
                                        value={config.topic}
                                        onChange={(e) => setConfig({ ...config, topic: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold uppercase tracking-wider text-[#FAF0E6]/60 mb-2">Duration</label>
                                <select
                                    className="input-field"
                                    value={config.duration}
                                    onChange={(e) => setConfig({ ...config, duration: parseInt(e.target.value) })}
                                >
                                    <option value="5">5 Mins (Sprint)</option>
                                    <option value="15">15 Mins (Standard)</option>
                                    <option value="30">30 Mins (Deep Dive)</option>
                                    <option value="60">60 Mins (Marathon)</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                disabled={!resumeText || loading}
                                className={`w-full mt-4 py-5 btn-primary font-extrabold text-xl rounded-xl shadow-lg hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 ${loading ? 'opacity-50' : ''}`}
                            >
                                {loading ? 'Generating Assessment...' : 'Start Assessment'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Scrollable Section 1: Features */}
            <div className="min-h-screen bg-[#5C5470]/20 flex items-center py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-5xl font-display font-bold text-center mb-16 text-[#B9B4C7] scroll-reveal">Why SkillSift?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            { title: "Targeted Practice", desc: "AI analyzes your resume to find your weak spots and generates questions that matter." },
                            { title: "Real Simulation", desc: "Timed tests mimic real interview pressure to build your confidence." },
                            { title: "Deep Analytics", desc: "Track your progress over time with detailed conceptual scoring and feedback." }
                        ].map((item, i) => (
                            <div key={i} className="bg-[#352F44]/70 p-8 rounded-3xl border border-[#B9B4C7]/20 hover:border-[#B9B4C7]/60 transition-all hover:-translate-y-2 shadow-lg scroll-3d" style={{ transitionDelay: `${i * 0.1}s` }}>
                                <h3 className="text-2xl font-bold mb-4 text-[#FAF0E6]">{item.title}</h3>
                                <p className="text-[#FAF0E6]/70 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scrollable Section 2: How it Works */}
            <div className="min-h-screen flex items-center py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#5C5470]/30 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <h2 className="text-5xl font-display font-bold text-center mb-20 text-[#FAF0E6] scroll-reveal">How It Works</h2>
                    <div className="space-y-12">
                        {[
                            { step: "01", title: "Upload Resume", desc: "Our system parses your PDF to understand your tech stack and experience level." },
                            { step: "02", title: "Configure Test", desc: "Choose your difficulty, style, and duration. Focus on specific topics or go broad." },
                            { step: "03", title: "Take Assessment", desc: "Answer AI-generated questions in a distraction-free environment." },
                            { step: "04", title: "Review Results", desc: "Get instant scoring and save your results to track improvement." }
                        ].map((step, i) => (
                            <div key={i} className="flex items-center gap-8 group scroll-reveal" style={{ transitionDelay: `${i * 0.15}s` }}>
                                <span className="text-6xl font-black text-[#B9B4C7]/10 group-hover:text-[#B9B4C7]/30 transition-colors">{step.step}</span>
                                <div>
                                    <h3 className="text-3xl font-bold mb-2 text-[#FAF0E6] group-hover:text-[#B9B4C7] transition-colors">{step.title}</h3>
                                    <p className="text-xl text-[#FAF0E6]/60">{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scrollable Section 3: FAQ */}
            <div className="min-h-[80vh] flex flex-col justify-center py-20 bg-gradient-to-t from-[#5C5470]/30 to-transparent">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-5xl font-display font-bold text-center mb-16 text-[#B9B4C7] scroll-reveal">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        {[
                            { q: "Is SkillSift really free?", a: "Yes, currently SkillSift is free to use for all developers looking to improve their skills." },
                            { q: "How does the AI generate questions?", a: "We use advanced LLMs (Gemini) to analyze your resume text and construct relevant technical questions." },
                            { q: "Can I save my results?", a: "Absolutely. All your test results are saved to your history so you can track your progress." },
                            { q: "What tech stacks are supported?", a: "Ideally any tech stack mentioned in a text-based resume, from Web Development to Data Science." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-[#5C5470]/30 p-8 rounded-2xl border border-[#B9B4C7]/20 hover:border-[#B9B4C7]/50 transition-all">
                                <h3 className="text-xl font-bold mb-2 text-[#FAF0E6]">{faq.q}</h3>
                                <p className="text-[#FAF0E6]/70">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Dashboard;
