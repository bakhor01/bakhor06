/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, User, Star, Zap } from 'lucide-react';

// Types
interface Question {
  id: string;
  problem: string;
  answer: number;
  options: number[];
}

enum PlayerSide {
  LEFT = 'left',
  RIGHT = 'right',
}

// Helpers
const generateQuestion = (): Question => {
  const operators = ['+', '-', '*'];
  const operator = operators[Math.floor(Math.random() * operators.length)];
  let a, b, answer;

  if (operator === '+') {
    a = Math.floor(Math.random() * 20) + 1;
    b = Math.floor(Math.random() * 20) + 1;
    answer = a + b;
  } else if (operator === '-') {
    a = Math.floor(Math.random() * 20) + 10;
    b = Math.floor(Math.random() * a);
    answer = a - b;
  } else {
    // Multiplication
    a = Math.floor(Math.random() * 10) + 1;
    b = Math.floor(Math.random() * 10) + 1;
    answer = a * b;
  }

  const options = new Set<number>([answer]);
  while (options.size < 3) {
    const wrong = answer + (Math.floor(Math.random() * 11) - 5);
    if (wrong !== answer && wrong >= 0) {
      options.add(wrong);
    }
  }

  return {
    id: Math.random().toString(36).substr(2, 9),
    problem: `${a} ${operator === '*' ? '×' : operator} ${b}`,
    answer,
    options: Array.from(options).sort(() => Math.random() - 0.5),
  };
};

