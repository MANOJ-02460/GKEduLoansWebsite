import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import LoanServiceCards from '../components/LoanServiceCards';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };
const staggerContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.15 } } };

const Loans = () => {
  const loanCategories = [
    {
      title: 'Domestic Education Loans',
      target: 'Studies in India',
      limit: 'Up to ₹50 Lakhs',
      features: ['No collateral student loans up to ₹7.5L', 'Fast processing', 'Flexible repayment terms'],
    },
    {
      title: 'Study Abroad Education Loans',
      target: 'International Studies',
      limit: 'Up to ₹1.5 Crores',
      features: ['Multi-currency student support', 'Visa approval assistance', 'End-to-end university funding'],
    },
    {
      title: 'Executive MBA & Certification Loans',
      target: 'Working Professionals',
      limit: 'Up to ₹40 Lakhs',
      features: ['Easy EMI calculations', 'Quick loan sanctions', 'Tax benefits under Sec 80E'],
    },
  ];

  return (
    <>
      <div className="pt-20 md:pt-24 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-brand-primary tracking-tight mb-6"><span className="text-brand-primary">GK Education Loan</span> Products</h1>
          <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto">Explore tailored <span className="text-brand-primary">student loan financing solutions</span> globally designed for every stage of your academic career.</p>
        </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {loanCategories.map((loan, index) => (
          <div key={index} className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
            <div className="mb-6">
              <span className="bg-brand-primary/10 text-brand-primary px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider">
                {loan.target}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-brand-dark mb-2">{loan.title}</h2>
            <p className="text-brand-primary font-bold text-xl mb-6">{loan.limit}</p>
            
            <ul className="space-y-4 mb-8">
              {loan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-gray-600 group-hover:text-gray-900 transition-colors">
                  <svg className="w-5 h-5 text-brand-primary mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <Link to="/contact" className="w-full py-4 rounded-2xl bg-gray-50 text-brand-dark font-bold group-hover:bg-brand-primary group-hover:text-white transition-all duration-300 block text-center">
              Learn More
            </Link>
          </div>
        ))}
      </div>
      </div>

      <LoanServiceCards />

      <div className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary tracking-tight mb-6">Compare <span className="text-brand-primary">Student Loan</span> Options</h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">Detailed comparison to help you make the right choice for <span className="text-brand-primary">unsecured or secured study abroad financing</span>.</p>
        </motion.div>

        {/* Desktop Table - hidden on mobile */}
        <div className="hidden md:block overflow-x-auto bg-white rounded-3xl border border-gray-100 shadow-sm pb-2">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-primary/5">
                <th className="px-8 py-6 text-brand-dark font-bold text-lg">Features</th>
                <th className="px-8 py-6 text-brand-primary font-bold text-lg">Domestic Education</th>
                <th className="px-8 py-6 text-brand-primary font-bold text-lg">Study Abroad</th>
                <th className="px-8 py-6 text-brand-primary font-bold text-lg">Executive MBA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr>
                <td className="px-8 py-6 font-bold text-brand-dark">Interest Rate</td>
                <td className="px-8 py-6 text-gray-600">Starting from 8.5% p.a.</td>
                <td className="px-8 py-6 text-gray-600">Starting from 9.2% p.a.</td>
                <td className="px-8 py-6 text-gray-600">Starting from 10.5% p.a.</td>
              </tr>
              <tr>
                <td className="px-8 py-6 font-bold text-brand-dark">Processing Fee</td>
                <td className="px-8 py-6 text-gray-600">Up to 1.0% of loan amount</td>
                <td className="px-8 py-6 text-gray-600">Up to 1.5% of loan amount</td>
                <td className="px-8 py-6 text-gray-600">Fixed ₹5,000 + GST</td>
              </tr>
              <tr>
                <td className="px-8 py-6 font-bold text-brand-dark">Moratorium Period</td>
                <td className="px-8 py-6 text-gray-600">Course duration + 1 year</td>
                <td className="px-8 py-6 text-gray-600">Course duration + 6 months</td>
                <td className="px-8 py-6 text-gray-600">No Moratorium</td>
              </tr>
              <tr>
                <td className="px-8 py-6 font-bold text-brand-dark">Collateral Requirement</td>
                <td className="px-8 py-6 text-gray-600">Not required up to ₹7.5L</td>
                <td className="px-8 py-6 text-gray-600">Required &gt; ₹7.5L</td>
                <td className="px-8 py-6 text-gray-600">Collateral Free</td>
              </tr>
              <tr>
                <td className="px-8 py-6 font-bold text-brand-dark">Repayment Tenure</td>
                <td className="px-8 py-6 text-gray-600">Up to 15 years</td>
                <td className="px-8 py-6 text-gray-600">Up to 12 years</td>
                <td className="px-8 py-6 text-gray-600">Up to 7 years</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards - hidden on desktop */}
        <div className="md:hidden space-y-6">
          {[
            { title: 'Domestic Education', data: { 'Interest Rate': 'Starting from 8.5% p.a.', 'Processing Fee': 'Up to 1.0% of loan amount', 'Moratorium Period': 'Course duration + 1 year', 'Collateral': 'Not required up to ₹7.5L', 'Repayment Tenure': 'Up to 15 years' } },
            { title: 'Study Abroad', data: { 'Interest Rate': 'Starting from 9.2% p.a.', 'Processing Fee': 'Up to 1.5% of loan amount', 'Moratorium Period': 'Course duration + 6 months', 'Collateral': 'Required > ₹7.5L', 'Repayment Tenure': 'Up to 12 years' } },
            { title: 'Executive MBA', data: { 'Interest Rate': 'Starting from 10.5% p.a.', 'Processing Fee': 'Fixed ₹5,000 + GST', 'Moratorium Period': 'No Moratorium', 'Collateral': 'Collateral Free', 'Repayment Tenure': 'Up to 7 years' } },
          ].map((card, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="bg-brand-primary/5 px-6 py-4">
                <h3 className="text-lg font-bold text-brand-primary">{card.title}</h3>
              </div>
              <div className="divide-y divide-gray-100">
                {Object.entries(card.data).map(([key, value]) => (
                  <div key={key} className="px-6 py-4 flex justify-between items-start gap-4">
                    <span className="text-sm font-bold text-brand-dark">{key}</span>
                    <span className="text-sm text-gray-600 text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      <div className="mt-12 md:mt-16 flex flex-col items-center">
        <div className="bg-gradient-to-br from-brand-primary to-brand-dark text-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] text-center max-w-4xl shadow-2xl relative overflow-hidden group w-full mx-4 sm:mx-0 w-[calc(100%-2rem)] md:w-full">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
          <h2 className="text-3xl md:text-4xl font-black mb-4 md:mb-6 relative z-10">Still Unsure Which <span className="text-brand-primary">Education Loan</span> is Right for You?</h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 md:mb-10 relative z-10 font-medium">Our expert consultants are ready to help you navigate the best <span className="text-brand-primary">financing options</span> for your specific academic study abroad journey.</p>
          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Link to="/contact" className="bg-white text-brand-primary px-10 py-4 rounded-xl font-bold uppercase tracking-wider text-sm shadow-xl hover:-translate-y-1 transition-all active:scale-95 inline-block">
              Talk to an Expert
            </Link>
            <button onClick={() => alert('Brochure download will be available soon! Please contact us for more details.')} className="bg-transparent border-2 border-white/60 hover:border-white text-white px-10 py-4 rounded-xl font-bold uppercase tracking-wider text-sm backdrop-blur-sm transition-all hover:bg-white/10">
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default Loans;
