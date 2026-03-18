import React, { useEffect, useState } from 'react';
import {
    PhoneCall,
    Mail,
    MapPin,
    Send,
    Clock,
    ChevronRight,
    ShieldCheck,
    MessageSquare,
    Facebook,
    Twitter,
    Linkedin,
    Instagram
} from 'lucide-react';

const Contact = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [formState, setFormState] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    const contactInfo = [
        {
            icon: <PhoneCall className="text-blue-600" />,
            title: "Call Us",
            details: "+91 98765 43210",
            sub: "Mon - Sat, 10am - 7pm"
        },
        {
            icon: <Mail className="text-teal-600" />,
            title: "Email Us",
            details: "support@loanexpertsindia.com",
            sub: "Average response: 2 hours"
        },
        {
            icon: <MapPin className="text-red-600" />,
            title: "Visit Our Office",
            details: "Suite 402, Business Towers",
            sub: "Cyber City, Gurugram, India"
        }
    ];

    return (
        <div className="bg-white text-[#0a1128] font-sans selection:bg-blue-500/10">

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-[#0a1128] text-white overflow-hidden">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/4" />

                <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
                    <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-blue-400 text-[10px] font-black tracking-widest mb-6 uppercase">
                            Get in Touch
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] mb-8">
                            Let's Start a <span className="text-blue-500">Conversation.</span>
                        </h1>
                        <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-medium">
                            Have questions about loan eligibility or specific schemes? Our financial consultants are ready to help you navigate your options.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Contact Section */}
            <section className="py-24 bg-white -mt-10 relative z-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-12 gap-16">

                        {/* Contact Form Container */}
                        <div className="lg:col-span-7">
                            <div className="bg-white p-8 lg:p-12 rounded-[3rem] shadow-2xl shadow-slate-200 border border-slate-100">
                                <h3 className="text-3xl font-black text-[#0a1128] mb-8">Send a Message</h3>

                                {isSubmitted ? (
                                    <div className="bg-teal-50 border border-teal-100 p-8 rounded-3xl text-center animate-in fade-in zoom-in duration-300">
                                        <div className="w-16 h-16 bg-teal-500 text-white rounded-full flex items-center justify-center mx-auto mb-4">
                                            <ShieldCheck size={32} />
                                        </div>
                                        <h4 className="text-xl font-black text-teal-900 mb-2">Message Received!</h4>
                                        <p className="text-teal-700 font-medium">One of our experts will contact you within the next 2 hours.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Full Name</label>
                                                <input
                                                    type="text"
                                                    required
                                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-bold"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Phone Number</label>
                                                <input
                                                    type="tel"
                                                    required
                                                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-bold"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Email Address</label>
                                            <input
                                                type="email"
                                                required
                                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-bold"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-2">Message</label>
                                            <textarea
                                                rows="4"
                                                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all font-bold resize-none"
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 group"
                                        >
                                            Submit Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Contact Info Sidebar */}
                        <div className="lg:col-span-5 flex flex-col justify-center">
                            <div className="space-y-10">
                                <div>
                                    <h3 className="text-3xl font-black text-[#0a1128] mb-4">Contact Information</h3>
                                    <p className="text-slate-500 font-medium">Prefer direct contact? Reach out via any of these channels.</p>
                                </div>

                                <div className="space-y-6">
                                    {contactInfo.map((item, i) => (
                                        <div key={i} className="flex items-start gap-6 group">
                                            <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:bg-[#0a1128] group-hover:text-white transition-all duration-300">
                                                {item.icon}
                                            </div>
                                            <div>
                                                <h4 className="font-black text-[#0a1128] text-lg">{item.title}</h4>
                                                <p className="text-blue-600 font-bold">{item.details}</p>
                                                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">{item.sub}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="pt-10 border-t border-slate-100">
                                    <h4 className="text-sm font-black text-[#0a1128] mb-4 uppercase tracking-widest">Connect with us</h4>
                                    <div className="flex gap-4">
                                        {[<Facebook />, <Twitter />, <Linkedin />, <Instagram />].map((icon, i) => (
                                            <button key={i} className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
                                                {React.cloneElement(icon, { size: 18 })}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Office Info */}
            <section className="py-24 bg-slate-50 rounded-[5rem] mx-6 mb-24 overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-3xl lg:text-5xl font-black text-[#0a1128] mb-12">Visit Our Corporate Branch</h2>
                    <div className="w-full h-96 bg-slate-200 rounded-[3.5rem] relative overflow-hidden flex items-center justify-center grayscale shadow-inner">
                         <MapPin size={48} className="text-red-600 animate-bounce" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
