'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Loader2 } from 'lucide-react';

export default function ProtectedRoute({ children, redirectTo = '/register', requiredAuth = true }) {
  const { user, loading, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (requiredAuth && !isAuthenticated) {
        // User is not authenticated, redirect to register/login
        router.push(redirectTo);
      } else if (!requiredAuth && isAuthenticated) {
        // User is already authenticated but trying to access auth pages
        router.push('/dashboard');
      }
    }
  }, [user, loading, isAuthenticated, router, redirectTo, requiredAuth]);

  // Show loading while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center transition-colors duration-300">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-purple-600 rounded-full animate-pulse mb-4 shadow-[0_0_20px_rgba(147,51,234,0.3)]"></div>
          <div className="text-slate-800 dark:text-white font-medium">Verifying Access...</div>
        </div>
      </div>
    );
  }

  // If user is required to be authenticated but isn't, show nothing (redirect is happening)
  if (requiredAuth && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center transition-colors duration-300">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-purple-600 rounded-full animate-pulse mb-4 shadow-[0_0_20px_rgba(147,51,234,0.3)]"></div>
          <div className="text-slate-800 dark:text-white font-medium">Redirecting...</div>
        </div>
      </div>
    );
  }

  // If user is not required to be authenticated but is (auth pages), show nothing (redirect is happening)
  if (!requiredAuth && isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center transition-colors duration-300">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 bg-purple-600 rounded-full animate-pulse mb-4 shadow-[0_0_20px_rgba(147,51,234,0.3)]"></div>
          <div className="text-slate-800 dark:text-white font-medium">Redirecting...</div>
        </div>
      </div>
    );
  }

  // Authentication check passed, render children
  return children;
}