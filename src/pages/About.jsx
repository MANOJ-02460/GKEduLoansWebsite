import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Clock, Sparkles, Zap, Eye, Heart, DollarSign, Shield, Users, Award, Star, CheckCircle } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };
const staggerContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };


const About = () => {
  return (
    <div className="relative overflow-hidden pb-16 bg-white">
      {/* Hero Banner */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-brand-primary/10 via-brand-primary/5 to-transparent rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-brand-primary/5 to-transparent rounded-full blur-[80px] -z-10 -translate-x-1/3 translate-y-1/4 pointer-events-none" />

      <section className="w-full relative pt-16 pb-20 md:pt-20 md:pb-10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">

          {/* LEFT CONTENT */}
          <motion.div className="relative z-10" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-primary/10 text-brand-primary font-bold text-sm tracking-widest uppercase mb-8 border border-brand-primary/20">
              <Sparkles className="w-4 h-4" /> The GK Education Advantage
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-brand-dark mb-8 leading-[1.1] tracking-tighter">
              Your Gateway to <br/> <span className="text-brand-primary relative inline-block">
                Global <span className="text-brand-primary">Education Loans</span>
                <svg className="absolute w-full h-4 -bottom-1 left-0 text-brand-primary/20" viewBox="0 0 100 20" preserveAspectRatio="none"><path d="M0,10 Q50,20 100,10" stroke="currentColor" strokeWidth="8" fill="none"/></svg>
              </span>
            </h1>
            <p className="text-base md:text-lg text-gray-500 mb-6 leading-relaxed font-medium">
              At <strong className="text-brand-dark">GK Education Loan</strong>, we believe that financial barriers should never stand between a brilliant student and their dream international university. We exist to make world-class <span className="text-brand-primary">study abroad</span> opportunities seamlessly accessible through unsecured student loans.
            </p>
            <p className="text-base md:text-lg text-gray-500 mb-10 leading-relaxed">
              As India's most trusted education financing experts, we leverage our exclusive partnerships with premier banks and NBFCs to secure the lowest <span className="text-brand-primary">interest rates</span>, highest uncollateralized funding, and lightning-fast digital approvals—custom tailored entirely to your global academic profile.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 pt-8 border-t border-gray-100">
              <div>
                <h4 className="text-4xl font-black text-brand-dark mb-2 tracking-tighter">25k<span className="text-brand-primary">+</span></h4>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs md:text-xs">Students Funded</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-brand-dark mb-2 tracking-tighter">₹500<span className="text-brand-primary">Cr+</span></h4>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs md:text-xs">Loans Disbursed</p>
              </div>
              <div className="col-span-2 md:col-span-1 border-t border-gray-100 md:border-none pt-4 md:pt-0 mt-4 md:mt-0">
                <h4 className="text-4xl font-black text-brand-dark mb-2 tracking-tighter">100<span className="text-brand-primary">%</span></h4>
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs md:text-xs">Digital Process</p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <div className="relative flex justify-end items-center">
            {/* Main Image Container */}
            <div className="relative z-10 w-full max-w-lg">
              <div className="absolute inset-0 bg-brand-primary rounded-[3rem] rotate-3 scale-105 opacity-10"></div>
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
                alt="Students collaborating"
                className="relative w-full h-[400px] md:h-[600px] object-cover rounded-[3rem] shadow-2xl border-8 border-white"
                loading="lazy"
              />

              {/* Outstanding Floating Cards */}
              <div className="absolute top-10 -left-12 bg-white/90 backdrop-blur-xl p-5 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white/50 animate-[float_6s_ease-in-out_infinite] hidden md:flex items-center gap-4">
                 <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
                   <ShieldCheck className="w-7 h-7" />
                 </div>
                 <div>
                   <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-0.5">Security</p>
                   <p className="text-base font-black text-brand-dark">100% Verified</p>
                 </div>
              </div>

              <div className="absolute bottom-20 -right-8 bg-brand-dark p-6 rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] border border-gray-700 animate-[float_7s_ease-in-out_infinite_reverse] hidden md:flex items-center gap-4">
                 <div className="bg-brand-primary/20 p-3 rounded-xl text-brand-primary">
                   <Clock className="w-7 h-7" />
                 </div>
                 <div>
                   <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-0.5">Disbursement</p>
                   <p className="text-base font-black text-white">Lightning Fast</p>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>

      {/* Mission, Vision, Values Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto mb-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary tracking-tight mb-6">Our <span className="text-brand-primary">GK Education Loan</span> Foundation</h2>
          <p className="text-xl text-gray-500 leading-relaxed font-medium">Guided by clear principles and an unwavering commitment to accessible <span className="text-brand-primary">student loans</span> and global educational excellence.</p>
        </div>

        {/* Top Row: Mission & Vision */}
        <div className="flex flex-col md:flex-row gap-8 mb-16">
          {/* MISSION */}
          <div className="md:w-1/2 bg-white rounded-[2.5rem] p-8 md:p-14 shadow-xl shadow-brand-primary/5 border border-gray-100 relative overflow-hidden group hover:shadow-2xl hover:shadow-brand-primary/10 transition-all duration-500">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none group-hover:bg-brand-primary/10 transition-colors duration-500"></div>
             
             <div className="w-16 h-16 bg-brand-primary rounded-2xl flex items-center justify-center shadow-lg shadow-brand-primary/20 mb-8 transform group-hover:scale-110 transition-transform duration-500">
               <Zap className="w-8 h-8 text-white" strokeWidth={2} />
             </div>
             
             <h3 className="text-3xl font-black text-brand-dark tracking-tight mb-6">Our <span className="text-brand-primary">Education Loan</span> Mission</h3>
             <p className="text-gray-500 leading-relaxed text-lg font-medium relative z-10 w-11/12">
                To simplify the entire <span className="text-brand-primary">study abroad loan</span> lifecycle through innovative technology and deeply personalized support, ensuring absolutely every deserving student has the opportunity to pursue their academic dreams, completely regardless of financial <span className="text-brand-primary">collateral constraints</span>.
             </p>
          </div>

          {/* VISION */}
          <div className="md:w-1/2 bg-brand-dark rounded-[2.5rem] p-8 md:p-14 shadow-2xl border border-gray-800 relative overflow-hidden group hover:shadow-[0_20px_40px_-10px_rgba(184,134,11,0.3)] transition-all duration-500">
             <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none group-hover:bg-brand-primary/20 transition-colors duration-500"></div>
             
             <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg mb-8 transform group-hover:scale-110 transition-transform duration-500 border border-white/20">
               <Eye className="w-8 h-8 text-brand-primary" strokeWidth={2} />
             </div>
             
             <h3 className="text-3xl font-black text-white tracking-tight mb-6">Our Student Loan Vision</h3>
             <p className="text-gray-300 leading-relaxed text-lg font-medium relative z-10 w-11/12">
                To be India's most trusted and student-centric education financing partner, universally recognized for our unwavering commitment to extreme transparency, lightning speed, and monumental social impact in transforming higher education access.
             </p>
          </div>
        </div>

        {/* Bottom Row: Core Values */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-5xl font-black text-brand-dark tracking-tighter mb-4">Values that <span className="text-brand-primary">Define Us</span></h3>
            <p className="text-gray-500 font-medium text-lg max-w-2xl mx-auto">The unshakeable pillars representing how we architect our financial services.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 xl:gap-8">
             {/* Value 1 */}
             <div className="bg-white p-6 md:p-10 rounded-[2rem] border border-gray-100 hover:-translate-y-3 transition-transform duration-500 shadow-lg hover:shadow-2xl hover:shadow-brand-primary/10 group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-brand-primary/10 transition-colors duration-500"></div>
               <div className="w-16 h-16 bg-slate-50 border border-gray-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-primary group-hover:border-brand-primary transition-colors duration-500">
                 <ShieldCheck className="w-8 h-8 text-brand-primary group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
               </div>
               <h4 className="text-2xl font-black text-brand-dark mb-4 tracking-tight">Integrity First</h4>
               <p className="text-base text-gray-500 font-medium leading-relaxed relative z-10">Absolute transparency and honest guidance throughout every single step of your loan agreement.</p>
             </div>
             
             {/* Value 2 */}
             <div className="bg-white p-6 md:p-10 rounded-[2rem] border border-gray-100 hover:-translate-y-3 transition-transform duration-500 shadow-lg hover:shadow-2xl hover:shadow-brand-primary/10 group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-brand-primary/10 transition-colors duration-500"></div>
               <div className="w-16 h-16 bg-slate-50 border border-gray-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-primary group-hover:border-brand-primary transition-colors duration-500">
                 <Users className="w-8 h-8 text-brand-primary group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
               </div>
               <h4 className="text-2xl font-black text-brand-dark mb-4 tracking-tight">Student Focus</h4>
               <p className="text-base text-gray-500 font-medium leading-relaxed relative z-10">Your educational success and financial well-being is the core priority of our entire existence.</p>
             </div>
             
             {/* Value 3 */}
             <div className="bg-white p-6 md:p-10 rounded-[2rem] border border-gray-100 hover:-translate-y-3 transition-transform duration-500 shadow-lg hover:shadow-2xl hover:shadow-brand-primary/10 group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-brand-primary/10 transition-colors duration-500"></div>
               <div className="w-16 h-16 bg-slate-50 border border-gray-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-primary group-hover:border-brand-primary transition-colors duration-500">
                 <Sparkles className="w-8 h-8 text-brand-primary group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
               </div>
               <h4 className="text-2xl font-black text-brand-dark mb-4 tracking-tight">Innovation</h4>
               <p className="text-base text-gray-500 font-medium leading-relaxed relative z-10">Continuous digital evolution to make your loan approval processes entirely frictionless.</p>
             </div>
             
             {/* Value 4 */}
             <div className="bg-white p-6 md:p-10 rounded-[2rem] border border-gray-100 hover:-translate-y-3 transition-transform duration-500 shadow-lg hover:shadow-2xl hover:shadow-brand-primary/10 group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-brand-primary/10 transition-colors duration-500"></div>
               <div className="w-16 h-16 bg-slate-50 border border-gray-100 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-primary group-hover:border-brand-primary transition-colors duration-500">
                 <Heart className="w-8 h-8 text-brand-primary group-hover:text-white transition-colors duration-500" strokeWidth={1.5} />
               </div>
               <h4 className="text-2xl font-black text-brand-dark mb-4 tracking-tight">Deep Empathy</h4>
               <p className="text-base text-gray-500 font-medium leading-relaxed relative z-10">Truly understanding the massive stress of university admissions and safely guiding you.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Bento Grid Section */}
      <section className="bg-slate-50 py-20 md:py-32 rounded-[3rem] mx-4 sm:mx-8 mb-24 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-brand-primary/5 flex pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-brand-dark  tracking-tighter mb-6">
              Why Choose <span className="text-brand-primary">GK EduLoans</span>
            </h2>
            <p className="text-xl text-gray-500 leading-relaxed font-medium">
              We engineer financial <span className="text-brand-primary">student loan solutions</span> specifically for global students. No hidden fees, no slow processing—just guaranteed elite service for your <span className="text-brand-primary">study abroad</span> journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto md:auto-rows-[250px] xl:gap-8">
            
            {/* Bento 1 - Large Feature */}
            <div className="md:col-span-2 md:row-span-2 rounded-[2.5rem] p-8 md:p-14 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500 shadow-2xl border border-gray-800 flex flex-col justify-end min-h-[350px] md:min-h-0">
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition-transform duration-700"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
               
               <div className="relative z-10">
                 <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 mb-8">
                   <Zap className="w-8 h-8 text-brand-primary" strokeWidth={2} />
                 </div>
                 <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tight mb-4 drop-shadow-md">Lightning Fast Approvals</h3>
                 <p className="text-gray-300 text-base md:text-lg font-medium leading-relaxed max-w-md">Our cutting-edge digital infrastructure allows us to process and approve your loans within 48 to 72 hours with absolutely minimal documentation required.</p>
               </div>
            </div>

            {/* Bento 2 */}
            <div className="bg-white rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500 shadow-lg hover:shadow-2xl hover:shadow-brand-primary/10 border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-7 h-7 text-emerald-600" strokeWidth={2} />
                </div>
                <h3 className="text-2xl font-black text-brand-dark uppercase tracking-tight mb-3">100% Regulated</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-sm">Exclusive tie-ups with RBI-registered Banks ensuring top-tier capital security.</p>
              </div>
            </div>

            {/* Bento 3 */}
            <div className="bg-white rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500 shadow-lg hover:shadow-2xl hover:shadow-brand-primary/10 border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-yellow-50 rounded-2xl flex items-center justify-center mb-6">
                  <Star className="w-7 h-7 text-yellow-500" strokeWidth={2} />
                </div>
                <h3 className="text-2xl font-black text-brand-dark uppercase tracking-tight mb-3">4.9/5 Rating</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-sm">Backed by hundreds of ecstatic verified reviews from global scholarship students.</p>
              </div>
            </div>

            {/* Bento 4 - Wide Grid */}
            <div className="md:col-span-2 bg-gradient-to-r from-brand-primary to-yellow-600 rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500 shadow-xl flex items-center">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20"></div>
              <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-8 w-full justify-between">
                <div>
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 mb-6">
                    <DollarSign className="w-7 h-7 text-white" strokeWidth={2} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-3 drop-shadow-md">Industry-Leading Rates</h3>
                  <p className="text-white/90 font-medium leading-relaxed">Secure interest rates starting from as remarkably low as 7.5%.</p>
                </div>
                <ArrowRight className="w-12 h-12 md:w-16 md:h-16 text-white/50 group-hover:text-white transition-colors duration-500 flex-shrink-0 self-start md:self-auto hidden sm:block" />
              </div>
            </div>

            {/* Bento 5 */}
            <div className="bg-white rounded-[2.5rem] p-6 md:p-8 relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500 shadow-lg hover:shadow-2xl border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 bg-brand-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <Heart className="w-7 h-7 text-brand-primary" strokeWidth={2} />
                </div>
                <h3 className="text-2xl font-black text-brand-dark uppercase tracking-tight mb-3">Zero Hidden Fees</h3>
                <p className="text-gray-500 font-medium leading-relaxed text-sm">Complete transparency in processing fees before you commit to anything.</p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Trust Indicators (Restyled) */}
      <section className="py-20 md:py-24 px-4 sm:px-6 lg:px-8 w-full bg-brand-primary mt-12 mb-20 relative overflow-hidden">
        {/* Subtle Background Textures */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
            <div className="p-4 md:p-6">
              <p className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-2 md:mb-4 tracking-tighter drop-shadow-md transform hover:scale-105 transition-transform duration-300">25k<span className="text-2xl md:text-4xl">+</span ></p>
              <p className="text-white/90 font-bold uppercase tracking-widest text-xs md:text-xs">Students Funded</p>
            </div>
            <div className="p-4 md:p-6">
              <p className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-2 md:mb-4 tracking-tighter drop-shadow-md transform hover:scale-105 transition-transform duration-300">₹500<span className="text-2xl md:text-4xl">Cr+</span></p>
              <p className="text-white/90 font-bold uppercase tracking-widest text-xs md:text-xs">Loans Disbursed</p>
            </div>
            <div className="p-4 md:p-6">
              <p className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-2 md:mb-4 tracking-tighter drop-shadow-md transform hover:scale-105 transition-transform duration-300">500<span className="text-2xl md:text-4xl">+</span ></p>
              <p className="text-white/90 font-bold uppercase tracking-widest text-xs md:text-xs">University Partners</p>
            </div>
            <div className="p-4 md:p-6">
              <p className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-2 md:mb-4 tracking-tighter drop-shadow-md transform hover:scale-105 transition-transform duration-300">98<span className="text-2xl md:text-4xl">%</span ></p>
              <p className="text-white/90 font-bold uppercase tracking-widest text-xs md:text-xs">Approval Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section className="bg-brand-primary/5 py-20 px-4 md:px-8 border border-brand-primary/10 rounded-[3rem] text-center mb-12" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
        <div className="max-w-4xl mx-auto">

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-bold text-brand-dark uppercase">
            READY TO START YOUR <span className="text-brand-primary">STUDY ABROAD</span> JOURNEY?
          </h2>

          {/* Subtext */}
          <p className="mt-4 text-gray-600 text-lg font-medium">
            Let our experts help you find the perfect education loan for your dreams.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-6">

            {/* Primary Button */}
            <Link
              to="/contact"
              className="group bg-brand-primary text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-brand-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            >
              Talk to Loan Expert
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            {/* Secondary Button */}
            <Link
              to="/eligibility"
              className="bg-white border-2 border-brand-primary/20 text-brand-primary px-8 py-4 rounded-xl font-bold text-lg hover:bg-brand-primary/5 hover:border-brand-primary/40 transition-all hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 text-center"
            >
              Check Eligibility
            </Link>

          </div>

        </div>
      </motion.section>
    </div>
  );
};

export default About;

