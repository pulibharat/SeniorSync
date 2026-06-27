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

  return (
    <div className="pb-32 pt-12 px-6 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
      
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
      <Card className="bg-red-500/10 border-red-500/20 flex items-start gap-4 p-5">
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

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="flex flex-col items-center justify-center py-8 hover:bg-white/[0.02] transition-colors">
          <ScoreRing score={mockHealthScores.sleepScore} size={110} color="#818CF8" label="Sleep" />
        </Card>
        <Card className="flex flex-col items-center justify-center py-8 hover:bg-white/[0.02] transition-colors">
          <ScoreRing score={mockHealthScores.hydrationScore} size={110} color="#38BDF8" label="Hydration" />
        </Card>
        <Card className="flex flex-col items-center justify-center py-8 hover:bg-white/[0.02] transition-colors">
          <ScoreRing score={mockHealthScores.fitnessScore} size={110} color="#FF7A00" label="Fitness" />
        </Card>
        <Card className="flex flex-col items-center justify-center py-8 hover:bg-white/[0.02] transition-colors">
          <ScoreRing score={mockHealthScores.stressScore} size={110} color="#F43F5E" label="Stress" />
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Daily Tasks (Routine + Meds) */}
        <div className="md:col-span-2 space-y-8">
          
          {/* Medications */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-medium text-white flex items-center gap-2">
                <Pill size={24} className="text-pink-400" />
                Medications
              </h2>
            </div>
            <Card className="p-0 overflow-hidden divide-y divide-white/5">
              {medications.map((med) => (
                <div 
                  key={med.id} 
                  onClick={() => toggleMedication(med.id)}
                  className={`p-5 flex items-center gap-5 transition-colors hover:bg-white/[0.02] cursor-pointer ${med.taken ? 'opacity-50' : 'bg-pink-400/5'}`}
                >
                  <button className="text-text-secondary hover:text-white transition-colors focus:outline-none">
                    {med.taken ? <CheckCircle2 size={32} className="text-pink-400" /> : <Circle size={32} />}
                  </button>
                  <div className="flex-1">
                    <p className={`text-xl font-medium ${med.taken ? 'text-text-secondary line-through' : 'text-white'}`}>
                      {med.name}
                    </p>
                    <p className="text-lg text-text-secondary">{med.time} • {med.instructions}</p>
                  </div>
                </div>
              ))}
            </Card>
          </div>

          {/* Today's Routine */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-medium text-white flex items-center gap-2">
                <CheckCircle2 size={24} className="text-accent-orange" />
                Today's Routine
              </h2>
            </div>
            
            <Card className="p-0 overflow-hidden divide-y divide-white/5">
              {routine.map((item, idx) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => toggleRoutine(item.id)}
                  className={`p-5 flex items-center gap-5 transition-colors hover:bg-white/[0.02] cursor-pointer ${item.completed ? 'opacity-50' : ''}`}
                >
                  <button className="text-text-secondary hover:text-white transition-colors focus:outline-none">
                    {item.completed ? <CheckCircle2 size={32} className="text-accent-blue" /> : <Circle size={32} />}
                  </button>
                  <div className="flex-1">
                    <p className={`text-xl font-medium ${item.completed ? 'text-text-secondary line-through' : 'text-white'}`}>
                      {item.activity}
                    </p>
                    <p className="text-lg text-text-secondary">{item.time}</p>
                  </div>
                </motion.div>
              ))}
            </Card>
          </div>

        </div>

        {/* AI Recommendations */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-medium text-white flex items-center gap-2">
              <BrainCircuit size={24} className="text-accent-blue" />
              AI Insights
            </h2>
          </div>
          
          <div className="space-y-4">
            {mockAIRecommendations.map((rec) => (
              <Card key={rec.id} className="relative overflow-hidden group hover:border-white/20 transition-colors p-5">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-accent-blue to-accent-orange"></div>
                <div className="flex gap-4">
                  {rec.type === 'diabetes' && <Droplet size={24} className="text-accent-blue shrink-0 mt-1" />}
                  {rec.type === 'bp' && <HeartPulse size={24} className="text-red-400 shrink-0 mt-1" />}
                  {rec.type === 'joints' && <Stethoscope size={24} className="text-accent-orange shrink-0 mt-1" />}
                  <p className="text-lg leading-relaxed text-text-primary/90">{rec.text}</p>
                </div>
              </Card>
            ))}
            
            <Button onClick={() => navigate('/ai-assistant')} variant="secondary" className="w-full text-lg py-4 mt-4">
              Ask AI Assistant
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
