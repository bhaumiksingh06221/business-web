import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Dummy auth simulation
    setTimeout(() => {
      if (email === 'demo@pinnaclehimalayas.com' && password === 'demo123') {
        setError('');
        if (onLoginSuccess) onLoginSuccess();
      } else {
        setError('Invalid credentials – try demo@pinnaclehimalayas.com / demo123');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-r from-sky-100 to-indigo-200">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-slate-800">Login</h2>
          <X className="w-5 h-5 text-slate-400 cursor-pointer" onClick={() => window.history.back()} />
        </div>
        {error && (
          <div className="flex items-center bg-rose-100 text-rose-800 p-2 rounded mb-4 text-sm">
            <ShieldCheck className="w-4 h-4 mr-1" />
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-3 px-3 py-2 border rounded focus:outline-none focus:border-sky-500"
          />
          <label className="block text-xs font-medium text-slate-600 mb-1">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-5 px-3 py-2 border rounded focus:outline-none focus:border-sky-500"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-sky-700 hover:bg-sky-800 text-white py-2 rounded font-semibold transition"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="mt-4 text-xs text-slate-500">Demo credentials: <code>demo@pinnaclehimalayas.com</code> / <code>demo123</code></p>
      </div>
    </section>
  );
}
