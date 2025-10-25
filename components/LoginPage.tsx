import React, { useState } from 'react';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onLogin();
    } else {
      alert('Please enter email and password.');
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-sm bg-white/80 backdrop-blur-md p-8 rounded-2xl border border-gray-200 text-center shadow-lg">
        <h1 className="text-5xl font-bold tracking-tighter text-gray-900 mb-2">
          MITODO
        </h1>
        <p className="text-gray-500 mb-8">Your City, Connected.</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full bg-gray-100 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none text-gray-800 placeholder-gray-500"
            aria-label="Email Address"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full bg-gray-100 p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-orange-500 outline-none text-gray-800 placeholder-gray-500"
            aria-label="Password"
          />
          <button
            type="submit"
            className="w-full bg-orange-500 text-white font-bold py-3 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-sm">
            <a href="#" className="text-orange-500 hover:underline">Forgot Password?</a>
            <span className="text-gray-400 mx-2">|</span>
            <a href="#" className="text-orange-500 hover:underline">Sign Up</a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;