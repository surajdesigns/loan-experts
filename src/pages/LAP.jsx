import React, { useEffect, useState } from 'react';
import {
    Building,
    CheckCircle2,
    ChevronRight,
    PhoneCall,
    TrendingUp,
    Clock,
    FileText,
    Landmark,
    Info,
    Percent,
    ArrowRight,
    Calculator
} from 'lucide-react';

const LAP = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const interestRates = [
        { lender: "SBI LAP", rate: "9.50% - 11.00%", tenure: "Up to 15 yrs", ltv: "Up to 65%" },
        { lender: "HDFC Bank", rate: "9.50% - 11.50%", tenure: "Up to 15 yrs", ltv: "Up to 70%" },
        { lender: "ICICI Bank", rate: "9.75% - 12.00%", tenure: "Up to 15 yrs", ltv: "Up to 70%" },
    ];

    const features = [
        { title: "Lower Interest Rates", desc: "Significantly lower ROI compared to Personal Loans.", icon: <Percent className="text-red-600" /> },
        { title: "High Loan Value", desc: "Unlock up to 75% of your property's market value.", icon: <TrendingUp className="text-teal-600" /> },
        { title: "Extended Tenures", desc: "Enjoy easy repayment with tenures stretching up to 20 years.", icon: <Clock className="text-blue-600" /> },
        { title: "Operational Assets", desc: "Continue using your assets while pledged.", icon: <Building className="text-amber-600" /> }
    ];

    return (
        <div className="bg-white text-[#0a1128] font-sans selection:bg-red-500/10">

            {/* Hero Section */}
            <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 bg-slate-50 overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />

                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
                    <div className={`relative z-10 transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-red-600 text-[10px] font-black tracking-widest mb-6 uppercase shadow-sm">
                            Asset-Backed Financing
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] mb-6 text-[#0a1128]">
                            Unlock the Value of Your <span className="text-red-600">Property.</span>
                        </h1>
                        <p className="text-lg text-slate-500 mb-10 max-w-xl leading-relaxed font-medium">
                            Turn your residential or commercial property into a powerful financial tool with the market's lowest interest rates.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg group">
                                Check Loan Value <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100 relative z-10">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                                    <Landmark size={24} />
                                </div>
                                <h3 className="text-2xl font-black text-[#0a1128]">LAP Estimates</h3>
                            </div>
                            <div className="space-y-6">
                                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Max Loan Amount</div>
                                    <div className="text-3xl font-black text-[#0a1128]">₹15.00 Crores</div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-4 bg-teal-50 rounded-2xl border border-teal-100 font-black">ROI Starts 9.5%</div>
                                    <div className="p-4 bg-red-50 rounded-2xl border border-red-100 font-black">Max 18 Years</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, i) => (
                        <div key={i} className="bg-slate-50 border border-slate-100 p-8 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all group">
                            <div className="mb-6 bg-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm border border-slate-50 group-hover:bg-red-50 transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-[#0a1128]">{feature.title}</h3>
                            <p className="text-sm text-slate-500 leading-relaxed font-medium">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Rates Table */}
            <section className="py-24 bg-slate-50 rounded-[4rem] mx-6 mb-24">
                <div className="max-w-7xl mx-auto px-6">
                    <h2 className="text-3xl lg:text-5xl font-black text-center text-[#0a1128] mb-16">Interest Rate Comparison</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-separate border-spacing-y-3">
                            <thead>
                                <tr className="text-[#0a1128] text-[10px] font-black uppercase tracking-widest">
                                    <th className="px-8 py-4">Lender</th>
                                    <th className="px-8 py-4">ROI</th>
                                    <th className="px-8 py-4">Tenure</th>
                                    <th className="px-8 py-4">Max LTV</th>
                                    <th className="px-8 py-4"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {interestRates.map((row, i) => (
                                    <tr key={i} className="bg-white hover:shadow-lg transition-all duration-300 group shadow-sm">
                                        <td className="px-8 py-6 rounded-l-3xl border-y border-l border-slate-100 font-black text-[#0a1128]">{row.lender}</td>
                                        <td className="px-8 py-6 border-y border-slate-100 font-bold text-red-600">{row.rate}</td>
                                        <td className="px-8 py-6 border-y border-slate-100 font-medium text-slate-600">{row.tenure}</td>
                                        <td className="px-8 py-6 border-y border-slate-100 font-medium text-slate-600">{row.ltv}</td>
                                        <td className="px-8 py-6 rounded-r-3xl border-y border-r border-slate-100 text-right">
                                            <button className="bg-slate-50 group-hover:bg-red-600 group-hover:text-white px-4 py-2 rounded-xl text-[10px] font-black transition-all">CHECK OFFER</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LAP;
