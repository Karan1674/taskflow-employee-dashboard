import React, { useState } from 'react'
import { showErrorToast, showSuccessToast } from '../../utils/showToast';

const Login = ({ handleLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const submitHandler = (e) => {
        e.preventDefault();

        try {
            const loginSuccess = handleLogin({ email, password });
            console.log(loginSuccess);

            if (loginSuccess) {
                const user = JSON.parse(localStorage.getItem("loggedInUser"));
                const loginUser = user.data.firstName
                showSuccessToast(`Welcome, ${loginUser}! You successfully logged in.`)
            } else {
                showErrorToast('Invalid credentials. Please try again.')
            }
        } catch (error) {
            showErrorToast('Login failed. Please check your credentials.')
        }

        setEmail("");
        setPassword("");
    }

    return (
        <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-4'>

            <div className='w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8'>

                <h1 className="text-3xl font-bold text-white text-center mb-2">
                    Welcome Back 👋
                </h1>
                <p className="text-gray-300 text-center mb-6 text-sm">
                    Login to your account
                </p>

                <form className="space-y-5" onSubmit={submitHandler}>

                    <div>
                        <label className="block text-sm text-gray-300 mb-1">Email</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm text-gray-300 mb-1">Password</label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300 shadow-lg"
                    >
                        Login
                    </button>



                </form>
                <p className="text-xs text-gray-400 mt-4 text-center leading-relaxed">
                    <span className="block font-semibold text-gray-300">Demo Credentials</span>

                    <span className="block mt-1">
                        <strong>Admin:</strong> admin@example.com / 123
                    </span>

                    <span className="block">
                        <strong>Employee:</strong> employee1@example.com / 123
                    </span>
                </p>
            </div>
        </div>
    )
}

export default Login;