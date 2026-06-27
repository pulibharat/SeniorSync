import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ScoreRing } from '../components/ui/ScoreRing';
import { mockHealthScores, mockDailyRoutine, mockAIRecommendations, mockMedications } from '../data/mockData';
import { CheckCircle2, Circle, Activity, BrainCircuit, AlertTriangle, Pill, HeartPulse, Stethoscope, Droplet } from 'lucide-react';
import { motion } from 'framer-motion';

export function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [medications, setMedications] = useState(mockMedications);
  const [routine, setRoutine] = useState(mockDailyRoutine);

  const toggleMedication = (id) => {
    setMedications(prev => prev.map(m => m.id === id ? { ...m, taken: !m.taken } : m));
  };

  const toggleRoutine = (id) => {
    setRoutine(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="pb-32 pt-12 px-6 max-w-5xl mx-auto space-y-8"
    >
      
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-4xl font-light tracking-tight text-white mb-2">
            {getGreeting()}, <span className="font-semibold">{user?.name || 'Veeru'}</span>
          </h1>
          <p className="text-text-secondary flex items-center gap-2 text-lg">
            <span className="w-2.5 h-2.5 rounded-full bg-accent-blue animate-pulse"></span>
            Health Status: <span className="text-accent-blue font-medium">Stable</span>
          </p>
        </div>
        
        <div className="flex items-center gap-4 bg-card px-8 py-4 rounded-full border border-white/5">
          <div className="text-right">
            <p className="text-sm text-text-secondary uppercase tracking-wider font-semibold">Health Score</p>
            <p className="text-3xl font-bold text-white leading-none">{mockHealthScores.overallHealthScore}<span className="text-lg text-text-secondary font-normal">/100</span></p>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-accent-blue flex items-center justify-center bg-accent-blue/10">
            <Activity size={24} className="text-accent-blue" />
          </div>
        </div>
      </header>

      {/* Safety Alert for Older Adults */}
      <motion.div variants={itemVariants}>
        <Card className="bg-red-500/10 border-red-500/30 flex items-start gap-4 p-5 shadow-[0_0_30px_rgba(239,68,68,0.15)]">
        <div className="mt-1">
          <AlertTriangle className="text-red-400" size={28} />
        </div>
        <div>
          <h3 className="text-red-400 font-medium text-lg mb-1">Safety Alert: Knee Protection</h3>
          <p className="text-text-primary leading-relaxed text-lg">
            Due to your reported knee pain, avoid high-impact activities or deep squats today. Stick to light walking and gentle stretching.
          </p>
        </div>
      </Card>
      </motion.div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} className="cursor-pointer">
          <Card className="flex flex-col items-center justify-center py-8 hover:bg-white/[0.05] transition-colors border-white/20">
            <ScoreRing score={mockHealthScores.sleepScore} size={110} color="#818CF8" label="Sleep" />
          </Card>
        </motion.div>
        <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} className="cursor-pointer">
          <Card className="flex flex-col items-center justify-center py-8 hover:bg-white/[0.05] transition-colors border-white/20">
            <ScoreRing score={mockHealthScores.hydrationScore} size={110} color="#38BDF8" label="Hydration" />
          </Card>
        </motion.div>
        <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} className="cursor-pointer">
          <Card className="flex flex-col items-center justify-center py-8 hover:bg-white/[0.05] transition-colors border-white/20">
            <ScoreRing score={mockHealthScores.fitnessScore} size={110} color="#FF7A00" label="Fitness" />
          </Card>
        </motion.div>
        <motion.div variants={itemVariants} whileHover={{ scale: 1.05 }} className="cursor-pointer">
          <Card className="flex flex-col items-center justify-center py-8 hover:bg-white/[0.05] transition-colors border-white/20">
            <ScoreRing score={mockHealthScores.stressScore} size={110} color="#F43F5E" label="Stress" />
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Daily Tasks (Routine + Meds) */}
        <div className="md:col-span-2 space-y-8">
          
          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-medium text-white flex items-center gap-2">
                <Pill size={24} className="text-pink-400" />
                Medications
              </h2>
            </div>
            <Card className="p-0 overflow-hidden divide-y divide-white/5 border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
              {medications.map((med) => (
                <div 
                  key={med.id} 
                  onClick={() => toggleMedication(med.id)}
                  className={`p-5 flex items-center gap-5 transition-all hover:bg-white/10 cursor-pointer ${med.taken ? 'opacity-50 bg-black/20' : 'bg-pink-400/10'}`}
                >
                  <button className="text-text-secondary hover:text-white transition-colors focus:outline-none">
                    {med.taken ? <CheckCircle2 size={32} className="text-pink-400" /> : <Circle size={32} />}
                  </button>
                  <div className="flex-1">
                    <p className={`text-xl font-medium ${med.taken ? 'text-text-secondary line-through' : 'text-white'}`}>
                      {med.name}
                    </p>
                    <p className="text-lg text-text-secondary font-medium">{med.time} • {med.instructions}</p>
                  </div>
                </div>
              ))}
            </Card>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-medium text-white flex items-center gap-2">
                <CheckCircle2 size={24} className="text-accent-orange" />
                Today's Routine
              </h2>
            </div>
            
            <Card className="p-0 overflow-hidden divide-y divide-white/5 border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.4)]">
              {routine.map((item, idx) => (
                <motion.div 
                  key={item.id}
                  onClick={() => toggleRoutine(item.id)}
                  whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                  className={`p-5 flex items-center gap-5 transition-all cursor-pointer ${item.completed ? 'opacity-50 bg-black/20' : ''}`}
                >
                  <button className="text-text-secondary hover:text-white transition-colors focus:outline-none">
                    {item.completed ? <CheckCircle2 size={32} className="text-accent-blue" /> : <Circle size={32} />}
                  </button>
                  <div className="flex-1">
                    <p className={`text-xl font-medium ${item.completed ? 'text-text-secondary line-through' : 'text-white'}`}>
                      {item.activity}
                    </p>
                    <p className="text-lg text-text-secondary font-medium">{item.time}</p>
                  </div>
                </motion.div>
              ))}
            </Card>
          </motion.div>

        </div>

        {/* AI Recommendations */}
        <motion.div variants={itemVariants} className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-medium text-white flex items-center gap-2">
              <BrainCircuit size={24} className="text-accent-blue" />
              AI Insights
            </h2>
          </div>
          
          <div className="space-y-4">
            {mockAIRecommendations.map((rec) => (
              <motion.div key={rec.id} whileHover={{ scale: 1.02 }}>
                <Card className="relative overflow-hidden group border-white/20 shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-all p-5 hover:shadow-[0_8px_40px_rgba(56,189,248,0.2)]">
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-accent-blue to-accent-orange"></div>
                  <div className="flex gap-4">
                    {rec.type === 'diabetes' && <Droplet size={24} className="text-accent-blue shrink-0 mt-1" />}
                    {rec.type === 'bp' && <HeartPulse size={24} className="text-red-400 shrink-0 mt-1" />}
                    {rec.type === 'joints' && <Stethoscope size={24} className="text-accent-orange shrink-0 mt-1" />}
                    <p className="text-lg leading-relaxed text-text-primary/90 font-medium">{rec.text}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
            
            <Button onClick={() => navigate('/ai-assistant')} variant="primary" className="w-full text-lg py-4 mt-4 shadow-[0_0_20px_rgba(56,189,248,0.4)]">
              Ask AI Assistant
            </Button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
