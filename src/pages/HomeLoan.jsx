import React, { useEffect, useState } from 'react';
import {
    Home as HomeIcon,
    CheckCircle2,
    Clock,
    ShieldCheck,
    FileText,
    Building2,
    Info,
    Percent,
    Plus,
    Minus,
    ArrowUpRight,
    PhoneCall
} from 'lucide-react';

const HomeLoan = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [activeFaq, setActiveFaq] = useState(null);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const interestRates = [
        { lender: "SBI Home Loans", rate: "8.40% - 9.05%", tenure: "Up to 30 yrs", fee: "0.35% - 0.50%" },
        { lender: "HDFC Bank", rate: "8.50% - 9.40%", tenure: "Up to 30 yrs", fee: "Up to 0.50%" },
        { lender: "ICICI Bank", rate: "8.75% - 9.65%", tenure: "Up to 30 yrs", fee: "Up to 0.50%" },
        { lender: "LIC Housing", rate: "8.50% - 10.25%", tenure: "Up to 30 yrs", fee: "Up to ₹10,000" },
    ];

    const benefits = [
        { title: "Maximum Eligibility", desc: "Our ex-banker team helps you club incomes and consider all perks to get the highest possible loan amount." },
        { title: "Low Interest Rates", desc: "We compare 45+ banks to find the 'Sweet Spot' between your profile and the market's lowest ROI." },
        { title: "Tax Savings", desc: "Claim deductions up to ₹1.5 Lakh on principal (Sec 80C) and ₹2 Lakh on interest (Sec 24b)." },
        { title: "Balance Transfer", desc: "Switch your existing high-cost loan to a lower rate with top-up options for renovations." }
    ];

    const faqs = [
        { q: "What is the maximum loan amount I can get?", a: "Generally, banks provide 75% to 90% of the property's cost depending on the loan value." },
        { q: "Can I get a loan for a property under construction?", a: "Yes. For under-construction properties, banks offer 'linked-payment' plans." },
    ];

    return (
        <div className="bg-white text-[#0a1128] font-sans selection:bg-teal-500/10">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-[#0a1128] text-white overflow-hidden">
                <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-teal-600/10 blur-[150px] rounded-full -translate-y-1/2 -translate-x-1/4" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-teal-400 text-[10px] font-black tracking-widest mb-6 uppercase">
                            Residential Finance Experts
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-8 max-w-4xl">
                            Unlock the Doors to Your <span className="text-teal-400">Dream Home.</span>
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl leading-relaxed font-medium">
                            Don't let complex bank jargon delay your dream. Our consultants navigate the fine print to ensure your home loan is approved with zero stress.
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl font-black transition-all flex items-center gap-2 shadow-lg shadow-teal-600/20">
                                Check Eligibility <ArrowUpRight size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Stats Grid */}
            <section className="relative -mt-16 z-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: "Rates Starting", value: "8.40% p.a.", icon: <Percent className="text-teal-600" /> },
                        { label: "Loan Tenure", value: "Up to 30 Yrs", icon: <Clock className="text-blue-600" /> },
                        { label: "Max Funding", value: "90% of Cost", icon: <HomeIcon className="text-red-600" /> },
                        { label: "Processing", value: "Quick & Easy", icon: <ShieldCheck className="text-amber-600" /> },
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center">
                                {item.icon}
                            </div>
                            <div>
                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</div>
                                <div className="text-xl font-black text-[#0a1128]">{item.value}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Benefits */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col lg:flex-row gap-20 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128] mb-8 leading-tight">Smart Financing for Modern Homeowners</h2>
                            <div className="grid sm:grid-cols-2 gap-6">
                                {benefits.map((benefit, i) => (
                                    <div key={i} className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100 hover:shadow-xl transition-all group">
                                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm group-hover:bg-teal-600 group-hover:text-white transition-all">
                                            <CheckCircle2 size={20} />
                                        </div>
                                        <h4 className="font-black text-[#0a1128] mb-2">{benefit.title}</h4>
                                        <p className="text-sm text-slate-500 font-medium leading-relaxed">{benefit.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-1/2 bg-slate-900 rounded-[3rem] p-10 lg:p-16 text-white relative">
                            <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
                                <Building2 className="text-teal-400" /> Loan Eligibility
                            </h3>
                            <div className="space-y-4">
                                {[
                                    "Minimum Age: 21 Years",
                                    "Employment: Salaried or Self-Employed",
                                    "Stable income source for last 2 years",
                                    "CIBIL Score: 750+ for best rates"
                                ].map((text, i) => (
                                    <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                                        <div className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-[10px] font-black shrink-0">
                                            {i + 1}
                                        </div>
                                        <p className="text-slate-300 font-bold text-sm">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section className="py-24 bg-slate-50 rounded-[5rem] mx-6 mb-24">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-3xl font-black text-[#0a1128] mb-12 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
                                <button
                                    onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                                    className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-bold text-[#0a1128]">{faq.q}</span>
                                    {activeFaq === i ? <Minus size={20} className="text-teal-600" /> : <Plus size={20} className="text-slate-400" />}
                                </button>
                                {activeFaq === i && (
                                    <div className="px-8 pb-6 text-slate-500 font-medium leading-relaxed text-sm">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomeLoan;
