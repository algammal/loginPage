import React from 'react';
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/authService';
import { ApiError } from '../services/errors/errors';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleEmail = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value)
    }, [email]);
    const handlePassword = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value)
    }, [password]);
    const performLogin = useCallback(async () => {
        console.log("Performing login with:", email, password);
        setError(''); // Clear previous errors
        try {
            const user = await login(
                email,
                password
            );
            console.log(user);
            // Navigate to home page on success
            navigate('/');
        } catch (error) {
            if (error instanceof ApiError) {
                setError(error.message);
            } else {
                setError("Unknown error");
            }
        }
    }, [email, password]);

    return (
        <div className="flex min-h-screen bg-gray-950 font-sans text-gray-100 selection:bg-indigo-500/30">
            {/* Left side - Visual/Brand element */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-indigo-950 via-gray-900 to-black items-center justify-center overflow-hidden">
                {/* Decorative background blobs */}
                <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-indigo-600 rounded-full mix-blend-screen filter blur-[128px] opacity-30 animate-blob"></div>
                <div className="absolute top-[20%] right-[-10%] w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-[128px] opacity-30 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[128px] opacity-30 animate-blob animation-delay-4000"></div>

                {/* Abstract Pattern overlay */}
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50 z-0"></div>

                <div className="relative z-10 text-center px-12 max-w-2xl">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl mb-8">
                        <svg className="w-8 h-8 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <h1 className="text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                        Elevate your <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">digital experience</span>
                    </h1>
                    <p className="text-lg text-gray-400 leading-relaxed">
                        Secure, fast, and beautifully designed. Access your personalized dashboard and discover insights with cutting-edge tools.
                    </p>
                </div>
            </div>

            {/* Right side - Login Form */}
            <div className="flex w-full lg:w-1/2 items-center justify-center p-8 sm:p-12 relative overflow-hidden">
                {/* Subtle background glow for mobile */}
                <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-gray-950 to-gray-950 lg:hidden"></div>

                <div className="w-full max-w-md space-y-8 z-10">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Welcome back
                        </h2>
                        <p className="mt-3 text-sm text-gray-400">
                            Please enter your details to sign in.
                        </p>
                    </div>

                    {error && (
                        <div className="mt-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start animate-in fade-in slide-in-from-top-2 duration-300">
                            <svg className="w-5 h-5 text-red-400 mt-0.5 mr-3 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z" clipRule="evenodd" />
                            </svg>
                            <div className="text-sm text-red-400 font-medium">{error}</div>
                        </div>
                    )}

                    <form className="mt-8 space-y-6" action="#" method="POST">
                        <div className="space-y-5">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1.5">
                                    Email address
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                        </svg>
                                    </div>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        autoComplete="email"
                                        required
                                        className="block w-full pl-11 pr-3 py-3 border border-gray-800 rounded-xl leading-5 bg-gray-900/60 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 focus:bg-gray-900 transition-all duration-200 ease-in-out sm:text-sm shadow-inner"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => handleEmail(e)}
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-1.5">
                                    Password
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                        <svg className="h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        autoComplete="current-password"
                                        required
                                        className="block w-full pl-11 pr-3 py-3 border border-gray-800 rounded-xl leading-5 bg-gray-900/60 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 focus:bg-gray-900 transition-all duration-200 ease-in-out sm:text-sm shadow-inner"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => handlePassword(e)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between mt-5">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-indigo-500 focus:ring-indigo-500/50 border-gray-700 rounded bg-gray-900 cursor-pointer"
                                />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-400 cursor-pointer hover:text-gray-300 transition-colors">
                                    Remember me
                                </label>
                            </div>

                            <div className="text-sm">
                                <button type="button" className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
                                    Forgot password?
                                </button>
                            </div>
                        </div>

                        <div className="pt-2">
                            <button
                                type="submit"
                                onClick={(e) => {
                                    e.preventDefault();
                                    performLogin();
                                }}
                                className="w-full flex justify-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg shadow-indigo-500/20 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-950 transition-all duration-200 ease-in-out transform hover:-translate-y-0.5 active:translate-y-0"
                            >
                                Sign in to account
                            </button>
                        </div>
                    </form>

                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-800"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-3 bg-gray-950 text-gray-500 font-medium">Or continue with</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <button className="flex items-center justify-center w-full px-4 py-2.5 border border-gray-800 rounded-xl bg-gray-900/30 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-700 focus:ring-offset-gray-950 transition-all duration-200">
                                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                </svg>
                                GitHub
                            </button>
                            <button className="flex items-center justify-center w-full px-4 py-2.5 border border-gray-800 rounded-xl bg-gray-900/30 text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-700 focus:ring-offset-gray-950 transition-all duration-200">
                                <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.205.24-1.66 1.98-4.862 3.279-1.384-2.565-2.828-4.617-3.26-5.24.96-.115 1.956-.187 2.46-.187zM5.314 6.605c.414.654 1.83 2.766 3.228 5.253-1.637.382-3.245.541-4.223.595a8.531 8.531 0 01.995-5.848zm-1.84 5.394c.96-.048 2.624-.19 4.298-.597a29.805 29.805 0 00-1.815 4.908c-3.197.632-4.14 1.341-4.244 1.42A8.471 8.471 0 013.474 12zM12 20.525c-1.35 0-2.625-.316-3.76-.874.137-.101 1.25-1.002 4.498-1.558.455 1.272.84 2.378 1.05 2.92A8.484 8.484 0 0112 20.525zm4.845-1.925c-.218-.549-.61-1.674-1.07-2.969 2.87-.417 5.759.18 6.046.248a8.504 8.504 0 01-4.976 2.721z" />
                                </svg>
                                Google
                            </button>
                        </div>
                    </div>

                    <p className="mt-8 text-center text-sm text-gray-500">
                        Don't have an account?{' '}
                        <button type="button" className="font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
                            Sign up for free
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;

