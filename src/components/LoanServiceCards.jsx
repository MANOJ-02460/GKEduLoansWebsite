import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Zap, DollarSign, TrendingUp, CheckCircle, Check } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

const LoanServiceCards = () => {
  return (
    <div className="w-full flex flex-col font-sans">
      {/* 1. SECURED LOANS */}
      <section className="w-full bg-white py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
            {/* Left Content */}
            <div className="lg:w-1/2">
              <div className="flex items-center gap-4 mb-6">
                <Shield className="w-10 h-10 text-brand-primary" strokeWidth={2} />
                <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary uppercase tracking-tight"><span className="text-brand-primary">SECURED LOANS</span></h2>
              </div>
               <p className="text-gray-500 text-lg mb-10 leading-relaxed font-medium">
                <span className="text-brand-primary text-xl font-bold italic">Loans backed by collateral</span> (property, gold, FDs, etc.) offering <span className="text-brand-primary">lower interest rates</span> and higher loan amounts.
              </p>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Lower Interest Rates</h4>
                    <p className="text-gray-500 text-sm mt-1">Starting from 7.5% per annum</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Higher Loan Amounts</h4>
                    <p className="text-gray-500 text-sm mt-1">Up to ₹1.5 Crores based on collateral</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Longer Tenure</h4>
                    <p className="text-gray-500 text-sm mt-1">Up to 15 years repayment period</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Quick Processing</h4>
                    <p className="text-gray-500 text-sm mt-1">Approved in 5-7 business days</p>
                  </div>
                </div>
              </div>
              
              <Link to="/contact" className="bg-brand-primary text-white font-bold px-8 py-4 rounded-xl hover:-translate-y-1 transition-all shadow-lg shadow-brand-primary/30 uppercase tracking-wide text-sm inline-block text-center">
                Apply For Secured Loan
              </Link>
            </div>
            
            {/* Right Content */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-slate-50 p-8 md:p-12 rounded-[2rem] border border-brand-primary/10">
                <h3 className="text-2xl font-bold text-brand-dark mb-8">Eligible Collateral Types</h3>
                <div className="space-y-0">
                  {[
                    { title: 'Residential Property', desc: 'Houses, apartments, and plots within city limits.' },
                    { title: 'Fixed Deposits', desc: 'Bank FDs, Recurring Deposits, and government securities.' },
                    { title: 'Commercial Property', desc: 'Office spaces, shops, and warehouses.' },
                    { title: 'Gold & Precious Metals', desc: 'Physical gold, gold ETFs, and sovereign bonds.' },
                  ].map((item, i) => (
                    <div key={i} className="border-b border-blue-100 last:border-b-0 py-4 first:pt-0 last:pb-0">
                      <h4 className="font-bold text-brand-primary uppercase text-xs mb-1 tracking-wide">{item.title}</h4>
                      <p className="text-gray-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. UNSECURED LOANS */}
      <section className="w-full bg-slate-50 py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="flex flex-col lg:flex-row-reverse gap-10 md:gap-16 items-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
            {/* Right Content */}
            <div className="lg:w-1/2">
              <div className="flex items-center gap-4 mb-6">
                <Zap className="w-10 h-10 text-brand-primary" strokeWidth={2} />
                <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary uppercase tracking-tight"><span className="text-brand-primary">UNSECURED LOANS</span></h2>
              </div>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed font-medium">
                Personal <span className="text-brand-primary">education loans without collateral</span>. Perfect for students who don't have assets to pledge but need <span className="text-brand-primary">quick student financing</span>.
              </p>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">No Collateral Needed</h4>
                    <p className="text-gray-500 text-sm mt-1">Get approved without pledging assets</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Fast Approval</h4>
                    <p className="text-gray-500 text-sm mt-1">Approved in 2-3 days</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Minimal Documentation</h4>
                    <p className="text-gray-500 text-sm mt-1">Minimal paperwork required</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Flexible Repayment</h4>
                    <p className="text-gray-500 text-sm mt-1">Repayment up to 10 years</p>
                  </div>
                </div>
              </div>
              
              <Link to="/contact" className="bg-brand-primary text-white font-bold px-8 py-4 rounded-xl hover:-translate-y-1 transition-all shadow-lg shadow-brand-primary/30 uppercase tracking-wide text-sm inline-block text-center">
                Apply For Unsecured Loan
              </Link>
            </div>
            
            {/* Left Content */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-brand-primary/10 shadow-sm">
                <h3 className="text-2xl font-bold text-brand-dark mb-8">Eligibility Highlights</h3>
                <div className="space-y-0">
                  {[
                    { title: 'Admission Confirmation', desc: 'Confirmed offer from a recognized global university.' },
                    { title: 'Co-Applicant Required', desc: 'Parent/guardian with stable income source.' },
                    { title: 'Academic Merit', desc: 'Strong academic record with minimum 60% aggregate.' },
                    { title: 'Age Criteria', desc: 'Applicant must be between 18-35 years of age.' },
                  ].map((item, i) => (
                    <div key={i} className="border-b border-blue-50 last:border-b-0 py-4 first:pt-0 last:pb-0">
                      <h4 className="font-bold text-brand-primary uppercase text-xs mb-1 tracking-wide">{item.title}</h4>
                      <p className="text-gray-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. BANK LOANS */}
      <section className="w-full bg-white py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
            {/* Left Content */}
            <div className="lg:w-1/2">
              <div className="flex items-center gap-4 mb-6">
                <DollarSign className="w-10 h-10 text-brand-primary" strokeWidth={2} />
                <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary uppercase tracking-tight">BANK LOANS</h2>
              </div>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed font-medium">
                Direct education loans from major Indian banks. Government-backed schemes with competitive rates and flexible repayment options.
              </p>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Government Schemes</h4>
                    <p className="text-gray-500 text-sm mt-1">VIDYALAKSHMI and other schemes</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Competitive Rates</h4>
                    <p className="text-gray-500 text-sm mt-1">Starting from 7.8% per annum</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Moratorium Period</h4>
                    <p className="text-gray-500 text-sm mt-1">Repayment starts after course completion</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">High Loan Amounts</h4>
                    <p className="text-gray-500 text-sm mt-1">Up to ₹1 crore for higher studies</p>
                  </div>
                </div>
              </div>
              
              <Link to="/contact" className="bg-brand-primary text-white font-bold px-8 py-4 rounded-xl hover:-translate-y-1 transition-all shadow-lg shadow-brand-primary/30 uppercase tracking-wide text-sm inline-block text-center">
                Apply For Bank Loan
              </Link>
            </div>
            
            {/* Right Content */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-slate-50 p-8 md:p-12 rounded-[2rem] border border-brand-primary/10">
                <h3 className="text-2xl font-bold text-brand-dark mb-8">Partner Banks</h3>
                <div className="grid grid-cols-2 gap-x-8 gap-y-5">
                  {['State Bank of India', 'Bank of Baroda', 'Punjab National Bank', 'Canara Bank', 'Indian Overseas Bank', 'Union Bank of India', 'Central Bank of India', 'Bank of India'].map((bank, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-brand-primary shrink-0" strokeWidth={2.5} />
                      <span className="text-gray-600 font-semibold">{bank}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. NBFC LOANS */}
      <section className="w-full bg-slate-50 py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="flex flex-col lg:flex-row-reverse gap-10 md:gap-16 items-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
            {/* Right Content */}
            <div className="lg:w-1/2">
              <div className="flex items-center gap-4 mb-6">
                <TrendingUp className="w-10 h-10 text-brand-primary" strokeWidth={2} />
                <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary uppercase tracking-tight">NBFC LOANS</h2>
              </div>
              <p className="text-gray-500 text-lg mb-10 leading-relaxed font-medium">
                Non-Banking Finance Company loans offering flexible terms, faster processing, and easier eligibility criteria.
              </p>
              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Quick Processing</h4>
                    <p className="text-gray-500 text-sm mt-1">Approval in 24-48 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Flexible Terms</h4>
                    <p className="text-gray-500 text-sm mt-1">Customized repayment schedules</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Easy Eligibility</h4>
                    <p className="text-gray-500 text-sm mt-1">Flexible income requirements</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-brand-dark text-base">Fast Disbursement</h4>
                    <p className="text-gray-500 text-sm mt-1">Funds in 24 hours after approval</p>
                  </div>
                </div>
              </div>
              
              <Link to="/contact" className="bg-brand-primary text-white font-bold px-8 py-4 rounded-xl hover:-translate-y-1 transition-all shadow-lg shadow-brand-primary/30 uppercase tracking-wide text-sm inline-block text-center">
                Apply For NBFC Loan
              </Link>
            </div>
            
            {/* Left Content */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-white p-8 md:p-12 rounded-[2rem] border border-brand-primary/10 shadow-sm">
                <h3 className="text-2xl font-bold text-brand-dark mb-8">NBFC Advantages</h3>
                <div className="space-y-0">
                  {[
                    { title: 'Pre-Visa Disbursement', desc: 'Get partial funds released even before your visa arrives.' },
                    { title: 'Co-Lending Models', desc: 'Combined bank + NBFC funding for larger amounts.' },
                    { title: 'Doorstep Service', desc: 'Relationship managers assigned to guide you personally.' },
                    { title: 'Top-Up Facility', desc: 'Request additional funding mid-course if needed.' },
                  ].map((item, i) => (
                    <div key={i} className="border-b border-blue-50 last:border-b-0 py-4 first:pt-0 last:pb-0">
                      <h4 className="font-bold text-brand-primary uppercase text-xs mb-1 tracking-wide">{item.title}</h4>
                      <p className="text-gray-500">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LoanServiceCards;
