import { useLocation, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const ResultPage = () => {
    const location = useLocation();
    const { score, total } = location.state || { score: 0, total: 0 };

    // Calculate percentage
    const percentage = total > 0 ? (score / total) * 100 : 0;
    let grade = '';
    let color = '';

    if (percentage >= 80) {
        grade = 'Excellent';
        color = 'text-green-500';
    } else if (percentage >= 60) {
        grade = 'Good';
        color = 'text-blue-500';
    } else {
        grade = 'Needs Improvement';
        color = 'text-red-500';
    }

    return (
        <div className="min-h-screen bg-dark text-white pt-20">
            <Navbar />
            <div className="flex items-center justify-center h-[80vh]">
                <div className="card text-center max-w-lg w-full">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-slate-700 flex items-center justify-center bg-slate-800 relative">
                        {/* Circular Progress (Simple CSS) */}
                        <span className={`text-4xl font-bold ${color}`}>{score}/{total}</span>
                    </div>

                    <h1 className="text-3xl font-bold mb-2">Test Completed</h1>
                    <p className={`text-xl font-medium mb-8 ${color}`}>{grade}</p>

                    <div className="grid grid-cols-2 gap-4 text-left mb-8 bg-slate-900/50 p-4 rounded-lg">
                        <div>
                            <span className="text-slate-400 text-sm block">Accuracy</span>
                            <span className="text-lg font-bold">{Math.round(percentage)}%</span>
                        </div>
                        <div>
                            <span className="text-slate-400 text-sm block">Status</span>
                            <span className="text-lg font-bold">Passed</span>
                        </div>
                    </div>

                    <Link to="/dashboard" className="btn-primary w-full block">Take Another Test</Link>
                </div>
            </div>
        </div>
    );
};

export default ResultPage;
