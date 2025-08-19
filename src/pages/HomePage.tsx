import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mic, Calendar, FileText, CheckSquare, Award, BookOpen, ExternalLink, ArrowRight } from 'lucide-react';
import { useJobsStore } from '../store/jobsStore';
import { useNewsStore } from '../store/newsStore';
import { useAuthStore } from '../store/authStore';
import { useLanguageStore } from '../store/languageStore';
import JobCard from '../components/jobs/JobCard';
import NewsCard from '../components/news/NewsCard';
import { mockJobs, mockAdmitCards, mockResults } from '../data/mockData';

const HomePage: React.FC = () => {
  const [isVoiceSearch, setIsVoiceSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { jobs, fetchJobs, getPersonalizedJobs, searchJobs } = useJobsStore();
  const { latestNews, fetchLatestNews } = useNewsStore();
  const { isLoggedIn, user } = useAuthStore();
  const { language } = useLanguageStore();
  const [showPersonalized, setShowPersonalized] = useState(true);
  const [displayedJobs, setDisplayedJobs] = useState<typeof jobs>([]);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    fetchJobs();
    fetchLatestNews();
  }, [fetchJobs, fetchLatestNews]);

  useEffect(() => {
    if (isLoggedIn && user && showPersonalized) {
      const personalizedJobs = getPersonalizedJobs(
        user.age,
        user.education,
        user.gender,
        user.region
      );
      setDisplayedJobs(personalizedJobs);
    } else {
      setDisplayedJobs(jobs.slice(0, 10));
    }
  }, [isLoggedIn, user, jobs, getPersonalizedJobs, showPersonalized]);

  const toggleVoiceSearch = () => {
    setIsVoiceSearch(!isVoiceSearch);
    if (!isVoiceSearch) {
      setTimeout(() => setIsVoiceSearch(false), 3000);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      searchJobs(searchQuery);
      setDisplayedJobs(jobs.filter(job => 
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase())
      ));
    }
  };

  const categories = [
    { name: language === 'en' ? 'Latest Jobs' : 'नवीनतम नौकरियां', icon: <Calendar size={20} />, path: '/jobs' },
    { name: language === 'en' ? 'Results' : 'परिणाम', icon: <CheckSquare size={20} />, path: '/results' },
    { name: language === 'en' ? 'Admit Cards' : 'प्रवेश पत्र', icon: <FileText size={20} />, path: '/admit-cards' },
    { name: language === 'en' ? 'Answer Keys' : 'उत्तर कुंजी', icon: <Award size={20} />, path: '/answer-keys' },
    { name: language === 'en' ? 'Syllabus' : 'पाठ्यक्रम', icon: <BookOpen size={20} />, path: '/syllabus' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Hero Section */}
      <section className="mb-8">
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-neutral-900 mb-3">
            {language === 'en' ? (
              <>Find Your Perfect <span style={{ color: '#ef4444' }}>Government Job</span></>
            ) : (
              <>अपनी आदर्श <span style={{ color: '#ef4444' }}>सरकारी नौकरी</span> खोजें</>
            )}
          </h1>
          <p className="text-neutral-600 max-w-2xl mx-auto text-sm sm:text-base">
            {language === 'en' 
              ? 'Your one-stop platform for all government job notifications, exam results, admit cards, and more.'
              : 'सभी सरकारी नौकरी अधिसूचनाओं, परीक्षा परिणामों, प्रवेश पत्रों और अधिक के लिए आपका वन-स्टॉप प्लेटफॉर्म।'
            }
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSearchSubmit} className="relative">
            <div className="flex items-center border-2 border-primary rounded-xl overflow-hidden shadow-sm bg-white">
              <input
                type="text"
                placeholder={language === 'en' ? "Ask anything.  Eg- what is the age limit for SSC GD" : "कुछ भी पूछें।\nजैसे- SSC GD की आयु सीमा क्या है"}
                className="w-full px-4 py-2.5 focus:outline-none text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
                type="button"
                onClick={toggleVoiceSearch}
                className={`p-2.5 ${isVoiceSearch ? 'text-accent' : 'text-neutral-500'} hover:text-primary transition-colors`}
                aria-label="Voice search"
              >
                <Mic size={18} />
              </button>
              <button
                type="submit"
                className="bg-primary px-4 py-2.5 text-white hover:bg-primary-dark transition-colors"
                aria-label="Search"
              >
                <Search size={18} />
              </button>
            </div>
            {isVoiceSearch && (
              <div className="absolute mt-2 inset-x-0 bg-white p-3 rounded-xl shadow-md border border-neutral-200 text-center text-xs">
                {language === 'en' ? 'Listening... Speak now' : 'सुन रहा हूं... अब बोलिए'}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mb-8">
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
          {categories.map((category, idx) => {
            return (
              <Link 
                key={category.name}
                to={category.path}
                className={"relative rounded-lg bg-white border-2 border-transparent hover:border-primary shadow-sm hover:shadow-md hover:scale-105 transition-transform duration-200 flex flex-col items-center justify-center p-3 overflow-hidden"}
              >
                <span className="absolute inset-0 rounded-lg pointer-events-none border-2 border-transparent bg-gradient-to-r from-purple-200 via-blue-100 to-pink-100 opacity-60 group-hover:opacity-80 transition-opacity duration-200" aria-hidden="true"></span>
                <div className="relative text-primary mb-2 z-10">{category.icon}</div>
                <span className="relative text-neutral-900 font-medium text-center text-xs z-10">{category.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Main Content Area - Three Parallel Sections (Bottom Left) */}
      <div className="flex flex-col md:flex-row gap-6 mt-10">
        {/* Four Equal Columns: Latest Jobs, Results, Admit Cards, News */}
        <div className="flex flex-1 gap-4 justify-start w-full">
          {/* Latest Jobs */}
          <div className="card flex-1 min-w-0">
            <div className="rounded-t-xl p-3 bg-primary" style={{ minHeight: '48px' }}>
              <h2 className="text-sm font-semibold text-white text-center">Latest Jobs</h2>
            </div>
            <ul className="p-4 space-y-2 list-disc list-inside">
              {displayedJobs.slice(0, 8).map((job: any) => (
                <li key={job.id} className="text-left">
                  <Link to={`/jobs/${job.id}`} className="text-black hover:underline text-sm">
                    {job.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Results */}
          <div className="card flex-1 min-w-0">
            <div className="rounded-t-xl p-3 bg-primary" style={{ minHeight: '48px' }}>
              <h2 className="text-sm font-semibold text-white text-center">Results</h2>
            </div>
            <ul className="p-4 space-y-2 list-disc list-inside">
              {mockResults.slice(0, 8).map((result: { id: string; examName: string; resultType: string; downloadLink: string }) => (
                <li key={result.id} className="text-left">
                  <a href={result.downloadLink} className="text-black hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                    {result.examName} – {result.resultType}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* Admit Cards */}
          <div className="card flex-1 min-w-0">
            <div className="rounded-t-xl p-3 bg-primary" style={{ minHeight: '48px' }}>
              <h2 className="text-sm font-semibold text-white text-center">Admit Cards</h2>
            </div>
            <ul className="p-4 space-y-2 list-disc list-inside">
              {mockAdmitCards.slice(0, 8).map((card: { id: string; examName: string; examDate: string; downloadLink: string }) => (
                <li key={card.id} className="text-left">
                  <a href={card.downloadLink} className="text-black hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                    {card.examName}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {/* News */}
          <div className="card flex-1 min-w-0">
            <div className="rounded-t-xl p-3 bg-primary" style={{ minHeight: '48px' }}>
              <h2 className="text-sm font-semibold text-white text-center">News</h2>
            </div>
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {latestNews.slice(0, 8).map((item: any) => (
                <NewsCard key={item.id} news={item} compact />
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-neutral-200">
              <Link to="/news" className="text-primary hover:text-primary-dark flex items-center text-xs font-medium justify-center">
                {language === 'en' ? 'View All News' : 'सभी समाचार देखें'} <ArrowRight size={12} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <section className="mt-8">
        <div className="bg-primary-light rounded-lg p-4 md:p-6 text-center">
          <h2 className="text-xl md:text-2xl font-bold text-neutral-900 mb-3">
            {language === 'en' 
              ? 'Get Personalized Job Recommendations'
              : 'व्यक्तिगत नौकरी सिफारिशें प्राप्त करें'
            }
          </h2>
          <p className="text-neutral-700 mb-4 max-w-2xl mx-auto text-sm">
            {language === 'en'
              ? 'Sign up now to receive customized job alerts based on your qualifications and preferences.'
              : 'अपनी योग्यता और प्राथमिकताओं के आधार पर अनुकूलित नौकरी अलर्ट प्राप्त करने के लिए अभी साइन अप करें।'
            }
          </p>
          {!isLoggedIn ? (
            <Link to="/signup" className="btn btn-primary text-sm">
              {language === 'en' ? 'Create Your Free Account' : 'अपना मुफ्त खाता बनाएं'}
            </Link>
          ) : (
            <Link to="/profile" className="btn btn-primary text-sm">
              {language === 'en' ? 'Update Your Profile' : 'अपनी प्रोफ़ाइल अपडेट करें'}
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default HomePage;