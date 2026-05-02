import React, { useState } from 'react';
import { 
  User, 
  Bell, 
  Shield, 
  Globe, 
  Mail, 
  Lock, 
  Smartphone, 
  Eye, 
  EyeOff, 
  Save, 
  CheckCircle2, 
  AlertCircle,
  Video,
  Calendar,
  Cloud,
  ChevronRight,
  Camera,
  Sparkles,
  BrainCircuit,
  FileText,
  BarChart3,
  Github
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

const SettingsTab: React.FC = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState<'profile' | 'notifications' | 'security' | 'integrations'>('profile');
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState([
    { id: 'match', title: 'Neural Match Alerts', desc: 'Instant notification when a candidate score exceeds 90%', icon: BrainCircuit, active: true },
    { id: 'transcript', title: 'Interview Transcripts', desc: 'Receive full AI-summarized transcript after every simulation', icon: FileText, active: true },
    { id: 'report', title: 'Sourcing Reports', desc: 'End-of-day digest of all AI-sourced candidates in the pipeline', icon: BarChart3, active: false },
    { id: 'meet', title: 'Meet-Sync Updates', desc: 'Notifications for Google Meet schedule changes and confirmations', icon: Video, active: true },
  ]);

  const toggleNotification = (id: string) => {
    setNotificationSettings(prev => prev.map(n => n.id === id ? { ...n, active: !n.active } : n));
  };

  const [integrations, setIntegrations] = useState([
    { id: 'meet', name: 'Google Meet-Sync', desc: 'Automatic link generation for evaluations.', icon: Video, connected: true, color: 'text-blue-500' },
    { id: 'outlook', name: 'Outlook Calendar', desc: 'Sync candidate schedules in real-time.', icon: Calendar, connected: false, color: 'text-blue-600' },
    { id: 'github', name: 'GitHub Enterprise', desc: 'Verify candidate repositories automatically.', icon: Github, connected: true, color: 'text-slate-900' },
    { id: 'aws', name: 'AWS Talent Pool', desc: 'Archive candidate blueprints securely.', icon: Cloud, connected: false, color: 'text-orange-500' },
  ]);

  const toggleIntegration = (id: string) => {
    setIntegrations(prev => prev.map(integration => {
      if (integration.id === id) {
        const newState = !integration.connected;
        if (newState) {
          alert(`Success: ${integration.name} bridge established.`);
        } else {
          alert(`Bridge severed: ${integration.name} is no longer synchronized.`);
        }
        return { ...integration, connected: newState };
      }
      return integration;
    }));
  };

  const sections = [
    { id: 'profile', label: 'Corporate Profile', icon: User },
    { id: 'notifications', label: 'Alert Protocols', icon: Bell },
    { id: 'security', label: 'Access Control', icon: Shield },
    { id: 'integrations', label: 'Neural Bridges', icon: Globe },
  ];

  const [profileData, setProfileData] = useState({
    name: user?.name || 'Vibha Sharma',
    designation: 'Senior Acquisition Partner',
  });

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 1200);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase">System Configuration</h2>
          <p className="text-slate-500 font-medium">Calibrate your recruitment engine and organizational parameters.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center space-x-3 bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-primary transition-all shadow-xl shadow-slate-900/10 active:scale-95 disabled:opacity-50"
        >
          {isSaving ? (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <Save size={18} />
          )}
          <span>Commit Changes</span>
        </button>
      </header>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-4 bg-green-50 border border-green-100 rounded-2xl flex items-center space-x-4 text-green-700 shadow-sm"
          >
            <div className="p-2 bg-green-500 rounded-lg text-white">
              <CheckCircle2 size={16} />
            </div>
            <p className="text-sm font-bold uppercase tracking-tight">Configuration synchronized successfully across all nodes.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Navigation */}
        <aside className="lg:col-span-1 space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id as any)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${
                activeSection === section.id 
                  ? 'bg-white border border-slate-100 shadow-lg translate-x-2' 
                  : 'hover:bg-slate-50 text-slate-400 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`p-2.5 rounded-xl ${
                  activeSection === section.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'
                }`}>
                  <section.icon size={18} />
                </div>
                <span className={`text-xs font-black uppercase tracking-widest ${activeSection === section.id ? 'text-slate-900' : ''}`}>
                  {section.label}
                </span>
              </div>
              <ChevronRight size={16} className={activeSection === section.id ? 'text-primary' : 'opacity-0'} />
            </button>
          ))}
        </aside>

        {/* Content */}
        <main className="lg:col-span-3">
          <div className="bg-white border border-slate-100 rounded-[2.5rem] shadow-xl overflow-hidden min-h-[600px]">
            <div className="p-10 space-y-12">
              {activeSection === 'profile' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
                  <div className="flex flex-col md:flex-row md:items-center gap-10">
                    <div className="relative group">
                      <div className="w-32 h-32 rounded-[2.5rem] bg-slate-50 border-4 border-slate-100 overflow-hidden shadow-2xl relative">
                        <img 
                          src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'} 
                          alt="Avatar" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                          <Camera size={24} className="text-white" />
                        </div>
                      </div>
                      <div className="absolute -bottom-2 -right-2 p-3 bg-white border border-slate-100 rounded-2xl shadow-xl text-primary">
                        <Sparkles size={16} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Identity Matrix</h3>
                      <p className="text-sm text-slate-400 font-medium">Your global identifier within the MultiRecruit network.</p>
                      <div className="flex gap-4 mt-4 text-[10px] font-black uppercase tracking-widest">
                         <span className="px-3 py-1 bg-primary text-white rounded-lg">Principal Partner</span>
                         <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg">Node: Asia-S1</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Legal Name</label>
                      <input 
                        type="text" 
                        value={profileData.name}
                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                        className="w-full p-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary/30 outline-none font-bold text-slate-900 transition-all shadow-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Corporate Email</label>
                      <input 
                        type="email" 
                        readOnly
                        defaultValue={user?.email || 'vibhavibha570@gmail.com'}
                        className="w-full p-4 bg-slate-100 border border-transparent rounded-2xl cursor-not-allowed font-bold text-slate-400 outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Designation</label>
                      <input 
                        type="text" 
                        value={profileData.designation}
                        onChange={(e) => setProfileData({ ...profileData, designation: e.target.value })}
                        className="w-full p-4 bg-slate-50 border border-transparent rounded-2xl focus:bg-white focus:border-primary/30 outline-none font-bold text-slate-900 transition-all shadow-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Organization ID</label>
                      <input 
                        type="text" 
                        defaultValue="MR-X-2024-GLOBAL"
                        readOnly
                        className="w-full p-4 bg-slate-100 border border-transparent rounded-2xl cursor-not-allowed font-bold text-slate-400 outline-none"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSection === 'notifications' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Alert Protocols</h3>
                    <p className="text-sm text-slate-400 font-medium">Control the velocity and delivery of information stream.</p>
                  </div>

                  <div className="space-y-4">
                    {notificationSettings.map((pref, i) => (
                      <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-transparent hover:border-slate-100 hover:bg-white transition-all group">
                        <div className="flex items-center space-x-6">
                           <div className={`p-4 rounded-2xl ${pref.active ? 'bg-white text-primary shadow-lg shadow-primary/5' : 'bg-slate-200 text-slate-400'} transition-all`}>
                              <pref.icon size={24} />
                           </div>
                           <div>
                              <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{pref.title}</h4>
                              <p className="text-xs text-slate-400 font-medium mt-1">{pref.desc}</p>
                           </div>
                        </div>
                        <div 
                          onClick={() => toggleNotification(pref.id)}
                          className={`w-14 h-8 rounded-full p-1 cursor-pointer transition-all ${pref.active ? 'bg-primary' : 'bg-slate-300'}`}
                        >
                           <div className={`h-6 w-6 bg-white rounded-full transition-all ${pref.active ? 'translate-x-6' : 'translate-x-0'}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeSection === 'security' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Access Control</h3>
                    <p className="text-sm text-slate-400 font-medium">Hardening your session and organizational credentials.</p>
                  </div>

                  <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                     <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none rotate-12">
                        <Shield size={200} />
                     </div>
                     <div className="relative z-10 space-y-6">
                        <h4 className="text-lg font-black uppercase tracking-tight text-white flex items-center">
                           <Smartphone size={20} className="mr-3 text-primary" /> Multi-Factor Authentication
                        </h4>
                        <p className="text-slate-400 text-sm font-medium max-w-md">
                           Add an extra layer of biometric or token-based security to your executive account.
                        </p>
                        <button className="px-8 py-3 bg-white text-slate-900 rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-primary hover:text-white transition-all active:scale-95 shadow-xl shadow-white/5">
                           Initiate Verification
                        </button>
                     </div>
                  </div>

                  <div className="space-y-6 pt-10">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-2">Advanced Security Mandates</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <button 
                        onClick={() => alert("Success: Access keys rotated. All active sessions remain secure.")}
                        className="p-6 border-2 border-slate-50 rounded-3xl text-left hover:border-slate-100 transition-all group flex items-center justify-between outline-none"
                       >
                          <div className="flex items-center space-x-4">
                             <Lock size={20} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
                             <span className="text-sm font-bold text-slate-600">Rotate Access Keys</span>
                          </div>
                          <ChevronRight size={16} className="text-slate-300" />
                       </button>
                       <button 
                        onClick={() => alert("Privacy Mode Engaged: Obfuscating sensitive identifiers in public views.")}
                        className="p-6 border-2 border-slate-50 rounded-3xl text-left hover:border-slate-100 transition-all group flex items-center justify-between outline-none"
                       >
                          <div className="flex items-center space-x-4">
                             <EyeOff size={20} className="text-slate-300 group-hover:text-slate-900 transition-colors" />
                             <span className="text-sm font-bold text-slate-600">Privacy Mode</span>
                          </div>
                          <ChevronRight size={16} className="text-slate-300" />
                       </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeSection === 'integrations' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-10">
                   <div>
                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight">Neural Bridges</h3>
                    <p className="text-sm text-slate-400 font-medium">Synchronize MultiRecruit with external ecosystems.</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {integrations.map((app, i) => (
                      <div key={i} className={`p-8 rounded-[2.5rem] border ${app.connected ? 'bg-white border-slate-100 shadow-md' : 'bg-slate-50/50 border-dashed border-slate-200'} space-y-6 relative group overflow-hidden`}>
                        <div className="flex items-center justify-between">
                           <div className={`p-3 rounded-2xl ${app.connected ? 'bg-slate-50 shadow-sm' : 'bg-slate-200/50'}`}>
                              <app.icon size={24} className={app.connected ? app.color : 'text-slate-400'} />
                           </div>
                           {app.connected ? (
                              <span className="text-[10px] font-black text-green-500 bg-green-50 px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Active Bridge</span>
                           ) : (
                              <button 
                                onClick={() => toggleIntegration(app.id)}
                                className="text-[10px] font-black text-slate-400 hover:text-primary uppercase tracking-widest"
                              >
                                Connect
                              </button>
                           )}
                        </div>
                        <div>
                           <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{app.name}</h4>
                           <p className="text-xs text-slate-400 font-medium mt-1">{app.desc}</p>
                        </div>
                        {app.connected && (
                          <div className="pt-4 flex items-center justify-between text-[10px] font-black uppercase tracking-widest border-t border-slate-50">
                             <span className="text-slate-400">Last Sync: 2m ago</span>
                             <button 
                                onClick={() => toggleIntegration(app.id)}
                                className="text-red-400 hover:text-red-600 outline-none"
                              >
                                Disconnect
                              </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SettingsTab;
