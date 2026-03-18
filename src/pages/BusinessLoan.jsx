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
    Percent
} from 'lucide-react';

const BusinessLoan = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const interestRates = [
        { lender: "HDFC Bank", rate: "10.00% - 22.50%", tenure: "Up to 5 yrs", fee: "Up to 2.50%" },
        { lender: "ICICI Bank", rate: "10.50% - 19.00%", tenure: "Up to 7 yrs", fee: "Up to 2.00%" },
        { lender: "Axis Bank", rate: "11.25% - 20.00%", tenure: "Up to 5 yrs", fee: "Up to 2.00%" },
        { lender: "IDFC First", rate: "11.49% - 24.00%", tenure: "Up to 5 yrs", fee: "Up to 3.00%" },
        { lender: "Bajaj Finserv", rate: "12.00% - 25.00%", tenure: "Up to 8 yrs", fee: "Up to 4.00%" },
    ];

    const benefits = [
        { title: "Collateral-Free", desc: "Access funds up to ₹75 Lakhs without pledging any business or personal assets." },
        { title: "Flexible Tenure", desc: "Repayment periods ranging from 12 to 60 months tailored to your cash flow." },
        { title: "Tax Benefits", desc: "Interest paid on business loans is a tax-deductible expense for your firm." },
        { title: "Quick Disbursement", desc: "Get sanctioned within 48 hours with our direct coordination at banking hubs." }
    ];

    const eligibility = [
        "Business vintage of at least 3 years",
        "Minimum annual turnover of ₹40 Lakhs",
        "Positive profit trend for the last 2 years",
        "Promoter age between 25 and 65 years",
        "CIBIL score of 700 or above"
    ];

    return (
        <div className="bg-white text-[#0a1128] font-sans selection:bg-red-500/10">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-[#0a1128] text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/4" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-red-400 text-[10px] font-black tracking-widest mb-6 uppercase">
                            Fueling Corporate Growth
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-8 max-w-4xl">
                            Fuel Your Ambition with <span className="text-red-500">Unsecured Business Capital.</span>
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl leading-relaxed font-medium">
                            Empower your enterprise with seamless funding. From working capital to expansion, our ex-banker team ensures your business profile meets every lender's benchmark.
                        </p>
                        <div className="mt-10 flex flex-wrap gap-4">
                            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-black transition-all shadow-lg shadow-red-600/20">
                                Apply Now
                            </button>
                            <button className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-4 rounded-xl font-black transition-all">
                                Check Eligibility
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quick Stats Grid */}
            <section className="relative -mt-16 z-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">
                    {[
                        { label: "Interest From", value: "10.00%", icon: <Percent className="text-red-600" /> },
                        { label: "Loan Amount", value: "Up to ₹75L", icon: <TrendingUp className="text-teal-600" /> },
                        { label: "Disbursement", value: "48 Hours", icon: <Clock className="text-blue-600" /> },
                        { label: "Banking Partners", value: "45+", icon: <Building2 className="text-amber-600" /> },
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
                            <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128] mb-8">Why Choose Our Business Loans?</h2>
                            <div className="grid sm:grid-cols-2 gap-6">
                                {benefits.map((benefit, i) => (
                                    <div key={i} className="p-6 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-red-200 transition-all group">
                                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4 shadow-sm group-hover:bg-red-600 group-hover:text-white transition-all">
                                            <CheckCircle2 size={20} />
                                        </div>
                                        <h4 className="font-black text-[#0a1128] mb-2">{benefit.title}</h4>
                                        <p className="text-sm text-slate-500 font-medium leading-relaxed">{benefit.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="lg:w-1/2 bg-teal-50 rounded-[3rem] p-10 lg:p-16 border border-teal-100">
                            <h3 className="text-2xl font-black text-[#0a1128] mb-6 flex items-center gap-3">
                                <ShieldCheck className="text-teal-600" />
                                Eligibility Criteria
                            </h3>
                            <div className="space-y-4">
                                {eligibility.map((text, i) => (
                                    <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white shadow-sm">
                                        <div className="w-6 h-6 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-black shrink-0">
                                            {i + 1}
                                        </div>
                                        <p className="text-slate-600 font-bold text-sm">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Interest Rates */}
            <section className="py-24 bg-slate-50 rounded-[4rem] mx-6">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128] mb-4">Interest Rate Comparison</h2>
                        <p className="text-slate-500 font-medium">Compare current market offerings from top Indian lenders.</p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-separate border-spacing-y-3">
                            <thead>
                                <tr className="text-[#0a1128] text-[10px] font-black uppercase tracking-widest">
                                    <th className="px-8 py-4">Lender Name</th>
                                    <th className="px-8 py-4">Rate of Interest</th>
                                    <th className="px-8 py-4">Max Tenure</th>
                                    <th className="px-8 py-4">Processing Fee</th>
                                    <th className="px-8 py-4"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {interestRates.map((row, i) => (
                                    <tr key={i} className="bg-white hover:scale-[1.01] transition-transform duration-300 group shadow-sm">
                                        <td className="px-8 py-6 rounded-l-3xl border-y border-l border-slate-100 font-black text-[#0a1128]">{row.lender}</td>
                                        <td className="px-8 py-6 border-y border-slate-100 font-bold text-red-600">{row.rate}</td>
                                        <td className="px-8 py-6 border-y border-slate-100 font-medium text-slate-600">{row.tenure}</td>
                                        <td className="px-8 py-6 border-y border-slate-100 font-medium text-slate-600">{row.fee}</td>
                                        <td className="px-8 py-6 rounded-r-3xl border-y border-r border-slate-100 text-right">
                                            <button className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-red-600 flex items-center gap-2 ml-auto transition-colors">
                                                Apply <ChevronRight size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-[#0a1128] text-white text-center rounded-[5rem] mx-6 mb-24 relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">Scale Your Business Today.</h2>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-2xl font-black transition-all shadow-xl">
                            Apply Online Now
                        </button>
                        <button className="bg-white/5 border border-white/20 hover:bg-white/10 text-white px-10 py-5 rounded-2xl font-black transition-all flex items-center justify-center gap-2">
                            <PhoneCall size={18} /> Call Advisor
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BusinessLoan;
