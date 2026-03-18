import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Home,
    Briefcase,
    Building,
    Globe,
    ChevronRight,
    PhoneCall,
    CheckCircle2,
    BarChart3,
    ShieldCheck,
    Zap
} from 'lucide-react';

const Services = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const services = [
        {
            id: 'home-loan',
            title: "Home Loan",
            icon: <Home className="w-6 h-6" />,
            tag: "Residential",
            desc: "Turn your dream home into reality with our expert-led home loan solutions. We navigate complex banking policies to secure the lowest interest rates and maximum eligibility for you.",
            features: ["Step-up/Step-down options", "Balance Transfer specialist", "Low CIBIL case support"],
            color: "bg-blue-50 text-blue-600",
            path: "/home-loan"
        },
        {
            id: 'business-loan',
            title: "Business Loan",
            icon: <Briefcase className="w-6 h-6" />,
            tag: "Commercial",
            desc: "Empower your business growth with unsecured and secured working capital. We specialize in structuring applications that highlight your business strength to credit managers.",
            features: ["Working Capital Limits", "Equipment Financing", "MSME Priority Processing"],
            color: "bg-red-50 text-red-600",
            path: "/business-loan"
        },
        {
            id: 'lap',
            title: "Loan Against Property",
            icon: <Building className="w-6 h-6" />,
            tag: "Asset Backed",
            desc: "Unlock the hidden value of your residential or commercial property. Get high-ticket funding for personal or business use while retaining full ownership and use of your asset.",
            features: ["Up to 15 years tenure", "Residential & Commercial", "High LTV Ratios"],
            color: "bg-teal-50 text-teal-600",
            path: "/loan-against-property"
        },
        {
            id: 'govt-schemes',
            title: "Govt. Schemes & Subsidies",
            icon: <Globe className="w-6 h-6" />,
            tag: "Strategic",
            desc: "Leverage national initiatives like PMEGP, CGTMSE, and Mudra. Our consultants ensure your project report meets all criteria to claim maximum government subsidies.",
            features: ["PMEGP Subsidy Support", "Mudra Loan Guidance", "Project Report Drafting"],
            color: "bg-amber-50 text-amber-600",
            path: "/government-schemes"
        }
    ];

    return (
        <div className="bg-white text-[#0a1128] font-sans selection:bg-red-500/10">

            {/* Header Section */}
            <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 bg-slate-50 overflow-hidden">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-teal-600/5 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/4" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-red-600 text-[10px] font-black tracking-widest mb-6 shadow-sm uppercase">
                            Financial Solutions
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-8 text-[#0a1128] max-w-4xl">
                            Precision-Engineered <span className="text-red-600">Capital</span> for Every Milestone.
                        </h1>
                        <p className="text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">
                            We go beyond simple brokerage. Our ex-banker team structures your loan application to ensure the highest probability of approval at the best market rates.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-8">
                        {services.map((service, i) => (
                            <div
                                key={service.id}
                                className={`group p-8 lg:p-12 rounded-[3rem] border border-slate-100 bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full`}
                            >
                                <div className="flex justify-between items-start mb-8">
                                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${service.color}`}>
                                        {service.icon}
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-full border border-slate-100">
                                        {service.tag}
                                    </span>
                                </div>

                                <h3 className="text-3xl font-black text-[#0a1128] mb-4 group-hover:text-red-600 transition-colors">
                                    {service.title}
                                </h3>

                                <p className="text-slate-500 text-lg leading-relaxed mb-8 flex-grow">
                                    {service.desc}
                                </p>

                                <div className="space-y-3 mb-10">
                                    {service.features.map((feature, idx) => (
                                        <div key={idx} className="flex items-center gap-3 text-sm font-bold text-slate-600">
                                            <CheckCircle2 className="w-4 h-4 text-teal-600" />
                                            {feature}
                                        </div>
                                    ))}
                                </div>

                                <Link to={service.path} className="w-full py-5 px-6 rounded-2xl bg-slate-50 group-hover:bg-[#0a1128] group-hover:text-white text-[#0a1128] font-black transition-all flex items-center justify-center gap-2">
                                    Check Eligibility <ChevronRight className="w-4 h-4" />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 bg-slate-900 text-white rounded-[4rem] mx-6 mb-24 overflow-hidden relative">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600 blur-[150px] rounded-full" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-600 blur-[150px] rounded-full" />
                </div>

                <div className="max-w-7xl mx-auto px-10 relative z-10">
                    <div className="text-center mb-20">
                        <h2 className="text-4xl lg:text-5xl font-black mb-6">Our Approval Pipeline</h2>
                        <p className="text-slate-400 max-w-xl mx-auto font-medium">Unlike direct bank applications, we follow a rigorous 3-step quality control process.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-12">
                        {[
                            {
                                title: "Pre-Credit Scan",
                                icon: <ShieldCheck className="w-8 h-8 text-teal-400" />,
                                desc: "We run a simulation of the bank's credit policy on your profile to identify and fix red flags early."
                            },
                            {
                                title: "Direct Advocacy",
                                icon: <Zap className="w-8 h-8 text-red-400" />,
                                desc: "We pitch your case directly to regional credit managers, bypassing low-level automated rejections."
                            },
                            {
                                title: "Sanction Engineering",
                                icon: <BarChart3 className="w-8 h-8 text-blue-400" />,
                                desc: "We negotiate the ROI, processing fees, and tenure to ensure the final offer is in your best interest."
                            }
                        ].map((step, i) => (
                            <div key={i} className="text-center group">
                                <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white/5 border border-white/10 mb-8 group-hover:scale-110 transition-transform">
                                    {step.icon}
                                </div>
                                <h4 className="text-2xl font-black mb-4">{step.title}</h4>
                                <p className="text-slate-400 leading-relaxed font-medium">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="pb-24 pt-12 text-center px-6">
                <div className="max-w-4xl mx-auto p-12 lg:p-20 rounded-[4rem] bg-red-50 relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-4xl lg:text-5xl font-black text-[#0a1128] mb-8">Not sure which loan fits?</h2>
                        <p className="text-slate-600 text-lg mb-10 font-medium">Speak with an ex-banker today for a free initial assessment of your file and financial requirements.</p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-2xl font-black transition-all flex items-center justify-center gap-2">
                                <PhoneCall size={18} /> Call Advisor
                            </button>
                            <button className="bg-white border border-slate-200 hover:border-slate-300 text-[#0a1128] px-10 py-5 rounded-2xl font-black transition-all">
                                Request Callback
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