export default function App() {
  const [ropePosition, setRopePosition] = useState(0); // -100 to 100
  const [leftQuestion, setLeftQuestion] = useState<Question>(generateQuestion());
  const [rightQuestion, setRightQuestion] = useState<Question>(generateQuestion());
  const [winner, setWinner] = useState<PlayerSide | null>(null);
  const [gameState, setGameState] = useState<'playing' | 'winner'>('playing');

  const WIN_THRESHOLD = 100;
  const MOVE_STEP = 20;

  const handleAnswer = (side: PlayerSide, selectedAnswer: number) => {
    if (gameState !== 'playing') return;

    if (side === PlayerSide.LEFT) {
      if (selectedAnswer === leftQuestion.answer) {
        const nextPos = ropePosition - MOVE_STEP;
        if (nextPos <= -WIN_THRESHOLD) {
          setRopePosition(-WIN_THRESHOLD);
          setWinner(PlayerSide.LEFT);
          setGameState('winner');
        } else {
          setRopePosition(nextPos);
          setLeftQuestion(generateQuestion());
        }
      } else {
        // Penalty: Rope moves AWAY from the player who made a mistake
        setRopePosition(prev => Math.min(prev + MOVE_STEP / 2, WIN_THRESHOLD));
        setLeftQuestion(generateQuestion());
      }
    } else {
      if (selectedAnswer === rightQuestion.answer) {
        const nextPos = ropePosition + MOVE_STEP;
        if (nextPos >= WIN_THRESHOLD) {
          setRopePosition(WIN_THRESHOLD);
          setWinner(PlayerSide.RIGHT);
          setGameState('winner');
        } else {
          setRopePosition(nextPos);
          setRightQuestion(generateQuestion());
        }
      } else {
        // Penalty: Rope moves AWAY from the player who made a mistake
        setRopePosition(prev => Math.max(prev - MOVE_STEP / 2, -WIN_THRESHOLD));
        setRightQuestion(generateQuestion());
      }
    }
  };

  const resetGame = () => {
    setRopePosition(0);
    setLeftQuestion(generateQuestion());
    setRightQuestion(generateQuestion());
    setWinner(null);
    setGameState('playing');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden flex flex-col">
      {/* Header */}
      <header className="p-6 text-center bg-white border-b border-slate-200">
        <h1 className="text-3xl font-black tracking-tight text-indigo-600 flex items-center justify-center gap-2">
          <Zap className="fill-indigo-600" />
          ARQON TORTISH: MATEMATIKA
        </h1>
        <p className="text-slate-500 font-medium">To'g'ri javobni toping va arqonni torting!</p>
      </header>

      {/* Game Stage */}
      <main className="flex-1 relative flex flex-col items-center justify-center p-4">
        
        {/* The Field */}
        <div className="w-full max-w-4xl h-64 bg-emerald-100 rounded-3xl border-4 border-emerald-200 relative shadow-inner overflow-hidden">
          {/* Rope */}
          <motion.div 
            className="absolute top-1/2 left-0 w-[200%] h-4 bg-amber-700 shadow-lg flex items-center justify-center"
            style={{ x: "-25%" }}
            animate={{ x: `calc(-25% + ${ropePosition * 4}px)` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          >
            {/* Center Flag */}
            <div className="w-8 h-12 bg-red-500 rounded-b-lg shadow-md border-2 border-red-600"></div>
            
            {/* Rope markings */}
            <div className="absolute inset-0 flex justify-between px-20">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="w-1 h-full bg-amber-800/30"></div>
              ))}
            </div>
          </motion.div>

          {/* Kids / Players */}
          <div className="absolute inset-0 flex items-center justify-between px-8 md:px-16 pointer-events-none">
            {/* Left Player (Quvnoqlar - Girl in National Dress) */}
            <motion.div 
              className="flex flex-col items-center"
              animate={{ 
                x: ropePosition * 2,
                rotate: ropePosition > 0 ? -10 : (ropePosition < 0 ? -25 : -15),
                scale: 1.1
              }}
            >
              <div className="relative group">
                {/* Character Body - Girl */}
                <div className="w-24 h-24 bg-gradient-to-br from-purple-400 to-purple-600 rounded-3xl border-4 border-purple-700 shadow-xl relative overflow-hidden flex items-center justify-center">
                  {/* National Dress Pattern (Atlas/Adras style) */}
                  <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <div className="grid grid-cols-4 gap-1 transform rotate-45 scale-150">
                      {[...Array(16)].map((_, i) => (
                        <div key={i} className="w-full h-8 bg-pink-300"></div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Face */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="flex gap-4 mb-2">
                      <div className="w-2 h-2 bg-slate-900 rounded-full animate-pulse"></div>
                      <div className="w-2 h-2 bg-slate-900 rounded-full animate-pulse"></div>
                    </div>
                    <div className="w-6 h-2 border-b-2 border-slate-900 rounded-full"></div>
                  </div>
                </div>

                {/* Traditional Braids */}
                <div className="absolute top-8 -left-4 flex flex-col gap-1 z-0">
                  <div className="w-6 py-2 bg-amber-900 rounded-full border-2 border-amber-950"></div>
                  <div className="w-6 py-2 bg-amber-900 rounded-full border-2 border-amber-950 ml-1"></div>
                  <div className="w-6 py-2 bg-amber-900 rounded-full border-2 border-amber-950"></div>
                  <div className="w-4 h-4 bg-pink-500 rounded-full self-center border border-pink-600"></div>
                </div>
                <div className="absolute top-8 -right-4 flex flex-col gap-1 z-0">
                  <div className="w-6 py-2 bg-amber-900 rounded-full border-2 border-amber-950"></div>
                  <div className="w-6 py-2 bg-amber-900 rounded-full border-2 border-amber-950 -ml-1"></div>
                  <div className="w-6 py-2 bg-amber-900 rounded-full border-2 border-amber-950"></div>
                  <div className="w-4 h-4 bg-pink-500 rounded-full self-center border border-pink-600"></div>
                </div>

                {/* Girl's National Headpiece */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-6 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 rounded-t-full border-b-2 border-purple-700 shadow-md">
                  <div className="flex justify-around px-2 pt-1">
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                    <div className="w-1 h-1 bg-white rounded-full"></div>
                  </div>
                </div>
                
                {/* Badge */}
                <div className="absolute -top-3 -right-3 bg-yellow-400 w-8 h-8 rounded-full border-2 border-yellow-500 flex items-center justify-center font-bold text-xs text-yellow-900 z-20 shadow-lg">Q</div>
              </div>
              <span className="mt-4 font-black text-purple-700 bg-purple-100 px-4 py-1.5 rounded-2xl text-xs tracking-widest shadow-sm">QUVNOQLAR</span>
            </motion.div>

            {/* Right Player (Zukkolar - Boy in National Dress) */}
            <motion.div 
              className="flex flex-col items-center"
              animate={{ 
                x: ropePosition * 2,
                rotate: ropePosition < 0 ? 10 : (ropePosition > 0 ? 25 : 15),
                scale: 1.1
              }}
            >
              <div className="relative">
                {/* National Character Body - Boy */}
                <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-3xl border-4 border-emerald-700 shadow-xl relative overflow-hidden flex items-center justify-center">
                  {/* Traditional Vest Detail */}
                  <div className="absolute inset-0 flex">
                    <div className="w-1/2 h-full bg-slate-900/10 border-r border-slate-900/20"></div>
                  </div>
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 w-full h-full border-[12px] border-transparent border-t-slate-800/20 rounded-full"></div>

                  {/* Face - Focused/Smart */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="flex gap-4 mb-2 font-mono">
                      <div className="w-2.5 h-1.5 bg-slate-900 rounded-full"></div>
                      <div className="w-2.5 h-1.5 bg-slate-900 rounded-full"></div>
                    </div>
                    <div className="mt-1 w-6 h-0.5 bg-slate-900 rounded-full"></div>
                  </div>
                </div>

                {/* National Accessories: Detailed Doppi for Boy */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-8 bg-slate-950 rounded-t-xl border-b-4 border-slate-800 shadow-lg z-10 flex items-center justify-center gap-1.5">
                  <div className="w-2 h-2 bg-white/30 rounded-sm rotate-45 border border-white/10"></div>
                  <div className="w-1.5 h-1.5 bg-white/20 rounded-sm rotate-45 shadow-sm"></div>
                  <div className="w-2 h-2 bg-white/30 rounded-sm rotate-45 border border-white/10"></div>
                </div>
                
                {/* Badge */}
                <div className="absolute -top-3 -left-3 bg-yellow-400 w-8 h-8 rounded-full border-2 border-yellow-500 flex items-center justify-center font-bold text-xs text-yellow-900 z-20 shadow-lg">Z</div>
              </div>
              <span className="mt-4 font-black text-emerald-700 bg-emerald-100 px-4 py-1.5 rounded-2xl text-xs tracking-widest shadow-sm">ZUKKOLAR</span>
            </motion.div>
          </div>

          {/* Winner Overlay */}
          <AnimatePresence>
            {gameState === 'winner' && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 z-20 bg-white/40 backdrop-blur-sm flex items-center justify-center flex-col p-6 text-center"
              >
                <div className="bg-white rounded-3xl p-8 shadow-2xl flex flex-col items-center border-t-8 border-indigo-500">
                  <Trophy size={80} className="text-yellow-500 mb-4 drop-shadow-md" />
                  <h2 className="text-4xl font-black text-indigo-900 mb-2">
                    {winner === PlayerSide.LEFT ? "QUVNOQLAR G'OLIB!" : "ZUKKOLAR G'OLIB!"}
                  </h2>
                  <p className="text-indigo-600 font-medium text-lg mb-6">Barakalla! Siz matematikada kuchlisiz.</p>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-2xl font-bold transition-all hover:scale-105 active:scale-95 shadow-lg"
                    id="reset-button"
                  >
                    <RotateCcw size={20} />
                    YANA O'YNASH
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Question Area */}
        <div className="w-full max-w-6xl mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
          
          {/* Left Questions */}
          <div className="flex flex-col items-center">
            <div className="w-full bg-white rounded-3xl border-b-4 border-blue-500 shadow-xl p-6 flex flex-col items-center transition-all">
              <div className="text-xs uppercase font-black tracking-widest text-blue-500 mb-2">QUVNOQLAR SAVOLI</div>
              <AnimatePresence mode="wait">
                <motion.div 
                  key={leftQuestion.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 20, opacity: 0 }}
                  className="text-4xl md:text-5xl font-black my-4 text-slate-800"
                >
                  {leftQuestion.problem} = ?
                </motion.div>
              </AnimatePresence>
              
              <div className="grid grid-cols-3 gap-3 mt-4 w-full">
                {leftQuestion.options.map((opt, i) => (
                  <button
                    key={`${leftQuestion.id}-${i}`}
                    onClick={() => handleAnswer(PlayerSide.LEFT, opt)}
                    disabled={gameState === 'winner'}
                    className="py-6 px-4 bg-blue-50 hover:bg-blue-600 hover:text-white border-2 border-blue-200 rounded-2xl text-2xl font-bold transition-all active:scale-90 disabled:opacity-50 disabled:pointer-events-none"
                    id={`left-opt-${i}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Questions */}
          <div className="flex flex-col items-center">
            <div className="w-full bg-white rounded-3xl border-b-4 border-rose-500 shadow-xl p-6 flex flex-col items-center transition-all">
              <div className="text-xs uppercase font-black tracking-widest text-rose-500 mb-2">ZUKKOLAR SAVOLI</div>
              <AnimatePresence mode="wait">
                <motion.div 
                  key={rightQuestion.id}
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: -20, opacity: 0 }}
                  className="text-4xl md:text-5xl font-black my-4 text-slate-800"
                >
                  {rightQuestion.problem} = ?
                </motion.div>
              </AnimatePresence>
              
              <div className="grid grid-cols-3 gap-3 mt-4 w-full">
                {rightQuestion.options.map((opt, i) => (
                  <button
                    key={`${rightQuestion.id}-${i}`}
                    onClick={() => handleAnswer(PlayerSide.RIGHT, opt)}
                    disabled={gameState === 'winner'}
                    className="py-6 px-4 bg-rose-50 hover:bg-rose-600 hover:text-white border-2 border-rose-200 rounded-2xl text-2xl font-bold transition-all active:scale-90 disabled:opacity-50 disabled:pointer-events-none"
                    id={`right-opt-${i}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Instructions */}
      <footer className="p-8 bg-slate-100/50 flex flex-col items-center justify-center gap-6 text-sm">
        <div className="flex items-center justify-center gap-6">
          <div className="flex items-center gap-2 text-slate-600">
            <Star size={16} className="text-yellow-500 fill-yellow-500" />
            <span>Tezroq javob bering!</span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Zap size={16} className="text-indigo-500 fill-indigo-500" />
            <span>Matematikani o'rganing!</span>
          </div>
        </div>
        <div className="pt-4 border-t border-slate-200 w-full max-w-xs text-center">
          <p className="text-slate-400 font-medium tracking-wide uppercase text-[10px]">O'yin yaratuvchisi</p>
          <p className="text-slate-600 font-bold text-base">Qahramonova Bahor</p>
        </div>
      </footer>
    </div>
  );
}

