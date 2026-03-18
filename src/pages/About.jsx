import React, { useEffect, useState } from 'react';
import {
    Users,
    Target,
    ShieldCheck,
    Award,
    Briefcase,
    ChevronRight,
    CheckCircle2,
    Building2,
    PhoneCall
} from 'lucide-react';

const About = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const stats = [
        { label: "Combined Experience", value: "150+ Yrs", icon: <Briefcase className="text-red-600" /> },
        { label: "Successful Sanctions", value: "12,000+", icon: <CheckCircle2 className="text-teal-600" /> },
        { label: "Banking Partners", value: "45+", icon: <Building2 className="text-red-600" /> },
        { label: "Client Satisfaction", value: "98%", icon: <Users className="text-teal-600" /> },
    ];

    const pillars = [
        {
            title: "Ex-Banker Expertise",
            desc: "Our core team consists of former senior credit managers who know exactly how banks evaluate risk.",
            icon: <Award className="w-6 h-6" />
        },
        {
            title: "Direct Coordination",
            desc: "We don't just 'apply'. We pitch your file directly to decision-makers at regional processing hubs.",
            icon: <Target className="w-6 h-6" />
        },
        {
            title: "Strategic Structuring",
            desc: "We fix documentation gaps and financial ratios before the bank ever sees your file.",
            icon: <ShieldCheck className="w-6 h-6" />
        }
    ];

    return (
        <div className="bg-white text-[#0a1128] font-sans selection:bg-red-500/10">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-slate-50 overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-red-600 text-[10px] font-black tracking-widest mb-6 shadow-sm uppercase">
                            Established Excellence
                        </div>
                        <h1 className="text-5xl lg:text-8xl font-black leading-tight mb-8 text-[#0a1128]">
                            We Bridge The Gap Between <span className="text-red-600">Rejection</span> and <span className="text-teal-600">Approval.</span>
                        </h1>
                        <p className="text-xl text-slate-500 max-w-2xl leading-relaxed font-medium">
                            Loan Experts India isn't just a consultancy. We are a strategic powerhouse of ex-bankers dedicated to securing capital for those the traditional system overlooks.
                        </p>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-8">
                        <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128]">Who We Are</h2>
                        <div className="space-y-6 text-lg text-slate-600 font-medium leading-relaxed">
                            <p>
                                Founded by a team of veteran banking professionals, Loan Experts India was born out of a simple observation: <span className="text-[#0a1128] font-bold">Good businesses often fail to get loans due to poor presentation, not poor potential.</span>
                            </p>
                            <p>
                                Headquartered in Mumbai with a PAN-India reach, we serve as the critical advocate for SMEs, entrepreneurs, and homeowners. We speak the "language of the bank" so you don't have to.
                            </p>
                            <div className="pt-4">
                                <button className="flex items-center gap-2 text-red-600 font-black hover:gap-4 transition-all uppercase tracking-widest text-xs">
                                    Meet Our Leadership <ChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-square bg-slate-100 rounded-[3rem] overflow-hidden shadow-2xl relative group">
                            <img
                                src="https://images.unsplash.com/photo-1600880212340-02d956eba6a4?auto=format&fit=crop&q=80&w=1000"
                                alt="Our Team"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a1128]/80 to-transparent flex items-end p-12">
                                <p className="text-white font-bold text-xl italic">"Our mission is to democratize access to institutional capital through expert coordination."</p>
                            </div>
                        </div>
                        <div className="absolute -bottom-10 -left-10 bg-teal-600 text-white p-8 rounded-3xl shadow-xl hidden md:block">
                            <div className="text-4xl font-black mb-1">15+</div>
                            <div className="text-[10px] font-bold uppercase tracking-widest">Ex-Senior Bankers</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* What We Do */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128] mb-6">What We Do</h2>
                        <p className="text-slate-500 max-w-xl mx-auto font-medium">We move beyond form-filling. We provide comprehensive credit engineering.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Credit Structuring",
                                content: "We analyze your balance sheets and ITRs to present your financial health in the most favorable light for bank credit officers."
                            },
                            {
                                title: "Lender Matching",
                                content: "With 45+ banking partners, we don't 'spray and pray'. We target specific banks whose current policy aligns with your profile."
                            },
                            {
                                title: "Subsidy Advisory",
                                content: "We specialize in PMEGP, CGTMSE, and Mudra schemes, ensuring you get the government benefits you're entitled to."
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all">
                                <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-red-600 font-black mb-6">
                                    {i + 1}
                                </div>
                                <h3 className="text-2xl font-black text-[#0a1128] mb-4">{item.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{item.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Trust Us */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128] mb-8">Why Trust Us?</h2>
                            <div className="space-y-4">
                                {pillars.map((pillar, i) => (
                                    <div key={i} className="flex gap-6 p-6 rounded-3xl hover:bg-slate-50 transition-colors group">
                                        <div className="w-14 h-14 shrink-0 rounded-2xl bg-[#0a1128] text-white flex items-center justify-center group-hover:bg-red-600 transition-colors">
                                            {pillar.icon}
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-bold text-[#0a1128] mb-2">{pillar.title}</h4>
                                            <p className="text-slate-500 font-medium leading-relaxed">{pillar.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat, i) => (
                                <div key={i} className="bg-white border border-slate-100 p-8 rounded-[2.5rem] shadow-sm flex flex-col items-center text-center">
                                    <div className="mb-4">{stat.icon}</div>
                                    <div className="text-3xl font-black text-[#0a1128] mb-1">{stat.value}</div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-[#0a1128] text-white text-center rounded-t-[5rem]">
                <div className="max-w-3xl mx-auto px-6">
                    <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">Ready for a No-Obligation Case Review?</h2>
                    <p className="text-slate-400 text-lg mb-12 font-medium">Our ex-bankers are ready to assess your file. No hidden costs, just expert advice.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-2xl font-black transition-all">
                            Talk to an Expert
                        </button>
                        <a href="tel:+919000000000" className="bg-transparent border border-white/20 hover:bg-white/5 text-white px-10 py-5 rounded-2xl font-black transition-all flex items-center justify-center gap-2">
                            <PhoneCall size={18} /> Call Advisor
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
