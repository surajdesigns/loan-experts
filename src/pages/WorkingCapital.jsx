import React, { useEffect, useState } from 'react';
import {
    Briefcase,
    CheckCircle2,
    ChevronRight,
    PhoneCall,
    TrendingUp,
    Clock,
    ShieldCheck,
    FileText,
    Building2,
    Info,
    Percent,
    Zap,
    Scale
} from 'lucide-react';

const WorkingCapital = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const limitTypes = [
        { title: "Cash Credit (CC)", desc: "Flexible running account with interest charged only on the utilized amount." },
        { title: "Overdraft (OD)", desc: "Maintain liquidity with a predefined limit against property or fixed deposits." },
        { title: "Letter of Credit", desc: "Facilitate trade with bank guarantees for your suppliers and vendors." },
        { title: "Bank Guarantee", desc: "Non-fund based limits to support your performance and financial obligations." }
    ];

    const benefits = [
        { title: "Inventory Funding", desc: "Scale your stock levels without depleting your primary cash reserves." },
        { title: "Seasonal Demand", desc: "Manage surge periods with temporary line extensions and quick top-ups." },
        { title: "Vendor Discounts", desc: "Pay suppliers early and negotiate better margins with ready liquidity." },
        { title: "Custom Structure", desc: "Limits tailored to your specific operating cycle and debtor turnover." }
    ];

    return (
        <div className="bg-white text-[#0a1128] font-sans selection:bg-blue-500/10">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-[#0a1128] text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/4" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-blue-400 text-[10px] font-black tracking-widest mb-6 uppercase">
                            Operational Excellence
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-8 max-w-4xl">
                            Bridge Your Cash Flow <span className="text-blue-500">Gaps Seamlessly.</span>
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl leading-relaxed font-medium">
                            Keep your business engine running at full speed. Our ex-banker team structures CC and OD limits that grow alongside your turnover.
                        </p>
                    </div>
                </div>
            </section>

            {/* Limit Types */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128] mb-6">Optimized Limit Structures</h2>
                        <p className="text-slate-500 font-medium">We specialize in both Fund-Based and Non-Fund based facilities.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {limitTypes.map((item, i) => (
                            <div key={i} className="p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all group">
                                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                                    <Scale size={24} />
                                </div>
                                <h4 className="text-xl font-black text-[#0a1128] mb-4">{item.title}</h4>
                                <p className="text-sm text-slate-500 font-medium leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-24 bg-slate-50 rounded-[5rem] mx-6">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-20 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128] mb-8">Why Secure Working Capital via Us?</h2>
                            <div className="space-y-4">
                                {benefits.map((benefit, i) => (
                                    <div key={i} className="flex gap-6 p-6 rounded-3xl bg-white border border-slate-100 group hover:border-blue-200 transition-all">
                                        <div className="w-14 h-14 shrink-0 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                                            <Zap size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-black text-[#0a1128] mb-2">{benefit.title}</h4>
                                            <p className="text-sm text-slate-500 font-medium leading-relaxed">{benefit.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:w-1/2 space-y-8">
                             <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100">
                                <h3 className="text-2xl font-black text-[#0a1128] mb-8 flex items-center gap-3">
                                    <ShieldCheck className="text-teal-600" />
                                    The "Perfect File" Checklist
                                </h3>
                                <div className="space-y-4">
                                    {[
                                        "Last 2 years audited Balance Sheets",
                                        "Bank statements for last 12 months",
                                        "Detailed CMA (Credit Monitoring Arrangement) report",
                                        "GST returns for the last 1 year"
                                    ].map((text, i) => (
                                        <div key={i} className="flex items-center gap-3 text-slate-600 font-bold text-sm">
                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                                            {text}
                                        </div>
                                    ))}
                                </div>
                             </div>
                             
                             <div className="bg-blue-600 p-10 rounded-[3rem] text-white">
                                <h4 className="text-xl font-black mb-4">Need a CMA Report?</h4>
                                <p className="text-blue-100 text-sm mb-8 font-medium">Our in-house analysts draft professional CMA reports that speak the bank's credit language.</p>
                                <button className="w-full py-4 bg-white text-blue-600 rounded-2xl font-black hover:bg-blue-50 transition-all">
                                    Get Assistance
                                </button>
                             </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default WorkingCapital;
