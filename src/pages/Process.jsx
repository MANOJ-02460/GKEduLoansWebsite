import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MousePointerClick, FileUp, SearchCheck, 
  ThumbsUp, Landmark, ArrowRight,
  Clock, ShieldCheck, Zap, ChevronDown
} from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

const FaqItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white border border-gray-100 rounded-[1.5rem] shadow-sm hover:border-brand-primary/30 transition-all duration-300 mb-4">
      <button 
        className="w-full px-6 md:px-8 py-5 md:py-6 flex justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="font-bold text-lg text-brand-dark">{question}</span>
        <div className={`w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-brand-primary text-white' : 'text-brand-primary'}`}>
          <ChevronDown className="w-5 h-5" strokeWidth={2.5} />
        </div>
      </button>
      <div 
        className={`px-6 md:px-8 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-56 md:max-h-48 pb-5 md:pb-6 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="text-gray-500 leading-relaxed font-medium pt-2 border-t border-gray-50">{answer}</p>
      </div>
    </div>
  );
};

const Process = () => {
  const [hoveredStep, setHoveredStep] = useState(null);

  const steps = [
    {
      number: '01',
      title: 'Digital Application',
      description: 'Fill out our fast 10-minute online form with your university details, required loan amount, and basic co-applicant info.',
      icon: MousePointerClick
    },
    {
      number: '02',
      title: 'Secure Uploads',
      description: 'Instantly upload digital copies of KYC, income proofs, academics, and admission letters to our encrypted portal.',
      icon: FileUp
    },
    {
      number: '03',
      title: 'Credit Analysis',
      description: 'Our advanced underwriting system and verification team simultaneously assess your creditworthiness within 24 hours.',
      icon: SearchCheck
    },
    {
      number: '04',
      title: 'Official Approval',
      description: 'Upon successful evaluation, receive a detailed Sanction Letter outlining the interest rate, tenure, and approved funds.',
      icon: ThumbsUp
    },
    {
      number: '05',
      title: 'Wire Disbursement',
      description: 'Sign the digital loan agreement. The funds are then wired directly to the educational institution the same day.',
      icon: Landmark
    }
  ];

  const faqs = [
    {
      question: "Can I apply before my university admission is confirmed?",
      answer: "Yes! You can apply with a conditional offer letter or even before taking entrance exams to get a pre-approved funding letter, which actually strengthens your university application."
    },
    {
      question: "How long is the Sanction Letter valid?",
      answer: "Your official sanction letter is valid for 6 months, giving you ample time to finalize your visa process and university confirmations before disbursement."
    },
    {
      question: "Is physical verification required?",
      answer: "We are a 100% digital platform. However, for certain high-value undocumented loans, a simple physical KYC verification might be scheduled at your convenience."
    },
    {
      question: "How are the funds transferred?",
      answer: "Tuition fees are directly wired in the target currency to your university's official bank account, ensuring zero forex markup issues. Living expenses are transferred to your prepaid travel card."
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <motion.div className="pt-20 md:pt-24 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-brand-primary  tracking-tight mb-6">
          <span className="text-brand-primary">GK Education Loan</span> Application Process
        </h1>
        <p className="text-base md:text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
          Five simple, transparent, and completely digitized steps to secure your future <span className="text-brand-primary">study abroad education loan</span> without traditional banking delays.
        </p>
      </motion.div>

      {/* The Animated Vertical Timeline */}
      <section className="bg-slate-50 py-20 md:py-32 border-t border-gray-100 overflow-hidden relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="relative">
            
            {/* Dynamic Connection Line (Vertical) */}
            <div className="absolute left-[2.5rem] md:left-1/2 top-0 bottom-0 w-1.5 bg-gray-200 z-0 rounded-full shadow-inner transform md:-translate-x-1/2" />
            
            {/* Active animated line filling up to the hovered element */}
            <div 
              className="absolute left-[2.5rem] md:left-1/2 top-0 w-1.5 bg-brand-primary z-0 rounded-full transition-all duration-700 ease-out shadow-[0_0_15px_rgba(184,134,11,0.6)] transform md:-translate-x-1/2"
              style={{ height: hoveredStep !== null ? `calc(${(hoveredStep / (steps.length - 1)) * 100}%)` : '0%' }}
            />

            <div className="space-y-16 relative z-10">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isHovered = hoveredStep === index;
                const isPastOrCurrent = hoveredStep !== null && index <= hoveredStep;
                const isEven = index % 2 === 0;

                return (
                  <div 
                    key={index}
                    className={`relative flex flex-col md:flex-row items-center justify-between group ${!isEven ? 'md:flex-row-reverse' : ''}`}
                    onMouseEnter={() => setHoveredStep(index)}
                    onMouseLeave={() => setHoveredStep(null)}
                  >
                    
                    {/* Content Card (Half Width on Desktop) */}
                    <div className={`w-full md:w-[45%] pl-20 md:pl-0 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}>
                      <div className={`bg-white p-6 md:p-10 rounded-3xl border border-gray-100 transition-all duration-500 relative
                        ${isHovered 
                          ? 'shadow-[0_20px_40px_-10px_rgba(184,134,11,0.2)] border-brand-primary/40 md:-translate-y-2' 
                          : 'shadow-md hover:shadow-xl'
                        }`}
                      >
                         <div className={`absolute -top-6 hidden md:block ${isEven ? 'right-8' : 'left-8'} text-8xl font-black leading-none z-0 select-none transition-colors duration-500 text-slate-50 group-hover:text-brand-primary/5`}>
                           {/* {step.number} */}
                         </div>
                         <div className="relative z-10">
                           <h2 className={`text-2xl font-black tracking-tight mb-4 transition-colors duration-300 ${isHovered ? 'text-brand-primary' : 'text-brand-dark'}`}>
                             {step.title}
                           </h2>
                           <p className="text-base text-gray-500 leading-relaxed font-medium">
                             {step.description}
                           </p>
                         </div>
                      </div>
                    </div>

                    {/* Center Animated Node */}
                    <div className="absolute left-[2.5rem] md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-20">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 
                        ${isPastOrCurrent 
                          ? 'bg-brand-primary shadow-[0_0_20px_rgba(184,134,11,0.4)] scale-110' 
                          : 'bg-white border-4 border-slate-100'}`}
                      >
                        {isHovered ? (
                           <Icon className="w-7 h-7 text-white scale-110 transition-transform duration-300" strokeWidth={2.5} />
                        ) : (
                           <span className={`text-2xl font-black ${isPastOrCurrent ? 'text-white' : 'text-gray-400'}`}>
                             {step.number}
                           </span>
                        )}
                      </div>
                    </div>

                    {/* Empty Space for the other half on Desktop */}
                    <div className="hidden md:block w-[45%]"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Breakdown Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark mb-6 leading-tight">
              Lightning Fast <br/><span className="text-brand-primary">Student Loan Turnaround Time</span>
            </h2>
            <p className="text-lg text-gray-500 mb-10 leading-relaxed font-medium">
              We know university deadlines are strict. Our digitized backend systems and dedicated credit managers ensure your entire loan moves exponentially faster than traditional banks.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center shrink-0">
                  <Clock className="w-7 h-7 text-brand-primary" strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-dark mb-2">24 Hour Pre-Approval</h4>
                  <p className="text-gray-500 leading-relaxed">Get an instant pre-approval letter after basic document submission to safely secure your university seat.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-7 h-7 text-brand-primary" strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-dark mb-2">48 Hour Sanction</h4>
                  <p className="text-gray-500 leading-relaxed">Final credit verification and official loan sanctioning happens securely within just 2 business days.</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center shrink-0">
                  <Zap className="w-7 h-7 text-brand-primary" strokeWidth={2.5} />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-brand-dark mb-2">Same-Day Disbursement</h4>
                  <p className="text-gray-500 leading-relaxed">Once you sign your digital agreement, the first tranche of funds hits the university account within 24 hours.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full relative pl-0 lg:pl-10">
            <div className="absolute inset-0 bg-brand-primary/5 rounded-[3rem] transform rotate-3 scale-105 ml-0 lg:ml-10 hidden lg:block"></div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
              alt="Team processing loan fast" 
              className="relative rounded-[3rem] shadow-2xl object-cover h-[350px] md:h-[500px] w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Process FAQ Section */}
      <section className="bg-slate-50 py-16 md:py-24 border-y border-gray-100">
         <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark mb-4 tracking-tight "><span className="text-brand-primary">Education Loan</span> Process FAQ</h2>
              <p className="text-lg text-gray-500 font-medium">Everything you need to know about what happens behind the scenes for your <span className="text-brand-primary">unsecured student loan</span>.</p>
            </div>
            
            <div className="space-y-4">
               {faqs.map((faq, idx) => (
                  <FaqItem key={idx} question={faq.question} answer={faq.answer} />
               ))}
            </div>
         </div>
      </section>

      {/* Bottom CTA */}
      <div className="mb-16 md:mb-24 mt-16 md:mt-24 flex flex-col items-center px-4 md:px-8">
        <div className="bg-gradient-to-br from-brand-primary to-brand-dark text-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] text-center w-full max-w-4xl shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 md:mb-6 relative z-10 text-white">Ready to Secure Your <span className="text-brand-primary">Study Abroad</span> Future?</h2>
          <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-8 md:mb-10 relative z-10 font-medium max-w-2xl mx-auto">
            Our <span className="text-brand-primary">education loan application process</span> takes less than 10 minutes. Click below to instantly start your digital profile.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 relative z-10">
            <Link to="/contact" className="bg-white text-brand-primary px-8 sm:px-10 py-4 rounded-xl font-bold uppercase tracking-widest text-sm shadow-xl hover:-translate-y-1 transition-all active:scale-95 inline-flex items-center justify-center gap-3">
              Apply For Loan <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/eligibility" className="bg-transparent border-2 border-white/60 hover:border-white text-white px-8 sm:px-10 py-4 rounded-xl font-bold uppercase tracking-wider text-sm backdrop-blur-sm transition-all hover:bg-white/10 inline-block text-center">
              Check Eligibility First
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Process;
