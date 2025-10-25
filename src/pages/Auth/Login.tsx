import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, password);
      toast.success('Welcome back!');
      navigate('/');
    } catch (error: any) {
      toast.error(error.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2C2C54] via-[#1a1a3e] to-[#240046] relative overflow-hidden px-4">
      {/* Floating particles/bubbles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-64 h-64 bg-[#F72585]/10 rounded-full blur-3xl animate-float top-20 left-10"></div>
        <div className="absolute w-96 h-96 bg-[#4361EE]/10 rounded-full blur-3xl animate-float-delayed bottom-20 right-10"></div>
        <div className="absolute w-48 h-48 bg-[#4CC9F0]/10 rounded-full blur-2xl animate-pulse top-1/2 right-1/4"></div>
      </div>

      {/* Glass card */}
      <div className="relative z-10 w-full max-w-md fade-in">
        <div className="glass-card p-8 border border-white/10 shadow-[0_0_80px_rgba(247,37,133,0.15)] smooth-transition">
          {/* App name/logo */}
          <div className="text-center mb-8 space-y-2">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="h-8 w-8 text-[#F72585] drop-shadow-[0_0_10px_rgba(247,37,133,0.6)]" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#F72585] via-[#7209B7] to-[#4361EE] bg-clip-text text-transparent">
              My Kanban Board
            </h1>
            <p className="text-[#EDEDED]/70 text-sm">Welcome back! Let's get productive.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#EDEDED]/90">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4CC9F0]/60" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="pl-10 glass-card border-white/10 focus:border-[#4361EE] focus:shadow-[0_0_20px_rgba(67,97,238,0.3)] smooth-transition text-white placeholder:text-white/40"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#EDEDED]/90">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4CC9F0]/60" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="pl-10 glass-card border-white/10 focus:border-[#4361EE] focus:shadow-[0_0_20px_rgba(67,97,238,0.3)] smooth-transition text-white placeholder:text-white/40"
                />
              </div>
            </div>

            <div className="text-right">
              <Link
                to="/forgot-password"
                className="text-sm text-[#4CC9F0] hover:text-[#4CC9F0]/80 smooth-transition underline decoration-[#4CC9F0]/30 underline-offset-4 hover:decoration-[#4CC9F0]/60"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#F72585] via-[#7209B7] to-[#7209B7] hover:shadow-[0_0_30px_rgba(247,37,133,0.5),0_0_60px_rgba(114,9,183,0.3)] smooth-transition hover:scale-105 active:scale-95 text-white font-semibold py-6"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Logging in...
                </span>
              ) : (
                'Login'
              )}
            </Button>
          </form>

          {/* Sign up link */}
          <div className="mt-6 text-center">
            <p className="text-[#EDEDED]/70 text-sm">
              Don't have an account?{' '}
              <Link
                to="/auth/signup"
                className="text-[#F72585] hover:text-[#F72585]/80 smooth-transition font-semibold underline decoration-[#F72585]/30 underline-offset-4 hover:decoration-[#F72585]/60"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-20px) translateX(20px); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(20px) translateX(-20px); }
        }
        
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 10s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Login;
