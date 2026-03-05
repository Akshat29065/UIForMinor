import { Music2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login - in real app, handle authentication here
    localStorage.setItem('isAuthenticated', 'true');
    navigate('/music');
  };

  return (
    <div className="min-h-screen bg-dark-base gradient-bg flex items-center justify-center p-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-accent via-purple-500 to-purple-700 rounded-full flex items-center justify-center shadow-xl shadow-accent/40 ring-2 ring-accent/20">
              <Music2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Welcome to Mytones</h1>
          <p className="text-zinc-400">Sign in to continue to your music</p>
        </div>

        {/* Login Form */}
        <div className="bg-white/5 rounded-2xl p-8 ring-1 ring-white/10 backdrop-blur-xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 text-white placeholder-zinc-500 transition-all duration-300"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-zinc-300 mb-2">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700/50 rounded-xl focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 text-white placeholder-zinc-500 transition-all duration-300"
                placeholder="••••••••"
              />
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-zinc-700 bg-zinc-800 text-accent focus:ring-accent focus:ring-offset-0"
                />
                <span className="text-sm text-zinc-400">Remember me</span>
              </label>
              <a href="#" className="text-sm text-accent hover:text-accent/80 transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-accent to-purple-600 text-white font-semibold rounded-xl shadow-lg shadow-accent/30 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-zinc-400">
              Don't have an account?{' '}
              <a href="#" className="text-accent hover:text-accent/80 font-semibold transition-colors">
                Sign up
              </a>
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-zinc-600 mt-8">
          By continuing, you agree to Mytones Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
