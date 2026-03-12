'use client';

import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, AlertTriangle, Target, TrendingDown, Skull, Zap, MessageCircle, Send, X, Check, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

type Step = 'reality' | 'habit' | 'cost' | 'rules' | 'streak' | 'ready';

// Quitee Logo
const QuiteeLogo = ({ size = 32 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14c2.876 0 5.548-.867 7.775-2.358l2.358 2.358 2.828-2.828-2.358-2.358C28.133 22.548 29 19.876 29 17h-4c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9V2z"
      fill="#10B981"
    />
    <circle cx="16" cy="16" r="6" fill="#059669" />
  </svg>
);

const HABITS = [
  { id: 'smoking', label: 'Smoking', emoji: '🚬' },
  { id: 'porn', label: 'Porn', emoji: '📵' },
  { id: 'alcohol', label: 'Alcohol', emoji: '🍺' },
  { id: 'gambling', label: 'Gambling', emoji: '🎰' },
  { id: 'phone', label: 'Phone', emoji: '📱' },
  { id: 'sugar', label: 'Sugar', emoji: '🍬' },
  { id: 'other', label: 'Other', emoji: '⚡' },
];

const COST_OPTIONS = [
  { id: 'time', label: 'Time', desc: 'Hours wasted' },
  { id: 'money', label: 'Money', desc: 'Cash burned' },
  { id: 'relationships', label: 'Relationships', desc: 'People hurt' },
  { id: 'health', label: 'Health', desc: 'Body suffering' },
  { id: 'confidence', label: 'Confidence', desc: 'Self-respect gone' },
  { id: 'opportunities', label: 'Opportunities', desc: 'Chances missed' },
];

const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onComplete }) => {
  const [step, setStep] = useState<Step>('reality');
  const [selectedHabits, setSelectedHabits] = useState<string[]>([]);
  const [habitDetails, setHabitDetails] = useState('');
  const [selectedCosts, setSelectedCosts] = useState<string[]>([]);
  const [costDetails, setCostDetails] = useState('');
  const [currentDays, setCurrentDays] = useState('0');
  const [bestDays, setBestDays] = useState('0');
  const [acknowledged, setAcknowledged] = useState(false);
  
  // Channel connection state
  const [connectingPlatform, setConnectingPlatform] = useState<'telegram' | 'whatsapp' | null>(null);
  const [connectedPlatforms, setConnectedPlatforms] = useState<Record<string, boolean>>({
    telegram: false,
    whatsapp: false
  });
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);

  const steps: Step[] = ['reality', 'habit', 'cost', 'rules', 'streak', 'ready'];
  const currentIndex = steps.indexOf(step);

  const handleNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < steps.length) {
      setStep(steps[nextIndex]);
    }
  };

  const handleBack = () => {
    const prevIndex = currentIndex - 1;
    if (prevIndex >= 0) {
      setStep(steps[prevIndex]);
    }
  };

  const handleComplete = () => {
    onComplete();
  };

  const toggleHabit = (habitId: string) => {
    if (selectedHabits.includes(habitId)) {
      setSelectedHabits(selectedHabits.filter(id => id !== habitId));
    } else {
      setSelectedHabits([...selectedHabits, habitId]);
    }
  };

  const toggleCost = (costId: string) => {
    if (selectedCosts.includes(costId)) {
      setSelectedCosts(selectedCosts.filter(id => id !== costId));
    } else {
      setSelectedCosts([...selectedCosts, costId]);
    }
  };

  const handleConnectPlatform = (platform: 'telegram' | 'whatsapp') => {
    setConnectingPlatform(platform);
  };

  const handleConfirmConnection = () => {
    if (!connectingPlatform) return;
    setIsConnecting(true);
    setTimeout(() => {
      setConnectedPlatforms(prev => ({ ...prev, [connectingPlatform]: true }));
      setIsConnecting(false);
      setConnectingPlatform(null);
      setPhoneNumber('');
    }, 1500);
  };

  if (!isOpen) return null;

  const renderStep = () => {
    switch (step) {
      case 'reality':
        return (
          <motion.div
            key="reality"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="text-center space-y-4"
          >
            <div className="flex justify-center">
              <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center">
                <Skull size={28} className="text-white" />
              </div>
            </div>
            
            <div>
              <h2 className="text-xl font-bold text-black mb-2">Let&apos;s Be Honest.</h2>
              <p className="text-sm text-neutral-600 leading-relaxed">
                You&apos;re here because something has control over you.
              </p>
            </div>

            <div className="bg-neutral-900 text-white p-4 rounded-2xl text-left space-y-2">
              <p className="text-sm leading-relaxed">
                I&apos;m not here to be your friend.
              </p>
              <p className="text-sm leading-relaxed">
                I&apos;m here to help you break the habit that&apos;s been breaking you.
              </p>
              <p className="text-sm font-medium text-emerald-400">
                No sweet talk. No lies. Just real help.
              </p>
            </div>

            <div className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-left">
              <AlertTriangle size={14} className="text-amber-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-amber-800">
                If you want someone to tell you &quot;it&apos;s okay&quot; when you fail, this isn&apos;t for you.
              </p>
            </div>
          </motion.div>
        );

      case 'habit':
        return (
          <motion.div
            key="habit"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            <div className="text-center">
              <div className="w-10 h-10 bg-red-100 text-red-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Target size={20} />
              </div>
              <h2 className="text-lg font-bold text-black mb-1">What&apos;s Your Problem?</h2>
              <p className="text-xs text-neutral-600">Pick all habits you want to beat. You can choose more than one.</p>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {HABITS.map((habit) => {
                const isSelected = selectedHabits.includes(habit.id);
                return (
                  <motion.button
                    key={habit.id}
                    onClick={() => toggleHabit(habit.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`p-2 rounded-xl text-center border-2 transition-all relative ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <span className="text-lg">{habit.emoji}</span>
                    <p className="text-xs font-medium text-black mt-1">{habit.label}</p>
                    {isSelected && (
                      <div className="absolute top-1 right-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {selectedHabits.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <label className="block text-xs font-medium text-neutral-500">
                  When do you usually slip? (optional)
                </label>
                <textarea
                  value={habitDetails}
                  onChange={(e) => setHabitDetails(e.target.value)}
                  placeholder="e.g., At night, when stressed, when bored..."
                  className="w-full p-3 bg-white border border-neutral-200 rounded-xl text-black text-sm focus:outline-none focus:border-emerald-500 resize-none"
                  rows={2}
                />
              </motion.div>
            )}

            {selectedHabits.length > 0 && (
              <div className="text-center">
                <p className="text-xs text-emerald-600 font-medium">
                  {selectedHabits.length} habit{selectedHabits.length > 1 ? 's' : ''} selected
                </p>
              </div>
            )}
          </motion.div>
        );

      case 'cost':
        return (
          <motion.div
            key="cost"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            <div className="text-center">
              <div className="w-10 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center mx-auto mb-3">
                <Skull size={20} />
              </div>
              <h2 className="text-lg font-bold text-black mb-1">What Has It Cost You?</h2>
              <p className="text-xs text-neutral-600">Be real. What did this addiction take from you?</p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {COST_OPTIONS.map((cost) => {
                const isSelected = selectedCosts.includes(cost.id);
                return (
                  <motion.button
                    key={cost.id}
                    onClick={() => toggleCost(cost.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`p-3 rounded-xl text-left border-2 transition-all ${
                      isSelected
                        ? 'border-red-500 bg-red-50'
                        : 'border-neutral-200 hover:border-neutral-300'
                    }`}
                  >
                    <p className="text-xs font-bold text-black">{cost.label}</p>
                    <p className="text-[10px] text-neutral-500">{cost.desc}</p>
                  </motion.button>
                );
              })}
            </div>

            {selectedCosts.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2"
              >
                <label className="block text-xs font-medium text-neutral-500">
                  Anything else? (optional)
                </label>
                <textarea
                  value={costDetails}
                  onChange={(e) => setCostDetails(e.target.value)}
                  placeholder="What else have you lost?"
                  className="w-full p-3 bg-white border border-neutral-200 rounded-xl text-black text-sm focus:outline-none focus:border-emerald-500 resize-none"
                  rows={2}
                />
              </motion.div>
            )}

            <div className="bg-neutral-900 text-white p-3 rounded-2xl">
              <p className="text-sm font-medium text-center">
                {selectedCosts.length === 0 
                  ? "Think about it. What did you lose?"
                  : `You've lost ${selectedCosts.map(id => COST_OPTIONS.find(c => c.id === id)?.label.toLowerCase()).join(', ')}. Time to take it back.`
                }
              </p>
            </div>
          </motion.div>
        );

      case 'rules':
        return (
          <motion.div
            key="rules"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            <div className="text-center">
              <div className="w-10 h-10 bg-neutral-900 text-white rounded-xl flex items-center justify-center mx-auto mb-3">
                <Zap size={20} />
              </div>
              <h2 className="text-lg font-bold text-black mb-1">How This Works</h2>
              <p className="text-xs text-neutral-600">Simple rules. No tricks.</p>
            </div>

            <div className="space-y-2">
              {[
                { title: 'Check in daily', desc: 'Tell me if you stayed clean or slipped.' },
                { title: 'I keep you honest', desc: 'When you slip, I tell you what you lost.' },
                { title: 'I learn your weak spots', desc: 'I notice patterns and warn you.' },
                { title: 'No fake motivation', desc: 'Just real talk and real numbers.' },
              ].map((rule, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-2 p-2.5 bg-neutral-50 rounded-xl"
                >
                  <div className="w-5 h-5 bg-neutral-900 text-white text-[10px] font-bold rounded-lg flex items-center justify-center flex-shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-black">{rule.title}</p>
                    <p className="text-[10px] text-neutral-500">{rule.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <label className="flex items-start gap-2 p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
                className="mt-0.5 w-4 h-4"
              />
              <span className="text-xs text-emerald-800 font-medium">
                I understand. I&apos;m ready to change.
              </span>
            </label>
          </motion.div>
        );

      case 'streak':
        return (
          <motion.div
            key="streak"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-4"
          >
            <div className="text-center">
              <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center mx-auto mb-3">
                <TrendingDown size={20} />
              </div>
              <h2 className="text-lg font-bold text-black mb-1">Your Starting Point</h2>
              <p className="text-xs text-neutral-600">Be honest. Lying only hurts you.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-neutral-500 mb-1.5">
                  How many days have you been clean?
                </label>
                <input
                  type="number"
                  value={currentDays}
                  onChange={(e) => setCurrentDays(e.target.value)}
                  placeholder="0"
                  className="w-full p-2.5 bg-white border border-neutral-200 rounded-xl text-black text-xl font-bold text-center focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-neutral-500 mb-1.5">
                  What&apos;s your best ever? (days clean)
                </label>
                <input
                  type="number"
                  value={bestDays}
                  onChange={(e) => setBestDays(e.target.value)}
                  placeholder="0"
                  className="w-full p-2.5 bg-white border border-neutral-200 rounded-xl text-black text-xl font-bold text-center focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="bg-neutral-900 text-white p-3 rounded-2xl">
              <p className="text-sm font-medium text-center">
                {currentDays === '0' || currentDays === '' 
                  ? "Starting fresh. Let's build something real."
                  : `${currentDays} days. Tomorrow we make it ${parseInt(currentDays) + 1}.`
                }
              </p>
            </div>
          </motion.div>
        );

      case 'ready':
        return (
          <motion.div
            key="ready"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center space-y-4"
          >
            <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center mx-auto">
              <QuiteeLogo size={36} />
            </div>
            
            <div>
              <h2 className="text-xl font-bold text-black mb-1">Let&apos;s Break This.</h2>
              <p className="text-sm text-neutral-600">I&apos;ll be watching. Don&apos;t let yourself down.</p>
            </div>

            <div className="bg-neutral-900 text-white p-4 rounded-2xl text-left space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <Target size={14} />
                </div>
                <div>
                  <p className="text-[10px] text-neutral-400">Your Habits</p>
                  <p className="text-xs font-medium">
                    {selectedHabits.map(id => HABITS.find(h => h.id === id)?.label).join(', ') || 'Not selected'}
                  </p>
                </div>
              </div>
              
              <div className="h-px bg-neutral-700"></div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[10px] text-neutral-400">Days Clean Now</p>
                  <p className="text-base font-bold text-emerald-400">{currentDays || '0'} days</p>
                </div>
                <div>
                  <p className="text-[10px] text-neutral-400">Best Ever</p>
                  <p className="text-base font-bold">{bestDays || '0'} days</p>
                </div>
              </div>
            </div>

            {/* Channel Connection with actual flow */}
            <div className="bg-neutral-50 border border-neutral-200 p-3 rounded-xl text-left space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-black">Connect for check-ins:</p>
                <span className="text-[10px] text-emerald-600 font-medium">87% better results</span>
              </div>
              <p className="text-[10px] text-neutral-600">
                Get daily check-ins on Telegram or WhatsApp so I can keep you on track.
              </p>
              
              <div className="space-y-2">
                {/* Telegram */}
                <div className="flex items-center justify-between p-2.5 bg-white border border-neutral-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-[#0088cc]/10 rounded-lg flex items-center justify-center">
                      <Send size={14} className="text-[#0088cc]" />
                    </div>
                    <span className="text-xs font-medium">Telegram</span>
                  </div>
                  {connectedPlatforms.telegram ? (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
                      <CheckCircle2 size={12} /> Connected
                    </span>
                  ) : (
                    <button 
                      onClick={() => handleConnectPlatform('telegram')}
                      className="px-3 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded-lg hover:bg-emerald-600 transition-colors"
                    >
                      Connect
                    </button>
                  )}
                </div>
                
                {/* WhatsApp */}
                <div className="flex items-center justify-between p-2.5 bg-white border border-neutral-200 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center">
                      <MessageCircle size={14} className="text-green-600" />
                    </div>
                    <span className="text-xs font-medium">WhatsApp</span>
                  </div>
                  {connectedPlatforms.whatsapp ? (
                    <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
                      <CheckCircle2 size={12} /> Connected
                    </span>
                  ) : (
                    <button 
                      onClick={() => handleConnectPlatform('whatsapp')}
                      className="px-3 py-1 bg-emerald-500 text-white text-[10px] font-bold rounded-lg hover:bg-emerald-600 transition-colors"
                    >
                      Connect
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 p-2.5 bg-red-50 border border-red-200 rounded-xl">
              <AlertTriangle size={14} className="text-red-600 flex-shrink-0" />
              <p className="text-[10px] text-red-800 text-left">
                If you don&apos;t check in, I count it as a slip. Stay on track.
              </p>
            </div>

            <motion.button
              onClick={handleComplete}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl flex items-center justify-center gap-2"
            >
              I&apos;m Ready
              <ArrowRight size={18} />
            </motion.button>
          </motion.div>
        );
    }
  };

  const canContinue = () => {
    if (step === 'habit' && selectedHabits.length === 0) return false;
    if (step === 'cost' && selectedCosts.length === 0) return false;
    if (step === 'rules' && !acknowledged) return false;
    return true;
  };

  return (
    <>
      {/* Connection Modal */}
      <AnimatePresence>
        {connectingPlatform && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden border border-neutral-200"
            >
              {/* Header */}
              <div className="px-4 py-3 border-b border-neutral-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${connectingPlatform === 'telegram' ? 'bg-[#0088cc]/10' : 'bg-green-100'}`}>
                    {connectingPlatform === 'telegram' ? (
                      <Send size={16} className="text-[#0088cc]" />
                    ) : (
                      <MessageCircle size={16} className="text-green-600" />
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-black">Connect {connectingPlatform === 'telegram' ? 'Telegram' : 'WhatsApp'}</h3>
                </div>
                <button 
                  onClick={() => { setConnectingPlatform(null); setPhoneNumber(''); }}
                  className="p-1.5 text-neutral-400 hover:text-black rounded-lg hover:bg-neutral-100"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                <div className="bg-neutral-50 p-3 rounded-xl space-y-2">
                  <p className="text-xs font-medium text-black">How to connect:</p>
                  {connectingPlatform === 'telegram' ? (
                    <ol className="text-[11px] text-neutral-600 space-y-1 list-decimal list-inside">
                      <li>Open Telegram and search <span className="font-medium">@QuiteeBot</span></li>
                      <li>Click Start to begin</li>
                      <li>Enter your phone number below to link</li>
                    </ol>
                  ) : (
                    <ol className="text-[11px] text-neutral-600 space-y-1 list-decimal list-inside">
                      <li>Save this number: <span className="font-medium">+1 (555) 123-4567</span></li>
                      <li>Send "START" to begin</li>
                      <li>Enter your phone number below to link</li>
                    </ol>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-neutral-500">Your phone number</label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+1 234 567 8900"
                    className="w-full p-2.5 bg-white border border-neutral-200 rounded-xl text-sm text-black focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => { setConnectingPlatform(null); setPhoneNumber(''); }}
                    className="flex-1 py-2.5 bg-neutral-100 text-black text-xs font-medium rounded-xl"
                  >
                    Cancel
                  </button>
                  <motion.button
                    onClick={handleConfirmConnection}
                    disabled={!phoneNumber || isConnecting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 py-2.5 bg-emerald-500 text-white text-xs font-bold rounded-xl disabled:opacity-50 flex items-center justify-center gap-1"
                  >
                    {isConnecting ? (
                      <>
                        <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Connecting...
                      </>
                    ) : (
                      <>
                        <Check size={12} />
                        Connect
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Onboarding Modal */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden border border-neutral-200"
        >
          {/* Header with progress */}
          {step !== 'ready' && (
            <div className="px-4 pt-4 pb-2 flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {steps.slice(0, -1).map((s, i) => (
                    <div
                      key={s}
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${
                        i <= currentIndex ? 'bg-emerald-500' : 'bg-neutral-200'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <QuiteeLogo size={16} />
                  <span className="text-xs font-bold text-neutral-900">Quitee</span>
                </div>
              </div>
            </div>
          )}

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-4">
            <AnimatePresence mode="wait">
              {renderStep()}
            </AnimatePresence>
          </div>

          {/* Fixed Footer with Navigation */}
          {step !== 'reality' && step !== 'ready' && (
            <div className="px-4 pb-4 pt-2 flex-shrink-0 border-t border-neutral-100 bg-white">
              <div className="flex gap-2">
                <motion.button
                  onClick={handleBack}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-2.5 bg-neutral-100 text-black text-sm font-medium rounded-xl flex items-center justify-center gap-1"
                >
                  <ArrowLeft size={14} />
                  Back
                </motion.button>
                <motion.button
                  onClick={handleNext}
                  disabled={!canContinue()}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 py-2.5 bg-emerald-500 text-white text-sm font-medium rounded-xl flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue
                  <ArrowRight size={14} />
                </motion.button>
              </div>
            </div>
          )}

          {step === 'reality' && (
            <div className="px-4 pb-4 pt-2 flex-shrink-0 border-t border-neutral-100 bg-white">
              <motion.button
                onClick={handleNext}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-2.5 bg-neutral-900 text-white text-sm font-medium rounded-xl flex items-center justify-center gap-1"
              >
                I&apos;m Ready to Be Honest
                <ArrowRight size={14} />
              </motion.button>
            </div>
          )}
        </motion.div>
      </motion.div>
    </>
  );
};

export default OnboardingModal;
