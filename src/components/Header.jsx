import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, PhoneCall } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoansOpen, setIsLoansOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false);
    setIsLoansOpen(false);
  }, [location]);

  const loanLinks = [
    { name: 'Business Loan', path: '/business-loan' },
    { name: 'MSME Loan', path: '/government-schemes' },
    { name: 'Working Capital Loan', path: '/working-capital' },
    { name: 'Project Finance', path: '/project-finance' },
    { name: 'Home Loan', path: '/home-loan' },
    { name: 'Loan Against Property', path: '/loan-against-property' },
    { name: 'Government Schemes', path: '/government-schemes' },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md py-3 shadow-md' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center font-bold text-xl text-white shadow-lg shadow-red-500/20 group-hover:scale-105 transition-transform">LE</div>
          <span className="text-xl font-bold tracking-tight text-[#0a1128]">Loan Experts <span className="text-red-600">India</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-600">
          <Link to="/" className="hover:text-red-600 transition-colors">Home</Link>
          
          {/* Loans Dropdown */}
          <div 
            className="relative group py-2"
            onMouseEnter={() => setIsLoansOpen(true)}
            onMouseLeave={() => setIsLoansOpen(false)}
          >
            <button className="flex items-center gap-1 hover:text-red-600 transition-colors">
              Loans <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isLoansOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <div className={`absolute top-full left-1/2 -translate-x-1/2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 transition-all duration-300 origin-top ${isLoansOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}`}>
              <div className="grid gap-1">
                {loanLinks.map((link) => (
                  <Link 
                    key={link.path + link.name} 
                    to={link.path}
                    className="px-4 py-2.5 rounded-xl hover:bg-slate-50 hover:text-red-600 transition-all text-sm"
                  >
                    {link.name}
                  </Link>
                ))}
            </div>
          </div>
          </div>

          <Link to="/services" className="hover:text-red-600 transition-colors">Services</Link>
          <Link to="/about" className="hover:text-red-600 transition-colors">About Us</Link>
          <Link to="/contact" className="hover:text-red-600 transition-colors">Contact Us</Link>
        </div>

        {/* Right Buttons */}
        <div className="hidden lg:flex items-center gap-4">
          <a href="tel:+919000000000" className="flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-red-600 transition-colors">
             <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-red-600">
               <PhoneCall size={14} />
             </div>
             Call Now
          </a>
          <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-bold text-sm transition-all shadow-lg shadow-red-600/20 hover:-translate-y-0.5 active:scale-95">
            Check Eligibility
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`absolute top-full left-0 w-full bg-white border-b border-slate-100 transition-all duration-300 md:hidden overflow-hidden ${isMenuOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="p-6 flex flex-col gap-4 font-bold text-slate-700">
          <Link to="/" className="py-2 border-b border-slate-50">Home</Link>
          <button 
            className="flex justify-between items-center py-2 border-b border-slate-50"
            onClick={() => setIsLoansOpen(!isLoansOpen)}
          >
            Loans <ChevronDown className={`w-4 h-4 transform ${isLoansOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isLoansOpen && (
            <div className="pl-4 flex flex-col gap-2 bg-slate-50 rounded-xl p-3 animate-in fade-in slide-in-from-top-2">
              {loanLinks.map((link) => (
                <Link key={link.path + link.name} to={link.path} className="py-2 text-sm text-slate-500 hover:text-red-600">
                  {link.name}
                </Link>
              ))}
            </div>
          )}

          <Link to="/services" className="py-2 border-b border-slate-50">Services</Link>
          <Link to="/about" className="py-2 border-b border-slate-50">About Us</Link>
          <Link to="/contact" className="py-2 border-b border-slate-50">Contact Us</Link>
          
          <div className="pt-4 flex flex-col gap-4">
            <button className="w-full bg-red-600 text-white py-4 rounded-2xl font-black shadow-lg shadow-red-600/20">
              Check Eligibility
            </button>
            <a href="tel:+123" className="w-full border border-slate-200 py-4 rounded-2xl font-black text-center flex items-center justify-center gap-2">
              <PhoneCall size={18} className="text-red-600" /> Call Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
