import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, Users, Building2, Percent, Calculator, Rocket, Globe, Landmark, Star, XCircle, CheckCircle2, Quote, ArrowRight, CheckCircle, Loader2, AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { sendContactMessage, getTestimonials, submitTestimonial } from '../services/api';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };
const staggerContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const fadeIn = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { duration: 0.5 } } };

const StatCounter = ({ target, duration = 2000, prefix = "", suffix = "" }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      if (elementRef.current) {
        observer.unobserve(elementRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      // Handle decimal targets (like 8.25)
      const currentCount = (progress * target);
      setCount(target % 1 === 0 ? Math.floor(currentCount) : Number(currentCount.toFixed(2)));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isVisible, target, duration]);

  const formatValue = (val) => {
    if (val >= 1000) {
      return val.toLocaleString('en-IN');
    }
    return val;
  };

  return (
    <span ref={elementRef}>
      {prefix}{formatValue(count)}{suffix}
    </span>
  );
};

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [isLoadingTestimonials, setIsLoadingTestimonials] = useState(true);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  // Auto-play carousel
  useEffect(() => {
    if (testimonials.length === 0) return;
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials]);

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  const [isTestimonialModalOpen, setIsTestimonialModalOpen] = useState(false);
  const [isSubmittingTestimonial, setIsSubmittingTestimonial] = useState(false);
  const [testimonialSuccess, setTestimonialSuccess] = useState(false);
  const [testimonialError, setTestimonialError] = useState(null);

  const handleTestimonialSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingTestimonial(true);
    setTestimonialError(null);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.rating = Number(data.rating) || 5;

    try {
      await submitTestimonial(data);
      setTestimonialSuccess(true);
      // Refresh the carousel with the new data
      const newData = await getTestimonials();
      setTestimonials(newData);
    } catch (err) {
      setTestimonialError(err.message || 'Failed to submit testimonial. Please try again.');
    } finally {
      setIsSubmittingTestimonial(false);
    }
  };

  // Fetch testimonials on mount
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await getTestimonials();
        setTestimonials(data);
      } catch (err) {
        console.error("Failed to load testimonials:", err);
      } finally {
        setIsLoadingTestimonials(false);
      }
    };
    fetchTestimonials();
  }, []);

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInquirySubmit = async (e) => {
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

  // Mini Calculator State
  const [calcAmount, setCalcAmount] = useState(2500000);
  const [calcRate, setCalcRate] = useState(10.5);
  const [calcTenure, setCalcTenure] = useState(10);
  const [calcEmi, setCalcEmi] = useState(0);

  useEffect(() => {
    const p = Number(calcAmount);
    const r = Number(calcRate);
    const t = Number(calcTenure);

    if (p > 0 && r > 0 && t > 0) {
      const ratePerMonth = r / 12 / 100;
      const months = t * 12;
      const emiValue = (p * ratePerMonth * Math.pow(1 + ratePerMonth, months)) / (Math.pow(1 + ratePerMonth, months) - 1);
      setCalcEmi(Math.round(emiValue));
    } else {
      setCalcEmi(0);
    }
  }, [calcAmount, calcRate, calcTenure]);

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const steps = [
    {
      id: 1,
      title: "Apply for Loan Online",
      desc: "Fill out our digital education loan application and securely upload your KYC documents.",
      img: "/ApplyOnline1.png",
    },
    {
      id: 2,
      title: "Fast Application Review",
      desc: "Get your instant sanction letter after our priority credit appraisal process.",
      img: "/ApplyOnline2.jpeg",
    },
    {
      id: 3,
      title: "Loan Funds Disbursed",
      desc: "Your tuition fees are transferred directly to your international university effortlessly.",
      img: "/ApplyOnline3.jpeg",
    },
  ];
  const stats = [
    {
      label: "Loan Approved",
      target: 100,
      prefix: "₹",
      suffix: "Cr+",
      icon: <Building2 className="w-6 h-6" />,
    },
    {
      label: "Students Funded",
      target: 25000,
      suffix: "+",
      icon: <Users className="w-6 h-6" />,
    },
    {
      label: "University Partners",
      target: 500,
      suffix: "+",
      icon: <GraduationCap className="w-6 h-6" />,
    },
    {
      label: "Starting Interest",
      target: 8.25,
      suffix: "%*",
      icon: <Percent className="w-6 h-6" />,
    },
  ];

  const logos = [
    { name: "Avanse", src: "/Avanse.png" },
    { name: "HDFC Credila", src: "/credila.png" },
    { name: "Tata Capital", src: "/TataCapital.png" },
    { name: "Auxilo", src: "/Auxilo.png" },
    { name: "SBI", src: "/Sbi.png" },
    { name: "ICICI Bank", src: "/icici.png" },
    { name: "HDFC Bank", src: "/hdfc.png" },
  ];

  const solutions = [
    {
      title: "Secured Student Loans",
      desc1: "Lowest interest rates",
      desc2: "Property / FD backed lending",
      icon: <GraduationCap className="w-6 h-6 text-brand-primary" />,
    },
    {
      title: "Unsecured Education Loans",
      desc1: "Study loans without collateral",
      desc2: "Faster approval times",
      icon: <Rocket className="w-6 h-6 text-brand-primary" />,
    },
    {
      title: "Country-Specific Focus",
      desc1: "USA | UK | Australia",
      desc2: "Canada | Europe",
      icon: <Globe className="w-6 h-6 text-brand-primary" />,
    },
    {
      title: "Maximized Lender Options",
      desc1: "Top PSU Banks",
      desc2: "Private Banks & NBFCs",
      icon: <Landmark className="w-6 h-6 text-brand-primary" />,
    },
  ];

  return (
    <div >
      <h1 className="sr-only"><span className="text-brand-primary">GK Education Loan</span> - Best <span className="text-brand-primary">Study Abroad</span> & Domestic <span className="text-brand-primary">Student Loans</span> in India</h1>

      <div className="w-full h-auto relative overflow-hidden mb-3 bg-brand-dark">
        {/* Mobile-optimized Banner */}
        <img
          src='/mobilehomebanner1.png'
          className='w-full h-auto block md:hidden'
          alt='GK Education Loan Mobile Banner'
        />
        {/* Desktop-optimized Banner */}
        <img
          src='/homepageBanner2.png'
          className='w-full h-auto hidden md:block'
          alt='GK Education Loan Desktop Banner'
        />
      </div>

      {/* Stats Section */}
      <motion.section className="bg-brand-primary/5 py-20 px-4" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
        <div className="max-w-6xl mx-auto text-center">

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark mb-2">
            <span className="text-brand-primary">GK Education Loan</span>: Trusted by Thousands of Students Across India
          </h2>
          <p className="text-gray-600 text-base md:text-lg font-medium max-w-2xl mx-auto">
            Empowering students to achieve their global and domestic education dreams with the best <span className="text-brand-primary">student loan interest rates</span> and financial support.
          </p>

          {/* Stats Grid */}
          <motion.div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white rounded-2xl p-4 md:p-8 shadow-md border border-gray-100/50 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Icon */}
                <div className="flex justify-center mb-3 text-brand-primary/100">
                  {stat.icon}
                </div>

                {/* Value */}
                <p className="text-2xl md:text-3xl font-extrabold text-brand-primary">
                  <StatCounter
                    target={stat.target}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>

                {/* Label */}
                <p className="text-gray-500 font-semibold text-sm mt-1">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>



      <section className="w-full bg-brand-primary/5 py-20 px-4 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* LEFT CONTENT */}
          <motion.div className="lg:col-span-5" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-brand-dark uppercase">
              Quick <span className="text-brand-primary">GK Education Loan</span> Inquiry
            </h2>
            <p className="mt-4 text-gray-600 text-base md:text-lg max-w-lg">
              Get a personalized student loan quote in minutes. Compare top lenders, calculate EMI for your <span className="text-brand-primary">unsecured education loan</span>, and receive expert financial guidance for your academic journey abroad.
            </p>

            {/* BENEFITS */}
            <div className="mt-8 space-y-6">

              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-brand-dark uppercase text-base">Instant Study Loan Options</h3>
                  <p className="text-gray-500 text-sm">
                    Compare student loan offers from multiple banks instantly.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />                <div>
                  <h3 className="font-semibold text-brand-dark uppercase text-base">Expert Education Guidance</h3>
                  <p className="text-gray-500 text-sm">
                    Get help with complete documentation and approval process.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-6 h-6 text-brand-primary shrink-0 mt-0.5" />                <div>
                  <h3 className="font-semibold text-brand-dark uppercase text-base">100% Transparent Student Loans</h3>
                  <p className="text-gray-500 text-sm">
                    100% transparent and free consultation with zero hidden charges.
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

          {/* RIGHT FORM */}
          <motion.div className="lg:col-span-7 bg-white rounded-2xl shadow-lg p-8 md:p-10 border border-gray-100/50" initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, ease: 'easeOut' }}>
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="inquiry-form"
                  className="space-y-5"
                  onSubmit={handleInquirySubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-brand-dark uppercase">
                        FIRST NAME
                      </label>
                      <input
                        id="firstName"
                        name="firstName"
                        type="text"
                        required
                        placeholder="John"
                        className="w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-brand-dark uppercase">
                        LAST NAME
                      </label>
                      <input
                        id="lastName"
                        name="lastName"
                        type="text"
                        required
                        placeholder="Doe"
                        className="w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-brand-dark uppercase">
                        EMAIL ADDRESS
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="your.email@example.com"
                        className="w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-brand-dark uppercase">
                        PHONE NUMBER
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="+91 XXXXXXXXXX"
                        className="w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold text-brand-dark uppercase">
                        TARGET COURSE
                      </label>
                      <select
                        id="course"
                        name="course"
                        required
                        className="w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition bg-white cursor-pointer"
                      >
                        <option value="">Select your course...</option>
                        <option value="ms">Masters (MS / MA)</option>
                        <option value="mba">MBA</option>
                        <option value="bachelors">Bachelors Degree</option>
                        <option value="other">Other Certifications</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-brand-dark uppercase">
                        LOAN AMOUNT NEEDED
                      </label>
                      <input
                        id="loanAmount"
                        name="loanAmount"
                        type="text"
                        required
                        placeholder="e.g., ₹10 Lakhs"
                        className="w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold text-brand-dark uppercase">
                      ANY SPECIFIC MESSAGE (OPTIONAL)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="2"
                      placeholder="Tell us about your requirements..."
                      className="w-full mt-2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition resize-none"
                    ></textarea>
                  </div>

                  {error && (
                    <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm font-medium animate-pulse">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      {error}
                    </div>
                  )}

                  {/* CTA BUTTON */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-brand-primary text-white py-3 rounded-lg font-semibold hover:opacity-90 transition focus:ring-2 focus:ring-brand-primary/50 flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <>Processing... <Loader2 className="w-5 h-5 animate-spin" /></>
                    ) : (
                      <>Get Instant Quote →</>
                    )}
                  </button>

                  <p className="text-xs text-gray-400 text-center mt-2">
                    We respect your privacy. Your information is secure and confidential.
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="inquiry-success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-brand-primary" />
                  </div>
                  <h3 className="text-3xl font-bold text-brand-dark">Thank You!</h3>
                  <p className="text-gray-500 text-lg leading-relaxed max-w-sm mx-auto">
                    Your inquiry has been received. Our loan experts will contact you shortly with personalized options.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="text-brand-primary font-bold hover:underline underline-offset-4"
                  >
                    Submit another inquiry
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </section>

      {/* Top Destinations Section */}
      <section className="py-24 px-4 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">

          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-brand-dark  tracking-tight mb-4">
              Fund Your <span className="text-brand-primary">Study Abroad</span> Dream Destination
            </h2>
            <p className="text-gray-500 text-base md:text-lg font-medium max-w-2xl mx-auto">
              GK Education Loan provides unsecured and secured loans for top global universities across the world's most sought-after <span className="text-brand-primary">study abroad destinations</span>.
            </p>
          </motion.div>

          <div className="flex flex-col lg:flex-row w-full lg:h-[550px] xl:h-[600px] gap-4 lg:gap-5">
            {[
              { id: 'usa', name: 'United States', short: 'USA', flag: 'us', img: '/destination-usa.jpg', maxFunding: '₹1.5 Cr', universities: 'Harvard, MIT, Stanford' },
              { id: 'uk', name: 'United Kingdom', short: 'UK', flag: 'gb', img: '/destination-uk.jpg', maxFunding: '₹1 Crore', universities: 'Oxford, Cambridge, LSE' },
              { id: 'canada', name: 'Canada', short: 'Canada', flag: 'ca', img: '/destination-canada.jpg', maxFunding: '₹80 Lakhs', universities: 'Toronto, UBC, McGill' },
              { id: 'australia', name: 'Australia', short: 'Australia', flag: 'au', img: '/destination-australia.jpg', maxFunding: '₹75 Lakhs', universities: 'Melbourne, Sydney, UNSW' },
              { id: 'germany', name: 'Germany', short: 'Germany', flag: 'de', img: '/destination-germany.jpg', maxFunding: '₹50 Lakhs', universities: 'TUM, LMU Munich' }
            ].map((dest) => (
              <div key={dest.id} className="relative w-full h-auto min-h-[240px] md:h-[320px] lg:h-full lg:flex-1 lg:hover:flex-[3] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] rounded-[2rem] overflow-hidden group cursor-pointer shadow-lg hover:shadow-2xl border border-gray-100">
                <img src={dest.img} alt={dest.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 ease-out" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent lg:opacity-70 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Content Container */}
                <div className="absolute inset-0 p-5 md:p-8 flex flex-col justify-between">
                  {/* Pill */}
                  <div className="flex items-start">
                    <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-white font-bold tracking-widest text-xs border border-white/20 shadow-sm flex items-center gap-2">
                      <img src={`https://flagcdn.com/w40/${dest.flag}.png`} alt={`${dest.short} Flag`} className="w-5 rounded-[2px] shadow-sm" loading="lazy" /> {dest.short}
                    </span>
                  </div>

                  {/* Slide-Up Text Container */}
                  <div className="transform lg:translate-y-8 group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] flex flex-col justify-end h-full mt-auto">
                    <div className="w-full">
                      <h3 className="text-3xl sm:text-4xl lg:text-3xl xl:text-4xl font-black text-white tracking-widest uppercase mb-1 drop-shadow-md lg:whitespace-nowrap overflow-hidden text-ellipsis">{dest.name}</h3>

                      {/* Fading details (Hidden on desktop until hover) */}
                      <div className="opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 mt-2">
                        <p className="text-gray-200 font-medium text-sm md:text-base mb-4 lg:whitespace-nowrap overflow-hidden text-ellipsis">{dest.universities}</p>
                        <div className="flex items-center justify-between border-t border-white/20 pt-4 w-full">
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest lg:whitespace-nowrap">Max Funding</span>
                          <span className="font-bold text-white drop-shadow-md text-sm md:text-base lg:whitespace-nowrap">{dest.maxFunding}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lender Partners Marquee */}
      <section className="bg-white py-14 px-4 border-y border-gray-50 ">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-dark mb-2">
            Our Trusted <span className="text-brand-primary">Education Loan Partners</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg font-medium">
            GK Education Loan partners with India's leading banks and NBFCs for <span className="text-brand-primary">guaranteed loan approvals</span>.
          </p>

          <div className="mt-12 overflow-hidden relative mb-12">
            <div className="flex gap-16 animate-marquee whitespace-nowrap w-max">
              {[...logos, ...logos].map((logo, i) => (
                <div key={i} className="flex items-center justify-center min-w-[200px]">

                  <img
                    src={logo.src}
                    alt={logo.name}
                    className="h-20 w-40 object-contain"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'block';
                    }}
                  />
                  <span className="hidden font-bold text-gray-400 text-lg uppercase tracking-wider">{logo.name}</span>
                </div>
              ))}
            </div>

            {/* Gradient Mask for smooth fade */}
            <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
          </div>
        </div>
      </section>

      <motion.section className="bg-brand-primary/5 py-20 px-4 md:px-8" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeUp}>
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-dark">
            Tailored <span className="text-brand-primary">Education Loan</span> Solutions
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-base md:text-lg font-medium">
            Get customized financial products to help you secure the best <span className="text-brand-primary">student loans without collateral</span> for your global education.
          </p>

          {/* Cards */}
          <motion.div className="mt-14 grid gap-8 sm:grid-cols-2 md:grid-cols-4" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {solutions.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="bg-white border border-gray-100/50 rounded-2xl p-8 text-left shadow-md hover:shadow-lg transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-4">{item.icon}</div>

                {/* Title */}
                <h3 className="font-bold text-brand-dark text-lg leading-snug">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm mt-3">{item.desc1}</p>
                <p className="text-gray-600 text-sm">{item.desc2}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <div className="mt-12">
            <a
              href="/loans"
              className="inline-block bg-brand-primary text-white px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all shadow-lg shadow-brand-primary/20 hover:shadow-xl hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            >
              Compare Loan Options
            </a>
          </div>

        </div>
      </motion.section>


      <section
        id="howapply-section"
        className="w-full bg-white py-12 px-4 md:px-8"
        aria-labelledby="howapply-heading"
      >
        <div className="max-w-6xl mx-auto text-center">

          {/* Heading */}
          <h2
            id="howapply-heading"
            className="text-2xl md:text-3xl font-bold text-gray-900"
          >
            How to Apply for a <span className="text-brand-primary">GK Education Loan</span>
          </h2>

          <p className="mt-2 text-lg font-semibold text-brand-primary">
            Follow our simple 3-step digital student loan process
          </p>

          {/* Steps */}
          <motion.div className="mt-14 grid gap-8 md:grid-cols-3" variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            {steps.map((step) => (
              <motion.div
                key={step.id}
                variants={fadeUp}
                className="bg-[#F9FAFB] rounded-2xl p-8 shadow-md border border-gray-100/50 hover:shadow-lg transition-all duration-300"
              >
                <img
                  src={step.img}
                  alt={`Step ${step.id}: ${step.title}`}
                  className="mx-auto w-60 h-auto object-contain"
                  loading="lazy"
                />

                <div className="mt-6 flex items-start gap-4 text-left">

                  {/* Step Number */}
                  <div className="bg-brand-primary/10 text-brand-primary w-12 h-12 flex items-center justify-center rounded-full text-xl font-bold shrink-0">
                    {step.id}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 mt-1 text-sm">
                      {step.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <div className="mt-12 flex flex-col items-center gap-4">
            <a
              href="/contact"
              className="bg-brand-primary text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
            >
              Apply Now
            </a>

            <p className="text-sm text-gray-600">
              Click on "Apply Now" to start your education loan process today!
            </p>
          </div>
        </div>
      </section>

      {/* Mini EMI Calculator Section */}
      <section className="py-24 px-4 bg-white relative overflow-hidden border-t border-gray-100">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl -mr-40 -mt-20 pointer-events-none"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-brand-dark tracking-tight mb-4">
              Education Loan <span className="text-brand-primary">EMI Calculator</span>
            </h2>
            <p className="text-gray-500 text-base md:text-lg font-medium max-w-2xl mx-auto">
              Use our live EMI calculator to instantly see your exact monthly <span className="text-brand-primary">student loan repayment</span> installments without any hidden fees.
            </p>
          </motion.div>

          <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden flex flex-col lg:flex-row">
            {/* Left: Interactive Sliders */}
            <div className="lg:w-3/5 p-6 md:p-14 bg-slate-50">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <Calculator className="w-6 h-6 text-brand-primary" />
                </div>
                <h3 className="text-2xl font-black text-brand-dark uppercase">Loan Customizer</h3>
              </div>

              <div className="space-y-12">
                {/* Amount */}
                <div>
                  <div className="flex justify-between items-end mb-4">
                    <label className="text-sm font-bold text-gray-400 uppercase tracking-widest">Loan Amount</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-dark font-bold hidden sm:block">₹</span>
                      <input type="number" value={calcAmount} onChange={(e) => setCalcAmount(e.target.value)} className="w-[120px] sm:w-40 px-3 sm:px-4 py-3 pl-3 sm:pl-8 text-right bg-white border border-gray-200 rounded-xl font-bold text-lg sm:text-xl text-brand-dark focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all hidden [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" />
                      <span className="text-xl sm:text-2xl font-black text-brand-dark">{formatCurrency(calcAmount)}</span>
                    </div>
                  </div>
                  <input type="range" min="100000" max="10000000" step="50000" value={calcAmount} onChange={(e) => setCalcAmount(e.target.value)} aria-label="Loan Amount" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary" />
                  <div className="flex justify-between mt-3 text-xs font-bold text-gray-400 uppercase">
                    <span>₹1 Lakh</span>
                    <span>₹1 Crore</span>
                  </div>
                </div>

                {/* Rate & Tenure Grids */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div>
                    <div className="flex justify-between items-end mb-4">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Interest Rate</label>
                      <span className="text-lg font-black text-brand-dark">{calcRate}%</span>
                    </div>
                    <input type="range" min="8" max="16" step="0.1" value={calcRate} onChange={(e) => setCalcRate(e.target.value)} aria-label="Interest Rate" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary" />
                  </div>

                  <div>
                    <div className="flex justify-between items-end mb-4">
                      <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Loan Tenure</label>
                      <span className="text-lg font-black text-brand-dark">{calcTenure} Yrs</span>
                    </div>
                    <input type="range" min="1" max="15" step="1" value={calcTenure} onChange={(e) => setCalcTenure(e.target.value)} aria-label="Loan Tenure" className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-primary" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Golden Result Box */}
            <div className="lg:w-2/5 bg-brand-primary p-8 md:p-14 flex flex-col justify-center relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-white/20 transition-colors duration-500"></div>

              <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-4 relative z-10 font-medium opacity-90">Estimated Monthly EMI</p>
              <p className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 relative z-10 tracking-tighter shadow-sm">{formatCurrency(calcEmi)}</p>
              <p className="text-white/70 text-xs font-medium relative z-10 mb-10">Principal + Interest for {calcTenure * 12} months</p>

              <div className="w-full h-px bg-white/20 mb-8 md:mb-10 relative z-10"></div>

              <a href="/calculator" className="relative z-10 w-full bg-white text-brand-primary py-4 md:py-5 rounded-xl font-black uppercase tracking-widest text-xs md:text-sm shadow-xl hover:-translate-y-1 transition-all active:scale-95 flex justify-center items-center gap-3">
                Open Full Calculator <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials/Success Stories Section */}
      <section className="py-32 px-4 bg-slate-50 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-3xl -mr-40 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-3xl -ml-40 -mb-20 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div className="text-center mb-20" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-brand-dark  tracking-tight mb-6">
              <span className="text-brand-primary">Education Loan</span> Success Stories
            </h2>
            <p className="text-gray-500 text-base md:text-lg font-medium max-w-3xl mx-auto leading-relaxed">
              Read real stories from ambitious students who successfully funded their international <span className="text-brand-primary">study abroad</span> dreams seamlessly through our loan experts.
            </p>
          </motion.div>

          {/* Testimonials Carousel */}
          {isLoadingTestimonials ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="w-10 h-10 text-brand-primary animate-spin" />
            </div>
          ) : testimonials.length > 0 ? (
            <div className="max-w-7xl mx-auto relative px-4">
              
              {/* 3-Card Sliding Track */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {[...Array(Math.min(3, testimonials.length))].map((_, offset) => {
                  const dataIndex = (currentTestimonial + offset) % testimonials.length;
                  const testimonial = testimonials[dataIndex];
                  
                  if (!testimonial) return null;

                  return (
                    <div 
                      key={`card-${offset}`}
                      className={`bg-white rounded-3xl p-8 shadow-sm flex-col border border-gray-100 hover:border-brand-primary hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden relative cursor-default ${
                        offset === 0 ? 'flex' : 
                        offset === 1 ? 'hidden md:flex' : 
                        'hidden lg:flex'
                      }`}
                    >
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`content-${dataIndex}`}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.3 }}
                          className="flex flex-col h-full"
                        >
                          {/* Top Header */}
                          <div className="flex justify-between items-start mb-6">
                            <Quote className="w-8 h-8 text-brand-primary/20 fill-brand-primary/20 rotate-180" />
                            <div className="flex gap-1">
                              {[...Array(testimonial.rating || 5)].map((_, i) => (
                                <Star key={i} className="w-3.5 h-3.5 text-brand-primary fill-brand-primary" />
                              ))}
                            </div>
                          </div>

                          {/* Message */}
                          <p className="text-gray-600 text-[15px] italic leading-relaxed mb-8 grow text-left font-medium">
                            "{testimonial.message}"
                          </p>

                          <div className="w-full h-px bg-gray-100 mb-6 shrink-0"></div>

                          {/* Footer Info */}
                          <div className="text-left mt-auto shrink-0">
                            <h4 className="text-yellow-600 font-extrabold uppercase text-sm mb-1 tracking-wide">
                              {testimonial.name}
                            </h4>
                            <p className="text-slate-800 font-bold text-[13px] mb-1">
                              {testimonial.university || "University Student"}
                            </p>
                            {/* <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">
                              {(testimonial.challenge && "Overcame Challenge") || (testimonial.solution && "Found Solution") || "CLASS OF 2025"}
                            </p> */}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>

              {/* Pagination Controls - Below the track */}
              <div className="flex items-center justify-center gap-6 mt-8">
                <button 
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-brand-primary hover:border-brand-primary transition-all focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`transition-all duration-300 rounded-full ${
                        index === currentTestimonial 
                          ? 'w-8 h-2 bg-yellow-600' 
                          : 'w-2 h-2 bg-gray-200 hover:bg-gray-300'
                      }`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>

                <button 
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-brand-primary hover:border-brand-primary transition-all focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>
          ) : (  <div className="text-center py-10 text-gray-500">
              <p>No success stories available yet. Check back soon!</p>
            </div>
          )}

          {/* CTA Buttons */}
          <div className="mt-20 text-center relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setIsTestimonialModalOpen(true)}
              className="inline-flex items-center justify-center gap-3 bg-white text-brand-dark border border-gray-200 px-8 py-4 rounded-xl font-bold uppercase tracking-wider text-sm hover:border-brand-primary/50 transition-all shadow-sm focus:outline-none w-full sm:w-auto hover:-translate-y-1"
            >
              Share Your Story <Star className="w-5 h-5 text-brand-primary" />
            </button>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-3 bg-brand-primary text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-sm hover:opacity-90 transition-all shadow-[0_10px_20px_-5px_rgba(184,134,11,0.4)] hover:translate-y-[-2px] focus:outline-none focus:ring-2 focus:ring-brand-primary/50 w-full sm:w-auto"
            >
              Start Your Success Story <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonial Submission Modal */}
      <AnimatePresence>
        {isTestimonialModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-brand-dark/70 backdrop-blur-sm"
              onClick={() => !isSubmittingTestimonial && !testimonialSuccess && setIsTestimonialModalOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl relative z-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8 sm:p-10">
                <button
                  onClick={() => setIsTestimonialModalOpen(false)}
                  className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors focus:outline-none"
                  disabled={isSubmittingTestimonial}
                >
                  <XCircle className="w-8 h-8" />
                </button>

                <div className="mb-8">
                  <h3 className="text-2xl sm:text-3xl font-black text-brand-dark mb-2">Share Your <span className="text-brand-primary">Success Story</span></h3>
                  <p className="text-gray-500 font-medium">Inspire the next generation of students by sharing your experience with GK Education Loans.</p>
                </div>

                {testimonialSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-12 h-12 text-green-500" />
                    </div>
                    <h3 className="text-3xl font-black text-brand-dark mb-4">Thank You!</h3>
                    <p className="text-gray-500 text-lg max-w-md mx-auto leading-relaxed mb-8">
                      Your story has been submitted and is inspiring other students to achieve their dreams.
                    </p>
                    <button
                      onClick={() => {
                        setIsTestimonialModalOpen(false);
                        setTestimonialSuccess(false);
                      }}
                      className="bg-brand-primary text-white px-8 py-4 rounded-xl font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
                    >
                      Close Window
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleTestimonialSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="text-sm font-semibold text-brand-dark uppercase block mb-2">Full Name *</label>
                        <input name="name" required className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition" placeholder="John Doe" />
                      </div>
                      <div>
                        <label className="text-sm font-semibold text-brand-dark uppercase block mb-2">University / Program</label>
                        <input name="university" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition" placeholder="e.g. Stanford MBA" />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-brand-dark uppercase block mb-2">Your Testimonial Message *</label>
                      <textarea name="message" required rows="4" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition resize-none" placeholder="How did we help you achieve your goals?"></textarea>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-6 rounded-2xl border border-gray-100">
                      <div>
                        <label className="text-xs font-bold text-gray-500 block mb-2 uppercase tracking-widest">The Challenge (Optional)</label>
                        <input name="challenge" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition text-sm" placeholder="e.g. High tuition fee" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-gray-500 block mb-2 uppercase tracking-widest">The Solution (Optional)</label>
                        <input name="solution" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition text-sm" placeholder="e.g. Approved in 48 hrs" />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-semibold text-brand-dark uppercase block mb-2">Rating</label>
                      <select name="rating" className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-primary focus:border-brand-primary outline-none transition bg-white" defaultValue="5">
                        <option value="5">5 Stars - Excellent</option>
                        <option value="4">4 Stars - Very Good</option>
                        <option value="3">3 Stars - Good</option>
                        <option value="2">2 Stars - Fair</option>
                        <option value="1">1 Star - Poor</option>
                      </select>
                    </div>

                    {testimonialError && (
                      <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center gap-3 text-red-600 text-sm font-medium animate-pulse">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        {testimonialError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmittingTestimonial}
                      className="w-full bg-brand-primary text-white py-4 rounded-xl font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmittingTestimonial ? (
                        <><Loader2 className="w-5 h-5 animate-spin" /> Submitting...</>
                      ) : (
                        <><Star className="w-5 h-5 fill-white" /> Submit Testimonial</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default Home;
