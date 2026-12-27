import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await register({ name: name.trim(), email: email.trim(), password });
      toast.success('Account created');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F5F5F7] dark:bg-[#000000] px-4">
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
        className="w-full max-w-[380px]"
      >
        <div className="text-center mb-7">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-[14px] bg-[#0071E3] dark:bg-[#0A84FF] shadow-[0_6px_20px_rgba(0,113,227,0.3)] mb-4">
            <span className="text-[15px] font-bold text-white tracking-tight">ES</span>
          </div>
          <h1 className="text-[26px] font-semibold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
            Create your account
          </h1>
          <p className="text-[14px] text-[#86868B] dark:text-[#98989D] mt-1">
            Start organizing with EventSphere.
          </p>
        </div>

        <div className="rounded-3xl border border-black/[0.06] dark:border-white/[0.08] bg-white/85 dark:bg-[#1C1C1E]/85 backdrop-blur-xl p-7 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="rounded-2xl bg-[#FF3B30]/10 dark:bg-[#FF453A]/15 px-3.5 py-2.5 text-[12.5px] font-medium text-[#D70015] dark:text-[#FF6961]">
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="name"
                className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868B]" />
                <input
                  id="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Naveen Raj"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-transparent text-[14px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:bg-white dark:focus:bg-[#2C2C2E] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 dark:focus:ring-[#0A84FF]/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5"
              >
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868B]" />
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-transparent text-[14px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:bg-white dark:focus:bg-[#2C2C2E] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 dark:focus:ring-[#0A84FF]/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-[12px] font-medium text-[#6E6E73] dark:text-[#98989D] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#86868B]" />
                <input
                  id="password"
                  type="password"
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] border border-transparent text-[14px] text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#86868B] focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:bg-white dark:focus:bg-[#2C2C2E] focus:outline-none focus:ring-4 focus:ring-[#0071E3]/15 dark:focus:ring-[#0A84FF]/20 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-2 inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] dark:bg-[#0A84FF] dark:hover:bg-[#1E90FF] text-white text-[14px] font-medium shadow-[0_2px_10px_rgba(0,113,227,0.3)] disabled:opacity-50 transition-all active:scale-[0.98] cursor-pointer"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {submitting ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
        </div>

        <p className="text-center text-[13px] text-[#86868B] dark:text-[#98989D] mt-5">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-[#0071E3] dark:text-[#0A84FF] font-medium hover:underline"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
