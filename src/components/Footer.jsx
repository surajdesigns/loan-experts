import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0a1128] text-white pt-20 pb-10 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 relative z-10">
        {/* Company Info */}
        <div className="col-span-1 lg:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6 group">
            <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center font-bold text-lg text-white group-hover:rotate-6 transition-transform">LE</div>
            <span className="text-xl font-bold tracking-tight">Loan Experts <span className="text-red-600">India</span></span>
          </Link>
          <p className="text-slate-400 max-w-sm mb-8 leading-relaxed font-medium text-sm">
            India's premium loan consultancy firm specializing in high-approval strategies. Headquartered in Mumbai, serving clients PAN India with a team of former senior bankers.
          </p>
          <div className="flex gap-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
              <button key={i} className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-red-600 hover:text-white transition-all transform hover:-translate-y-1">
                <Icon size={18} />
              </button>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-black mb-8 uppercase text-[10px] tracking-widest text-red-500">Quick Links</h4>
          <ul className="space-y-4 text-slate-400 text-sm font-bold">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Loan Products */}
        <div>
          <h4 className="font-black mb-8 uppercase text-[10px] tracking-widest text-red-500">Loan Products</h4>
          <ul className="space-y-4 text-slate-400 text-sm font-bold">
            <li><Link to="/business-loan" className="hover:text-white transition-colors">Business Loan</Link></li>
            <li><Link to="/home-loan" className="hover:text-white transition-colors">Home Loan</Link></li>
            <li><Link to="/loan-against-property" className="hover:text-white transition-colors">Loan Against Property</Link></li>
            <li><Link to="/working-capital" className="hover:text-white transition-colors">Working Capital</Link></li>
            <li><Link to="/government-schemes" className="hover:text-white transition-colors">MSME Govt. Schemes</Link></li>
            <li><Link to="/project-finance" className="hover:text-white transition-colors">Project Finance</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="font-black mb-8 uppercase text-[10px] tracking-widest text-red-500">Get In Touch</h4>
          <ul className="space-y-6 text-slate-400 text-sm font-bold">
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-red-600">
                <Phone size={18} />
              </div>
              <div>
                <div className="text-white text-xs uppercase tracking-widest mb-1">Call Experts</div>
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-red-600">
                <Mail size={18} />
              </div>
              <div>
                <div className="text-white text-xs uppercase tracking-widest mb-1">Email Support</div>
                <a href="mailto:info@loanexpertsindia.com" className="hover:text-white transition-colors lowercase">info@loanexpertsindia.com</a>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-red-600">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-white text-xs uppercase tracking-widest mb-1">Our Office</div>
                <p className="leading-relaxed">Suite 402, Business Towers,<br />Cyber City, Gurugram, India</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
        <p>© 2024 Loan Experts India. All rights reserved. ISO 9001:2015 Certified Firm.</p>
        <div className="flex gap-8">
          <span className="cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
          <span className="cursor-pointer hover:text-white transition-colors">Terms & Conditions</span>
          <span className="cursor-pointer hover:text-white transition-colors">Sitemap</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
