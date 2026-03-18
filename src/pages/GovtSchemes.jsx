import React, { useEffect, useState } from 'react';
import {
    Globe,
    CheckCircle2,
    ChevronRight,
    PhoneCall,
    TrendingUp,
    ShieldCheck,
    FileText,
    Building2,
    Info,
    ArrowRight,
    Award,
    Briefcase
} from 'lucide-react';

const GovtSchemes = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const schemes = [
        {
            title: "PMEGP Loan",
            subtitle: "Prime Minister's Employment Generation Programme",
            desc: "Avail subsidies up to 35% for new manufacturing or service units. Perfect for first-generation entrepreneurs.",
            subsidy: "15% - 35%",
            amount: "Up to ₹50 Lakhs",
            icon: <Award className="text-amber-600" />
        },
        {
            title: "CGTMSE Scheme",
            subtitle: "Credit Guarantee Fund Trust for Micro and Small Enterprises",
            desc: "Collateral-free loans for MSMEs where the government acts as a guarantor. Ideal for asset-light startups.",
            subsidy: "Credit Guarantee",
            amount: "Up to ₹5 Crores",
            icon: <ShieldCheck className="text-teal-600" />
        },
        {
            title: "Mudra Loan",
            subtitle: "Micro Units Development & Refinance Agency",
            desc: "Shishu, Kishore, and Tarun categories for micro-enterprises with minimal documentation and quick process.",
            subsidy: "Low Interest",
            amount: "Up to ₹10 Lakhs",
            icon: <Briefcase className="text-blue-600" />
        }
    ];

    return (
        <div className="bg-white text-[#0a1128] font-sans selection:bg-amber-500/10">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-50 overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-amber-600 text-[10px] font-black tracking-widest mb-6 uppercase shadow-sm">
                            Public-Private Partnership
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] mb-8 text-[#0a1128] max-w-4xl">
                            Unlock National <span className="text-amber-600">Subsidies</span> & Support Schemes.
                        </h1>
                        <p className="text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">
                            Don't miss out on government benefits. Our team of policy experts ensures your project report aligns perfectly with scheme guidelines for maximum subsidy approval.
                        </p>
                    </div>
                </div>
            </section>

            {/* Schemes Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {schemes.map((scheme, i) => (
                            <div key={i} className="group p-10 rounded-[3rem] border border-slate-100 bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full">
                                <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-8 group-hover:bg-amber-50 transition-colors">
                                    {React.cloneElement(scheme.icon, { size: 32 })}
                                </div>
                                <h3 className="text-3xl font-black text-[#0a1128] mb-2">{scheme.title}</h3>
                                <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-6">{scheme.subtitle}</p>
                                <p className="text-slate-500 text-lg leading-relaxed mb-8 flex-grow">{scheme.desc}</p>
                                
                                <div className="grid grid-cols-2 gap-4 mb-10 pt-8 border-t border-slate-50">
                                    <div>
                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Benefit</div>
                                        <div className="text-lg font-black text-[#0a1128]">{scheme.subsidy}</div>
                                    </div>
                                    <div>
                                        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Max Amount</div>
                                        <div className="text-lg font-black text-[#0a1128]">{scheme.amount}</div>
                                    </div>
                                </div>

                                <button className="w-full py-4 bg-slate-50 text-[#0a1128] font-black rounded-2xl group-hover:bg-[#0a1128] group-hover:text-white transition-all flex items-center justify-center gap-2">
                                    Apply Now <ChevronRight size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Us for Schemes */}
            <section className="py-24 bg-slate-900 text-white rounded-[4rem] mx-6 mb-24 overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-10 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="relative">
                            <div className="bg-white/5 border border-white/10 p-10 rounded-[3rem] backdrop-blur-sm relative z-10">
                                <h3 className="text-3xl font-black mb-8">Scheme Compliance is Key</h3>
                                <div className="space-y-6">
                                    {[
                                        { t: "Expert Project Reports", d: "We draft banks-ready reports that strictly follow scheme-specific formatting." },
                                        { t: "DIC/KVIC Liaison", d: "Our team coordinates with government agencies for smooth subsidy release." },
                                        { t: "Eligibility Scrutiny", d: "We ensure you meet all social and economic criteria before zeroing in on a scheme." }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="w-6 h-6 rounded-full bg-amber-500 shrink-0 mt-1"></div>
                                            <div>
                                                <div className="font-bold text-lg mb-1">{item.t}</div>
                                                <div className="text-slate-400 text-sm font-medium">{item.d}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="space-y-8">
                            <h2 className="text-4xl lg:text-5xl font-black leading-tight">Navigating the Bureaucracy for You.</h2>
                            <p className="text-lg text-slate-400 font-medium leading-relaxed">
                                Most subsidy applications are rejected due to technical errors in the project report. We fix that. Our ex-banker team knows exactly what the DIC and the Bank look for in a scheme application.
                            </p>
                            <button className="bg-amber-500 hover:bg-amber-600 text-white px-10 py-5 rounded-2xl font-black transition-all shadow-xl shadow-amber-500/20">
                                Consult a Scheme Expert
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default GovtSchemes;
