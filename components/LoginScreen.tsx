import React from 'react';
import { LockIcon } from './icons/LockIcon';

const LoginScreen: React.FC = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100">
      <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-sm">
        <div className="text-center mb-6">
            <LockIcon className="h-12 w-12 text-brand-primary mx-auto mb-3" />
            <h2 className="text-2xl font-bold text-brand-text-dark">Admin Login</h2>
        </div>
        <form>
          <div className="mb-4">
            <label className="block text-sm font-medium text-brand-text mb-1" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
              placeholder="admin"
              disabled
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm font-medium text-brand-text mb-1" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-primary focus:border-brand-primary"
              placeholder="********"
              disabled
            />
          </div>
          <button
            type="submit"
            disabled
            className="w-full bg-brand-primary text-white font-bold py-2 px-4 rounded-md opacity-50 cursor-not-allowed"
          >
            Sign In (Disabled)
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;
