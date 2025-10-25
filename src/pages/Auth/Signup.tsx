import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Sparkles, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const { signup, isLoading } = useAuth();
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    try {
      await signup(name, email, password);
      setShowSuccess(true);

      setTimeout(() => {
        navigate('/');
      }, 1500);
    } catch (error: any) {
      toast.error(error.message || 'Signup failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#2C2C54] via-[#1a1a3e] to-[#240046] relative overflow-hidden px-4">
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm fade-in">
          <div className="scale-in">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#F72585] to-[#7209B7] flex items-center justify-center shadow-[0_0_60px_rgba(247,37,133,0.6)] animate-pulse">
              <Check className="h-16 w-16 text-white animate-checkmark" />
            </div>
          </div>
        </div>
      )}

      {/* Floating particles/bubbles background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-64 h-64 bg-[#F72585]/10 rounded-full blur-3xl animate-float top-20 left-10"></div>
        <div className="absolute w-96 h-96 bg-[#4361EE]/10 rounded-full blur-3xl animate-float-delayed bottom-20 right-10"></div>
        <div className="absolute w-48 h-48 bg-[#4CC9F0]/10 rounded-full blur-2xl animate-pulse top-1/2 right-1/4"></div>
      </div>

      {/* Glass card */}
      <div className="relative z-10 w-full max-w-md slide-in-right">
        <div className="glass-card p-8 border border-white/10 shadow-[0_0_80px_rgba(114,9,183,0.15)] smooth-transition">
          {/* App name/logo */}
          <div className="text-center mb-8 space-y-2">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Sparkles className="h-8 w-8 text-[#7209B7] drop-shadow-[0_0_10px_rgba(114,9,183,0.6)]" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-[#F72585] via-[#7209B7] to-[#4361EE] bg-clip-text text-transparent">
              Join My Kanban Board
            </h1>
            <p className="text-[#EDEDED]/70 text-sm">Start organizing your tasks like a pro</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[#EDEDED]/90">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4CC9F0]/60" />
                <Input
                  id="name"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="pl-10 glass-card border-white/10 focus:border-[#4361EE] focus:shadow-[0_0_20px_rgba(67,97,238,0.3)] smooth-transition text-white placeholder:text-white/40"
                />
              </div>
            </div>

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

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-[#EDEDED]/90">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#4CC9F0]/60" />
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="pl-10 glass-card border-white/10 focus:border-[#4361EE] focus:shadow-[0_0_20px_rgba(67,97,238,0.3)] smooth-transition text-white placeholder:text-white/40"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-[#7209B7] via-[#4361EE] to-[#4361EE] hover:shadow-[0_0_30px_rgba(114,9,183,0.5),0_0_60px_rgba(67,97,238,0.3)] smooth-transition hover:scale-105 hover:bounce active:scale-95 text-white font-semibold py-6"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Creating account...
                </span>
              ) : (
                'Create Account'
              )}
            </Button>
          </form>

          {/* Login link */}
          <div className="mt-6 text-center">
            <p className="text-[#EDEDED]/70 text-sm">
              Already have an account?{' '}
              <Link
                to="/auth/login"
                className="text-[#4361EE] hover:text-[#4361EE]/80 smooth-transition font-semibold underline decoration-[#4361EE]/30 underline-offset-4 hover:decoration-[#4361EE]/60"
              >
                Login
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
        
        
        @keyframes slide-in-right {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        
        .slide-in-right {
          animation: slide-in-right 0.5s ease-out;
        }
        
        
        .hover\\:bounce:hover {
          animation: bounce 0.5s ease-in-out;
        }
        
        
        @keyframes bounce {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        
        @keyframes checkmark {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        
        .animate-checkmark {
          animation: checkmark 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Signup;
