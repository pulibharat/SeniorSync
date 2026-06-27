import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Send, Mic, Sparkles, BrainCircuit } from 'lucide-react';
import { motion } from 'framer-motion';

export function AIAssistant() {
  const [messages, setMessages] = useState([
    { id: 1, role: 'ai', text: 'Hello! I am your SPDRS Health Assistant. How can I help you improve your daily routine or health today?' }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMsg = { id: Date.now(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    
    const lowerInput = input.toLowerCase();
    setInput('');

    // Mock dynamic AI response based on keywords
    setTimeout(() => {
      let aiText = "I'm sorry, I couldn't quite understand that. Could you ask about your diet, sleep, exercise, or medications?";
      
      if (lowerInput.includes('sleep')) {
        aiText = "Based on your goal to improve sleep, I recommend turning off all screens by 9:00 PM and trying a 10-minute guided meditation before your 10:00 PM target bedtime.";
      } else if (lowerInput.includes('knee') || lowerInput.includes('pain') || lowerInput.includes('joint')) {
        aiText = "Since you experience knee pain, stick to low-impact exercises like swimming or gentle walking. Avoid deep squats or lunges during your yoga routine today.";
      } else if (lowerInput.includes('diet') || lowerInput.includes('food') || lowerInput.includes('sugar')) {
        aiText = "To manage your diabetes and blood pressure, focus on a low-sodium, high-fiber diet. Try incorporating more leafy greens and swapping table salt for herbs.";
      } else if (lowerInput.includes('routine') || lowerInput.includes('plan') || lowerInput.includes('today')) {
        aiText = "Your routine today is looking solid! Don't forget to take your Joint Supplement after dinner at 8:00 PM.";
      } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        aiText = "Hello again! How are you feeling today? Let me know if you need any adjustments to your daily plan.";
      }

      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'ai',
        text: aiText
      }]);
    }, 1000);
  };

  const toggleVoice = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Mock voice input
      setTimeout(() => {
        setInput('How can I improve my sleep?');
        setIsListening(false);
      }, 2000);
    }
  };

  const suggestions = [
    "How can I improve my sleep?",
    "What should my diet be for diabetes?",
    "My knee hurts today.",
    "What is my routine for today?"
  ];

  const handleSuggestionClick = (text) => {
    setInput(text);
    // Optionally auto-submit here, but setting input lets them read/edit it first.
    // To auto-submit, we could call handleSend directly with a synthetic event.
    // Let's just auto-submit it:
    const e = { preventDefault: () => {} };
    
    // We can't rely on 'input' state being updated immediately, so we pass text directly
    const userMsg = { id: Date.now(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    const lowerInput = text.toLowerCase();
    
    setTimeout(() => {
      let aiText = "I'm sorry, I couldn't quite understand that. Could you ask about your diet, sleep, exercise, or medications?";
      if (lowerInput.includes('sleep')) {
        aiText = "Based on your goal to improve sleep, I recommend turning off all screens by 9:00 PM and trying a 10-minute guided meditation before your 10:00 PM target bedtime.";
      } else if (lowerInput.includes('knee') || lowerInput.includes('pain') || lowerInput.includes('joint')) {
        aiText = "Since you experience knee pain, stick to low-impact exercises like swimming or gentle walking. Avoid deep squats or lunges during your yoga routine today.";
      } else if (lowerInput.includes('diet') || lowerInput.includes('food') || lowerInput.includes('sugar')) {
        aiText = "To manage your diabetes and blood pressure, focus on a low-sodium, high-fiber diet. Try incorporating more leafy greens and swapping table salt for herbs.";
      } else if (lowerInput.includes('routine') || lowerInput.includes('plan') || lowerInput.includes('today')) {
        aiText = "Your routine today is looking solid! Don't forget to take your Joint Supplement after dinner at 8:00 PM.";
      } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        aiText = "Hello again! How are you feeling today? Let me know if you need any adjustments to your daily plan.";
      }
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', text: aiText }]);
    }, 1000);
  };

  return (
    <div className="pt-4 px-4 max-w-4xl mx-auto h-[calc(100vh-5rem)] flex flex-col animate-in fade-in duration-700">
      <Card className="flex-1 flex flex-col overflow-hidden mb-4 bg-card/50 backdrop-blur-md !p-0">
        
        {/* Compact Header inside Card */}
        <div className="p-4 border-b border-white/10 flex items-center gap-4 bg-black/20">
          <div className="w-12 h-12 rounded-full bg-accent-blue/10 flex items-center justify-center shrink-0">
            <BrainCircuit size={24} className="text-accent-blue" />
          </div>
          <div>
            <h1 className="text-xl font-medium text-white">AI Health Assistant</h1>
            <p className="text-sm text-text-secondary">Ask anything about your routine or health.</p>
          </div>
        </div>
        
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] p-4 rounded-2xl ${
                  msg.role === 'user' 
                    ? 'bg-text-primary text-background rounded-tr-sm' 
                    : 'bg-white/5 text-white rounded-tl-sm border border-white/10'
                }`}
              >
                {msg.role === 'ai' && <Sparkles size={16} className="text-accent-blue mb-2" />}
                <p className="leading-relaxed">{msg.text}</p>
              </div>
            </motion.div>
          ))}
          {isListening && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-center">
              <div className="bg-accent-blue/20 text-accent-blue px-4 py-2 rounded-full flex items-center gap-2 animate-pulse">
                <Mic size={16} /> Listening...
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-black/20">
          {/* Suggestions */}
          <div className="flex flex-wrap gap-2 mb-4">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => handleSuggestionClick(s)}
                className="text-xs md:text-sm bg-white/5 border border-white/10 hover:bg-white/10 text-text-secondary hover:text-white px-3 py-1.5 rounded-full transition-colors whitespace-nowrap"
              >
                {s}
              </button>
            ))}
          </div>
          
          <form onSubmit={handleSend} className="flex gap-2">
            <button
              type="button"
              onClick={toggleVoice}
              className={`p-4 rounded-full transition-all ${
                isListening ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-white/5 text-text-secondary hover:text-white hover:bg-white/10'
              }`}
            >
              <Mic size={20} />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your routine..."
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 text-white focus:outline-none focus:border-accent-blue/50 focus:bg-white/10 transition-all placeholder:text-text-secondary"
            />
            <Button type="submit" variant="primary" className="!p-4 !rounded-full">
              <Send size={20} />
            </Button>
          </form>
        </div>

      </Card>
    </div>
  );
}
