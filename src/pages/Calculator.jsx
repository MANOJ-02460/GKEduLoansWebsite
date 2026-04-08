import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, IndianRupee, PieChart, Calendar, Percent } from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

const Calculator = () => {
  const [principal, setPrincipal] = useState(1500000); // 15 Lakhs
  const [interestRate, setInterestRate] = useState(8.5); // 8.5%
  const [tenureYears, setTenureYears] = useState(5); // 5 Years

  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);

  useEffect(() => {
    // EMI Calculation
    let p = principal;
    let r = interestRate / 12 / 100;
    let n = tenureYears * 12;

    if (p > 0 && r > 0 && n > 0) {
      let calculatedEmi = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      let calculatedTotalPayment = calculatedEmi * n;
      let calculatedTotalInterest = calculatedTotalPayment - p;

      setEmi(Math.round(calculatedEmi));
      setTotalPayment(Math.round(calculatedTotalPayment));
      setTotalInterest(Math.round(calculatedTotalInterest));
    }
  }, [principal, interestRate, tenureYears]);

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const principalPercent = (principal / totalPayment) * 100 || 0;
  const interestPercent = (totalInterest / totalPayment) * 100 || 0;

  return (
    <>
      <motion.div className="pt-20 md:pt-24 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-brand-primary  tracking-tight mb-6">
          <span className="text-brand-primary">GK Education Loan</span> EMI Calculator
        </h1>
        <p className="text-base md:text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
          Plan your <span className="text-brand-primary">study abroad financial journey</span> instantly. Use our custom student loan EMI calculator to estimate your monthly installments, total interest, and complete repayment strategy.
        </p>
      </motion.div>

      <section className="bg-slate-50 py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            
            {/* Input Sliders */}
            <div className="lg:w-7/12 w-full">
              <div className="bg-white p-6 md:p-12 rounded-[2rem] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-brand-primary/10">
                <div className="flex items-center gap-4 mb-10 pb-6 border-b border-gray-100">
                  <div className="bg-brand-primary/10 p-3 rounded-2xl">
                     <CalcIcon className="w-8 h-8 text-brand-primary" strokeWidth={2} />
                  </div>
                  <h2 className="text-2xl font-extrabold text-brand-dark uppercase tracking-wide"><span className="text-brand-primary">Student Loan</span> Details</h2>
                </div>

                {/* Principal Amount */}
                <div className="mb-12">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-6 gap-3">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                       <IndianRupee className="w-4 h-4" /> Loan Amount
                    </label>
                    <div className="relative flex items-center w-full sm:w-auto mt-2 sm:mt-0">
                      <span className="absolute left-6 font-black text-xl text-gray-400">₹</span>
                      <input 
                        type="number"
                        min="10000"
                        max="50000000"
                        value={principal}
                        onChange={(e) => setPrincipal(e.target.value === '' ? '' : Number(e.target.value))}
                        className="bg-slate-50 text-brand-dark font-black text-2xl pl-12 pr-6 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 w-full sm:w-56 text-right [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                    </div>
                  </div>
                  <input 
                    type="range" 
                    min="100000" 
                    max="15000000" 
                    step="50000" 
                    value={principal} 
                    onChange={(e) => setPrincipal(Number(e.target.value))}
                    aria-label="Loan Amount"
                    className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                  <div className="flex justify-between text-xs text-gray-400 font-bold tracking-wider mt-4 uppercase">
                    <span>₹1 Lakh</span>
                    <span>₹1.5 Cr</span>
                  </div>
                </div>

                {/* Interest Rate */}
                <div className="mb-12">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-6 gap-3">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                      <Percent className="w-4 h-4" /> Interest Rate (p.a.)
                    </label>
                    <div className="relative flex items-center w-full sm:w-auto mt-2 sm:mt-0">
                      <input 
                        type="number"
                        min="1"
                        max="30"
                        step="0.1"
                        value={interestRate}
                        onChange={(e) => setInterestRate(e.target.value === '' ? '' : Number(e.target.value))}
                        className="bg-slate-50 text-brand-dark font-black text-2xl pl-4 pr-12 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 w-full sm:w-36 text-right [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <span className="absolute right-5 font-black text-xl text-gray-400">%</span>
                    </div>
                  </div>
                  <input 
                    type="range" 
                    min="6" 
                    max="16" 
                    step="0.1" 
                    value={interestRate} 
                    onChange={(e) => setInterestRate(Number(e.target.value))}
                    aria-label="Interest Rate"
                    className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                  <div className="flex justify-between text-xs text-gray-400 font-bold tracking-wider mt-4 uppercase">
                    <span>6%</span>
                    <span>16%</span>
                  </div>
                </div>

                {/* Tenure */}
                <div className="mb-4">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-6 gap-3">
                    <label className="text-sm font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
                       <Calendar className="w-4 h-4" /> Loan Tenure
                    </label>
                    <div className="relative flex items-center w-full sm:w-auto mt-2 sm:mt-0">
                      <input 
                        type="number"
                        min="1"
                        max="30"
                        value={tenureYears}
                        onChange={(e) => setTenureYears(e.target.value === '' ? '' : Number(e.target.value))}
                        className="bg-slate-50 text-brand-dark font-black text-2xl pl-4 pr-14 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20 w-full sm:w-40 text-right [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <span className="absolute right-5 font-bold text-lg text-gray-400">Yrs</span>
                    </div>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="15" 
                    step="1" 
                    value={tenureYears} 
                    onChange={(e) => setTenureYears(Number(e.target.value))}
                    aria-label="Loan Tenure"
                    className="w-full h-2.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                  />
                  <div className="flex justify-between text-xs text-gray-400 font-bold tracking-wider mt-4 uppercase">
                    <span>1 Yr</span>
                    <span>15 Yrs</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Results output */}
            <div className="lg:w-5/12 w-full mt-6 lg:mt-0">
              <div className="bg-gradient-to-br from-brand-primary to-yellow-600 text-white p-6 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden h-full flex flex-col justify-between">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-black/10 rounded-full blur-3xl"></div>
                
                <div className="relative z-10">
                  <h3 className="text-yellow-100 font-bold uppercase tracking-wider text-sm mb-4">Your Estimated <span className="text-brand-primary">Education Loan EMI</span></h3>
                  <div className="text-4xl md:text-6xl font-black tracking-tighter mb-2 overflow-hidden text-ellipsis whitespace-nowrap">
                    {formatCurrency(emi)}
                  </div>
                  <p className="text-yellow-100 text-sm font-bold tracking-wide uppercase mb-12">per month</p>
                  
                  <div className="space-y-6">
                    <div className="flex justify-between items-center pb-6 border-b border-white/20">
                      <span className="text-yellow-50 font-medium flex items-center gap-3">
                        <div className="w-3.5 h-3.5 rounded-full bg-white shadow-sm"></div> Principal Amt
                      </span>
                      <span className="font-bold text-xl tracking-tight">{formatCurrency(principal)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center pb-6 border-b border-white/20">
                      <span className="text-yellow-50 font-medium flex items-center gap-3">
                        <div className="w-3.5 h-3.5 rounded-full bg-yellow-900 shadow-sm"></div> Total Interest
                      </span>
                      <span className="font-bold text-xl tracking-tight">{formatCurrency(totalInterest)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-white font-bold text-lg">Total Payable</span>
                      <span className="font-black text-[22px] tracking-tight">{formatCurrency(totalPayment)}</span>
                    </div>
                  </div>
                </div>

                {/* Visual Bar Breakdown */}
                <div className="mt-12 relative z-10">
                  <div className="w-full h-5 flex rounded-full overflow-hidden bg-yellow-900/50 shadow-inner">
                    <div className="bg-white h-full transition-all duration-700 ease-out" style={{ width: `${principalPercent}%` }}></div>
                    <div className="bg-yellow-900 h-full transition-all duration-700 ease-out" style={{ width: `${interestPercent}%` }}></div>
                  </div>
                  <div className="flex justify-between text-xs mt-4 text-yellow-100 font-bold uppercase tracking-wider">
                    <span>Principal ({Math.round(principalPercent)}%)</span>
                    <span>Interest ({Math.round(interestPercent)}%)</span>
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-white/20 text-center relative z-10">
                   <Link to="/contact" className="bg-white text-brand-primary w-full py-4.5 rounded-xl font-black uppercase tracking-widest text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition-all block text-center">
                     Apply For This Loan
                   </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Match Other Pages Bottom CTA exactly */}
      <div className="mb-16 md:mb-24 mt-16 md:mt-24 flex flex-col items-center px-4 md:px-8">
        <div className="bg-gradient-to-br from-brand-primary to-brand-dark text-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] text-center w-full max-w-4xl shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 md:mb-6 relative z-10 text-white">Have Questions About Your <span className="text-brand-primary">Study Abroad EMI</span>?</h2>
          <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-8 md:mb-10 relative z-10 font-medium max-w-2xl mx-auto">
            Our <span className="text-brand-primary">student loan financial experts</span> can help customize an even better financing plan based on your unique profile and co-applicant details.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 relative z-10">
            <Link to="/contact" className="bg-white text-brand-primary px-8 sm:px-10 py-4 rounded-xl font-bold uppercase tracking-wider text-sm shadow-xl hover:-translate-y-1 transition-all active:scale-95 inline-block text-center">
              Schedule A Call
            </Link>
            <Link to="/loans" className="bg-transparent border-2 border-white/60 hover:border-white text-white px-8 sm:px-10 py-4 rounded-xl font-bold uppercase tracking-wider text-sm backdrop-blur-sm transition-all hover:bg-white/10 inline-block text-center">
              View Loan Products
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Calculator;
