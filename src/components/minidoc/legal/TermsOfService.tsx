'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface TermsOfServiceProps {
  onNavigate: (page: string) => void;
}

const TermsOfService: React.FC<TermsOfServiceProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900">
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={() => onNavigate('home')} className="group flex items-center text-xs font-medium text-neutral-500 hover:text-black transition-colors">
            <ArrowLeft size={16} className="mr-1.5 group-hover:-translate-x-1 transition-transform" />
            Back
          </button>
          <span className="text-xs font-bold text-neutral-400">Terms of Service</span>
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-black mb-2">Terms of Service</h1>
          <p className="text-xs text-neutral-400">Last updated: March 12, 2026</p>
        </div>

        <div className="space-y-8 text-sm text-neutral-600 leading-relaxed">
          <section>
            <p className="text-neutral-800">
              By using Quitee, you agree to these terms. Quitee is an AI-powered habit tracking companion designed to help you break bad habits through accountability and support.
            </p>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">1. Use of Service</h3>
            <p>Quitee provides AI-powered coaching and habit tracking. You agree to use the service responsibly and not for any illegal purposes.</p>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">2. Subscription</h3>
            <p>Quitee requires a paid subscription. You may cancel at any time. No refunds for partial billing periods.</p>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">3. Data</h3>
            <p>Your chat history and progress data is stored securely. You can delete your account and data at any time from settings.</p>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">4. Disclaimer</h3>
            <p>Quitee is a supportive tool, not medical or mental health advice. For serious issues, please consult a professional.</p>
          </section>

          <section>
            <h3 className="text-base font-bold text-black mb-2">5. Contact</h3>
            <p>Questions? Email us at <span className="text-emerald-600 font-medium">support@quitee.app</span></p>
          </section>
        </div>
      </main>

      <footer className="py-8 border-t border-neutral-100 text-center">
        <p className="text-xs text-neutral-400">© 2026 Quitee. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default TermsOfService;
