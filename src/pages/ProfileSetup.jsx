import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, ChevronLeft, Activity } from 'lucide-react';

export function ProfileSetup() {
  const { completeSetup } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    healthConditions: [],
    otherCondition: '',
    activityLevel: '',
    occupation: '',
    sleep: '',
    wakeupTime: '',
    bedTime: '',
    stressLevel: '',
    waterIntake: '',
    smoking: '',
    alcohol: '',
    goals: [],
    exerciseTime: '',
    foodPreference: '',
    languages: []
  });

  const updateForm = (key, value) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const toggleArrayItem = (key, item) => {
    setFormData(prev => {
      const current = prev[key];
      if (item === 'None' && key === 'healthConditions') {
        return { ...prev, [key]: ['None'] };
      }
      
      const withoutNone = current.filter(i => i !== 'None');
      const exists = withoutNone.includes(item);
      
      if (exists) {
        return { ...prev, [key]: withoutNone.filter(i => i !== item) };
      } else {
        return { ...prev, [key]: [...withoutNone, item] };
      }
    });
  };

  const handleComplete = () => {
    completeSetup(formData);
    navigate('/');
  };

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 100 : -100,
      opacity: 0
    })
  };

  const [direction, setDirection] = useState(1);

  const nextStep = () => {
    setDirection(1);
    setStep(s => s + 1);
  };

  const prevStep = () => {
    setDirection(-1);
    setStep(s => s - 1);
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-light text-white mb-2">Personal Information</h2>
        <p className="text-text-secondary">Let's start with the basics.</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1">Full Name</label>
          <input type="text" value={formData.name} onChange={e => updateForm('name', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all placeholder:text-text-secondary/50" placeholder="e.g., John Doe" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Age</label>
            <input type="number" value={formData.age} onChange={e => updateForm('age', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all placeholder:text-text-secondary/50" placeholder="Years" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Gender</label>
            <select value={formData.gender} onChange={e => updateForm('gender', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all">
              <option value="" disabled className="bg-card">Select...</option>
              <option value="Male" className="bg-card">Male</option>
              <option value="Female" className="bg-card">Female</option>
              <option value="Other" className="bg-card">Other</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Height (cm)</label>
            <input type="number" value={formData.height} onChange={e => updateForm('height', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all placeholder:text-text-secondary/50" placeholder="e.g., 170" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Weight (kg)</label>
            <input type="number" value={formData.weight} onChange={e => updateForm('weight', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all placeholder:text-text-secondary/50" placeholder="e.g., 70" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => {
    const conditions = ["Diabetes (Sugar)", "High Blood Pressure (BP)", "Low Blood Pressure", "Heart Disease", "Arthritis / Joint Pain", "Knee Pain", "Back Pain", "Asthma / Breathing Problems", "Thyroid", "High Cholesterol", "Obesity", "None"];
    
    return (
      <div className="space-y-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-light text-white mb-2">Health Profile</h2>
          <p className="text-text-secondary">Do you have any of these health conditions?</p>
        </div>
        
        <div className="grid grid-cols-2 gap-3 pr-2">
          {conditions.map(c => {
            const isSelected = formData.healthConditions.includes(c);
            return (
              <button
                key={c}
                onClick={() => toggleArrayItem('healthConditions', c)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected ? 'bg-accent-blue/20 border-accent-blue text-white' : 'bg-white/5 border-white/10 text-text-secondary hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded border flex items-center justify-center ${isSelected ? 'bg-accent-blue border-accent-blue' : 'border-white/30'}`}>
                    {isSelected && <CheckCircle2 size={12} className="text-black" />}
                  </div>
                  <span className="text-sm font-medium truncate">{c}</span>
                </div>
              </button>
            )
          })}
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1">Other Medical Condition (Optional)</label>
          <input type="text" value={formData.otherCondition} onChange={e => updateForm('otherCondition', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all" placeholder="Specify..." />
        </div>
      </div>
    );
  };

  const renderStep3 = () => {
    // Generate times in 30-min intervals for the dropdown
    const timeOptions = [];
    for (let i = 0; i < 24; i++) {
      for (let j = 0; j < 2; j++) {
        const hour = i === 0 ? 12 : i > 12 ? i - 12 : i;
        const min = j === 0 ? '00' : '30';
        const ampm = i < 12 ? 'AM' : 'PM';
        timeOptions.push(`${hour}:${min} ${ampm}`);
      }
    }

    return (
      <div className="space-y-6 pr-2 pb-4">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-light text-white mb-2">Lifestyle</h2>
          <p className="text-text-secondary">Tell us about your daily habits.</p>
        </div>

        <div className="space-y-5">
          {/* Daily Activity Level */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Daily Activity Level</label>
            <div className="grid grid-cols-2 gap-2">
              {['Mostly Sitting', 'Lightly Active', 'Moderately Active', 'Very Active'].map(o => (
                <button key={o} onClick={() => updateForm('activityLevel', o)} className={`p-2 rounded-lg border text-sm transition-all ${formData.activityLevel === o ? 'bg-accent-blue/20 border-accent-blue text-white' : 'bg-white/5 border-white/10 text-text-secondary hover:bg-white/10'}`}>
                  {o}
                </button>
              ))}
            </div>
          </div>

          {/* Occupation */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Occupation</label>
            <select value={formData.occupation} onChange={e => updateForm('occupation', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all">
              <option value="" disabled className="bg-card">Select...</option>
              {['Retired', 'Farmer', 'Office Work', 'Homemaker', 'Business', 'Student', 'Other'].map(o => <option key={o} value={o} className="bg-card">{o}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-white mb-2">Wake-up Time</label>
              <select value={formData.wakeupTime} onChange={e => updateForm('wakeupTime', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all">
                <option value="" disabled className="bg-card">Select...</option>
                {timeOptions.map(t => <option key={t} value={t} className="bg-card">{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-white mb-2">Target Bedtime</label>
              <select value={formData.bedTime} onChange={e => updateForm('bedTime', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all">
                <option value="" disabled className="bg-card">Select...</option>
                {timeOptions.map(t => <option key={t} value={t} className="bg-card">{t}</option>)}
              </select>
            </div>
          </div>

          {/* Stress Level */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Stress Level</label>
            <div className="flex gap-2">
              {[
                { label: 'Low', icon: '😊' },
                { label: 'Medium', icon: '😐' },
                { label: 'High', icon: '😟' }
              ].map(o => (
                <button key={o.label} onClick={() => updateForm('stressLevel', o.label)} className={`flex-1 p-3 rounded-xl border text-center transition-all ${formData.stressLevel === o.label ? 'bg-accent-orange/20 border-accent-orange text-white' : 'bg-white/5 border-white/10 text-text-secondary hover:bg-white/10'}`}>
                  <div className="text-2xl mb-1">{o.icon}</div>
                  <div className="text-xs font-medium">{o.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Water Intake */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">Water Intake</label>
            <div className="flex gap-2">
              {['Less than 1 L', '1–2 L', 'More than 2 L'].map(o => (
                <button key={o} onClick={() => updateForm('waterIntake', o)} className={`flex-1 py-2 px-1 rounded-lg border text-xs text-center transition-all ${formData.waterIntake === o ? 'bg-accent-blue/20 border-accent-blue text-white' : 'bg-white/5 border-white/10 text-text-secondary hover:bg-white/10'}`}>
                  {o}
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-white mb-2">Smoking</label>
                <select value={formData.smoking} onChange={e => updateForm('smoking', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-accent-blue/50 transition-all">
                  <option value="" disabled className="bg-card">Select...</option>
                  {['Never', 'Occasionally', 'Regularly'].map(o => <option key={o} value={o} className="bg-card">{o}</option>)}
                </select>
             </div>
             <div>
                <label className="block text-sm font-medium text-white mb-2">Alcohol</label>
                <select value={formData.alcohol} onChange={e => updateForm('alcohol', e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-accent-blue/50 transition-all">
                  <option value="" disabled className="bg-card">Select...</option>
                  {['Never', 'Occasionally', 'Frequently'].map(o => <option key={o} value={o} className="bg-card">{o}</option>)}
                </select>
             </div>
          </div>
        </div>
      </div>
    );
  };

  const renderStep4 = () => {
    const goals = ["Weight Loss", "Weight Gain", "Better Sleep", "Diabetes Management", "BP Management", "Joint Pain Relief", "Heart Health", "Flexibility", "Mental Wellness", "Stress Reduction", "Healthy Eating", "Daily Walking", "Yoga", "Meditation"];
    return (
      <div className="space-y-6 pr-2 pb-4">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-light text-white mb-2">Goals & Preferences</h2>
          <p className="text-text-secondary">What do you want to achieve?</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-3">Goals & Interests (Multi-select)</label>
          <div className="flex flex-wrap gap-2">
            {goals.map(g => {
              const isSelected = formData.goals.includes(g);
              return (
                <button
                  key={g}
                  onClick={() => toggleArrayItem('goals', g)}
                  className={`px-3 py-1.5 rounded-full border text-sm transition-all ${
                    isSelected ? 'bg-accent-blue border-accent-blue text-black font-medium' : 'bg-white/5 border-white/10 text-text-secondary hover:bg-white/10'
                  }`}
                >
                  {g}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-white mb-2">Food Preference</label>
          <div className="grid grid-cols-2 gap-2">
            {['Vegetarian', 'Non-Vegetarian', 'Vegan', 'No Preference'].map(o => (
              <button key={o} onClick={() => updateForm('foodPreference', o)} className={`p-2 rounded-lg border text-sm transition-all ${formData.foodPreference === o ? 'bg-accent-orange/20 border-accent-orange text-white' : 'bg-white/5 border-white/10 text-text-secondary hover:bg-white/10'}`}>
                {o}
              </button>
            ))}
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-white mb-2">App Languages (Multi-select)</label>
          <div className="flex gap-2">
            {['English', 'Telugu', 'Hindi'].map(o => {
               const isSelected = formData.languages.includes(o);
               return (
                <button key={o} onClick={() => toggleArrayItem('languages', o)} className={`flex-1 p-2 rounded-lg border text-sm transition-all ${isSelected ? 'bg-white/20 border-white/50 text-white' : 'bg-white/5 border-white/10 text-text-secondary hover:bg-white/10'}`}>
                  {o}
                </button>
               )
            })}
          </div>
        </div>
      </div>
    );
  };

  const steps = [renderStep1, renderStep2, renderStep3, renderStep4];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-background relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-blue/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-orange/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="w-full max-w-lg relative z-10">
        
        {/* Progress Bar */}
        <div className="flex gap-2 mb-8 justify-center">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === step ? 'w-12 bg-white' : i < step ? 'w-6 bg-accent-blue' : 'w-6 bg-white/20'}`} />
          ))}
        </div>

        <Card className="bg-card/60 backdrop-blur-2xl border-white/10 p-6 md:p-8 shadow-2xl relative overflow-hidden h-[600px] flex flex-col">
          
          <div className="flex-1 relative">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="absolute inset-0 overflow-y-auto custom-scrollbar pb-4 pr-2"
              >
                {steps[step - 1]()}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-between mt-8 pt-4 border-t border-white/10">
            {step > 1 ? (
              <Button type="button" variant="ghost" onClick={prevStep} className="!px-4">
                <ChevronLeft size={20} /> Back
              </Button>
            ) : (
              <div /> // Spacer
            )}

            {step < 4 ? (
              <Button type="button" variant="primary" onClick={nextStep} className="!px-8">
                Next <ChevronRight size={20} />
              </Button>
            ) : (
              <Button type="button" variant="accentBlue" onClick={handleComplete} className="!px-8 shadow-[0_0_20px_rgba(56,189,248,0.3)]">
                Generate Plan <Activity size={20} className="ml-1" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
