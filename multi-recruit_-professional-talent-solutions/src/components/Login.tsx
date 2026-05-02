import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Sparkles, Mail, Lock, LogIn, Github, Globe } from 'lucide-react';
import { motion } from 'motion/react';

const Login: React.FC = () => {
  const { login, isLoading: globalLoading } = useAuth();
  const [internalLoading, setInternalLoading] = useState(false);
  const isLoading = globalLoading || internalLoading;
  const [email, setEmail] = useState('recruiter@multirecruit.com');
  const [password, setPassword] = useState('password123');
  const [step, setStep] = useState<'auth' | 'verify'>('auth');
  const [verificationCode, setVerificationCode] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'auth') {
      setInternalLoading(true);
      // Simulate sending code
      setTimeout(() => {
        setInternalLoading(false);
        setStep('verify');
      }, 800);
    } else {
      if (verificationCode.length === 6) {
        await login(email, password);
      } else {
        alert("Please enter the full 6-digit verification code.");
      }
    }
  };

  const handleSocialLogin = (provider: string) => {
    setInternalLoading(true);
    setTimeout(async () => {
      await login(`${provider.toLowerCase()}@partner.com`, 'social-auth');
      setInternalLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-slate-100">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-12">
          <div className="p-4 bg-primary rounded-2xl text-white shadow-2xl shadow-primary/30 rotate-3 mb-6">
            <Sparkles size={40} />
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-slate-900 uppercase mb-2">
            Multi<span className="text-accent underline decoration-4 underline-offset-8">Recruit</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm tracking-tight">AI-Powered Global Sourcing Network</p>
        </div>

        <div className="sutra-card p-10 rounded-[2.5rem] bg-white border border-slate-100 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none rotate-12">
            <Globe size={180} />
          </div>

          <div className="relative z-10">
            <div className="mb-8">
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-1">
                {step === 'auth' ? 'Corporate Access' : 'Security Verification'}
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                {step === 'auth' 
                  ? 'Verify your organizational credentials to proceed.' 
                  : 'A secure 6-digit mandate code has been sent to your primary email.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 'auth' ? (
                <>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                    <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all group shadow-sm">
                      <Mail size={18} className="text-slate-300 group-focus-within:text-primary transition-colors" />
                      <input 
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-transparent border-none outline-none text-sm font-bold text-slate-900 placeholder:text-slate-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
                    <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-2xl border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all group shadow-sm">
                      <Lock size={18} className="text-slate-300 group-focus-within:text-primary transition-colors" />
                      <input 
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-transparent border-none outline-none text-sm font-bold text-slate-900 placeholder:text-slate-300"
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex justify-between space-x-2">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                      <input
                        key={i}
                        type="text"
                        maxLength={1}
                        className="w-full h-14 bg-slate-50 border border-slate-100 rounded-xl text-center text-xl font-black text-primary focus:border-primary outline-none transition-all shadow-sm"
                        value={verificationCode[i] || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val.match(/[0-9]/)) {
                            const newCode = verificationCode.split('');
                            newCode[i] = val;
                            setVerificationCode(newCode.join(''));
                            // Auto focus next
                            if (e.target.nextSibling) {
                              (e.target.nextSibling as HTMLInputElement).focus();
                            }
                          }
                        }}
                      />
                    ))}
                  </div>
                  <button 
                    type="button"
                    onClick={() => {
                      alert("A new verification artifact has been dispatched.");
                      setVerificationCode('');
                    }}
                    className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-primary transition-colors block mx-auto"
                  >
                    Resend Verification Artifact
                  </button>
                </div>
              )}

              <button 
                type="submit"
                disabled={isLoading || (step === 'verify' && verificationCode.length < 6)}
                className="w-full bg-slate-900 text-white p-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-slate-900/10 hover:bg-primary hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-3 disabled:opacity-50"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <LogIn size={18} />
                    <span>{step === 'auth' ? 'Verify Credentials' : 'Finalize Session'}</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-slate-50 flex flex-col space-y-4">
              <p className="text-[10px] font-black text-slate-400 text-center uppercase tracking-widest italic">Or login with partner networks</p>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={() => handleSocialLogin('Google')}
                  className="flex items-center justify-center space-x-2 p-3 border-2 border-slate-50 rounded-2xl hover:border-slate-100 hover:bg-slate-50 transition-all text-xs font-bold text-slate-600"
                >
                  <Globe size={16} className="text-blue-500" />
                  <span>Google</span>
                </button>
                <button 
                  onClick={() => handleSocialLogin('GitHub')}
                  className="flex items-center justify-center space-x-2 p-3 border-2 border-slate-50 rounded-2xl hover:border-slate-100 hover:bg-slate-50 transition-all text-xs font-bold text-slate-600"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <p className="mt-8 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest decoration-slate-200 underline underline-offset-4 cursor-pointer hover:text-primary transition-colors">
          Forgot your security credentials?
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
