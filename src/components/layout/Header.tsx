import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Bell, Search, Mic, GraduationCap, User } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useLanguageStore } from '../../store/languageStore';
import { useJobsStore } from '../../store/jobsStore';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isVoiceSearch, setIsVoiceSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { isLoggedIn, user } = useAuthStore();
  const { language, setLanguage } = useLanguageStore();
  const { searchJobs } = useJobsStore();
  const navigate = useNavigate();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleSearch = () => setIsSearchOpen(!isSearchOpen);
  const toggleVoiceSearch = () => {
    setIsVoiceSearch(!isVoiceSearch);
    // Simulate voice search activation
    if (!isVoiceSearch) {
      setTimeout(() => setIsVoiceSearch(false), 3000);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Perform the search
      searchJobs(searchQuery);
      // Navigate to jobs page to show results
      navigate('/jobs');
      // Close search overlay
      setIsSearchOpen(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <header className="sticky-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="logo-facebook-style">
            <div className="logo-facebook-bg">
              <span className="logo-facebook-text">Deshbhar Exam</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link to="/age-calculator" className="nav-link">{language === 'en' ? 'Age Calculator' : 'आयु कैलकुलेटर'}</Link>
            <Link to="/image-resizer" className="nav-link">{language === 'en' ? 'Image Resizer' : 'छवि आकार बदलने वाला'}</Link>
            <Link to="/answer-keys" className="nav-link">{language === 'en' ? 'Answer Keys' : 'उत्तर कुंजी'}</Link>
            <Link to="/syllabus" className="nav-link">{language === 'en' ? 'Syllabus' : 'पाठ्यक्रम'}</Link>
            <Link to="/news" className="nav-link">{language === 'en' ? 'News' : 'समाचार'}</Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleSearch}
              className="btn btn-ghost p-2"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            
            <Link 
              to="/notifications" 
              className="btn btn-ghost p-2 relative"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
            </Link>
            
            <button
              onClick={toggleLanguage}
              className="btn btn-ghost text-sm font-medium"
            >
              {language === 'en' ? 'हिंदी' : 'ENG'}
            </button>
            
            {isLoggedIn ? (
              <Link 
                to="/profile"
                className="btn btn-ghost p-2"
                aria-label="Profile"
              >
                <User size={20} />
              </Link>
            ) : (
              <Link to="/login" className="btn btn-primary text-sm">
                {language === 'en' ? 'Sign In' : 'साइन इन'}
              </Link>
            )}
            
            <button
              onClick={toggleMenu}
              className="btn btn-ghost p-2 md:hidden"
              aria-label="Menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="absolute inset-x-0 top-16 bg-white/95 backdrop-blur-lg border-b border-neutral-200 p-4 animate-slide-up z-50">
          <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder={language === 'en' ? "Search for exams, jobs, results..." : "परीक्षाओं, नौकरियों, परिणामों के लिए खोजें..."}
              className="search-bar pr-20"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-1">
              <button 
                type="button"
                onClick={toggleVoiceSearch}
                className={`p-2 rounded-full transition-colors ${
                  isVoiceSearch ? 'text-accent bg-accent-light' : 'text-neutral-500 hover:text-primary'
                }`}
                aria-label="Voice search"
              >
                <Mic size={20} />
              </button>
              <button 
                type="submit"
                className="p-2 text-primary hover:text-primary-dark"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            </div>
            {isVoiceSearch && (
              <div className="absolute mt-2 inset-x-0 bg-white p-3 rounded-xl shadow-md border border-neutral-200 text-center text-sm animate-pulse">
                {language === 'en' ? 'Listening... Speak now' : 'सुन रहा हूं... अब बोलिए'}
              </div>
            )}
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && (
        <nav className="md:hidden animate-slide-up">
          <div className="px-4 pt-2 pb-3 space-y-1 bg-white border-b border-neutral-200">
            <Link to="/age-calculator" className="block tab" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Age Calculator' : 'आयु कैलकुलेटर'}</Link>
            <Link to="/image-resizer" className="block tab" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Image Resizer' : 'छवि आकार बदलने वाला'}</Link>
            <Link to="/answer-keys" className="block tab" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Answer Keys' : 'उत्तर कुंजी'}</Link>
            <Link to="/syllabus" className="block tab" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'Syllabus' : 'पाठ्यक्रम'}</Link>
            <Link to="/news" className="block tab" onClick={() => setIsMenuOpen(false)}>{language === 'en' ? 'News' : 'समाचार'}</Link>
          </div>
        </nav>
      )}

      {/* Mobile Navigation Bar */}
      <nav className="mobile-menu">
        <Link to="/" className="flex flex-col items-center text-neutral-600 hover:text-primary">
          <GraduationCap size={24} />
          <span className="text-xs mt-1">{language === 'en' ? 'Home' : 'होम'}</span>
        </Link>
        <button 
          onClick={toggleSearch}
          className="flex flex-col items-center text-neutral-600 hover:text-primary"
        >
          <Search size={24} />
          <span className="text-xs mt-1">{language === 'en' ? 'Search' : 'खोज'}</span>
        </button>
        <Link to="/notifications" className="flex flex-col items-center text-neutral-600 hover:text-primary">
          <Bell size={24} />
          <span className="text-xs mt-1">{language === 'en' ? 'Alerts' : 'सूचनाएं'}</span>
        </Link>
        <Link to="/profile" className="flex flex-col items-center text-neutral-600 hover:text-primary">
          <User size={24} />
          <span className="text-xs mt-1">{language === 'en' ? 'Profile' : 'प्रोफाइल'}</span>
        </Link>
      </nav>
    </header>
  );
};

export default Header;