import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import bgfooter from "../assets/bg-footer.webp";
import logo from "../assets/logo.png";

const Footer = () => {
  return (
    <footer
      className="bg-black text-white p-24"
      style={{
        backgroundImage: `url(${bgfooter})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="text-2xl font-bold tracking-wider mb-6 ">
              <img src={logo} alt="" className="w-16 bg-white p-2"/>
            </div>

            <p className="text-gray-400 mb-6 leading-relaxed">
              We work closely with clients to gain an understanding of your
              desires both philosophical and practical.
            </p>
            <p className="text-gray-200 text-md">
              Copyright ©2025 Arki Architecture.
              <br />
              All Rights Reserved.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 tracking-wider">
              CONTACT
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-gray-400 mt-1" />
                <div className="text-gray-400">
                  <p>2334 Peterson Street</p>
                  <p>Kingston UK London</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-gray-400" />
                <span className="text-gray-400">+44 1123-2234-21</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-gray-400" />
                <a
                  href="mailto:info@arki.com"
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                >
                  info@veeh.com
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 tracking-wider">
              QUICK LINKS
            </h3>
            <div className="space-y-3">
              <Link
                to="/about"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                About Us
              </Link>
              <Link
                to="/services"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                Services
              </Link>
              <Link
                to="/portfolio"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                Portfolio
              </Link>
              <Link
                to="/blog"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                Blog
              </Link>
              <Link
                to="/contact"
                className="block text-gray-400 hover:text-white transition-colors duration-200"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-lg font-semibold mb-6 tracking-wider">
              FOLLOW US
            </h3>
            <div className="space-y-4">
              <a
                href="#"
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Facebook size={18} />
                <span>Facebook</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Twitter size={18} />
                <span>Twitter</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Instagram size={18} />
                <span>Instagram</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-3 text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Linkedin size={18} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
