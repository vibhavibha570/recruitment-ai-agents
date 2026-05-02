import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  BriefcaseBusiness, 
  Calendar, 
  ChevronRight, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Download
} from 'lucide-react';
import { motion } from 'motion/react';

const AnalyticsTab: React.FC = () => {
  const volumeTrends = [
    { name: 'Mon', candidates: 45, interviews: 12 },
    { name: 'Tue', candidates: 52, interviews: 18 },
    { name: 'Wed', candidates: 38, interviews: 15 },
    { name: 'Thu', candidates: 65, interviews: 22 },
    { name: 'Fri', candidates: 48, interviews: 20 },
    { name: 'Sat', candidates: 24, interviews: 8 },
    { name: 'Sun', candidates: 18, interviews: 5 },
  ];

  const sourceDistribution = [
    { name: 'LinkedIn', value: 450, color: '#0A66C2' },
    { name: 'GitHub', value: 300, color: '#24292F' },
    { name: 'Naukri', value: 150, color: '#004B8D' },
    { name: 'Direct', value: 120, color: '#2563EB' },
    { name: 'Others', value: 80, color: '#64748B' },
  ];

  const departmentSuccess = [
    { name: 'Eng', hires: 12, target: 15 },
    { name: 'Product', hires: 5, target: 8 },
    { name: 'Design', hires: 4, target: 5 },
    { name: 'Sales', hires: 8, target: 10 },
  ];

  const metrics = [
    { label: 'Total Applicants', value: '1,248', trend: 12, icon: Users },
    { label: 'Time to Hire', value: '18 Days', trend: -4, icon: Calendar },
    { label: 'Candidate Sat', value: '94%', trend: 2, icon: TrendingUp },
    { label: 'Cost Per Hire', value: '₹12.5k', trend: -8, icon: BriefcaseBusiness },
  ];

  return (
    <div className="space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase">Talent Intelligence</h2>
          <p className="text-slate-500 font-medium text-sm italic">Real-time meta-analysis of your organizational growth vector.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => alert("Logic Matrix: Applying neural filters to current dataset.")}
            className="flex items-center space-x-2 px-6 py-3 bg-white border border-slate-100 rounded-2xl font-black text-[10px] uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all shadow-sm active:scale-95"
          >
             <Filter size={14} />
             <span>Filter Matrix</span>
          </button>
          <button 
            onClick={() => alert("Intel Export: Generating encrypted PDF report of growth velocity.")}
            className="flex items-center space-x-2 px-6 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-primary transition-all shadow-xl shadow-slate-900/10 active:scale-95"
          >
             <Download size={14} />
             <span>Export Intel</span>
          </button>
        </div>
      </header>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {metrics.map((metric, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden group"
          >
            <div className="flex justify-between items-start relative z-10">
              <div className="p-3 bg-slate-50 text-slate-400 rounded-2xl group-hover:bg-primary group-hover:text-white transition-all">
                <metric.icon size={20} />
              </div>
              <div className={`flex items-center text-[10px] font-black ${metric.trend > 0 ? 'text-green-500' : 'text-red-500'}`}>
                {metric.trend > 0 ? <ArrowUpRight size={14} className="mr-1" /> : <ArrowDownRight size={14} className="mr-1" />}
                {Math.abs(metric.trend)}%
              </div>
            </div>
            <div className="mt-8 relative z-10">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">{metric.label}</p>
              <h4 className="text-3xl font-black text-slate-900 tracking-tight">{metric.value}</h4>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl space-y-8">
          <div className="flex items-center justify-between">
             <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Sourcing & Evaluation Velocity</h3>
             <div className="flex items-center space-x-4 text-[10px] font-black uppercase tracking-widest">
                <div className="flex items-center"><div className="w-3 h-3 bg-primary rounded-full mr-2" /> Candidates</div>
                <div className="flex items-center"><div className="w-3 h-3 bg-slate-200 rounded-full mr-2" /> Interviews</div>
             </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeTrends}>
                <defs>
                  <linearGradient id="colorCandidates" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 900, fill: '#94A3B8' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 900, fill: '#94A3B8' }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="candidates" stroke="#2563EB" strokeWidth={4} fillOpacity={1} fill="url(#colorCandidates)" />
                <Area type="monotone" dataKey="interviews" stroke="#E2E8F0" strokeWidth={4} fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar Mini Charts */}
        <div className="space-y-8">
          <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl flex flex-col justify-between overflow-hidden relative">
            <div className="absolute top-0 right-0 p-12 opacity-10 rotate-12 pointer-events-none">
               <TrendingUp size={150} />
            </div>
            <div className="relative z-10">
              <h3 className="text-xl font-black uppercase tracking-tight">Ecosystem Depth</h3>
              <p className="text-slate-400 text-xs font-medium mt-2 italic">Distribution across neural sourcing nodes.</p>
            </div>
            <div className="h-[200px] mt-8 relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceDistribution}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sourceDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ borderRadius: '15px', border: 'none', background: '#0F172A', color: '#FFF' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-4 relative z-10">
               {sourceDistribution.slice(0, 3).map((item, i) => (
                 <div key={i} className="flex items-center justify-between text-[10px] font-black uppercase">
                    <span className="text-slate-400">{item.name}</span>
                    <span>{Math.round((item.value / 1100) * 100)}%</span>
                 </div>
               ))}
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl space-y-6">
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Hiring Efficiency</h3>
            <div className="space-y-6">
              {departmentSuccess.map((dept, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                     <span className="text-slate-900">{dept.name}</span>
                     <span className="text-slate-400">{dept.hires}/{dept.target} Hires</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(dept.hires / dept.target) * 100}%` }}
                      className="h-full bg-primary rounded-full transition-all duration-1000"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all text-slate-400 hover:text-slate-900 group">
               <span>Full Dept. Breakdown</span>
               <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsTab;
