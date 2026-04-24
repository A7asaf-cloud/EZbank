import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button, Card } from '../components/UI';
import { LogIn, Wallet } from 'lucide-react';
import { motion } from 'motion/react';

export default function AuthScreen() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-black flex items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-transparent to-transparent">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-[2rem] flex items-center justify-center text-white mb-6 shadow-xl shadow-blue-500/20">
            <Wallet className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-blue-700 dark:text-blue-400">SMART<span className="text-slate-400 font-normal">DATA</span></h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-center text-sm font-medium tracking-tight">
            Sophisticated financial tracking for the modern era.
          </p>
        </div>

        <Card className="p-8">
          <h2 className="text-xl font-bold tracking-tight mb-2">Welcome Back</h2>
          <p className="text-sm text-slate-500 mb-8 font-medium">Please sign in to access your portfolio and financial statements.</p>
          
          <Button 
            onClick={login}
            className="w-full flex items-center justify-center gap-3 py-4 text-xs font-black uppercase tracking-widest"
          >
            <LogIn className="w-4 h-4" />
            Sign in with Google
          </Button>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
            <p className="text-[10px] uppercase font-bold text-slate-300 tracking-[0.2em]">
              Encrypted & Secured via Firebase
            </p>
          </div>
        </Card>

        <p className="mt-8 text-center text-[10px] text-slate-400 font-medium leading-relaxed max-w-xs mx-auto">
          By signing in, you agree to our Terms of Service and Privacy Policy. All rights reserved by SmartBank Editorial.
        </p>
      </motion.div>
    </div>
  );
}
