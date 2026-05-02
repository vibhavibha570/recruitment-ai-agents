/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useRef } from 'react';
import { 
  LayoutDashboard, 
  BriefcaseBusiness, 
  Users, 
  BarChart3, 
  Settings, 
  Search, 
  Bell, 
  Plus, 
  Filter,
  ChevronRight,
  TrendingUp,
  Target,
  Clock,
  MapPin,
  IndianRupee,
  Calendar,
  CheckCircle2,
  XCircle,
  FileText,
  BrainCircuit,
  ExternalLink,
  Linkedin,
  Github,
  Award,
  BookOpen,
  Briefcase,
  Layers,
  Globe,
  Mail,
  Phone,
  Save,
  Trash2,
  Menu,
  X,
  Sparkles,
  Upload,
  FileUp,
  Minus,
  Video,
  Folder,
  Coins,
  GraduationCap,
  LogOut,
  Activity,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { MOCK_JOBS, MOCK_CANDIDATES } from './constants';
import { recruiterAI } from './services/geminiService';
import { Candidate, Job, AppState, CandidateStatus, ChatMessage, Interview } from './types';
import { useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import SettingsTab from './components/SettingsTab';
import AnalyticsTab from './components/AnalyticsTab';

// Components
const ChatBot = ({ isOpen, onClose, messages, onSendMessage }: { 
  isOpen: boolean, 
  onClose: () => void, 
  messages: ChatMessage[], 
  onSendMessage: (msg: string) => void 
}) => {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 100, scale: 0.9 }}
          className="fixed bottom-6 right-6 w-96 h-[500px] bg-white rounded-3xl shadow-2xl border border-gray-100 z-[100] flex flex-col overflow-hidden"
        >
          <div className="p-4 bg-primary text-white flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Users size={20} />
              <span className="font-bold uppercase tracking-wider text-xs">Multi Recruit Assistant</span>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-gray-100 shadow-sm rounded-tl-none'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 px-4 py-2 rounded-2xl rounded-tl-none flex space-x-1">
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-gray-100 flex items-center space-x-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about candidates..."
              className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary transition-all"
            />
            <button type="submit" className="p-2 bg-primary text-white rounded-xl hover:bg-primary-hover transition-all">
              <Plus className="rotate-45" size={20} />
            </button>
          </form>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
const InterviewSimulation = ({ jobs }: { jobs: Job[] }) => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState<string>('');
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [history, setHistory] = useState<{question: string, answer: string, feedback: any}[]>([]);

  const startSimulation = async (job: Job) => {
    setSelectedJob(job);
    setIsGenerating(true);
    const question = await recruiterAI.generateInterviewQuestion(job.title, "Senior", job.description);
    setCurrentQuestion(question);
    setIsGenerating(false);
  };

  const handleNext = async () => {
    setAnswer('');
    setFeedback(null);
    setIsGenerating(true);
    const question = await recruiterAI.generateInterviewQuestion(
      selectedJob!.title, 
      "Senior", 
      `History: ${history.map(h => h.question).join('\n')}`
    );
    setCurrentQuestion(question);
    setIsGenerating(false);
  };

  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setIsEvaluating(true);
    const result = await recruiterAI.evaluateInterviewAnswer(currentQuestion, answer, selectedJob!.title);
    setFeedback(result);
    setHistory(prev => [...prev, { question: currentQuestion, answer, feedback: result }]);
    setIsEvaluating(false);
  };

  if (!selectedJob) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 h-full flex flex-col items-center justify-center text-center">
        <div className="p-4 bg-primary-light text-primary rounded-2xl mb-4">
          <BrainCircuit size={48} />
        </div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">AI Interview Simulator</h2>
        <p className="text-gray-500 max-w-lg">
          Practice your interviewing skills with our advanced AI. Select a job role to begin a realistic simulation with real-time feedback.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-12">
          {jobs.map(job => (
            <button 
              key={job.id}
              onClick={() => startSimulation(job)}
              className="p-6 bg-white border border-gray-100 rounded-3xl text-left hover:border-primary/30 hover:shadow-lg transition-all group"
            >
              <h4 className="font-bold text-gray-900 group-hover:text-primary transition-colors">{job.title}</h4>
              <p className="text-xs text-gray-400 mt-1">{job.department} • {job.location}</p>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col pb-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setSelectedJob(null)}
            className="p-2 hover:bg-gray-100 rounded-xl text-gray-400"
          >
            <X size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Simulation: {selectedJob.title}</h2>
            <p className="text-xs font-bold text-primary uppercase tracking-widest">{selectedJob.department}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-8">
        {/* Question Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm"
        >
          <div className="flex items-center space-x-2 text-gray-400 mb-4">
            <Clock size={16} />
            <span className="text-xs font-bold uppercase tracking-wider">Interview Question</span>
          </div>
          {isGenerating ? (
            <div className="animate-pulse space-y-3">
              <div className="h-4 bg-gray-100 rounded w-3/4"></div>
              <div className="h-4 bg-gray-100 rounded w-1/2"></div>
            </div>
          ) : (
            <h3 className="text-xl font-bold text-gray-900 leading-relaxed italic">
              "{currentQuestion}"
            </h3>
          )}
        </motion.div>

        {/* Answer/Feedback Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          {/* Answer Input */}
          <div className="space-y-4">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest px-2">Your Professional Answer</h4>
            <textarea 
              rows={8}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={!!feedback || isEvaluating}
              placeholder="Type your answer here..."
              className="w-full p-6 bg-white border border-gray-100 rounded-3xl focus:ring-4 focus:ring-primary-light focus:border-primary outline-none transition-all resize-none shadow-sm font-medium"
            ></textarea>
            {!feedback && (
              <button 
                onClick={submitAnswer}
                disabled={!answer.trim() || isEvaluating}
                className="w-full py-4 bg-primary text-white rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-primary-hover transition-all disabled:opacity-50"
              >
                {isEvaluating ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <CheckCircle2 size={20} />
                    <span>Submit Answer</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* AI Feedback */}
          <div className="space-y-4">
             <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest px-2 text-right">AI Feedback & Score</h4>
             <AnimatePresence mode="wait">
               {feedback ? (
                 <motion.div 
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   className="bg-gray-50 border border-gray-100 rounded-2xl p-8 space-y-6"
                 >
                   <div className="flex items-center justify-between">
                     <div className="bg-primary px-3 py-1 rounded-full text-white text-[10px] font-bold uppercase tracking-wider">Evaluation Profile</div>
                     <span className="text-4xl font-black text-primary">{feedback.score}</span>
                   </div>
                   
                   <div className="space-y-1">
                     <p className="text-xs font-bold text-gray-400 uppercase">Methodology Summary</p>
                     <p className="text-secondary font-medium leading-relaxed italic">"{feedback.feedback}"</p>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <p className="text-[10px] font-bold text-green-600 uppercase">Key Strengths</p>
                         <ul className="space-y-1">
                           {feedback.strengths?.map((s: string) => (
                             <li key={s} className="text-xs text-secondary/80 flex items-center">
                               <CheckCircle2 size={12} className="mr-2 text-green-500" /> {s}
                             </li>
                           ))}
                         </ul>
                      </div>
                      <div className="space-y-2">
                         <p className="text-[10px] font-bold text-amber-600 uppercase">Growth Tips</p>
                         <ul className="space-y-1">
                           {feedback.tips?.map((t: string) => (
                             <li key={t} className="text-xs text-secondary/80 flex items-center">
                               <Plus size={12} className="mr-2 text-amber-500" /> {t}
                             </li>
                           ))}
                         </ul>
                      </div>
                   </div>

                   <button 
                    onClick={handleNext}
                    className="w-full py-3 bg-secondary text-white rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-secondary/90 transition-all"
                   >
                     <span>Next Question</span>
                     <ChevronRight size={18} />
                   </button>
                 </motion.div>
               ) : (
                 <div className="flex flex-col items-center justify-center h-full text-gray-300 border-2 border-dashed border-gray-100 rounded-3xl p-8 text-center space-y-4">
                   <BrainCircuit size={48} strokeWidth={1} />
                   <p className="text-sm font-medium italic">AI is waiting for your response to provide instant quality scoring and feedback.</p>
                 </div>
               )}
             </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

const SidebarItem = ({ icon: Icon, label, isActive, onClick }: { icon: any, label: string, isActive: boolean, onClick: () => void }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 group ${
      isActive 
        ? 'bg-primary text-white shadow-xl shadow-primary/20 translate-x-2' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-primary'
    }`}
  >
    <Icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-primary transition-colors'} />
    <span className={`text-sm font-bold tracking-tight ${isActive ? 'text-white' : 'text-slate-600'}`}>{label}</span>
  </button>
);

const StatCard = ({ label, value, trend, icon: Icon, color }: any) => (
  <div className="sutra-card p-8 rounded-[2rem] flex flex-col justify-between min-h-[160px] group">
    <div className="flex justify-between items-start">
      <div className={`p-3 rounded-2xl ${color} text-white shadow-lg shadow-primary/10 group-hover:scale-110 transition-transform duration-300`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className={`text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-wider ${trend.includes('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {trend}
        </span>
      )}
    </div>
    <div className="mt-6">
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{label}</p>
      <h3 className="text-3xl font-black text-slate-900 leading-none">{value}</h3>
    </div>
  </div>
);

interface CandidateListItemProps {
  candidate: Candidate;
  onClick: () => void;
  active?: boolean;
  key?: any;
}

const CandidateListItem = ({ candidate, onClick, active }: CandidateListItemProps) => {
  const statusColors: any = {
    [CandidateStatus.NEW]: 'bg-primary-light text-primary',
    [CandidateStatus.SCREENING]: 'bg-yellow-50 text-yellow-600',
    [CandidateStatus.INTERVIEWING]: 'bg-purple-50 text-purple-600',
    [CandidateStatus.OFFERED]: 'bg-green-50 text-green-600',
    [CandidateStatus.HIRED]: 'bg-green-600 text-white',
    [CandidateStatus.REJECTED]: 'bg-red-50 text-red-600',
  };

  const isSourced = candidate.id.startsWith('sourced_') || ['LinkedIn', 'GitHub', 'External'].includes(candidate.source);

  return (
    <motion.div 
      layout
      className={`group flex items-center justify-between p-5 rounded-2xl border transition-all cursor-pointer mb-3 ${
        active 
          ? 'bg-slate-50 border-primary/20 shadow-lg shadow-slate-200/50 scale-[1.02]' 
          : 'bg-white border-slate-100 hover:border-primary/20 hover:shadow-md'
      }`}
      onClick={onClick}
    >
      <div className="flex items-center space-x-4">
        <div className="relative">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-black transition-all duration-300 ${
            active ? 'bg-primary text-white rotate-3' : 'bg-slate-50 text-slate-400 group-hover:bg-primary-light group-hover:text-primary'
          }`}>
            {candidate.name.charAt(0)}
          </div>
          {isSourced && (
            <div className="absolute -top-1.5 -right-1.5 bg-accent text-white p-1.5 rounded-lg border-2 border-white shadow-lg" title="AI Sourced Candidate">
              <Globe size={10} />
            </div>
          )}
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <h4 className="font-black text-slate-900 group-hover:text-primary transition-colors uppercase tracking-tight text-sm">
              {candidate.name}
            </h4>
            {isSourced && (
               <span className="text-[9px] font-black bg-slate-900 text-white px-2 py-0.5 rounded uppercase tracking-widest">Sourced</span>
            )}
          </div>
          <div className="flex items-center space-x-2 text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">
            <span className="truncate max-w-[120px] font-medium">{candidate.education?.institution || 'N/A'}</span>
            <span className="text-slate-200">|</span>
            <span className="text-primary font-black">{candidate.experience} Years Experience</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-6">
        <div className="hidden sm:flex flex-col items-end">
          <div className="flex items-center mb-1 space-x-1">
            <TrendingUp size={14} className="text-primary" />
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">{candidate.score}% Match</span>
          </div>
          <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-tighter shadow-sm ${
            active ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600'
          }`}>
            {candidate.status}
          </span>
        </div>
        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-all">
           <button 
             onClick={(e) => {
               e.stopPropagation();
               alert(`Protocol: Initiating direct Neural Bridge to candidate ${candidate.name}.`);
             }}
             className="p-2.5 bg-slate-50 text-slate-400 hover:bg-primary-light hover:text-primary rounded-xl transition-all active:scale-95"
           >
             <Mail size={16} />
           </button>
           <button 
             onClick={(e) => {
               e.stopPropagation();
               alert(`Logic: ${candidate.name}'s dossier has been prioritized for the current mandate.`);
             }}
             className="p-2.5 bg-slate-50 text-slate-400 hover:bg-primary-light hover:text-primary rounded-xl transition-all active:scale-95"
           >
             <Sparkles size={16} />
           </button>
        </div>
        <ChevronRight size={18} className={`transition-transform duration-300 ${active ? 'text-primary translate-x-1' : 'text-slate-300 group-hover:text-primary group-hover:translate-x-1'}`} />
      </div>
    </motion.div>
  );
};

export default function App() {
  const { user, logout, isLoading: authLoading } = useAuth();
  const [candidates, setCandidates] = useState<Candidate[]>(MOCK_CANDIDATES);

  const [state, setState] = useState<AppState>({
    currentTab: 'dashboard',
    selectedJobId: null,
    selectedCandidateId: null,
    isChatOpen: false,
    chatMessages: [
      { role: 'model', content: 'Hello! I am your Recruitment Assistant. How can I help you today? You can ask me to analyze candidates or summarize job matches.' }
    ],
    filters: {
      status: 'ALL',
      search: '',
      minExperience: 0,
      skills: [],
      isSourcedOnly: false,
    },
    jobFilters: {
      type: 'ALL',
      status: 'ALL',
      minExperience: 0,
    },
    jobMatches: {},
    matchFilter: {
      minScore: 0,
      requiredSkill: '',
    },
    interviews: [],
    screenings: {},
  });
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [jobRequirements, setJobRequirements] = useState<string[]>(['5+ years of React experience', 'Extensive knowledge of TypeScript']);
  const [newRequirement, setNewRequirement] = useState('');
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [jobEmail, setJobEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isMatching, setIsMatching] = useState(false);
  const [isScreening, setIsScreening] = useState(false);
  const [isSourcing, setIsSourcing] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    // In a real app, we'd extract text from PDF here.
    // For this demo, we'll use the filename to "simulate" a candidate name and extraction.
    const mockContent = `Resume for ${file.name.replace(/\.[^/.]+$/, "")}. Skills: React, TypeScript, Node.js, AWS. 5 years experience.`;
    
    try {
      const extractedBase = await recruiterAI.extractCandidateFromResume(mockContent);
      const screening = await recruiterAI.analyzeResume(mockContent, ["React", "Node.js", "TypeScript"]);
      
      const newCandidate: Candidate = {
        id: `uploaded_${Date.now()}`,
        name: extractedBase.name || file.name.replace(/\.[^/.]+$/, ""),
        role: extractedBase.role || "Software Engineer",
        experience: extractedBase.experience || 5,
        skills: extractedBase.skills || ["React", "TypeScript"],
        score: screening.score,
        status: CandidateStatus.NEW,
        aiAnalysis: screening.summary,
        email: extractedBase.email || `${file.name.split('.')[0].toLowerCase()}@example.com`,
        phone: extractedBase.phone || "+91 98765 43210",
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${extractedBase.name || file.name}`,
        resumeFile: file.name,
        education: extractedBase.education || { degree: "Bachelor of Technology", institution: "Unknown Institute", year: 2019 },
        experienceHistory: extractedBase.experienceHistory || [],
        projects: extractedBase.projects || [],
        personalDetails: extractedBase.personalDetails || { location: "Remote", languages: ["English"] },
        noticePeriod: extractedBase.noticePeriod || 30,
        expectedCTC: extractedBase.expectedCTC || 15,
        currentCTC: extractedBase.currentCTC || 12,
        appliedDate: new Date().toISOString(),
        source: "Manual Upload"
      };

      setCandidates(prev => [newCandidate, ...prev]);
      
      // Store the screening result too
      setState(prev => ({ 
        ...prev, 
        selectedCandidateId: newCandidate.id,
        screenings: {
          ...prev.screenings,
          [newCandidate.id]: screening
        }
      }));
    } catch (error) {
      console.error("Upload failed", error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleScheduleNow = (candidateId: string) => {
    const candidate = candidates.find(c => c.id === candidateId);
    if (!candidate) return;

    // Generate a unique Google Meet-style link
    const randomCode = Math.random().toString(36).substring(2, 5) + '-' + 
                      Math.random().toString(36).substring(2, 6) + '-' + 
                      Math.random().toString(36).substring(2, 5);
    const meetingLink = `https://meet.google.com/${randomCode}`;

    const newInterview: Interview = {
      id: `i_${Date.now()}`,
      candidateId,
      jobId: 'j1',
      managerId: 'm1',
      startTime: new Date(Date.now() + 86400000 * 2).toISOString(),
      endTime: new Date(Date.now() + 86400000 * 2 + 3600000).toISOString(),
      status: 'PROPOSED',
      type: 'Technical',
      meetingLink: meetingLink
    };

    setState(prev => ({
      ...prev,
      interviews: [newInterview, ...prev.interviews],
      currentTab: 'interviews'
    }));

    setCandidates(prev => prev.map(c => 
      c.id === candidateId ? { ...c, status: CandidateStatus.INTERVIEWING } : c
    ));

    alert(`Mandate Synchronized:\n1. Google Meet Link Generated: ${meetingLink}\n2. Outlook Calendar Event Dispatched`);
  };

  const handleSourceCandidates = async (job: Job) => {
    setIsSourcing(true);
    const sourced = await recruiterAI.sourceCandidates(job);
    if (sourced.length > 0) {
      setCandidates(prev => [...prev, ...sourced]);
      // Also automatically run matching for them for this job
      const matchResults = [];
      for (const candidate of sourced) {
        const match = await recruiterAI.matchCandidateToJob(candidate, job);
        matchResults.push({
          candidateId: candidate.id,
          score: match.matchScore,
          reasoning: match.reasoning,
          matchedSkills: match.matchedSkills || [],
          missingSkills: match.missingSkills || []
        });
      }
      
      setState(prev => ({
        ...prev,
        jobMatches: {
          ...prev.jobMatches,
          [job.id]: [...(prev.jobMatches[job.id] || []), ...matchResults].sort((a,b) => b.score - a.score)
        }
      }));
    }
    setIsSourcing(false);
  };

  const handleScreenCandidate = async (candidate: Candidate) => {
    if (!candidate) return;
    setIsScreening(true);
    
    // Using a sample job requirement for context, or just the candidate's core role
    const requirements = ["Strong communication", "Problem solving", candidate.role];
    const result = await recruiterAI.analyzeResume(
      `Name: ${candidate.name}, Skills: ${candidate.skills.join(', ')}, Experience: ${candidate.experience}y`,
      requirements
    );

    setState(prev => ({
      ...prev,
      screenings: {
        ...prev.screenings,
        [candidate.id]: result
      }
    }));
    setIsScreening(false);
  };

  const handleUpdateCandidateResume = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !state.selectedCandidateId) return;

    setIsUploading(true);
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    setCandidates(prev => prev.map(c => 
      c.id === state.selectedCandidateId ? { ...c, resumeFile: file.name } : c
    ));
    
    setIsUploading(false);
  };

  const handleUpdateCandidatePersonalDetails = (candidateId: string, updates: Partial<Candidate['personalDetails']>) => {
    setCandidates(prev => prev.map(c => 
      c.id === candidateId ? { 
        ...c, 
        personalDetails: { ...c.personalDetails, ...updates } 
      } : c
    ));
  };

  const handleRunAIMatch = async (job: Job) => {
    setIsMatching(true);
    const results = [];
    
    // We match against a subset for demo purposes OR all candidates
    for (const candidate of candidates) {
      const match = await recruiterAI.matchCandidateToJob(candidate, job);
      results.push({
        candidateId: candidate.id,
        score: match.matchScore,
        reasoning: match.reasoning,
        matchedSkills: match.matchedSkills || [],
        missingSkills: match.missingSkills || []
      });
    }

    // Sort by score descending
    results.sort((a, b) => b.score - a.score);

    setState(prev => ({
      ...prev,
      jobMatches: {
        ...prev.jobMatches,
        [job.id]: results
      }
    }));
    setIsMatching(false);
  };

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      setEmailError('Contact email is required');
      return false;
    }
    if (!re.test(email)) {
      setEmailError('Please enter a valid email address');
      return false;
    }
    setEmailError('');
    return true;
  };

  const handleSendMessage = async (content: string) => {
    const newUserMsg: ChatMessage = { role: 'user', content };
    const updatedMessages = [...state.chatMessages, newUserMsg];
    
    setState(prev => ({
      ...prev,
      chatMessages: updatedMessages
    }));

    // Prepare context for AI
    const context = `
      You are HirePulse AI. 
      Current active jobs: ${MOCK_JOBS.map(j => j.title).join(', ')}
      Current candidates: ${MOCK_CANDIDATES.map(c => c.name).join(', ')}
    `;

    const history = updatedMessages.slice(0, -1).map(m => ({
      role: m.role,
      parts: [{ text: m.content }]
    }));

    const response = await recruiterAI.recruitmentChat(content, context, history);
    
    setState(prev => ({
      ...prev,
      chatMessages: [...prev.chatMessages, { role: 'model', content: response }]
    }));
  };

  const currentResumeName = (c: Candidate) => c.resumeFile || 'resume_latest.pdf';

  const stats = [
    { label: 'Active Pipeline', value: '12', trend: '+2 this week', icon: BriefcaseBusiness, color: 'bg-primary shadow-lg shadow-primary/20' },
    { label: 'Talent Pool', value: '458', trend: '+45 recently', icon: Users, color: 'bg-[#475569]' },
    { label: 'Interviews Scheduled', value: '24', icon: Calendar, color: 'bg-[#64748b]' },
    { label: 'Placement Velocity', value: '14d', trend: '-2d', icon: TrendingUp, color: 'bg-[#059669]' },
  ];

  const filteredCandidates = useMemo(() => {
    return candidates.filter(candidate => {
      const matchSearch = state.filters.search === '' || 
                          candidate.name.toLowerCase().includes(state.filters.search.toLowerCase()) || 
                          candidate.skills.some(s => s.toLowerCase().includes(state.filters.search.toLowerCase()));
      const matchStatus = state.filters.status === 'ALL' || candidate.status === state.filters.status;
      const matchExperience = candidate.experience >= state.filters.minExperience;
      const matchSourced = !state.filters.isSourcedOnly || (candidate.id.startsWith('sourced_') || ['LinkedIn', 'GitHub', 'External'].includes(candidate.source));
      
      return matchSearch && matchStatus && matchExperience && matchSourced;
    });
  }, [state.filters, candidates]);

  const filteredJobs = useMemo(() => {
    return MOCK_JOBS.filter(job => {
      const matchType = state.jobFilters.type === 'ALL' || job.type === state.jobFilters.type;
      const matchStatus = state.jobFilters.status === 'ALL' || job.status === state.jobFilters.status;
      const matchExperience = job.experienceRequired.min >= state.jobFilters.minExperience;
      return matchType && matchStatus && matchExperience;
    });
  }, [state.jobFilters]);

  const selectedCandidate = useMemo(() => {
    return candidates.find(c => c.id === state.selectedCandidateId);
  }, [state.selectedCandidateId, candidates]);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const analyticsData = {
    volumeTrends: [
      { name: 'Mon', value: 45 },
      { name: 'Tue', value: 52 },
      { name: 'Wed', value: 38 },
      { name: 'Thu', value: 65 },
      { name: 'Fri', value: 48 },
      { name: 'Sat', value: 24 },
      { name: 'Sun', value: 18 },
    ],
    sourceDistribution: [
      { name: 'LinkedIn', value: 45, color: '#0077B5' },
      { name: 'Naukri', value: 30, color: '#004B8D' },
      { name: 'Hirist', value: 15, color: '#F26522' },
      { name: 'Direct', value: 10, color: '#2563EB' },
    ],
    hiringFunnel: [
      { name: 'Sourced', value: 1200 },
      { name: 'Screened', value: 450 },
      { name: 'Interview', value: 120 },
      { name: 'Offer', value: 35 },
      { name: 'Hired', value: 24 },
    ]
  };

  const renderContent = () => {
    switch (state.currentTab) {
      case 'dashboard':
        return (
          <div className="space-y-12 animate-in fade-in duration-500 pb-12">
            {/* Header section */}
            <div className="flex justify-between items-end">
              <div className="space-y-2">
                <h6 className="text-[10px] font-black uppercase text-primary tracking-[0.3em]">Corporate Intelligence</h6>
                <h1 className="text-4xl font-black text-slate-900 leading-none">Global <span className="text-accent underline decoration-4 underline-offset-8">Recruitment</span> Overview</h1>
                <p className="text-slate-500 font-medium text-sm">Empowering your talent acquisition with AI-driven insights.</p>
              </div>
              <button 
                onClick={() => setState({ ...state, currentTab: 'create-job' })}
                className="flex items-center space-x-2 bg-primary text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
              >
                <Plus size={18} />
                <span>Launch New Mandate</span>
              </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <StatCard key={i} {...stat} />
              ))}
            </div>

            {/* Main Dashboard Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Recent Applications Section */}
              <div className="lg:col-span-2 space-y-8">
                 <div className="flex justify-between items-center">
                   <h3 className="text-xl font-black text-slate-900 tracking-tight">Intelligence Pipeline</h3>
                   <div className="flex items-center space-x-4">
                      <span className="flex items-center text-[10px] font-black text-green-500 uppercase tracking-widest">
                         <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                         Live Feed
                      </span>
                      <button 
                        onClick={() => setState({ ...state, currentTab: 'candidates' })}
                        className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline"
                      >
                        Full Dossier View
                      </button>
                   </div>
                 </div>
                 <div className="space-y-4">
                   {candidates.slice(0, 3).map(candidate => (
                     <CandidateListItem 
                       key={candidate.id} 
                       candidate={candidate} 
                       onClick={() => setState({ ...state, selectedCandidateId: candidate.id, currentTab: 'candidates' })}
                     />
                   ))}
                 </div>
                 
                 {/* Live Intelligence Sub-grid */}
                 <div className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="sutra-card p-6 rounded-[2rem] bg-slate-900 text-white space-y-4 relative overflow-hidden">
                       <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
                          <Activity size={80} />
                       </div>
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-primary">Sourcing Velocity</h4>
                       <div className="space-y-2">
                          <div className="flex justify-between text-xs font-bold">
                             <span className="text-slate-400">Target Reached</span>
                             <span>84%</span>
                          </div>
                          <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                             <div className="h-full bg-primary w-[84%] shadow-[0_0_10px_rgba(37,99,235,0.5)]"></div>
                          </div>
                       </div>
                       <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic">"AI has successfully identified 12 high-intent candidates in the last 60 minutes."</p>
                    </div>
                    
                    <div className="sutra-card p-6 rounded-[2rem] border border-slate-100 space-y-4">
                       <h4 className="text-[10px] font-black uppercase tracking-widest text-accent">Active Protocol</h4>
                       <div className="flex items-center space-x-3">
                          <div className="p-2 bg-accent/10 rounded-xl text-accent">
                             <BrainCircuit size={20} />
                          </div>
                          <div>
                             <p className="text-xs font-black text-slate-900">Neural Matching</p>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Phase 4: Optimization</p>
                          </div>
                       </div>
                       <button 
                         onClick={() => alert("Simulation Protocol: Re-calibrating match parameters across current datasets.")}
                         className="w-full py-2 bg-slate-50 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:bg-slate-100 hover:text-slate-900 transition-all"
                       >
                         Re-calibrate AI
                       </button>
                    </div>
                 </div>
              </div>

              {/* Right Column: Job Openings Mini list */}
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-black text-slate-900 tracking-tight">Focus Mandates</h3>
                  <button 
                onClick={() => setState({ ...state, currentTab: 'jobs' })}
                className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline"
              >
                View All
              </button>
                </div>
                <div className="space-y-4">
                  {MOCK_JOBS.slice(0, 3).map(job => (
                    <div key={job.id} className="sutra-card p-6 rounded-[2rem] group transition-all duration-300">
                      <div className="flex justify-between items-center mb-4">
                        <span className="px-2.5 py-1 bg-slate-900 text-white rounded-lg text-[9px] font-black uppercase tracking-widest">
                          {job.department}
                        </span>
                        <div className="flex -space-x-2">
                           {[1,2,3].map(i => (
                             <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400">
                                {i}
                             </div>
                           ))}
                        </div>
                      </div>
                      <h4 className="font-black text-slate-900 mb-1 group-hover:text-primary transition-colors">{job.title}</h4>
                      <div className="flex items-center space-x-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-5">
                        <div className="flex items-center">
                          <MapPin size={12} className="mr-1 text-slate-300" /> {job.location}
                        </div>
                        <span className="text-slate-200">|</span>
                        <span>{job.type}</span>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                        <div className="flex items-baseline text-slate-900">
                          <span className="text-xs font-bold text-slate-400 mr-1 italic">Range:</span>
                          <span className="text-sm font-black">{job.salaryRange.min}-{job.salaryRange.max}</span>
                          <span className="text-[10px] font-bold text-slate-400 ml-1">{job.salaryRange.currency}</span>
                        </div>
                        <button 
                          onClick={() => setState({ ...state, currentTab: 'jobs' })}
                          className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all shadow-sm"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'candidates':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full">
            {/* List Section */}
            <div className="lg:col-span-4 flex flex-col space-y-4">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      placeholder="Search name or skills..." 
                      value={state.filters.search}
                      onChange={(e) => setState({ ...state, filters: { ...state.filters, search: e.target.value } })}
                      className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-light focus:border-primary outline-none transition-all"
                    />
                  </div>
                  
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    onChange={handleFileUpload} 
                    className="hidden" 
                    accept=".pdf,.doc,.docx,.txt"
                  />
                  
                  <button 
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    title="Upload Resume"
                    className="p-2.5 bg-primary text-white rounded-xl hover:bg-primary-hover transition-all shadow-md shadow-primary/10 disabled:opacity-50"
                  >
                    {isUploading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <FileUp size={20} />
                    )}
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <select 
                    value={state.filters.status}
                    onChange={(e) => setState({ ...state, filters: { ...state.filters, status: e.target.value as any } })}
                    className="text-xs font-bold px-3 py-2 bg-white border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-primary-light"
                  >
                    <option value="ALL">Status: All</option>
                    <option value="PENDING">Pending</option>
                    <option value="SHORTLISTED">Shortlisted</option>
                    <option value="REJECTED">Rejected</option>
                  </select>

                  <select 
                    value={state.filters.minExperience}
                    onChange={(e) => setState({ ...state, filters: { ...state.filters, minExperience: parseInt(e.target.value) } })}
                    className="text-xs font-bold px-3 py-2 bg-white border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-primary-light"
                  >
                    <option value="0">Exp: Any</option>
                    <option value="2">Exp: 2Y+</option>
                    <option value="5">Exp: 5Y+</option>
                    <option value="8">Exp: 8Y+</option>
                  </select>

                  <button 
                    onClick={() => setState({ ...state, filters: { ...state.filters, isSourcedOnly: !state.filters.isSourcedOnly } })}
                    className={`text-xs font-bold px-3 py-2 rounded-lg border transition-all ${
                      state.filters.isSourcedOnly 
                        ? 'bg-primary text-white border-primary shadow-md' 
                        : 'bg-white text-gray-500 border-gray-100 hover:border-primary/20'
                    }`}
                  >
                    <div className="flex items-center space-x-1">
                      <Globe size={14} />
                      <span>Sourced Only</span>
                    </div>
                  </button>

                  <button 
                    onClick={() => setState({ ...state, filters: { status: 'ALL', search: '', minExperience: 0, skills: [], isSourcedOnly: false } })}
                    className="text-[10px] font-black uppercase text-gray-400 hover:text-primary transition-colors"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 scrollbar-hide">
                {filteredCandidates.length > 0 ? filteredCandidates.map(c => (
                  <CandidateListItem 
                    key={c.id} 
                    candidate={c} 
                    active={state.selectedCandidateId === c.id}
                    onClick={() => setState({ ...state, selectedCandidateId: c.id })}
                  />
                )) : (
                  <div className="text-center py-12 px-4 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
                    <p className="text-sm font-bold text-gray-400">No candidates match these filters.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Detail Section */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <AnimatePresence mode="wait">
                {selectedCandidate ? (
                  <motion.div 
                    key={selectedCandidate.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    className="p-8 flex flex-col h-full"
                  >
                    <div className="flex items-center justify-between mb-10 pb-8 border-b border-slate-50">
                      <div className="flex items-center space-x-6">
                        <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center text-white text-3xl font-black rotate-6 transition-transform shadow-xl shadow-slate-900/20">
                          {selectedCandidate.name.charAt(0)}
                        </div>
                        <div className="space-y-1">
                          <h6 className="text-[10px] font-black uppercase text-accent tracking-[0.3em]">Talent Mandate</h6>
                          <h2 className="text-4xl font-black text-slate-900 tracking-tight leading-none uppercase">{selectedCandidate.name}</h2>
                          <div className="flex items-center space-x-4 mt-3">
                            <span className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                              <MapPin size={12} className="mr-1.5 text-primary" /> Active Opportunity
                            </span>
                            <span className="flex items-center text-[10px] font-black text-slate-400 uppercase tracking-widest">
                              <Clock size={12} className="mr-1.5 text-primary" /> {selectedCandidate.experience}Y Strategic Tenure
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button 
                          onClick={() => handleScheduleNow(selectedCandidate.id)}
                          className="flex items-center space-x-2 px-6 py-3 bg-primary text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-lg active:scale-95"
                        >
                           <Video size={16} className="mr-1" /> Google Meet Sync
                        </button>
                        <button 
                          onClick={() => {
                            setCandidates(candidates.map(c => c.id === selectedCandidate.id ? { ...c, status: 'HIRED' } : c));
                            alert(`Success: ${selectedCandidate.name} has been approbated for the mandate.`);
                          }}
                          className="flex items-center space-x-2 px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-primary transition-all shadow-lg active:scale-95"
                        >
                           <CheckCircle2 size={16} className="mr-1" /> Approbate
                        </button>
                        <button 
                          onClick={() => {
                            setCandidates(candidates.map(c => c.id === selectedCandidate.id ? { ...c, status: 'REJECTED' } : c));
                            alert(`Candidate ${selectedCandidate.name} has been archived.`);
                          }}
                          className="flex items-center space-x-2 px-6 py-3 border-2 border-slate-100 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-red-100 hover:text-red-500 transition-all active:scale-95"
                        >
                           <XCircle size={16} className="mr-1" /> Release
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-8 flex-1 overflow-hidden">
                      <div className="col-span-2 space-y-8 overflow-y-auto pr-4 scrollbar-hide">
                        <section className="sutra-card p-10 rounded-[2.5rem] mb-8 relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
                             <BrainCircuit size={120} />
                          </div>
                          <div className="flex justify-between items-center mb-10">
                            <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.3em] flex items-center">
                              <Target size={18} className="mr-3 text-accent" />
                              AI Candidate Methodology
                            </h4>
                            {!state.screenings[selectedCandidate.id] ? (
                              <button 
                                onClick={() => handleScreenCandidate(selectedCandidate)}
                                disabled={isScreening}
                                className="bg-slate-900 text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center space-x-2 hover:bg-primary transition-all shadow-xl disabled:opacity-50"
                              >
                                {isScreening ? (
                                   <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                   <>
                                     <Sparkles size={14} className="text-accent" />
                                     <span>Initiate Deep Analysis</span>
                                   </>
                                )}
                              </button>
                            ) : (
                              <button 
                                onClick={() => handleScreenCandidate(selectedCandidate)}
                                disabled={isScreening}
                                className="text-[10px] font-black text-slate-400 hover:text-primary transition-colors uppercase tracking-[0.2em]"
                              >
                                {isScreening ? 'Analyzing...' : 'Refresh Analysis'}
                              </button>
                            )}
                          </div>

                          {state.screenings[selectedCandidate.id] ? (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
                              <div className="grid grid-cols-4 gap-4">
                                <div className="p-3 bg-primary-light rounded-2xl flex flex-col items-center justify-center">
                                  <span className="text-[10px] font-bold text-primary/60 uppercase">Score</span>
                                  <span className="text-2xl font-black text-primary">{state.screenings[selectedCandidate.id].score}%</span>
                                </div>
                                <div className="col-span-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl">
                                  <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">AI Verdict</p>
                                  <p className="text-xs font-medium text-slate-900 italic leading-relaxed">"{state.screenings[selectedCandidate.id].summary}"</p>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-4">
                                  <div>
                                    <p className="text-[10px] font-bold text-green-600 uppercase mb-2">Strengths</p>
                                    <ul className="space-y-1.5">
                                      {state.screenings[selectedCandidate.id].strengths.slice(0, 3).map((s, i) => (
                                        <li key={i} className="text-[11px] flex items-start text-gray-600">
                                          <CheckCircle2 size={12} className="mr-2 text-green-500 mt-0.5 shrink-0" /> {s}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div>
                                    <p className="text-[10px] font-bold text-amber-600 uppercase mb-2">Growth areas</p>
                                    <ul className="space-y-1.5">
                                      {state.screenings[selectedCandidate.id].weaknesses.slice(0, 3).map((w, i) => (
                                        <li key={i} className="text-[11px] flex items-start text-gray-600">
                                          <Plus size={12} className="mr-2 text-amber-500 mt-0.5 shrink-0" /> {w}
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                </div>

                                <div className="space-y-4">
                                  <div>
                                    <p className="text-[10px] font-bold text-primary uppercase mb-2">Matched Skills</p>
                                    <div className="flex flex-wrap gap-1.5">
                                      {state.screenings[selectedCandidate.id].matchedSkills.map(s => (
                                        <span key={s} className="px-2 py-0.5 bg-primary-light text-primary text-[10px] font-bold rounded">{s}</span>
                                      ))}
                                    </div>
                                  </div>
                                  <div className="p-3 bg-gray-50 rounded-xl">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Recruiter Action</p>
                                    <p className="text-[11px] font-bold text-gray-700">{state.screenings[selectedCandidate.id].recommendations[0]}</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="py-12 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center text-center px-4">
                              <BrainCircuit size={32} className="text-gray-200 mb-2" />
                              <p className="text-xs font-medium text-gray-400 max-w-[200px]">Run a smart screening to get a detailed AI evaluation of this candidate.</p>
                            </div>
                          )}
                        </section>

                        <section className="space-y-6">
                          <div className="flex items-center justify-between">
                            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center">
                              <Briefcase size={14} className="mr-2 text-primary" />
                              Career Timeline
                            </h4>
                          </div>
                          <div className="space-y-4">
                            {selectedCandidate.experienceHistory.map((exp, idx) => (
                              <motion.div 
                                key={idx} 
                                whileHover={{ x: 4 }}
                                className="group relative pl-8 border-l-2 border-gray-100 last:border-0 pb-8 last:pb-0"
                              >
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-primary group-hover:scale-125 transition-transform"></div>
                                <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm group-hover:border-primary/20 group-hover:shadow-md transition-all">
                                  <div className="flex justify-between items-start mb-2">
                                    <div>
                                      <h5 className="font-bold text-gray-900 leading-tight">{exp.role}</h5>
                                      <p className="text-sm text-primary font-bold">{exp.company}</p>
                                    </div>
                                    <span className="text-[10px] font-black text-gray-400 bg-gray-50 px-2.5 py-1 rounded-lg uppercase tracking-tight">
                                      {exp.period}
                                    </span>
                                  </div>
                                  <p className="text-xs text-gray-600 leading-relaxed font-medium">
                                    {exp.description}
                                  </p>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </section>

                        <section className="space-y-6">
                          <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center">
                            <Layers size={14} className="mr-2 text-primary" />
                            Project Portfolio
                          </h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {selectedCandidate.projects.length > 0 ? selectedCandidate.projects.map((project, idx) => (
                              <motion.div 
                                key={idx} 
                                whileHover={{ y: -4 }}
                                className="p-5 rounded-2xl border border-gray-100 bg-white hover:border-primary/20 hover:shadow-lg transition-all flex flex-col h-full"
                              >
                                <div className="flex justify-between items-start mb-3">
                                  <div className="p-2 bg-primary-light rounded-lg">
                                    <Folder size={16} className="text-primary" />
                                  </div>
                                  <ExternalLink size={14} className="text-gray-300 hover:text-primary cursor-pointer transition-colors" />
                                </div>
                                <h5 className="font-bold text-gray-900 mb-2 truncate">{project.title}</h5>
                                <p className="text-xs text-gray-500 mb-4 line-clamp-2 leading-relaxed flex-1">{project.description}</p>
                                <div className="flex flex-wrap gap-1.5">
                                  {project.technologies.slice(0, 3).map(tech => (
                                    <span key={tech} className="text-[9px] font-black text-primary bg-primary-light/50 px-2 py-0.5 rounded-md uppercase tracking-tighter">
                                      {tech}
                                    </span>
                                  ))}
                                  {project.technologies.length > 3 && (
                                    <span className="text-[9px] font-bold text-gray-400 px-1 py-0.5">+{project.technologies.length - 3}</span>
                                  )}
                                </div>
                              </motion.div>
                            )) : (
                              <div className="md:col-span-2 py-8 bg-gray-50/50 border-2 border-dashed border-gray-100 rounded-2xl flex flex-col items-center justify-center text-gray-400">
                                <span className="text-xs font-bold uppercase tracking-widest">No Projects Highlighted</span>
                              </div>
                            )}
                          </div>
                        </section>

                        <section>
                          <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center">
                            <BookOpen size={14} className="mr-2" />
                            Professional Skills
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {selectedCandidate.skills.map(skill => (
                              <span key={skill} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-xl text-xs font-bold font-mono">
                                {skill}
                              </span>
                            ))}
                          </div>
                        </section>

                        <section className="sutra-card p-10 rounded-[2.5rem]">
                          <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-[0.3em] mb-10 flex items-center">
                            <Coins size={18} className="mr-3 text-accent" />
                            Fiscal Analysis & Logistics
                          </h4>
                          <div className="grid grid-cols-2 gap-x-12 gap-y-8">
                            <div className="space-y-2">
                              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Current CTC</p>
                              <div className="flex items-baseline text-slate-900 border-b border-slate-50 pb-2">
                                <span className="text-xl font-black">₹{selectedCandidate.currentCTC}</span>
                                <span className="text-[10px] font-black text-slate-400 ml-1 uppercase">LPA</span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Target CTC</p>
                              <div className="flex items-baseline text-slate-900 border-b border-slate-50 pb-2">
                                <span className="text-xl font-black text-primary">₹{selectedCandidate.expectedCTC}</span>
                                <span className="text-[10px] font-black text-slate-400 ml-1 uppercase">LPA</span>
                                <span className="ml-3 text-[10px] font-black text-white bg-accent px-2 py-0.5 rounded-lg shadow-lg shadow-accent/10 tracking-widest">
                                  +{Math.round(((selectedCandidate.expectedCTC - selectedCandidate.currentCTC) / selectedCandidate.currentCTC) * 100)}%
                                </span>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Transition Time</p>
                              <div className="flex items-baseline text-slate-900 border-b border-slate-50 pb-2">
                                <span className="text-xl font-black">{selectedCandidate.noticePeriod}</span>
                                <span className="text-[10px] font-black text-slate-400 ml-1 uppercase">Days Notice</span>
                                {selectedCandidate.noticePeriod <= 30 && (
                                  <span className="ml-3 text-[10px] font-black text-white bg-primary px-2 py-0.5 rounded-lg shadow-lg shadow-primary/10 tracking-widest">Prime</span>
                                )}
                              </div>
                            </div>
                            <div className="space-y-2">
                              <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">Highest Pedigree</p>
                              <div className="flex items-center text-slate-900 border-b border-slate-50 pb-2 min-w-0">
                                <GraduationCap size={16} className="mr-2 text-primary" />
                                <span className="text-xs font-black truncate uppercase tracking-tight">{selectedCandidate.education?.degree || 'N/A'}</span>
                              </div>
                            </div>
                          </div>
                        </section>
                      </div>

                      <div className="space-y-8 overflow-y-auto pr-2">
                         <div className="sutra-card p-8 rounded-[2.5rem] space-y-6">
                            <h5 className="font-black text-[11px] uppercase tracking-[0.3em] text-slate-800">Secure Identity</h5>
                            
                            <div className="space-y-4">
                              <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                <div className="p-2 bg-white rounded-xl shadow-sm text-primary">
                                  <Mail size={16} />
                                </div>
                                <span className="text-[11px] font-black text-slate-600 truncate uppercase tracking-tighter">{selectedCandidate.email}</span>
                              </div>
                              <div className="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-100">
                                <div className="p-2 bg-white rounded-xl shadow-sm text-primary">
                                  <Phone size={16} />
                                </div>
                                <span className="text-[11px] font-black text-slate-600 uppercase tracking-tighter">{selectedCandidate.phone}</span>
                              </div>
                            </div>

                            <div className="pt-4 border-t border-slate-50 space-y-4">
                              <h6 className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Strategic Profiles</h6>
                              <div className="space-y-3">
                                <div className="group relative">
                                  <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-2xl border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all">
                                    <Linkedin size={18} className="text-[#0077B5] shrink-0" />
                                    <input 
                                      type="text"
                                      placeholder="Connect URL"
                                      value={selectedCandidate.personalDetails.linkedIn || ''}
                                      onChange={(e) => handleUpdateCandidatePersonalDetails(selectedCandidate.id, { linkedIn: e.target.value })}
                                      className="w-full bg-transparent border-none outline-none text-[11px] font-black text-slate-900 placeholder:text-slate-300 uppercase tracking-tighter"
                                    />
                                    {selectedCandidate.personalDetails.linkedIn && (
                                      <a 
                                        href={`https://${selectedCandidate.personalDetails.linkedIn.replace(/^https?:\/\//, '')}`} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors shrink-0"
                                      >
                                        <ExternalLink size={14} />
                                      </a>
                                    )}
                                  </div>
                                </div>

                                <div className="group relative">
                                  <div className="flex items-center space-x-3 p-3 bg-slate-50 rounded-2xl border border-transparent focus-within:border-primary/30 focus-within:bg-white transition-all">
                                    <Github size={18} className="text-slate-900 shrink-0" />
                                    <input 
                                      type="text"
                                      placeholder="Artifacts URL"
                                      value={selectedCandidate.personalDetails.github || ''}
                                      onChange={(e) => handleUpdateCandidatePersonalDetails(selectedCandidate.id, { github: e.target.value })}
                                      className="w-full bg-transparent border-none outline-none text-[11px] font-black text-slate-900 placeholder:text-slate-300 uppercase tracking-tighter"
                                    />
                                    {selectedCandidate.personalDetails.github && (
                                      <a 
                                        href={`https://${selectedCandidate.personalDetails.github.replace(/^https?:\/\//, '')}`} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors shrink-0"
                                      >
                                        <ExternalLink size={14} />
                                      </a>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                         </div>

                         <div className="sutra-card p-8 rounded-[2rem] space-y-6">
                            <h5 className="font-black text-[11px] uppercase tracking-[0.3em] text-slate-800">Mandate Documents</h5>
                            
                            <div className="space-y-4">
                              <button 
                                onClick={() => {
                                  if (selectedCandidate.resumeUrl) {
                                    window.open(selectedCandidate.resumeUrl, '_blank');
                                  } else {
                                    alert('Resume artifact not yet synchronized for this candidate blueprint.');
                                  }
                                }}
                                className="w-full flex items-center justify-between p-4 bg-slate-900 text-white rounded-2xl hover:bg-primary transition-all text-[11px] font-black uppercase tracking-widest group shadow-lg shadow-slate-900/10"
                              >
                                <div className="flex items-center space-x-3">
                                  <FileText size={18} className="text-accent" />
                                  <span className="truncate">{currentResumeName(selectedCandidate)}</span>
                                </div>
                                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                              </button>
                            </div>

                            <div className="pt-2">
                              <label className="w-full h-32 border-2 border-dashed border-slate-100 rounded-3xl flex flex-col items-center justify-center space-y-3 cursor-pointer hover:border-primary hover:bg-slate-50 transition-all group disabled:opacity-50">
                                {isUploading ? (
                                  <div className="flex flex-col items-center space-y-3">
                                    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                                    <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Archiving...</span>
                                  </div>
                                ) : (
                                  <>
                                    <div className="p-3 bg-slate-50 rounded-2xl group-hover:bg-white group-hover:shadow-md transition-all text-slate-300 group-hover:text-primary">
                                        <Plus size={24} />
                                    </div>
                                    <span className="text-[10px] font-black text-slate-400 group-hover:text-slate-900 uppercase tracking-widest">Update Master Resume</span>
                                  </>
                                )}
                                <input 
                                  type="file" 
                                  className="hidden" 
                                  onChange={handleUpdateCandidateResume}
                                  accept=".pdf,.doc,.docx"
                                  disabled={isUploading}
                                />
                              </label>
                            </div>
                         </div>

                         <div className="bg-secondary rounded-2xl p-5 text-white shadow-lg shadow-secondary/10 flex flex-col items-center text-center space-y-3">
                            <Calendar size={32} />
                            <div>
                              <p className="font-bold">Next Step: Interview</p>
                              <p className="text-[10px] opacity-80">Automated scheduling enabled</p>
                            </div>
                            <button 
                              onClick={() => handleScheduleNow(selectedCandidate.id)}
                              className="w-full py-2 bg-white text-secondary rounded-xl font-bold text-xs hover:bg-gray-50 transition-all"
                            >
                              Schedule Now
                            </button>
                         </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex-1 flex flex-col items-center justify-center text-gray-400 space-y-4">
                    <Users size={64} strokeWidth={1} />
                    <p className="font-medium">Select a candidate to view their profile</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        );

      case 'create-job':
        return (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-8 animate-in duration-500"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Create Job Posting</h2>
                <p className="text-gray-500">Define the requirements for your new role.</p>
              </div>
              <button 
                onClick={() => setState({ ...state, currentTab: 'dashboard' })}
                className="text-gray-400 hover:text-gray-900 font-bold text-sm flex items-center"
              >
                <X size={18} className="mr-1" /> Cancel
              </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden divide-y divide-gray-50">
              <section className="p-8 space-y-6">
                <h3 className="text-sm font-black text-primary uppercase tracking-widest flex items-center">
                  <Briefcase size={16} className="mr-2" /> Basic Details
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase">Job Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Senior Frontend Engineer"
                      className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary-light focus:border-primary outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase">Department</label>
                    <select className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary-light focus:border-primary outline-none transition-all font-medium appearance-none">
                      <option>Engineering</option>
                      <option>Product</option>
                      <option>Design</option>
                      <option>Marketing</option>
                      <option>Sales</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase">Location</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Bangalore, KA (Remote)"
                      className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary-light focus:border-primary outline-none transition-all font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase">Employment Type</label>
                    <select className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary-light focus:border-primary outline-none transition-all font-medium appearance-none">
                      <option>Full-time</option>
                      <option>Contract</option>
                      <option>Part-time</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase">Contact Email</label>
                    <input 
                      type="email" 
                      value={jobEmail}
                      onChange={(e) => {
                        setJobEmail(e.target.value);
                        if (emailError) validateEmail(e.target.value);
                      }}
                      onBlur={(e) => validateEmail(e.target.value)}
                      placeholder="hiring@company.com"
                      className={`w-full px-4 py-3 bg-gray-50/50 border ${emailError ? 'border-red-500 bg-red-50/30' : 'border-gray-200'} rounded-xl focus:ring-4 focus:ring-primary-light focus:border-primary outline-none transition-all font-medium`}
                    />
                    {emailError && <p className="text-[10px] font-bold text-red-500 mt-1">{emailError}</p>}
                  </div>
                </div>
              </section>

              <section className="p-8 space-y-6 bg-gray-50/30">
                <h3 className="text-sm font-black text-primary uppercase tracking-widest flex items-center">
                  <IndianRupee size={16} className="mr-2" /> Compensation & Experience
                </h3>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-gray-500 uppercase">Experience (Years)</label>
                    <div className="flex items-center space-x-4">
                      <input type="number" placeholder="Min" className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-primary outline-none" />
                      <span className="text-gray-300">to</span>
                      <input type="number" placeholder="Max" className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-primary outline-none" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-gray-500 uppercase">Salary Range (LPA)</label>
                    <div className="flex items-center space-x-4">
                      <div className="relative flex-1">
                        <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="number" placeholder="Min" className="w-full pl-8 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-primary outline-none" />
                      </div>
                      <span className="text-gray-300">to</span>
                      <div className="relative flex-1">
                        <IndianRupee size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input type="number" placeholder="Max" className="w-full pl-8 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:border-primary outline-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="p-8 space-y-6">
                <h3 className="text-sm font-black text-primary uppercase tracking-widest flex items-center">
                  <FileText size={16} className="mr-2" /> Role Specifications
                </h3>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase">Job Description</label>
                  <textarea 
                    rows={5}
                    placeholder="Describe the role, responsibilities, and team culture..."
                    className="w-full px-4 py-3 bg-gray-50/50 border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary-light focus:border-primary outline-none transition-all font-medium resize-none"
                  ></textarea>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-gray-500 uppercase">Skill Requirements</label>
                    <button 
                      onClick={() => {
                        if(newRequirement.trim()) {
                          setJobRequirements([...jobRequirements, newRequirement]);
                          setNewRequirement('');
                        }
                      }}
                      className="text-primary font-bold text-xs hover:underline flex items-center"
                    >
                      <Plus size={14} className="mr-1" /> Add Requirement
                    </button>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <input 
                        type="text" 
                        value={newRequirement}
                        onChange={(e) => setNewRequirement(e.target.value)}
                        placeholder="e.g. 5+ years of React experience" 
                        className="flex-1 px-4 py-2.5 bg-gray-50/50 border border-gray-200 rounded-xl outline-none focus:border-primary transition-all" 
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            if(newRequirement.trim()) {
                              setJobRequirements([...jobRequirements, newRequirement]);
                              setNewRequirement('');
                            }
                          }
                        }}
                      />
                    </div>
                    {jobRequirements.map((req, i) => (
                      <div key={i} className="flex items-center space-x-2 animate-in slide-in-from-left-4 duration-300">
                        <div className="flex-1 px-4 py-2.5 bg-gray-50 border border-transparent rounded-xl text-sm font-medium text-slate-600">
                           {req}
                        </div>
                        <button 
                          onClick={() => setJobRequirements(jobRequirements.filter((_, idx) => idx !== i))}
                          className="p-2.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <footer className="p-8 bg-gray-50/50 flex justify-end space-x-4">
                 <button 
                   onClick={() => setState({ ...state, currentTab: 'dashboard' })}
                   className="px-6 py-2.5 font-bold text-gray-500 hover:text-gray-900 transition-colors"
                 >
                   Discard
                 </button>
                 <button 
                  onClick={() => {
                    if (validateEmail(jobEmail)) {
                      setState({ ...state, currentTab: 'dashboard' });
                      setJobEmail(''); 
                    }
                  }}
                  className="px-8 py-2.5 bg-primary text-white rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-primary/10 hover:bg-primary-hover transition-all active:scale-95"
                >
                   <Save size={20} />
                   <span>Publish Listing</span>
                 </button>
              </footer>
            </div>
          </motion.div>
        );

      case 'jobs':
        const currentJobForMatch = MOCK_JOBS.find(j => j.id === state.selectedJobId) || (filteredJobs.length > 0 ? filteredJobs[0] : MOCK_JOBS[0]);
        const jobMatchesList = state.jobMatches[currentJobForMatch.id] || [];

        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full animate-in fade-in duration-500">
            {/* Jobs List */}
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-xl font-bold text-gray-900">Active Openings</h3>
                <span className="text-xs font-bold text-gray-400">{filteredJobs.length} Positions</span>
              </div>

              <div className="px-2 space-y-3">
                <div className="flex flex-wrap gap-2">
                  <select 
                    value={state.jobFilters.status}
                    onChange={(e) => setState({ ...state, jobFilters: { ...state.jobFilters, status: e.target.value as any } })}
                    className="flex-1 text-[10px] font-black uppercase text-gray-500 bg-white border border-gray-100 rounded-lg px-2 py-2 outline-none focus:border-primary transition-all"
                  >
                    <option value="ALL">All Status</option>
                    <option value="Open">Open</option>
                    <option value="Closed">Closed</option>
                    <option value="Draft">Draft</option>
                  </select>
                  <select 
                    value={state.jobFilters.type}
                    onChange={(e) => setState({ ...state, jobFilters: { ...state.jobFilters, type: e.target.value as any } })}
                    className="flex-1 text-[10px] font-black uppercase text-gray-500 bg-white border border-gray-100 rounded-lg px-2 py-2 outline-none focus:border-primary transition-all"
                  >
                    <option value="ALL">All Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Remote">Remote</option>
                  </select>
                  <select 
                    value={state.jobFilters.minExperience}
                    onChange={(e) => setState({ ...state, jobFilters: { ...state.jobFilters, minExperience: Number(e.target.value) } })}
                    className="flex-1 text-[10px] font-black uppercase text-gray-500 bg-white border border-gray-100 rounded-lg px-2 py-2 outline-none focus:border-primary transition-all"
                  >
                    <option value="0">All Exp.</option>
                    <option value="2">2+ Years</option>
                    <option value="5">5+ Years</option>
                    <option value="8">8+ Years</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-320px)] pr-2 scrollbar-hide">
                {filteredJobs.length > 0 ? (
                  filteredJobs.map(job => (
                    <div 
                      key={job.id} 
                      onClick={() => setState({ ...state, selectedJobId: job.id })}
                      className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                        state.selectedJobId === job.id 
                          ? 'bg-primary-light border-primary/20 shadow-sm' 
                          : 'bg-white border-gray-100 hover:border-primary/20 shadow-sm'
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                         <span className="text-[10px] font-black uppercase text-primary bg-primary-light px-2 py-1 rounded">{job.department}</span>
                         <span className="text-[10px] font-bold text-gray-400">{job.type}</span>
                      </div>
                      <h4 className="font-bold text-gray-900 leading-tight">{job.title}</h4>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-xs text-gray-400 flex items-center">
                           <MapPin size={12} className="mr-1" /> {job.location}
                        </p>
                        <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded ${
                          job.status === 'Open' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'
                        }`}>{job.status}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center h-48 text-center space-y-2 text-gray-400">
                    <Search size={32} strokeWidth={1} />
                    <p className="text-sm font-medium">No results found for current filters</p>
                    <button 
                      onClick={() => setState({ ...state, jobFilters: { type: 'ALL', status: 'ALL', minExperience: 0 } })}
                      className="text-[10px] font-black uppercase text-primary hover:underline"
                    >
                      Clear Filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Job Details & Matching */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
                <header className="p-8 border-b border-gray-50 flex justify-between items-start">
                  <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">{currentJobForMatch.title}</h2>
                    <div className="flex items-center space-x-4 mt-2 text-sm font-medium text-gray-400">
                      <span className="flex items-center"><MapPin size={16} className="mr-1" /> {currentJobForMatch.location}</span>
                      <span className="flex items-center"><IndianRupee size={16} className="mr-1" /> {currentJobForMatch.salaryRange.min}-{currentJobForMatch.salaryRange.max} LPA</span>
                      <span className="bg-green-50 text-green-600 px-2 py-0.5 rounded text-[10px] font-bold uppercase">{currentJobForMatch.status}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <button 
                      onClick={() => {
                        if(confirm('Are you sure you want to archive this interview mandate? All associated data will be encrypted and stored.')) {
                          // Logic to delete job would go here
                          alert('Mandate archived.');
                        }
                      }}
                      className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                      title="Archive Mandate"
                    >
                      <Trash2 size={20} />
                    </button>
                    <button 
                      onClick={() => setState({ ...state, currentTab: 'create-job' })}
                      className="p-3 text-slate-300 hover:text-primary hover:bg-primary-light rounded-2xl transition-all"
                      title="Edit Mandate"
                    >
                      <Settings size={20} />
                    </button>
                    <button 
                      onClick={() => handleSourceCandidates(currentJobForMatch)}
                      disabled={isSourcing}
                      className="bg-gray-50 text-secondary px-4 py-3 rounded-xl font-bold flex items-center space-x-2 border border-gray-100 hover:bg-gray-100 transition-all disabled:opacity-50"
                    >
                      {isSourcing ? (
                        <div className="w-5 h-5 border-2 border-secondary border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <Globe size={18} />
                          <span>AI External Source</span>
                        </>
                      )}
                    </button>
                    <button 
                      onClick={() => handleRunAIMatch(currentJobForMatch)}
                      disabled={isMatching}
                      className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center space-x-2 shadow-lg shadow-primary/10 hover:bg-primary-hover transition-all disabled:opacity-50"
                    >
                    {isMatching ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <BrainCircuit size={20} />
                        <span>Run AI Smart Match</span>
                      </>
                    )}
                  </button>
                </div>
              </header>

                <div className="flex-1 p-8 overflow-y-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-6 flex-1">
                         <h5 className="text-xs font-black text-gray-400 uppercase tracking-widest">Requirements</h5>
                         <ul className="space-y-3">
                           {currentJobForMatch.requirements.map((req, i) => (
                             <li key={i} className="flex items-start text-sm text-gray-600 font-medium">
                               <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 mr-3 shrink-0"></div>
                               {req}
                             </li>
                           ))}
                         </ul>
                      </div>

                      <div className="space-y-6 flex-1">
                         <div className="flex items-center justify-between">
                           <h5 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center">
                             <Sparkles size={14} className="mr-2 text-amber-500" /> Top AI Recommendations
                           </h5>
                           
                           {jobMatchesList.length > 0 && (
                             <div className="flex items-center space-x-2">
                               <select 
                                 value={state.matchFilter.minScore}
                                 onChange={(e) => setState({ ...state, matchFilter: { ...state.matchFilter, minScore: Number(e.target.value) } })}
                                 className="text-[10px] font-bold text-gray-400 bg-transparent border-none outline-none cursor-pointer hover:text-primary transition-colors"
                               >
                                 <option value="0">All Scores</option>
                                 <option value="70">70% +</option>
                                 <option value="80">80% +</option>
                                 <option value="90">90% +</option>
                               </select>
                               <span className="text-[10px] text-gray-200">|</span>
                               <input 
                                 placeholder="Skill filter..."
                                 value={state.matchFilter.requiredSkill}
                                 onChange={(e) => setState({ ...state, matchFilter: { ...state.matchFilter, requiredSkill: e.target.value } })}
                                 className="text-[10px] font-bold text-gray-400 bg-transparent border-none outline-none w-20 hover:text-primary transition-colors"
                               />
                             </div>
                           )}
                         </div>
                         
                         {jobMatchesList.length > 0 ? (
                           <div className="space-y-4">
                             {jobMatchesList
                               .filter(m => m.score >= state.matchFilter.minScore)
                               .filter(m => !state.matchFilter.requiredSkill || 
                                          m.matchedSkills.some(s => s.toLowerCase().includes(state.matchFilter.requiredSkill.toLowerCase())))
                               .slice(0, 10).map((match, i) => {
                               const candidate = candidates.find(c => c.id === match.candidateId);
                               return (
                                 <div key={i} className="bg-gray-50/50 p-5 rounded-2xl border border-gray-100 space-y-3">
                                   <div className="flex justify-between items-center">
                                      <div className="flex items-center space-x-3">
                                        <img src={candidate?.avatar} className="w-8 h-8 rounded-full bg-primary-light" />
                                        <div>
                                          <span className="font-bold text-gray-900 block leading-none">{candidate?.name}</span>
                                          <span className="text-[10px] text-gray-400 font-medium">{candidate?.role}</span>
                                        </div>
                                      </div>
                                      <div className="text-right">
                                        <span className="text-xl font-black text-primary leading-none block">{match.score}%</span>
                                        <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">Compatibility</span>
                                      </div>
                                   </div>
                                   
                                   <div className="space-y-2">
                                     <p className="text-[11px] text-gray-500 italic leading-snug">"{match.reasoning}"</p>
                                     <div className="flex flex-wrap gap-1">
                                       {match.matchedSkills.slice(0, 4).map(s => (
                                         <span key={s} className="px-2 py-0.5 bg-green-50 text-green-600 text-[8px] font-bold rounded uppercase tracking-tighter flex items-center">
                                           <CheckCircle2 size={8} className="mr-1" /> {s}
                                         </span>
                                       ))}
                                       {match.missingSkills.length > 0 && (
                                         <span className="px-2 py-0.5 bg-amber-50 text-amber-600 text-[8px] font-bold rounded uppercase tracking-tighter flex items-center">
                                           <Minus size={8} className="mr-1" /> {match.missingSkills.length} missing
                                         </span>
                                       )}
                                       <button 
                                         onClick={() => setState({ ...state, selectedCandidateId: match.candidateId, currentTab: 'candidates' })}
                                         className="ml-auto text-[10px] font-black text-primary uppercase hover:underline"
                                       >
                                         View Profile
                                       </button>
                                     </div>
                                   </div>
                                 </div>
                               );
                             })}
                             {jobMatchesList.filter(m => m.score >= state.matchFilter.minScore).length === 0 && (
                               <p className="text-xs text-gray-400 italic text-center py-8">No matches found with current score filters.</p>
                             )}
                           </div>
                         ) : (
                           <div className="flex flex-col items-center justify-center h-48 text-center space-y-3 border-2 border-dashed border-gray-100 rounded-3xl p-8">
                             <BrainCircuit size={32} className="text-gray-200" />
                             <p className="text-xs font-medium text-gray-400 italic">Run AI Smart Match to analyze all candidates against this job description and get instant ranking.</p>
                           </div>
                         )}
                      </div>
                    </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'analytics':
        return <AnalyticsTab />;

      case 'simulation':
        return <InterviewSimulation jobs={MOCK_JOBS} />;

      case 'interviews':
        return (
          <div className="space-y-8">
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black text-gray-900 tracking-tight">Interview Calendar</h2>
                <p className="text-gray-500">Coordinate and schedule candidate evaluations.</p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="bg-white border border-gray-100 rounded-xl p-1 flex">
                   <button className="px-4 py-1.5 bg-primary text-white rounded-lg text-xs font-bold shadow-sm">Upcoming</button>
                   <button className="px-4 py-1.5 text-gray-500 rounded-lg text-xs font-bold hover:bg-gray-50">Past</button>
                </div>
              </div>
            </header>

            <div className="grid lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 space-y-6">
                 {state.interviews.length > 0 ? (
                   <div className="space-y-4">
                     {state.interviews.map(interview => {
                       const candidate = candidates.find(c => c.id === interview.candidateId);
                       const job = MOCK_JOBS.find(j => j.id === interview.jobId);
                       return (
                         <div key={interview.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-start space-x-6 hover:shadow-md transition-all group">
                            <div className="w-16 h-16 bg-primary-light rounded-2xl flex flex-col items-center justify-center text-primary border border-primary/10">
                               <span className="text-[10px] font-black uppercase">{new Date(interview.startTime).toLocaleString('en-US', { month: 'short' })}</span>
                               <span className="text-xl font-black">{new Date(interview.startTime).getDate()}</span>
                            </div>
                            <div className="flex-grow">
                               <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="font-bold text-lg text-gray-900">{candidate?.name}</h4>
                                    <p className="text-xs font-bold text-primary uppercase tracking-widest">{interview.type} Interview</p>
                                  </div>
                                  <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-widest ${
                                    interview.status === 'CONFIRMED' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                                  }`}>
                                    {interview.status}
                                  </span>
                               </div>
                               <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500 font-medium">
                                  <div className="flex items-center">
                                     <Briefcase size={14} className="mr-1.5 text-gray-400" />
                                     {job?.title}
                                  </div>
                                  <div className="flex items-center">
                                     <Clock size={14} className="mr-1.5 text-gray-400" />
                                     {new Date(interview.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(interview.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                  </div>
                                  {interview.meetingLink && (
                                    <a href={interview.meetingLink} target="_blank" rel="noreferrer" className="flex items-center text-primary hover:underline">
                                       <Video size={14} className="mr-1.5" />
                                       Join Meeting
                                    </a>
                                  )}
                               </div>
                            </div>
                            <button 
                              onClick={() => {
                                if(confirm('Are you sure you want to terminate this interview mandate?')) {
                                  setState(prev => ({
                                    ...prev,
                                    interviews: prev.interviews.filter(i => i.id !== interview.id)
                                  }));
                                }
                              }}
                              className="p-2 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50 rounded-lg text-gray-400 hover:text-red-500"
                            >
                               <Trash2 size={18} />
                            </button>
                         </div>
                       );
                     })}
                   </div>
                 ) : (
                   <div className="bg-white border-2 border-dashed border-gray-100 rounded-[2.5rem] p-12 flex flex-col items-center justify-center text-center space-y-4">
                      <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                         <Calendar size={40} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">No scheduled interviews</h3>
                        <p className="text-sm text-gray-500 max-w-xs mx-auto">Interviews will appear here once you've proposed slots and confirmed with candidates.</p>
                      </div>
                      <button 
                        onClick={() => setState({ ...state, currentTab: 'candidates' })}
                        className="px-6 py-2 bg-gray-900 text-white rounded-xl text-sm font-bold active:scale-95 transition-all"
                      >
                         Go to Candidates
                      </button>
                   </div>
                 )}
               </div>

               <div className="space-y-6">
                  <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
                     <h3 className="text-xl font-bold">Manager Availability</h3>
                     <p className="text-xs text-gray-400 font-medium leading-relaxed uppercase tracking-widest">Connected Calendars</p>
                     
                     <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                           <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-full bg-primary-light" />
                              <span className="text-sm font-bold">Vikram (CTO)</span>
                           </div>
                           <div className="w-2 h-2 rounded-full bg-green-500 shadow-sm shadow-green-200" />
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-gray-100">
                           <div className="flex items-center space-x-3">
                              <div className="w-8 h-8 rounded-full bg-purple-100" />
                              <span className="text-sm font-bold">Priya (Product)</span>
                           </div>
                           <div className="w-2 h-2 rounded-full bg-green-500 shadow-sm shadow-green-200" />
                        </div>
                     </div>

                     <div className="pt-4 space-y-4 border-t border-gray-50">
                        <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center">
                          <Sparkles size={14} className="mr-2 text-amber-500" /> Suggested Slots
                        </h4>
                        <div className="space-y-3">
                           {[
                             { day: 'Tomorrow', time: '11:00 AM' },
                             { day: 'Friday', time: '02:30 PM' },
                             { day: 'Monday', time: '10:00 AM' }
                           ].map((slot, i) => (
                             <div key={i} className="flex items-center justify-between text-xs">
                                <div className="font-bold text-gray-700">
                                   <span className="text-primary font-black mr-2">{slot.day}</span>
                                   {slot.time}
                                </div>
                                <button 
                                  onClick={() => {
                                    alert(`Slot for ${slot.day} at ${slot.time} chosen. Synchronizing with manager calendars...`);
                                  }}
                                  className="text-[10px] font-black uppercase text-primary hover:underline"
                                >
                                  Pick
                                </button>
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="bg-gradient-to-br from-primary to-secondary p-8 rounded-[2.5rem] text-white shadow-xl shadow-primary/10 space-y-4">
                     <BrainCircuit size={32} className="text-white/20" />
                     <h3 className="text-xl font-bold leading-tight">AI Auto-Scheduling Enabled</h3>
                     <p className="text-xs text-white/70 font-medium leading-relaxed">
                        I am monitoring hiring manager calendars and candidate preferences to find the perfect overlap automatically.
                     </p>
                  </div>
               </div>
            </div>
          </div>
        );

      case 'settings':
        return <SettingsTab />;

      default:
        return <div className="flex items-center justify-center h-full text-gray-400">Section Under Development</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900 selection:bg-primary-light selection:text-primary">
      {/* Sidebar - Track B Feature */}
      <nav className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-100 transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex items-center space-x-3 mb-12 px-2">
            <div className="p-2.5 bg-primary rounded-xl text-white shadow-xl shadow-primary/20 rotate-3 group-hover:rotate-0 transition-transform">
              <Sparkles size={24} />
            </div>
            <span className="text-xl font-black tracking-tighter text-slate-900 uppercase">Multi<span className="text-accent underline decoration-2 underline-offset-4">Recruit</span></span>
          </div>

          <div className="space-y-2 flex-grow">
            <SidebarItem 
              icon={LayoutDashboard} 
              label="Dashboard" 
              isActive={state.currentTab === 'dashboard'} 
              onClick={() => setState({ ...state, currentTab: 'dashboard' })} 
            />
            <SidebarItem 
              icon={BriefcaseBusiness} 
              label="Job Openings" 
              isActive={state.currentTab === 'jobs'} 
              onClick={() => setState({ ...state, currentTab: 'jobs' })} 
            />
            <SidebarItem 
              icon={Users} 
              label="Candidates" 
              isActive={state.currentTab === 'candidates' || !!state.selectedCandidateId} 
              onClick={() => setState({ ...state, currentTab: 'candidates' })} 
            />
            <SidebarItem 
              icon={Calendar} 
              label="Interviews" 
              isActive={state.currentTab === 'interviews'} 
              onClick={() => setState({ ...state, currentTab: 'interviews' })} 
            />
            <SidebarItem 
              icon={BarChart3} 
              label="Analytics" 
              isActive={state.currentTab === 'analytics'} 
              onClick={() => setState({ ...state, currentTab: 'analytics' })} 
            />
            <SidebarItem 
              icon={BrainCircuit} 
              label="AI Simulation" 
              isActive={state.currentTab === 'simulation'} 
              onClick={() => setState({ ...state, currentTab: 'simulation' })} 
            />
          </div>

          <div className="pt-8 border-t border-gray-100">
            <SidebarItem 
              icon={Settings} 
              label="Settings" 
              isActive={state.currentTab === 'settings'} 
              onClick={() => setState({ ...state, currentTab: 'settings' })} 
            />
          </div>

          <div className="pt-8 mt-8 border-t border-slate-50 space-y-4">
            <div className="flex items-center space-x-3 px-2 mb-6">
              <img src={user?.avatar} alt="Profile" className="w-10 h-10 rounded-xl shadow-lg shadow-slate-200" />
              <div className="min-w-0">
                <p className="text-xs font-black text-slate-900 truncate uppercase tracking-tight">{user?.name}</p>
                <p className="text-[10px] font-bold text-slate-400 truncate tracking-tight">{user?.email}</p>
              </div>
            </div>
            <button 
              onClick={logout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-bold group"
            >
              <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
              <span className="text-sm tracking-tight">Terminate Session</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isSidebarOpen ? 'lg:ml-64' : 'ml-0'}`}>
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg lg:hidden">
              <Menu size={24} />
            </button>
              <div className="hidden sm:flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 w-96 group focus-within:border-primary focus-within:ring-4 focus-within:ring-primary/5 transition-all">
                <Search size={18} className="text-gray-400 group-hover:text-primary transition-colors" />
                <input 
                  type="text" 
                  placeholder="Global search..." 
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && globalSearch) {
                      setState({ ...state, currentTab: 'candidates', filters: { ...state.filters, search: globalSearch } });
                      setGlobalSearch('');
                    }
                  }}
                  className="bg-transparent border-none outline-none w-full ml-3 text-sm" 
                />
              </div>
            </div>
  
            <div className="flex items-center space-x-4 relative">
              <button 
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative p-2.5 text-gray-500 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-white"></span>
              </button>

              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute top-full right-0 mt-4 w-80 bg-white border border-slate-100 rounded-[2rem] shadow-2xl z-50 p-6 overflow-hidden"
                  >
                    <div className="flex items-center justify-between mb-6">
                       <h4 className="text-sm font-black uppercase tracking-tight">Signal Feed</h4>
                       <button onClick={() => setIsNotificationsOpen(false)} className="text-slate-400 hover:text-slate-900"><X size={16} /></button>
                    </div>
                    <div className="space-y-4">
                       {[
                         { title: 'New Match', desc: 'Siddharth scored 94% for React Role', time: '2m' },
                         { title: 'Slot Confirmed', desc: 'Priya confirmed Fri 2:30 PM', time: '15m' },
                         { title: 'Job Live', desc: 'UX Lead position is now active', time: '1h' },
                       ].map((n, i) => (
                         <div key={i} className="group cursor-pointer">
                            <div className="flex justify-between items-start">
                               <p className="text-xs font-black uppercase text-slate-800">{n.title}</p>
                               <span className="text-[10px] font-bold text-slate-400">{n.time} ago</span>
                            </div>
                            <p className="text-[11px] text-slate-500 mt-1 font-medium group-hover:text-primary transition-colors">{n.desc}</p>
                            {i < 2 && <div className="mt-4 border-b border-slate-50" />}
                         </div>
                       ))}
                    </div>
                    <button className="w-full mt-6 py-3 bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">Clear All Signals</button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex items-center space-x-3 pl-4 border-l border-gray-100">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-gray-900 leading-none">{user?.name}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Acquisition Partner</p>
                </div>
                <div className="w-10 h-10 bg-gradient-to-tr from-primary to-primary-hover rounded-xl flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20 overflow-hidden">
                  {user?.avatar ? (
                    <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                  ) : (
                    user?.name.split(' ').map(n => n[0]).join('').toUpperCase()
                  )}
                </div>
              </div>
            </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 max-w-7xl mx-auto w-full">
          {renderContent()}
        </div>

        {/* Floating Chat Toggle */}
        <button 
          onClick={() => setState(prev => ({ ...prev, isChatOpen: !prev.isChatOpen }))}
          className="fixed bottom-6 right-6 p-4 bg-primary text-white rounded-2xl shadow-2xl shadow-primary/30 hover:scale-110 active:scale-95 transition-all z-40"
        >
          {state.isChatOpen ? <X size={24} /> : <FileText size={24} />}
        </button>

        <ChatBot 
          isOpen={state.isChatOpen} 
          onClose={() => setState({ ...state, isChatOpen: false })} 
          messages={state.chatMessages}
          onSendMessage={handleSendMessage}
        />
      </main>
    </div>
  );
}
