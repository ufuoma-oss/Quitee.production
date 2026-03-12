'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onNavigate: (page: string) => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => onNavigate('home')} className="group flex items-center text-xs font-medium text-neutral-500 hover:text-black transition-colors">
            <ArrowLeft size={16} className="mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <span className="text-xs font-bold text-neutral-400">Privacy Policy</span>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-black mb-2">Privacy Policy</h1>
          <p className="text-xs text-neutral-400">Last updated: March 12, 2026</p>
        </div>

        <div className="space-y-8 text-sm text-neutral-600 leading-relaxed">
          <section>
            <p className="text-neutral-800">
              Your privacy matters. Here&apos;s how Quitee handles your data—simply and transparently.
            </p>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">1. What We Collect</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Account:</strong> Name and email</li>
              <li><strong>Chat History:</strong> Your conversations with Quitee AI</li>
              <li><strong>Progress:</strong> Habit tracking data and clean days</li>
            </ul>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">2. How We Use It</h3>
            <p>Your data is used to provide personalized AI coaching and track your progress. We don&apos;t sell your data to third parties.</p>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">3. AI Processing</h3>
            <p>Your chat messages are sent to AI providers to generate responses. We don&apos;t use your data to train public AI models.</p>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">4. Your Control</h3>
            <p>You can delete your chat history or your entire account at any time from settings. Once deleted, data is removed permanently.</p>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">5. Contact</h3>
            <p>Privacy questions? Email <span className="text-emerald-600 font-medium">privacy@quitee.app</span></p>
          </section>
        </div>
      </main>

      <footer className="py-8 border-t border-neutral-100 text-center">
        <p className="text-xs text-neutral-400">© 2026 Quitee. Your data, your control.</p>
      </footer>
    </div>
  );
};

export default PrivacyPolicy;
