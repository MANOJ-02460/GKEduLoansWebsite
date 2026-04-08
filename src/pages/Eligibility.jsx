import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Check, MapPin, GraduationCap, Users, BookOpen, 
  Briefcase, Building2, BadgePercent, ShieldCheck, FileText, CheckCircle
} from 'lucide-react';

const fadeUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } };

const Eligibility = () => {
  return (
    <>
      {/* Hero Section */}
      <motion.div className="pt-20 md:pt-24 pb-12 md:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
        <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-brand-primary tracking-tight mb-6">
          <span className="text-brand-primary">GK Education Loan</span> Eligibility & Document Checklist
        </h1>
        <p className="text-base md:text-lg text-gray-500 max-w-3xl mx-auto leading-relaxed">
          Everything you need to know to qualify for a secured or unsecured education loan and the specific <span className="text-brand-primary">student loan documents</span> required to guarantee a fast, hassle-free study abroad approval process.
        </p>
      </motion.div>

      {/* Core Eligibility Criteria */}
      <section className="bg-slate-50 py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div className="text-center mb-16" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={fadeUp}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-brand-dark mb-4">Core <span className="text-brand-primary">Education Loan</span> Eligibility Criteria</h2>
            <p className="text-base md:text-lg text-gray-500">Key <span className="text-brand-primary">student loan requirements</span> for both the primary study abroad applicant and the financial co-applicant.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* Card 1 */}
            <div className="flex flex-col h-full bg-white p-6 md:p-8 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-bl-[100px] -mr-4 -mt-4 transition-transform group-hover:scale-110" />
               <MapPin className="w-10 h-10 text-brand-primary mb-6" strokeWidth={1.5} />
               <h3 className="text-lg font-bold text-brand-dark mb-3">Nationality</h3>
               <p className="text-gray-500 text-sm leading-relaxed">
                 Must be a resident Indian citizen with valid KYC documents and government-issued proof of address.
               </p>
            </div>
            
            {/* Card 2 */}
            <div className="flex flex-col h-full bg-white p-6 md:p-8 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-bl-[100px] -mr-4 -mt-4 transition-transform group-hover:scale-110" />
               <GraduationCap className="w-10 h-10 text-brand-primary mb-6" strokeWidth={1.5} />
               <h3 className="text-lg font-bold text-brand-dark mb-3">Admission Status</h3>
               <p className="text-gray-500 text-sm leading-relaxed">
                 Confirmed admission to a recognized degree or diploma program in an Indian or international university.
               </p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col h-full bg-white p-6 md:p-8 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-bl-[100px] -mr-4 -mt-4 transition-transform group-hover:scale-110" />
               <Users className="w-10 h-10 text-brand-primary mb-6" strokeWidth={1.5} />
               <h3 className="text-lg font-bold text-brand-dark mb-3">Co-Applicant</h3>
               <p className="text-gray-500 text-sm leading-relaxed">
                 A parent, spouse, or sibling residing in India with a stable, verifiable stream of income to act as guarantor.
               </p>
            </div>

            {/* Card 4 */}
            <div className="flex flex-col h-full bg-white p-6 md:p-8 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] border border-gray-100 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-shadow relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-bl-[100px] -mr-4 -mt-4 transition-transform group-hover:scale-110" />
               <BookOpen className="w-10 h-10 text-brand-primary mb-6" strokeWidth={1.5} />
               <h3 className="text-lg font-bold text-brand-dark mb-3">Academics</h3>
               <p className="text-gray-500 text-sm leading-relaxed">
                 Strong past academic performance (10th, 12th, Degree) directly improves approval speed and your term flexibility.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Eligibility Checker */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary tracking-tight mb-4"><span className="text-brand-primary">Student Loan</span> Eligibility Checker</h2>
          <p className="text-lg text-gray-500">Answer a few questions to instantly see if you qualify for a <span className="text-brand-primary">GK Education Loan without collateral</span>.</p>
        </div>

        <div className="bg-[#f8fafc] rounded-3xl p-6 md:p-12 shadow-sm border border-transparent hover:border-brand-primary/40 transition-all duration-300 group">
          <div className="space-y-0">
            {[
              "Are you between 18-65 years old?",
              "Do you have a valid admission letter?",
              "Is your annual income ₹2.5 Lakhs or more?",
              "Do you have a valid ID and address proof?",
              "Is your credit score 650 or above?"
            ].map((question, idx) => (
              <div key={idx} className="flex items-center gap-4 md:gap-6 py-5 md:py-6 border-b border-gray-200/60 first:pt-0">
                <div className="w-8 h-8 rounded-full bg-brand-primary flex flex-shrink-0 items-center justify-center">
                  <Check className="w-5 h-5 text-white" strokeWidth={3} />
                </div>
                <span className="text-gray-600 text-base md:text-lg font-medium">{question}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 bg-white border border-brand-primary/20 rounded-2xl p-6 md:p-8 shadow-md group-hover:bg-brand-primary/10 group-hover:border-brand-primary/20">
            <div className="flex items-start gap-4">
              <CheckCircle className="w-8 h-8 text-brand-primary shrink-0" strokeWidth={2} />
              <div>
                <h4 className="text-brand-primary font-bold text-lg mb-2 uppercase tracking-wide">Great News!</h4>
                <p className="text-gray-500 leading-relaxed text-[15px]">
                  If you answered "Yes" to most questions, you're likely eligible for our loans. Contact our experts to get started.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligible Courses Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
         <div className="flex flex-col lg:flex-row gap-10 md:gap-16 items-center">
            <div className="lg:w-1/3 w-full">
              <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark mb-6 leading-tight">Eligible <br/><span className="text-brand-primary">Study Abroad Courses</span></h2>
              <p className="text-lg text-gray-500 mb-8 leading-relaxed">
                <span className="text-brand-primary">GK Education Loan</span> funds a vast majority of highly-regarded educational paths at recognized institutions globally. If your <span className="text-brand-primary">study abroad course</span> is career-oriented, we likely cover it entirely.
              </p>
            </div>
            
            <div className="lg:w-2/3 w-full grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="flex items-start gap-4 p-6 md:p-8 bg-slate-50 rounded-[2rem] border border-gray-100 hover:border-brand-primary/30 transition-colors">
                  <GraduationCap className="w-8 h-8 text-brand-primary shrink-0" strokeWidth={1.5} />
                  <div>
                    <h4 className="font-bold text-brand-dark mb-2 text-lg">Undergraduate Programs</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">B.Tech, B.Sc, BBA, B.Com, MBBS, BA, and other standard degree courses across the world.</p>
                  </div>
               </div>
               
               <div className="flex items-start gap-4 p-6 md:p-8 bg-slate-50 rounded-[2rem] border border-gray-100 hover:border-brand-primary/30 transition-colors">
                  <Briefcase className="w-8 h-8 text-brand-primary shrink-0" strokeWidth={1.5} />
                  <div>
                    <h4 className="font-bold text-brand-dark mb-2 text-lg">Postgraduate Courses</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">MS, MBA, MCA, M.Tech, MA, and specialized master level degrees, including Executive MBAs.</p>
                  </div>
               </div>
               
               <div className="flex items-start gap-4 p-6 md:p-8 bg-slate-50 rounded-[2rem] border border-gray-100 hover:border-brand-primary/30 transition-colors">
                  <Building2 className="w-8 h-8 text-brand-primary shrink-0" strokeWidth={1.5} />
                  <div>
                    <h4 className="font-bold text-brand-dark mb-2 text-lg">Professional Degrees</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">CPA, CFA, Specialized IT bootcamps, Pilot training schools, and certified nursing programs.</p>
                  </div>
               </div>
               
               <div className="flex items-start gap-4 p-6 md:p-8 bg-slate-50 rounded-[2rem] border border-gray-100 hover:border-brand-primary/30 transition-colors">
                  <BadgePercent className="w-8 h-8 text-brand-primary shrink-0" strokeWidth={1.5} />
                  <div>
                    <h4 className="font-bold text-brand-dark mb-2 text-lg">Diploma Programs</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">Select job-oriented technical and vocational diploma programs from premier national institutes.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Income Requirements Section */}
      <section className="bg-[#f8fafc] py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary  tracking-tight mb-6"><span className="text-brand-primary">Education Loan</span> Income Requirements</h2>
            <p className="text-lg text-gray-500">Different <span className="text-brand-primary">study loan types</span> have different income requirements. Check below to see what applies to you.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Salaried Employees */}
            <div className="bg-white p-6 md:p-12 rounded-[2rem] shadow-sm border border-brand-primary/10 hover:border-brand-primary/30 transition-colors">
              <h3 className="text-brand-primary font-extrabold text-2xl mb-8 tracking-wide">Salaried Employees</h3>
              <ul className="space-y-6">
                {[
                  "Minimum annual income: ₹2.5 - 3 Lakhs",
                  "6 months salary slips required",
                  "Employment letter from employer",
                  "Bank statements (6 months)",
                  "ITR (if available)",
                  "Co-applicant income counts"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <CheckCircle className="w-6 h-6 text-brand-primary shrink-0" strokeWidth={2} />
                    <span className="text-gray-500 text-lg font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Self-Employed */}
            <div className="bg-white p-6 md:p-12 rounded-[2rem] shadow-sm border border-brand-primary/10 hover:border-brand-primary/30 transition-colors">
              <h3 className="text-brand-primary font-extrabold text-2xl mb-8 tracking-wide">Self-Employed</h3>
              <ul className="space-y-6">
                {[
                  "Minimum annual income: ₹3 - 5 Lakhs",
                  "2 years ITR (Income Tax Returns)",
                  "Business registration documents",
                  "Bank statements (12 months)",
                  "GST registration (if applicable)",
                  "Co-applicant income counts"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <CheckCircle className="w-6 h-6 text-brand-primary shrink-0" strokeWidth={2} />
                    <span className="text-gray-500 text-lg font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents Checklist */}
      <section className="bg-white py-16 md:py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-brand-primary tracking-tight mb-4"><span className="text-brand-primary">Student Loan</span> Documents You'll Need</h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">Prepare exact copies of these KYC and academic items to securely speed up your <span className="text-brand-primary">GK education loan</span> processing application.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* List 1 */}
            <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100 relative">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
                 <ShieldCheck className="w-6 h-6 text-brand-primary" />
                 <h3 className="text-lg font-bold text-brand-dark">Identity & Address</h3>
              </div>
              <ul className="space-y-4">
                {['Passport (Mandatory for Abroad)', 'Aadhar Card', 'Voter ID', 'Driving License', 'Recent utility bill'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* List 2 */}
            <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100 relative">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
                 <BookOpen className="w-6 h-6 text-brand-primary" />
                 <h3 className="text-lg font-bold text-brand-dark">Academics</h3>
              </div>
              <ul className="space-y-4">
                {['10th & 12th Marksheets', 'Degree Proofs', 'Admission Offer Letter', 'Course Fee Structure', 'Entrance Exam Scores (GRE, GMAT)'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* List 3 */}
            <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100 relative">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
                 <BadgePercent className="w-6 h-6 text-brand-primary" />
                 <h3 className="text-lg font-bold text-brand-dark">Co-Applicant proof</h3>
              </div>
              <ul className="space-y-4">
                {['Bank statements (6-12 months)', 'Salary slips (Last 6 months)', 'ITR (Last 2 years)', 'Form 16 or Business Proof', 'Proof of regular income'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* List 4 */}
            <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100 relative">
              <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100">
                 <FileText className="w-6 h-6 text-brand-primary" />
                 <h3 className="text-lg font-bold text-brand-dark">Additional Items</h3>
              </div>
              <ul className="space-y-4">
                {['Complete Co-applicant details', 'Collateral documents (if any)', 'Relevant Insurance policies', 'Property title papers', 'Guarantor signatures'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            
          </div>
        </div>
      </section>

      {/* Match Loans Bottom CTA exactly */}
      <div className="mb-16 md:mb-24 mt-16 md:mt-24 flex flex-col items-center px-4 md:px-8">
        <div className="bg-gradient-to-br from-brand-primary to-brand-dark text-white p-8 md:p-12 rounded-[2.5rem] md:rounded-[3.5rem] text-center w-full max-w-4xl shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4 md:mb-6 relative z-10 text-white">Need Help With Your <span className="text-brand-primary">Study Abroad</span> Documents?</h2>
          <p className="text-base sm:text-lg md:text-xl text-blue-100 mb-8 md:mb-10 relative z-10 font-medium max-w-2xl mx-auto">
            Our expert consultants are ready to help you navigate finding exact proofs and <span className="text-brand-primary">student loan financing</span> options for your specific academic journey.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 relative z-10">
            <Link to="/contact" className="bg-white text-brand-primary px-8 sm:px-10 py-4 rounded-xl font-bold uppercase tracking-wider text-sm shadow-xl hover:-translate-y-1 transition-all active:scale-95 inline-block text-center">
              Talk to an Expert
            </Link>
            <button onClick={() => alert('Brochure download will be available soon! Please contact us for more details.')} className="bg-transparent border-2 border-white/60 hover:border-white text-white px-8 sm:px-10 py-4 rounded-xl font-bold uppercase tracking-wider text-sm backdrop-blur-sm transition-all hover:bg-white/10 text-center">
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Eligibility;
