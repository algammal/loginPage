import React from 'react';
import { useNavigate } from 'react-router-dom';
import { tokenManager } from '../auth/tokenManger';

const HomePage: React.FC = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        tokenManager.clear();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center p-4">
            <div className="max-w-md w-full bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center shadow-xl">
                <div className="mx-auto w-16 h-16 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                </div>
                <h1 className="text-3xl font-bold text-white mb-2">Welcome Home!</h1>
                <p className="text-gray-400 mb-8">You have successfully authenticated and routed to the protected dashboard.</p>
                
                <button 
                    onClick={handleLogout}
                    className="w-full py-3 px-4 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-xl transition-colors border border-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    Sign Out
                </button>
            </div>
        </div>
    );
};

export default HomePage;
