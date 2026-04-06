import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ResendVerification = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('');
        setError('');

        try {
            await axios.post('http://localhost:5000/api/auth/resend-verification', { email });
            setMessage('Verification email sent! Please check your inbox.');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to resend email');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark text-white">
            <div className="card w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4 text-center">Resend Verification</h2>
                {message && <div className="bg-green-500/10 text-green-500 p-3 rounded mb-4 text-sm">{message}</div>}
                {error && <div className="bg-red-500/10 text-red-500 p-3 rounded mb-4 text-sm">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1 text-slate-300">Email Address</label>
                        <input
                            type="email"
                            className="input-field"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="w-full btn-primary" disabled={loading}>
                        {loading ? 'Sending...' : 'Resend Email'}
                    </button>
                </form>
                <div className="mt-4 text-center">
                    <Link to="/" className="text-slate-400 hover:text-white text-sm">Back to Login</Link>
                </div>
            </div>
        </div>
    );
};

export default ResendVerification;
