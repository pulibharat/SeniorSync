import React from 'react';
import { Card } from '../components/ui/Card';
import { Globe, Briefcase, Mail, Code } from 'lucide-react';

export function Team() {
  const teamMembers = [
    {
      name: "Student Name 1",
      role: "Frontend Developer",
      bio: "Focuses on React, UI/UX, and animations."
    },
    {
      name: "Student Name 2",
      role: "Backend Developer",
      bio: "Handles API integrations and data modeling."
    },
    {
      name: "Student Name 3",
      role: "AI Integration",
      bio: "Works on Gemini API and prompt engineering."
    }
  ];

  return (
    <div className="pb-32 pt-12 px-6 max-w-5xl mx-auto space-y-12 animate-in fade-in duration-700">
      
      <header className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 mb-6 border border-white/10">
          <Code size={32} className="text-white" />
        </div>
        <h1 className="text-4xl font-light tracking-tight text-white mb-4">
          The Team Behind SPDRS
        </h1>
        <p className="text-text-secondary text-lg">
          Smart Personalized Daily Routine System was built as a modern, AI-powered approach to health tracking.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teamMembers.map((member, idx) => (
          <Card key={idx} className="flex flex-col items-center text-center p-8 hover:bg-white/[0.02] transition-colors group">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent-blue/20 to-accent-orange/20 mb-6 flex items-center justify-center border border-white/10 group-hover:border-white/30 transition-colors">
              <span className="text-2xl font-light text-white">{member.name.charAt(0)}</span>
            </div>
            <h3 className="text-xl font-medium text-white mb-1">{member.name}</h3>
            <p className="text-accent-blue text-sm uppercase tracking-wider font-semibold mb-4">{member.role}</p>
            <p className="text-text-secondary text-sm mb-6 flex-1">
              {member.bio}
            </p>
            <div className="flex gap-4 text-text-secondary">
              <a href="#" className="hover:text-white transition-colors"><Globe size={20} /></a>
              <a href="#" className="hover:text-accent-blue transition-colors"><Briefcase size={20} /></a>
              <a href="#" className="hover:text-accent-orange transition-colors"><Mail size={20} /></a>
            </div>
          </Card>
        ))}
      </div>

      <Card className="max-w-2xl mx-auto p-8 text-center bg-accent-blue/5 border-accent-blue/20">
        <h3 className="text-2xl font-medium text-white mb-2">Project Guide</h3>
        <p className="text-accent-blue mb-4">Prof. Guide Name</p>
        <p className="text-text-secondary text-sm">
          Special thanks to our guide for providing valuable feedback and direction throughout the development of this project.
        </p>
      </Card>
      
    </div>
  );
}
