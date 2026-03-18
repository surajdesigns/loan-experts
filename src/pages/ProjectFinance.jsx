import React, { useEffect, useState } from 'react';
import {
    Briefcase,
    CheckCircle2,
    ChevronRight,
    PhoneCall,
    TrendingUp,
    ShieldCheck,
    FileText,
    Building2,
    BarChart3,
    ArrowUpRight,
    Globe,
    Zap
} from 'lucide-react';

const ProjectFinance = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const focusAreas = [
        {
            title: "Greenfield Projects",
            desc: "End-to-end funding solutions for new industrial setups and manufacturing plants.",
            icon: <Building2 />,
            tag: "New Setup"
        },
        {
            title: "Brownfield Expansion",
            desc: "Strategic capital for scaling existing units, modernization, and capacity addition.",
            icon: <TrendingUp />,
            tag: "Expansion"
        },
        {
            title: "Debt Restructuring",
            desc: "Restructuring high-cost debt into sustainable project-linked liabilities.",
            icon: <BarChart3 />,
            tag: "Stability"
        },
        {
            title: "Structured Finance",
            desc: "Bespoke debt instruments for complex infrastructure and high-capex projects.",
            icon: <Globe />,
            tag: "Bespoke"
        }
    ];

    return (
        <div className="bg-white text-[#0a1128] font-sans selection:bg-red-500/10">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-[#0a1128] text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/4" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/4" />

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-red-400 text-[10px] font-black tracking-widest mb-6 uppercase">
                            Large Scale Funding
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-8 max-w-5xl">
                            Capital for Projects that <span className="text-red-500">Define the Future.</span>
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl leading-relaxed font-medium">
                            We specialize in high-ticket project financing (₹10Cr to ₹500Cr+) with a focus on bankability, risk mitigation, and long-term sustainability.
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-2xl font-black transition-all shadow-xl shadow-red-600/20 flex items-center gap-2">
                                Request Case Study <ArrowUpRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Focus Areas */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128] mb-6">Our Financial Spectrum</h2>
                        <p className="text-slate-500 font-medium">Comprehensive advisory for complex capital requirements.</p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {focusAreas.map((item, i) => (
                            <div key={i} className="group p-10 rounded-[3rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all duration-300">
                                <div className="flex justify-between items-start mb-10">
                                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center text-red-600 shadow-sm border border-slate-50 group-hover:bg-red-600 group-hover:text-white transition-all">
                                        {React.cloneElement(item.icon, { size: 32 })}
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-white px-3 py-1 rounded-full border border-slate-100">{item.tag}</span>
                                </div>
                                <h3 className="text-3xl font-black text-[#0a1128] mb-4">{item.title}</h3>
                                <p className="text-lg text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Expertise Section */}
            <section className="py-24 bg-slate-50 rounded-[5rem] mx-6">
                <div className="max-w-7xl mx-auto px-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <h2 className="text-4xl lg:text-5xl font-black text-[#0a1128]">The Ex-Banker Advantage</h2>
                            <p className="text-lg text-slate-500 font-medium leading-relaxed">
                                Project finance isn't just about debt; it's about <span className="text-[#0a1128] font-bold">Debt Capacity.</span> Our team includes former regional heads of project finance who understand the nuances of DSCR, asset-cover, and future cash flow discounting.
                            </p>
                            <div className="space-y-4">
                                {[
                                    "Financial Closure in record time",
                                    "Inter-Bank coordination for syndication",
                                    "Viability Gap analysis & remedial action",
                                    "TEV Report coordination & review"
                                ].map((text, i) => (
                                    <div key={i} className="flex items-center gap-4">
                                        <div className="w-6 h-6 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center">
                                            <CheckCircle2 size={14} />
                                        </div>
                                        <span className="font-bold text-slate-600">{text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="bg-[#0a1128] p-12 lg:p-20 rounded-[4rem] text-white overflow-hidden relative group">
                             <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/10 blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                             <div className="relative z-10">
                                <Zap className="text-red-600 w-12 h-12 mb-8" />
                                <h3 className="text-3xl font-black mb-6">Need a Project Evaluation?</h3>
                                <p className="text-slate-400 mb-10 font-medium leading-relaxed">Submit your preliminary project note for a high-level bankability assessment by our senior analysts.</p>
                                <button className="w-full py-5 bg-red-600 text-white rounded-2xl font-black hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 uppercase tracking-widest text-xs">
                                    Book Executive Consult
                                </button>
                             </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProjectFinance;
