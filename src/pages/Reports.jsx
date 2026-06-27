import React from 'react';
import { Card } from '../components/ui/Card';
import { mockWeeklyTrend } from '../data/mockData';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { TrendingUp, Activity, Moon, Droplets } from 'lucide-react';

export function Reports() {
  return (
    <div className="pb-32 pt-12 px-6 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700">
      <header className="mb-8">
        <h1 className="text-4xl font-light tracking-tight text-white mb-2 flex items-center gap-3">
          <TrendingUp className="text-accent-blue" size={36} />
          Health Analytics
        </h1>
        <p className="text-text-secondary">Your progress and insights over time.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Weekly Trend Chart */}
        <Card className="col-span-1 lg:col-span-2">
          <div className="mb-6">
            <h3 className="text-lg font-medium text-white">Weekly Health Score Trend</h3>
            <p className="text-sm text-text-secondary">Overall wellness progression</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockWeeklyTrend} margin={{ top: 5, right: 20, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.5)" 
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.5)" 
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  domain={['auto', 100]}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#141414', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#38BDF8" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#141414', strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: '#38BDF8', stroke: '#fff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Sleep vs Activity Bar Chart */}
        <Card>
          <div className="mb-6 flex items-center gap-2">
            <Moon className="text-indigo-400" size={20} />
            <div>
              <h3 className="text-lg font-medium text-white">Sleep Hours</h3>
              <p className="text-sm text-text-secondary">Last 7 days</p>
            </div>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'M', value: 7 }, { name: 'T', value: 6.5 }, { name: 'W', value: 8 },
                { name: 'T', value: 7.5 }, { name: 'F', value: 6 }, { name: 'S', value: 9 }, { name: 'S', value: 8.5 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                <Bar dataKey="value" fill="#818CF8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Hydration Bar Chart */}
        <Card>
          <div className="mb-6 flex items-center gap-2">
            <Droplets className="text-accent-blue" size={20} />
            <div>
              <h3 className="text-lg font-medium text-white">Hydration (Liters)</h3>
              <p className="text-sm text-text-secondary">Last 7 days</p>
            </div>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'M', value: 2.5 }, { name: 'T', value: 3.0 }, { name: 'W', value: 2.8 },
                { name: 'T', value: 2.0 }, { name: 'F', value: 3.2 }, { name: 'S', value: 2.5 }, { name: 'S', value: 3.5 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                <Bar dataKey="value" fill="#38BDF8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

      </div>
    </div>
  );
}
