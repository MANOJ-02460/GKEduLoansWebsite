import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

const Footer = () => {
  const footerLinks = {
    quickLinks: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
      { name: 'Loan Services', path: '/loans' },
      { name: 'Eligibility Checker', path: '/eligibility' },
      { name: 'EMI Calculator', path: '/calculator' },
      { name: 'Application Process', path: '/process' }
    ],
  };

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 overflow-hidden relative">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-96 h-96 bg-brand-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-6 mb-12">

          {/* Brand Section (Wider - spans 4 cols on lg) */}
          <div className="lg:col-span-4 space-y-6 pr-0 lg:pr-4">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative transform group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/EduLoanLogo.jpeg"
                  alt="EduLoanLogo"
                  className="w-12 h-12 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col leading-tight pl-3">
                <span className="text-[20px] md:text-[22px] font-black text-brand-primary tracking-tighter uppercase leading-none mb-1">
                  GK <span className="text-white font-black">Education</span>
                </span>
                <span className="text-[9px] md:text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-0.5">
                  Financing Your Future
                </span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed relative z-10">
              Empowering students globally with accessible, lightning-fast, and transparent educational financing solutions. Your dream university is our commitment.
            </p>
            <div className="flex space-x-4 pt-2 relative z-10">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (spans 2 cols) */}
          <div className="lg:col-span-2 relative z-10">
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6">Explore</h3>
            <ul className="space-y-4">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-brand-primary text-sm font-medium transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-3 h-3 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-brand-primary" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info (spans 3 cols) */}
          <div className="lg:col-span-3 space-y-6 relative z-10">
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6">Get In Touch</h3>
            <ul className="space-y-5">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-brand-primary shrink-0 mt-1" />
                <span className="text-gray-400 text-sm leading-relaxed">
                  123 Financial District, <br />
                  Global Business Park,<br />
                  Hyderabad, Telangana 500081
                </span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-brand-primary shrink-0" />
                <a href="tel:+919573418035" className="text-gray-400 hover:text-white transition-colors text-sm font-medium tracking-wide">+91 95734 18035</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-brand-primary shrink-0" />
                <div className="flex flex-col gap-1">
                  <a href="mailto:info@gkoverseasgroup.com" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">info@gkoverseasgroup.com</a>
                  <a href="mailto:Sravanthi@gkoverseasgroup.com" className="text-gray-400 hover:text-white transition-colors text-sm font-medium">Sravanthi@gkoverseasgroup.com</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter (spans 3 cols) */}
          <div className="lg:col-span-3 relative z-10">
            <h3 className="text-xs font-black text-white uppercase tracking-widest mb-6">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-6 leading-relaxed">
              Subscribe to get the latest university news, scholarship updates, and exclusive loan offers.
            </p>
            <form className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-primary transition-all font-medium"
              />
              <button type="button" onClick={() => alert('Thank you for subscribing! You will receive our latest updates and offers.')} className="w-full bg-brand-primary text-white px-5 py-4 rounded-xl font-bold uppercase tracking-wider text-xs shadow-lg hover:bg-brand-primary/90 transition-all hover:-translate-y-1 active:scale-95">
                Subscribe Now
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <p className="text-gray-500 text-sm font-medium text-center md:text-left">
            &copy; {new Date().getFullYear()} GK Education Loans. All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-gray-500 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
