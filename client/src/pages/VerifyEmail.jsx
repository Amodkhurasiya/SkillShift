import { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const VerifyEmail = () => {
    const { token } = useParams();
    const [status, setStatus] = useState('verifying');
    const [message, setMessage] = useState('');
    const verified = useRef(false);

    useEffect(() => {
        if (verified.current) return;
        verified.current = true;

        const verify = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/auth/verify/${token}`);
                setStatus('success');
                setMessage(res.data.message);
            } catch (err) {
                setStatus('error');
                setMessage(err.response?.data?.message || 'Verification failed. Token may be invalid or expired.');
            }
        };
        verify();
    }, [token]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark text-white">
            <div className="card max-w-md w-full text-center">
                <h2 className="text-2xl font-bold mb-4">Email Verification</h2>

                {status === 'verifying' && (
                    <div className="text-yellow-400">Verifying your email...</div>
                )}

                {status === 'success' && (
                    <div>
                        <div className="text-green-500 text-xl mb-4">✅ {message}</div>
                        <Link to="/" className="btn-primary inline-block">Go to Login</Link>
                    </div>
                )}

                {status === 'error' && (
                    <div>
                        <div className="text-red-500 text-xl mb-4">❌ {message}</div>
                        <Link to="/" className="text-slate-400 hover:text-white underline">Back to Login</Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default VerifyEmail;
