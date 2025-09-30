"use client";
import Link from "next/link";
import {
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#F7EFE2] border-t border-[#A9B492]/30 pt-16 pb-8 px-6 text-[#333] overflow-hidden">
      {/* Background subtle effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_80%,rgba(169,180,146,0.1),transparent_60%)]"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-[#788365] mb-4">
              SONALI SINGH RAO
            </h2>
            <p className="text-[#333] mb-6 leading-relaxed text-sm">
              Creating breathtaking resin art that captures the fluid beauty of
              nature. Each piece is a unique masterpiece, handcrafted with
              passion and precision.
            </p>
            <motion.div
              className="flex items-center space-x-3 bg-white rounded-lg p-3 border border-[#A9B492]/40"
              whileHover={{ x: 3 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="w-10 h-10 bg-[#A9B492] rounded-full flex items-center justify-center">
                <FaMapMarkerAlt className="text-white text-sm" />
              </div>
              <div>
                <p className="text-xs text-[#788365] font-medium">Location</p>
                <p className="text-sm text-[#333] font-light">Bangalore, India</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-[#788365] mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "Gallery", href: "/gallery" },
                { name: "Products", href: "#Prods" },
                { name: "About", href: "/about" },
                { name: "Contact", href: "/contact" },
                { name: "FAQ", href: "/faq" },
              ].map((link) => (
                <motion.li
                  key={link.name}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 500 }}
                >
                  <Link
                    href={link.href}
                    className="text-[#333] hover:text-[#788365] transition-all duration-300 flex items-center font-light py-2 px-3 rounded-lg hover:bg-white"
                  >
                    <span className="w-2 h-2 bg-[#A9B492] rounded-full mr-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-125"></span>
                    <span className="font-medium">{link.name}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold text-[#788365] mb-6">
              Contact Info
            </h3>
            <div className="space-y-4">
              <motion.div className="flex items-center space-x-4 bg-white rounded-lg p-4 border border-[#A9B492]/40">
                <div className="w-12 h-12 bg-[#788365] rounded-full flex items-center justify-center">
                  <FaPhone className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-xs text-[#788365] font-medium">Phone</p>
                  <p className="text-[#333] font-light">+91 7259685931</p>
                </div>
              </motion.div>

              <motion.a
                href="mailto:thecreativelust@gmail.com"
                className="flex items-center space-x-4 bg-white rounded-lg p-4 border border-[#A9B492]/40"
              >
                <div className="w-12 h-12 bg-[#A9B492] rounded-full flex items-center justify-center">
                  <FaEnvelope className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-xs text-[#788365] font-medium">Email</p>
                  <p className="text-[#333] font-light">
                    thecreativelust@gmail.com
                  </p>
                </div>
              </motion.a>

              <motion.div className="flex items-start space-x-4 bg-white rounded-lg p-4 border border-[#A9B492]/40">
                <div className="w-12 h-12 bg-[#A9B492] rounded-full flex items-center justify-center mt-1">
                  <FaMapMarkerAlt className="text-white text-sm" />
                </div>
                <div>
                  <p className="text-xs text-[#788365] font-medium mb-1">
                    Address
                  </p>
                  <p className="text-[#333] text-sm leading-relaxed font-light">
                    Sonali Singh Rao 559, krishnappa Reddy layout,
                    <br />
                    Koramangala 8th Block,
                    <br />
                    Koramangala, Bengaluru, Karnataka 560095
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-[#788365] mb-6">
              Connect With Us
            </h3>

            <div className="flex space-x-3 mb-8">
              {[
                {
                  icon: FaInstagram,
                  href: "https://www.instagram.com/sonalisinghrao/",
                },
                {
                  icon: FaYoutube,
                  href: "https://www.youtube.com/@sonalisinghrao4834",
                },
                { icon: FaWhatsapp, href: "https://wa.me/7259685931" },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-[#788365] rounded-xl flex items-center justify-center text-white shadow-md"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon className="text-lg" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-[#A9B492]/40 pt-8"
        >
          <div className="text-center">
            <div className="text-[#333] text-sm font-light">
              © {currentYear} Sonali Singh Rao Resin Arts. All rights reserved.
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
