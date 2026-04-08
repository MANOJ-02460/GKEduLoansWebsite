import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MapPin, Building2, ArrowRight, ChevronDown, CheckCircle2, Loader2, AlertCircle, Star, Quote } from 'lucide-react';
import { sendContactMessage } from '../services/api';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      await sendContactMessage(data);
      setIsSubmitted(true);
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <motion.div className="pt-20 md:pt-24 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-brand-primary tracking-tight mb-6">
          Contact <span className="text-brand-primary">GK Education Loan</span> Experts
        </h1>
        <p className="text-base md:text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
          Have questions about your unsecured education loan? Our <span className="text-brand-primary">study abroad expert advisory team</span> is ready to help you find the perfect student financing solution.
        </p>
      </motion.div>

      {/* Main Split Content Section */}
      <section className="bg-slate-50 py-16 md:py-24 border-t border-gray-100 relative overflow-hidden">
        {/* Background Decorative Blur */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[120px] -mr-64 -mt-64"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[120px] -ml-64 -mb-64"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-10 md:gap-16">

            {/* Left: Contact Info Info-blocks */}
            <motion.div className="lg:w-5/12 space-y-8 md:space-y-12" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, ease: 'easeOut' }}>
              <div>
                <h2 className="text-3xl font-black text-brand-dark mb-4">Let's start your <span className="text-brand-primary">study abroad</span> conversation</h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-8">
                  Whether you are looking for an <span className="text-brand-primary">unsecured student loan</span>, need help with your KYC documentation, or just want to quickly check your exact <span className="text-brand-primary">loan eligibility</span>, we are right here to assist you.
                </p>
              </div>

              <div className="space-y-6">
                {/* Card 1: Office Setup */}
                <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4 md:gap-6 hover:shadow-md transition-shadow group">
                  <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                    <MapPin className="w-7 h-7 text-brand-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-dark mb-2"><span className="text-brand-primary">GK Education Loan</span> Head Office</h3>
                    <p className="text-gray-500 mb-3 leading-relaxed">123 Financial District, <br />Global Business Park, <br />Hyderabad, Telangana 500081</p>
                    <p className="text-sm font-bold text-brand-primary tracking-wide">Mon-Sat: 9AM - 8PM IST</p>
                  </div>
                </div>

                {/* Card 2: Contact Methods */}
                <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4 md:gap-6 hover:shadow-md transition-shadow group">
                  <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                    <Phone className="w-7 h-7 text-brand-primary group-hover:text-white transition-colors" />
                  </div>
                  <div className="w-full min-w-0">
                    <h3 className="text-xl font-bold text-brand-dark mb-4">Direct Connect</h3>
                    <a href="tel:+919540024005" className="flex justify-between items-center flex-wrap gap-2 group/link mb-4">
                      <span className="text-gray-500 font-bold group-hover/link:text-brand-primary transition-colors text-base md:text-lg">+91 9876543210</span>
                      <span className="text-xs font-black tracking-widest bg-slate-100 text-gray-500 px-3 py-1.5 rounded-md group-hover/link:bg-brand-primary group-hover/link:text-white transition-colors shrink-0">CALL US</span>
                    </a>
                    <a href="mailto:info@gkeducation.com" className="flex justify-between items-center flex-wrap gap-2 group/link">
                      <span className="text-gray-500 font-bold group-hover/link:text-brand-primary transition-colors text-base md:text-lg truncate flex-1 min-w-0 mr-2">info@gkeducation.com</span>
                      <span className="text-xs font-black tracking-widest bg-slate-100 text-gray-500 px-3 py-1.5 rounded-md group-hover/link:bg-brand-primary group-hover/link:text-white transition-colors shrink-0">EMAIL US</span>
                    </a>
                  </div>
                </div>

                {/* Card 3: Global Branches */}
                <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm flex items-start gap-4 md:gap-6 hover:shadow-md transition-shadow group">
                  <div className="w-16 h-16 bg-brand-primary/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-brand-primary group-hover:text-white transition-colors duration-300">
                    <Building2 className="w-7 h-7 text-brand-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-dark mb-2">Global Presence</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-1">Our dedicated expert advisors also operate across specialized branches in Bangalore, Mumbai, and Delhi.</p>
                    <Link to="/contact" className="text-brand-primary font-bold hover:text-brand-dark transition-colors text-sm">Find a local branch →</Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: Modern Form Layer */}
            <motion.div className="lg:w-7/12" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}>
              <div className="bg-white p-6 md:p-14 rounded-[3rem] shadow-xl border border-gray-100 relative overflow-hidden h-full min-h-[600px] flex flex-col justify-center">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                      <h2 className="text-3xl font-black text-brand-dark mb-8 relative z-10">Send our <span className="text-brand-primary">Loan Experts</span> a Message</h2>

                      <form className="relative z-10 space-y-6" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label htmlFor="firstName" className="text-xs font-black text-brand-dark tracking-wider uppercase underline underline-offset-4 decoration-brand-primary/30">First Name</label>
                            <input id="firstName" name="firstName" type="text" placeholder="John" required className="w-full px-5 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all font-medium" />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="lastName" className="text-xs font-black text-brand-dark tracking-wider uppercase underline underline-offset-4 decoration-brand-primary/30">Last Name</label>
                            <input id="lastName" name="lastName" type="text" placeholder="Doe" required className="w-full px-5 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all font-medium" />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label htmlFor="email" className="text-xs font-black text-brand-dark tracking-wider uppercase underline underline-offset-4 decoration-brand-primary/30">Email Address</label>
                            <input id="email" name="email" type="email" placeholder="john@example.com" required className="w-full px-5 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all font-medium" />
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="phone" className="text-xs font-black text-brand-dark tracking-wider uppercase underline underline-offset-4 decoration-brand-primary/30">Phone Number</label>
                            <input id="phone" name="phone" type="tel" placeholder="+91 98765 43210" required className="w-full px-5 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all font-medium" />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label htmlFor="course" className="text-xs font-black text-brand-dark tracking-wider uppercase underline underline-offset-4 decoration-brand-primary/30">Target Course</label>
                            <div className="relative group/select">
                              <select
                                id="course"
                                name="course"
                                required
                                className="w-full px-5 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all font-medium text-gray-700 appearance-none cursor-pointer hover:bg-white"
                              >
                                <option value="">Select your target degree...</option>
                                <option value="ms">Masters (MS / MA)</option>
                                <option value="mba">MBA</option>
                                <option value="bachelors">Bachelors Degree</option>
                                <option value="other">Other Certifications</option>
                              </select>
                              <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-focus-within/select:text-brand-primary transition-colors">
                                <ChevronDown className="w-5 h-5" />
                              </div>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label htmlFor="loanAmount" className="text-xs font-black text-brand-dark tracking-wider uppercase underline underline-offset-4 decoration-brand-primary/30">Required Loan Amount</label>
                            <input id="loanAmount" name="loanAmount" type="text" placeholder="e.g., ₹25 Lakhs" required className="w-full px-5 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all font-medium" />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label htmlFor="message" className="text-xs font-black text-brand-dark tracking-wider uppercase underline underline-offset-4 decoration-brand-primary/30">How can we help?</label>
                          <textarea id="message" name="message" rows="5" placeholder="Tell us about your university, required loan amount, or any specific questions..." required className="w-full px-5 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all font-medium resize-none"></textarea>
                        </div>

                         {error && (
                           <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm font-medium animate-pulse">
                             <AlertCircle className="w-5 h-5 shrink-0" />
                             {error}
                           </div>
                         )}

                         <button 
                           type="submit" 
                           disabled={isLoading}
                           className="w-full bg-brand-primary text-white py-5 rounded-xl font-black uppercase tracking-widest text-sm shadow-xl hover:-translate-y-1 transition-all active:scale-95 flex justify-center items-center gap-3 mt-4 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0"
                         >
                           {isLoading ? (
                             <>Sending Message... <Loader2 className="w-5 h-5 animate-spin" /></>
                           ) : (
                             <>Submit Secure Message <ArrowRight className="w-5 h-5" /></>
                           )}
                         </button>
                        <p className="text-xs text-gray-400 text-center mt-2">
                          We respect your privacy. Your information is secure and confidential.
                        </p>
                      </form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center space-y-6"
                    >
                      <div className="w-24 h-24 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                        <CheckCircle2 className="w-12 h-12 text-brand-primary" />
                      </div>
                      <h2 className="text-4xl font-black text-brand-dark">Message Sent!</h2>
                      <p className="text-gray-500 text-lg font-medium leading-relaxed max-w-sm mx-auto">
                        Thank you for reaching out. A loan specialist will review your details and contact you within 24 hours.
                      </p>
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="text-brand-primary font-black uppercase tracking-widest text-sm hover:underline underline-offset-8 decoration-2"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
