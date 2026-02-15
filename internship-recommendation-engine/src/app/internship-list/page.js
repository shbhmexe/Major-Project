'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Orb from '@/components/Orb';
import ProtectedRoute from '@/components/ProtectedRoute';
import RecommendationForm from '@/components/RecommendationForm';
import { Search, MapPin, Building, Calendar, BookmarkPlus, Star, Filter, ChevronDown, ChevronUp, Briefcase, CheckCircle, Check, Sparkles, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { t } from '@/utils/translations';
import TrueVerifyModal from '@/components/TrueVerifyModal';

export default function InternshipList() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    duration: '',
    stipendMin: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  const [showAiMatching, setShowAiMatching] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const [showAiResults, setShowAiResults] = useState(false);

  // TrueVerify State
  const [analyzingId, setAnalyzingId] = useState(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState(null);
  const [selectedInternship, setSelectedInternship] = useState(null);

  const { isAuthenticated, language, user } = useAuth();
  const router = useRouter();

  // No manual redirect needed here as ProtectedRoute handles it

  const [isRefreshing, setIsRefreshing] = useState(false);

  // Fetch internships data
  const fetchInternships = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/ai/internships', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userProfile: user || {} })
      });

      const data = await response.json();
      if (data.success) {
        setInternships(data.internships);
      } else {
        throw new Error(data.message);
      }
      setLoading(false);
    } catch (err) {
      console.error('Fetch error:', err);
      setError('Failed to load dynamic opportunities. Falling back to local data.');
      // Local fallback data
      const mockInternships = [
        {
          id: 1,
          title: 'Full Stack Web Development',
          company: 'IIC Partner Agency',
          location: 'Remote',
          type: 'Training',
          duration: '3 months',
          stipend: 'Certification Included',
          deadline: '2024-03-15',
          skills: ['React', 'Node.js', 'PostgreSQL'],
          verified: true,
          category: 'Skill Development',
          description: 'A comprehensive training program verified by Institution\'s Innovation Council to bridge the industry-academic gap.'
        },
        {
          id: 2,
          title: 'Data Analytics & ML Intern',
          company: 'Shyam Lal College Innovation Hub',
          location: 'New Delhi, NCR',
          type: 'Internship',
          duration: '6 months',
          stipend: '₹15,000/month',
          deadline: '2024-03-10',
          skills: ['Python', 'Tableau', 'Scikit-learn'],
          verified: true,
          category: 'Internship',
          description: 'Hands-on internship working on real-world datasets and predictive modeling at our state-of-the-art innovation lab.'
        }
      ];
      setInternships(mockInternships);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInternships();
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchInternships();
    setIsRefreshing(false);
  };

  // Filter internships based on search term and filters
  const filteredInternships = internships.filter(internship => {
    // Search term filter
    const matchesSearch =
      internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));

    // Other filters
    const matchesLocation = !filters.location || internship.location.toLowerCase().includes(filters.location.toLowerCase());
    const matchesType = !filters.type || internship.type === filters.type;
    const matchesDuration = !filters.duration || internship.duration.includes(filters.duration);

    return matchesSearch && matchesLocation && matchesType && matchesDuration;
  });

  const toggleFilters = () => setShowFilters(!showFilters);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setFilters({ location: '', type: '', duration: '', stipendMin: '' });
    setSearchTerm('');
  };

  const handleVerify = async (internship) => {
    try {
      setAnalyzingId(internship.id);
      setSelectedInternship(internship);

      const response = await fetch('/api/ai/analyze-internship', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          internship,
          userProfile: user || {}
        })
      });

      const data = await response.json();
      if (data.success) {
        setCurrentAnalysis(data.analysis);
        setShowVerifyModal(true);
      } else {
        alert(data.message || 'Verification failed. Please try again.');
      }
    } catch (error) {
      console.error('Error verifying internship:', error);
      alert('An error occurred during verification.');
    } finally {
      setAnalyzingId(null);
    }
  };

  const handleLanguageChange = (lang) => {
    // This is handled by Global Context usually or separate logic, 
    // but here we just pass it down if needed or rely on AuthContext
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <div className="w-16 h-16 bg-purple-600 rounded-full animate-bounce mb-4 shadow-[0_0_20px_rgba(147,51,234,0.5)]"></div>
          <div className="text-slate-800 dark:text-white font-medium">Verifying Opportunities...</div>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        <Navbar language={language} setLanguage={handleLanguageChange} />
        {/* Animated Background Orbs */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[10%] right-[10%] w-[40vw] h-[40vw] bg-purple-900/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-[10%] left-[10%] w-[30vw] h-[30vw] bg-blue-900/10 rounded-full blur-[100px]"></div>
        </div>

        <main className="container mx-auto px-4 py-8 relative z-10 pt-32 sm:pt-40">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 dark:text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-purple-800 to-slate-900 dark:from-white dark:via-white dark:to-gray-500">
                {t('verifiedOpportunitiesHeader', language)}
              </h1>
              <p className="text-slate-600 dark:text-gray-400 text-lg">
                A centralized and reliable source for genuine skill development, internship, and training programs verified by IIC Shyam Lal College.
              </p>
            </div>
            <button
              onClick={handleRefresh}
              disabled={isRefreshing || loading}
              className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-white/5 border border-purple-500/30 rounded-2xl text-purple-600 dark:text-purple-400 font-bold hover:bg-purple-500/10 transition-all shadow-lg active:scale-95 disabled:opacity-50"
            >
              {isRefreshing ? (
                <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              Regenerate with AI
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Filters Sidebar - Mobile Toggle */}
            <div className="lg:hidden mb-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="w-full flex items-center justify-between px-4 py-3 bg-white dark:bg-white/5 backdrop-blur-md rounded-xl border border-slate-200 dark:border-white/10 text-slate-800 dark:text-white font-medium transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  {t('filters', language)}
                </span>
                {showFilters ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
            </div>

            {/* Filters Sidebar - Desktop */}
            <div className={`lg:block ${showFilters ? 'block' : 'hidden'} lg:w-1/4 space-y-6`}>
              <div className="bg-white dark:bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-slate-200 dark:border-white/10 sticky top-24 transition-colors duration-300">
                <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6 flex items-center gap-2 transition-colors">
                  <Filter className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  {t('filters', language)}
                </h2>

                <div className="space-y-6">
                  {/* Search Input */}
                  <div className="relative group">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 group-focus-within:text-purple-400 transition-colors" size={18} />
                    <input
                      type="text"
                      placeholder="Search..."
                      className="w-full bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-slate-800 dark:text-white focus:border-purple-500 focus:ring-purple-500 outline-none transition-all placeholder-slate-400 dark:placeholder-gray-600 text-sm"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  {/* Location Filter */}
                  <div>
                    <label className="text-sm font-medium text-slate-600 dark:text-gray-300 mb-2 block transition-colors">Location</label>
                    <input
                      type="text"
                      name="location"
                      placeholder="Any location"
                      className="w-full bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-lg py-2.5 px-3 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-700 outline-none focus:border-purple-500 transition-colors text-sm"
                      value={filters.location}
                      onChange={handleFilterChange}
                    />
                  </div>

                  {/* Type Filter */}
                  <div>
                    <label className="text-sm font-medium text-slate-600 dark:text-gray-300 mb-2 block transition-colors">Type</label>
                    <select
                      name="type"
                      className="w-full bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-lg py-2.5 px-3 text-slate-800 dark:text-white outline-none focus:border-purple-500 transition-colors text-sm"
                      value={filters.type}
                      onChange={handleFilterChange}
                    >
                      <option value="">Any type</option>
                      <option value="Internship">Internship</option>
                      <option value="Training">Training</option>
                      <option value="Certification">Certification</option>
                    </select>
                  </div>

                  {/* Duration Filter (New) */}
                  <div>
                    <label className="text-sm font-medium text-slate-600 dark:text-gray-300 mb-2 block transition-colors">Duration</label>
                    <select className="w-full bg-slate-100 dark:bg-black/40 border border-slate-200 dark:border-white/10 rounded-lg px-3 py-2.5 text-sm text-slate-800 dark:text-white focus:outline-none focus:border-purple-500 transition-colors">
                      <option>Any Duration</option>
                      <option>1-2 Months</option>
                      <option>3-6 Months</option>
                      <option>6+ Months</option>
                    </select>
                  </div>

                  {/* Industry Filter (New) */}
                  <div>
                    <label className="text-sm font-medium text-slate-600 dark:text-gray-300 mb-2 block transition-colors">{t('industry', language)}</label>
                    <div className="space-y-2">
                      {['Technology', 'Marketing', 'Finance', 'Design', 'Education'].map((industry) => (
                        <label key={industry} className="flex items-center space-x-2 cursor-pointer group">
                          <div className="relative flex items-center">
                            <input type="checkbox" className="peer sr-only" />
                            <div className="w-4 h-4 border border-slate-400 dark:border-gray-500 rounded flex items-center justify-center peer-checked:bg-purple-600 peer-checked:border-purple-600 transition-colors">
                              <Check className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" />
                            </div>
                          </div>
                          <span className="text-sm text-slate-600 dark:text-gray-400 group-hover:text-slate-800 dark:group-hover:text-white transition-colors">{industry}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Reset Filters Button */}
                  <button
                    onClick={resetFilters}
                    className="w-full py-2.5 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-gray-400 hover:text-slate-800 dark:hover:text-white rounded-lg transition duration-300 text-sm"
                  >
                    Reset All Filters
                  </button>
                </div>
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1">
              {/* AI Matching Toggle Header */}
              <div className="mb-8">
                <button
                  onClick={() => setShowAiMatching(!showAiMatching)}
                  className={`w-full group relative overflow-hidden p-6 rounded-2xl border transition-all duration-500 flex flex-col sm:flex-row items-center justify-between text-left gap-4 ${showAiMatching
                    ? 'bg-purple-600 border-purple-500 shadow-xl shadow-purple-500/20'
                    : 'bg-white/5 border-white/10 hover:border-purple-500/50'
                    }`}
                >
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`p-3 rounded-xl transition-colors ${showAiMatching ? 'bg-white/20' : 'bg-purple-500/10'}`}>
                      <Sparkles className={`w-6 h-6 ${showAiMatching ? 'text-white' : 'text-purple-400'}`} />
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold transition-colors ${showAiMatching ? 'text-white' : 'text-slate-800 dark:text-white'}`}>
                        {showAiMatching ? 'Close AI Counselor' : 'Get AI-Powered Recommendations'}
                      </h3>
                      <p className={`text-sm transition-colors ${showAiMatching ? 'text-purple-100' : 'text-slate-500 dark:text-gray-400'}`}>
                        Find highly personalized internships matching your specific skills using Llama 3.1 8B.
                      </p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <span className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${showAiMatching
                      ? 'bg-white text-purple-600'
                      : 'bg-purple-600 text-white group-hover:bg-purple-700'
                      }`}>
                      {showAiMatching ? 'View Standard List' : 'Start AI Match'}
                    </span>
                  </div>
                  {/* Background decoration */}
                  {!showAiMatching && (
                    <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-purple-500/10 to-transparent"></div>
                  )}
                </button>
              </div>

              <AnimatePresence mode="wait">
                {showAiMatching ? (
                  <motion.div
                    key="ai-matching"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <RecommendationForm
                      language={language}
                      setShowRecommendations={setShowAiResults}
                      setRecommendations={setAiRecommendations}
                      showRecommendations={showAiResults}
                      recommendations={aiRecommendations}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="standard-list"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {/* Results Count */}
                    <div className="flex items-center space-x-2 text-sm text-slate-600 dark:text-gray-500 mb-6 px-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span>{t('foundOpportunities', language).replace('{count}', filteredInternships.length)}</span>
                    </div>

                    {/* Internship Cards */}
                    {filteredInternships.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                        {filteredInternships.map(internship => (
                          <motion.div key={internship.id}
                            whileHover={{ y: -5 }}
                            className="group relative bg-white dark:bg-[#13161c] border border-slate-200 dark:border-white/5 rounded-2xl overflow-hidden hover:border-purple-500/40 transition-all duration-500 shadow-lg dark:shadow-xl"
                          >
                            {/* Visual Accent */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <div className="p-6">
                              {/* Category & Badge */}
                              <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] text-purple-600 dark:text-purple-400 font-bold uppercase tracking-widest bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">
                                  {internship.category}
                                </span>
                                {internship.verified && (
                                  <div className="flex items-center space-x-1 text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-500/10 px-2 py-0.5 rounded border border-green-200 dark:border-green-500/20 animate-pulse transition-colors">
                                    <CheckCircle size={10} />
                                    <span className="text-[10px] uppercase font-bold tracking-tighter">{t('verifiedBadge', language)}</span>
                                  </div>
                                )}
                              </div>

                              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors line-clamp-1">{internship.title}</h3>

                              <div className="space-y-2 mb-6">
                                <div className="flex items-center text-slate-500 dark:text-gray-400 text-sm transition-colors">
                                  <Building size={14} className="mr-2 text-slate-400 dark:text-gray-600" />
                                  <span className="font-medium">{internship.company}</span>
                                </div>

                                <div className="flex items-center text-slate-500 dark:text-gray-400 text-sm transition-colors">
                                  <MapPin size={14} className="mr-2 text-slate-400 dark:text-gray-600" />
                                  <span>{internship.location} • {internship.type}</span>
                                </div>

                                <div className="flex items-center text-slate-500 dark:text-gray-400 text-sm transition-colors">
                                  <Calendar size={14} className="mr-2 text-slate-400 dark:text-gray-600" />
                                  <span>{internship.duration} • <span className="text-blue-500 dark:text-blue-400 font-semibold">{internship.stipend}</span></span>
                                </div>
                              </div>

                              {/* Skills Section */}
                              <div className="mb-6">
                                <div className="flex flex-wrap gap-1.5">
                                  {internship.skills.map(skill => (
                                    <span key={skill} className="bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-gray-300 text-[10px] px-2 py-1 rounded-md border border-slate-200 dark:border-white/5 group-hover:border-purple-500/20 transition-colors">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              <p className="text-slate-500 dark:text-gray-500 text-xs mb-6 line-clamp-2 leading-relaxed transition-colors">{internship.description}</p>

                              <div className="pt-6 border-t border-slate-100 dark:border-white/5 space-y-4 transition-colors">
                                <button
                                  onClick={() => handleVerify(internship)}
                                  disabled={analyzingId === internship.id}
                                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-500/10 to-blue-500/10 hover:from-purple-500/20 hover:to-blue-500/20 border border-purple-500/30 rounded-xl text-xs font-bold text-purple-600 dark:text-purple-400 transition-all group/verify"
                                >
                                  {analyzingId === internship.id ? (
                                    <>
                                      <div className="w-3 h-3 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                                      AI AUDITING...
                                    </>
                                  ) : (
                                    <>
                                      <ShieldCheck className="w-4 h-4 group-hover/verify:scale-110 transition-transform" />
                                      VERIFY & SMART MATCH
                                    </>
                                  )}
                                </button>

                                <div className="flex justify-between items-center">
                                  <div className="text-[10px] text-slate-400 dark:text-gray-500">
                                    <span className="uppercase font-bold tracking-widest block opacity-60">APPLY BY</span>
                                    <span className="text-slate-600 dark:text-gray-400 font-semibold mt-0.5 block">{new Date(internship.deadline).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                                  </div>

                                  <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-xs font-bold text-white transition-all shadow-lg shadow-purple-500/20 hover:scale-105 active:scale-95">
                                    Apply Now
                                  </button>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-white dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 rounded-2xl p-16 text-center max-w-xl mx-auto shadow-lg dark:shadow-2xl transition-colors duration-300">
                        <div className="w-20 h-20 bg-purple-100 dark:bg-purple-600/10 border border-purple-200 dark:border-purple-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6 transform rotate-12 transition-colors">
                          <Briefcase className="h-10 w-10 text-purple-600 dark:text-purple-400" />
                        </div>
                        <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-3 transition-colors">No Verified Matches Found</h3>
                        <p className="text-slate-500 dark:text-gray-500 leading-relaxed transition-colors">
                          We couldn&apos;t find any verified opportunities matching your current filters. Try broadening your search or check back soon as IIC updates programs daily.
                        </p>
                        <button
                          onClick={resetFilters}
                          className="mt-8 px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-purple-500/20"
                        >
                          Reset Search
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          <Footer language={language} />
        </main>

        <TrueVerifyModal
          isOpen={showVerifyModal}
          onClose={() => setShowVerifyModal(false)}
          analysis={currentAnalysis}
          internship={selectedInternship}
          language={language}
        />
      </div>
    </ProtectedRoute>
  );
}