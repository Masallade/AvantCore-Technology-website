import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="relative bg-[#06142E] text-white pt-32 pb-8">
      {/* CTA Card */}
      <div className="absolute left-1/2 -top-24 transform -translate-x-1/2 w-full max-w-5xl z-10">
        <div className="bg-[#257CFF] rounded-tl-[3rem] rounded-br-[3rem] rounded-tr-2xl rounded-bl-2xl shadow-2xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Would you like to start a project with us?</h2>
            <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto md:mx-0">
              Are you ready to embark on an exciting journey of digital transformation? Let's join forces and turn your vision into a reality with our expertise and passion for delivering exceptional results.
            </p>
          </div>
          <a href="tel:+447429682461" className="inline-block bg-white text-[#257CFF] font-bold px-8 py-4 rounded-xl shadow-lg text-lg hover:bg-blue-100 transition whitespace-nowrap">
            +44 7429 682461
          </a>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="container mx-auto px-4 mt-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Our Mission */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Our Mission</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              We strive to empower businesses with cutting-edge tools and strategies, driving them towards unparalleled success in the digital landscape. Through relentless innovation and a commitment to excellence, we aim to shape the future of technology.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="bg-[#257CFF] hover:bg-blue-700 text-white rounded p-2 transition"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="bg-[#257CFF] hover:bg-blue-700 text-white rounded p-2 transition"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="bg-[#257CFF] hover:bg-blue-700 text-white rounded p-2 transition"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="bg-[#257CFF] hover:bg-blue-700 text-white rounded p-2 transition"><Globe className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Services</h3>
            <ul className="space-y-2 text-white/90">
              <li>✔ Data Management And Analytics</li>
              <li>✔ Custom Software Development</li>
              <li>✔ Application Integration Training</li>
              <li>✔ Cloud Solutions</li>
              <li>✔ GIS Integration And Solutions Solutions</li>
              <li>✔ Training And Support</li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-white/90">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/news">News & Events</Link></li>
              <li><Link to="/privacy-policy">Privacy And Policy</Link></li>
              <li><Link to="/company-profile">Company Profile</Link></li>
              <li><Link to="/tools">Tool & Technology</Link></li>
              <li><Link to="/team">Our Team</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Contact</h3>
            <div className="flex items-start space-x-3 mb-3">
              <MapPin className="w-5 h-5 text-[#257CFF] mt-1" />
              <div className="text-sm text-white/90">
                93-CCA,1st Floor, Commercial Sector DD,<br />DHA Phase 4, Lahore.
              </div>
            </div>
            <div className="flex items-start space-x-3 mb-3">
              <MapPin className="w-5 h-5 text-[#257CFF] mt-1" />
              <div className="text-sm text-white/90">
                Orega 4 Longwalk, Stockley Park,<br />Uxbridge UB11 1FE, London.
              </div>
            </div>
            <div className="flex items-start space-x-3 mb-3">
              <Phone className="w-5 h-5 text-[#257CFF] mt-1" />
              <div className="text-sm text-white/90">+44 7429 688461</div>
            </div>
            <div className="flex items-start space-x-3 mb-3">
              <Phone className="w-5 h-5 text-[#257CFF] mt-1" />
              <div className="text-sm text-white/90">+92 3214444146</div>
            </div>
            <div className="flex items-start space-x-3">
              <Mail className="w-5 h-5 text-[#257CFF] mt-1" />
              <div className="text-sm text-white/90">info@avantcoretech.com</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#1A2236] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            Copyright © 2024 AVANTCORE
          </div>
          <div className="flex space-x-6">
            <a href="/terms-of-service" className="text-gray-400 hover:text-[#257CFF] text-sm transition-colors duration-200">Terms Of Service</a>
            <a href="/privacy-policy" className="text-gray-400 hover:text-[#257CFF] text-sm transition-colors duration-200">Privacy Policy</a>
            <a href="/legal" className="text-gray-400 hover:text-[#257CFF] text-sm transition-colors duration-200">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
