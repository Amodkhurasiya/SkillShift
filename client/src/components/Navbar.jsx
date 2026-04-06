import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import Logo from './Logo';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-[100] transition-all duration-300 bg-[#352F44]/95 backdrop-blur-lg border-b border-[#B9B4C7]/20">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex items-center justify-between h-24">
                    <div className="flex items-center hover:scale-105 transition-transform">
                        <Link to="/">
                            <Logo />
                        </Link>
                    </div>
                    <div className="flex items-center gap-8">
                        {user ? (
                            <>
                                <Link to="/history" className="text-[#FAF0E6] hover:text-[#B9B4C7] font-display font-medium text-lg transition-colors relative group">
                                    History
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#B9B4C7] transition-all group-hover:w-full"></span>
                                </Link>
                                <span className="text-[#FAF0E6]/70 hidden sm:block font-light">
                                    Welcome, <span className="text-[#B9B4C7] font-semibold">{user.name}</span>
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="px-6 py-2.5 text-sm font-bold text-[#352F44] bg-[#B9B4C7] rounded-full hover:bg-[#FAF0E6] transition-all shadow-lg hover:shadow-[#B9B4C7]/50"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <div className="flex items-center gap-6">
                                <Link to="/login" className="text-[#FAF0E6] hover:text-[#B9B4C7] font-bold transition-colors">
                                    Login
                                </Link>
                                <Link to="/signup" className="btn-primary py-3 px-8 text-sm shadow-none">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
