import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  BarChart3,
  Clock,
  Users,
  ArrowRight,
  CheckCircle2,
  XCircle,
  FileText,
  Building2,
  Briefcase,
  PhoneCall,
  ChevronRight,
  TrendingUp,
  Award,
  Star
} from 'lucide-react';

const Home = () => {
  const stats = [
    { label: "Loans Disbursed", value: "₹2200Cr+", icon: <TrendingUp className="text-teal-600 w-6 h-6" /> },
    { label: "Approval Rate", value: "97%", icon: <CheckCircle2 className="text-teal-600 w-6 h-6" /> },
    { label: "Trusted Clients", value: "10k+", icon: <Users className="text-teal-600 w-6 h-6" /> },
    { label: "Ex-Bankers", value: "15+", icon: <Award className="text-teal-600 w-6 h-6" /> },
  ];

  const services = [
    {
      title: "Business Growth",
      desc: "MSME, Working Capital, and Machinery loans designed for rapid scaling.",
      icon: <Building2 className="w-8 h-8 text-red-600" />,
      tags: ["MSME", "Unsecured", "SME"],
      path: "/business-loan"
    },
    {
      title: "Retail & Housing",
      desc: "Home, Personal, and LAP solutions even with complex income profiles.",
      icon: <Briefcase className="w-8 h-8 text-teal-600" />,
      tags: ["Home", "LAP", "Personal"],
      path: "/home-loan"
    },
    {
      title: "Govt. Subsidies",
      desc: "Expert navigation for PMEGP, CGTMSE, and Mudra scheme approvals.",
      icon: <ShieldCheck className="w-8 h-8 text-blue-600" />,
      tags: ["PMEGP", "Mudra", "CGC"],
      path: "/government-schemes"
    }
  ];

  return (
    <div className="bg-white text-[#0a1128] font-sans selection:bg-red-500/10">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-50">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-red-600/5 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/4" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-teal-600 text-[10px] font-black tracking-widest mb-6 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
              97% APPROVAL SUCCESS RATE
            </div>
            <h1 className="text-4xl lg:text-7xl font-black leading-[1.1] mb-6 text-[#0a1128]">
              Get Approved — <span className="text-red-600">Even If Banks Rejected You.</span>
            </h1>
            <p className="text-lg text-slate-500 mb-10 max-w-xl leading-relaxed font-medium">
              Struggling with low CIBIL, documentation gaps, or endless bank delays? Our team of ex-bankers coordinates directly with lenders to secure your sanction.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/30 group">
                Apply Online <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white hover:bg-slate-50 border border-slate-200 text-[#0a1128] px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-sm">
                <PhoneCall className="w-5 h-5 text-teal-600" /> Consult an Expert
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-8 border-t border-slate-200 pt-8">
              <div>
                <div className="text-2xl font-black text-[#0a1128]">₹2200Cr+</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Disbursed</div>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
              <div>
                <div className="text-2xl font-black text-[#0a1128]">15+</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Ex-Bankers</div>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="User" />
                  </div>
                ))}
                <div className="w-10 h-10 rounded-full border-2 border-white bg-teal-600 flex items-center justify-center text-[10px] font-bold text-white">+10k</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 bg-white p-2 rounded-[2.5rem] shadow-2xl border border-slate-100 transform lg:rotate-2">
              <div className="bg-slate-50 rounded-[2rem] overflow-hidden p-8 border border-white">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <div className="text-[10px] font-bold text-slate-400 mb-1 tracking-widest uppercase">Loan Profile Status</div>
                    <div className="text-2xl font-black text-[#0a1128] flex items-center gap-2">
                      Sanctioned <CheckCircle2 className="text-teal-600 w-6 h-6" />
                    </div>
                  </div>
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                    <FileText className="w-8 h-8 text-red-600" />
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-full bg-teal-600 shadow-[0_0_15px_rgba(13,148,136,0.3)]"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                      <div className="text-[10px] font-bold text-slate-400 mb-1 uppercase">Approved Amount</div>
                      <div className="text-lg font-black text-[#0a1128]">₹85.00 Lakh</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                      <div className="text-[10px] font-bold text-slate-400 mb-1 uppercase">Best Interest</div>
                      <div className="text-lg font-black text-teal-600">8.15% p.a.</div>
                    </div>
                  </div>
                </div>

                <div className="mt-12 p-4 bg-teal-50 border border-teal-100 rounded-xl flex items-center gap-4">
                  <div className="w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold">✓</div>
                  <div>
                    <div className="text-sm font-bold text-[#0a1128]">Audit Verified</div>
                    <div className="text-xs text-teal-700 font-semibold">Direct Banker Approval Secured</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-red-600/5 blur-[100px] -z-10"></div>
          </div>
        </div>
      </section>

      {/* Rejection Fix Section */}
      <section id="why-us" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-black mb-6 text-[#0a1128]">Why standard applications <span className="text-red-600">fail</span></h2>
          <p className="text-slate-500 max-w-2xl mx-auto font-medium">Most agents are just couriers. We are strategists who fix rejections before they happen.</p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: <XCircle className="text-red-600" />, title: "Previous Rejections", desc: "We identify exactly which bank policy flagged your profile and move to a better match." },
            { icon: <BarChart3 className="text-red-600" />, title: "CIBIL Issues", desc: "Expert strategies to clean up settlements and secure funding with sub-optimal scores." },
            { icon: <FileText className="text-red-600" />, title: "ITR Gaps", desc: "No proper ITR history? We help restructure your documentation for compliance." },
            { icon: <Clock className="text-red-600" />, title: "Bank Sluggishness", desc: "Skip the local branch queues. We coordinate directly with regional processing hubs." },
          ].map((item, i) => (
            <div key={i} className="bg-slate-50 border border-slate-100 p-8 rounded-[2rem] hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50 transition-all hover:-translate-y-1 group">
              <div className="mb-6 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border border-slate-50">
                {React.cloneElement(item.icon, { className: 'w-8 h-8' })}
              </div>
              <h3 className="text-xl font-bold mb-3 text-[#0a1128]">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-black mb-6 text-[#0a1128]">Our Specialized <span className="text-teal-600">Verticles</span></h2>
            <p className="text-slate-500 text-lg font-medium">Bespoke financing tailored for Indian businesses and homeowners.</p>
          </div>
          <Link to="/services" className="flex items-center gap-2 text-teal-600 font-bold hover:gap-3 transition-all">
            Browse All Products <ChevronRight className="w-5 h-5" />
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div key={i} className="group relative bg-white border border-slate-200 p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all hover:-translate-y-1 flex flex-col">
              <div className="mb-8 p-4 bg-slate-50 rounded-2xl w-fit group-hover:bg-red-50 transition-colors">{service.icon}</div>
              <h3 className="text-2xl font-black mb-4 text-[#0a1128]">{service.title}</h3>
              <p className="text-slate-500 mb-8 leading-relaxed font-medium flex-grow">{service.desc}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {service.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold tracking-widest uppercase py-1.5 px-4 bg-slate-50 rounded-full text-slate-400 border border-slate-100">{tag}</span>
                ))}
              </div>
              <Link to={service.path} className="w-full py-4 text-center bg-slate-50 hover:bg-red-600 hover:text-white border border-slate-100 rounded-xl font-bold text-[#0a1128] transition-all">
                Check Availability
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Results Stats */}
      <section id="results" className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="flex justify-center mb-4 transition-transform group-hover:scale-110">{stat.icon}</div>
              <div className="text-4xl lg:text-5xl font-black mb-2 text-[#0a1128]">{stat.value}</div>
              <div className="text-slate-400 uppercase tracking-widest text-[10px] font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-black mb-6 text-[#0a1128]">Trusted by <span className="text-red-600">10,000+ Founders</span></h2>
          <p className="text-slate-500 font-medium">Bypassing bureaucracy through expertise.</p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          {[
            { name: "Vikram Sethi", role: "MD, Sethi Manufacturing", text: "Two banks rejected our MSME loan due to 'sector policy'. Loan Experts re-drafted our proposal and got us ₹8Cr sanctioned in 18 days." },
            { name: "Priya Sharma", role: "Software Consultant", text: "My CIBIL was 680 due to an old medical debt. They helped me clean the record and secured a 9.2% interest home loan." },
            { name: "Arjun Khanna", role: "Founder, Green Foods", text: "Navigate government subsidy schemes can be a nightmare. These guys are pros with Mudra and PMEGP paperwork." },
          ].map((item, i) => (
            <div key={i} className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 relative">
              <div className="flex gap-1 text-teal-600 mb-6">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="text-slate-700 font-medium italic mb-8 leading-relaxed">"{item.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-200 overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 50}`} alt={item.name} />
                </div>
                <div>
                  <div className="font-bold text-[#0a1128]">{item.name}</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{item.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl lg:text-5xl font-black mb-12 text-center text-[#0a1128]">Queries & <span className="text-teal-600">Answers</span></h2>
          <div className="space-y-4">
            {[
              { q: "What if I have a low CIBIL score?", a: "We work with specialized lenders and banks that look beyond just CIBIL, focusing on your current cash flow and banking stability." },
              { q: "Do you charge upfront fees?", a: "We offer a free initial consultation and eligibility check. Our professional fees are success-based." },
              { q: "How long does the sanction take?", a: "Retail loans typically take 7-10 days. Complex business loans can take 15-20 days depending on the audit depth." }
            ].map((faq, i) => (
              <details key={i} className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                <summary className="p-6 cursor-pointer flex justify-between items-center font-bold text-[#0a1128] list-none">
                  {faq.q}
                  <ChevronRight className="w-5 h-5 group-open:rotate-180 transition-transform text-slate-400" />
                </summary>
                <div className="p-6 pt-0 text-slate-500 text-sm leading-relaxed border-t border-slate-50 font-medium">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto bg-[#0a1128] rounded-[3rem] p-12 lg:p-24 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="relative z-10">
            <h2 className="text-4xl lg:text-6xl font-black mb-8 text-white leading-tight">Secure Your Funding.<br />Bypass the Red Tape.</h2>
            <p className="text-slate-300 text-lg mb-12 max-w-xl mx-auto font-medium">Speak to an ex-banker today for a free 15-minute case evaluation.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-red-700 transition-all shadow-xl shadow-red-600/30">
                Check Eligibility Now
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-black text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                <PhoneCall size={20} /> Request Callback
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
