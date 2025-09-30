// app/contact/page.jsx
"use client";

import React, { useState } from "react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [focusedField, setFocusedField] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", phone: "", description: "" });
        // Success animation
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        const errorData = await response.json();
        setSubmitStatus(
          `error: ${errorData.message || "Something went wrong"}`
        );
      }
    } catch (error) {
      setSubmitStatus("error: Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen mt-[100px] bg-gradient-to-br from-sky-50 via-white to-pink-50">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-sky-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-2000"></div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        @keyframes successGlow {
          0%,
          100% {
            box-shadow: 0 0 20px rgba(34, 197, 94, 0.3);
          }
          50% {
            box-shadow: 0 0 30px rgba(34, 197, 94, 0.6);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-slideInUp {
          animation: slideInUp 0.6s ease-out forwards;
        }

        .animate-pulse-slow {
          animation: pulse 2s ease-in-out infinite;
        }

        .animate-success-glow {
          animation: successGlow 2s ease-in-out infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .gradient-text {
          background: linear-gradient(135deg, #0ea5e9, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .floating-label {
          position: absolute;
          top: 50%;
          left: 16px;
          transform: translateY(-50%);
          color: #6b7280;
          transition: all 0.3s ease;
          pointer-events: none;
          background: white;
          padding: 0 4px;
        }

        .input-field:focus + .floating-label,
        .input-field:not(:placeholder-shown) + .floating-label {
          top: 0;
          font-size: 0.75rem;
          color: #0ea5e9;
          font-weight: 500;
        }
      `}</style>

      {/* Header Section */}
      <div className="relative bg-white/80 backdrop-blur-sm py-16">
        <div className="container mx-auto px-4 text-center animate-slideInUp">
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We'd love to hear from you. Reach out with any questions or
            inquiries about our custom resin art pieces.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Contact Form Section */}
          <div className="lg:w-1/2">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20 animate-slideInUp">
              <h2 className="text-2xl font-bold gradient-text mb-2">
                Send us a Message
              </h2>
              <p className="text-gray-600 mb-6">
                Let's create something beautiful together
              </p>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 animate-success-glow">
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    Thank you for your message! We'll get back to you soon.
                  </div>
                </div>
              )}

              {submitStatus && submitStatus.startsWith("error") && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 animate-shake">
                  <div className="flex items-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {submitStatus.replace("error: ", "")}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="form-group relative">
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all duration-300 input-field"
                    placeholder=" "
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                  />
                  <label htmlFor="name" className="floating-label">
                    Your Full Name
                  </label>
                </div>

                <div className="form-group relative">
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all duration-300 input-field"
                    placeholder=" "
                    onFocus={() => setFocusedField("phone")}
                    onBlur={() => setFocusedField(null)}
                  />
                  <label htmlFor="phone" className="floating-label">
                    Phone Number
                  </label>
                </div>

                <div className="form-group relative">
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition-all duration-300 input-field"
                    placeholder=" "
                    onFocus={() => setFocusedField("description")}
                    onBlur={() => setFocusedField(null)}
                  />
                  <label htmlFor="description" className="floating-label">
                    Your Message
                  </label>
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 bg-gradient-to-r from-sky-500 to-pink-500 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group"
                  >
                    <span className="relative z-10">
                      {isSubmitting ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Sending Message...</span>
                        </div>
                      ) : (
                        "Send Message"
                      )}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-sky-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Information */}
            <div className="mt-8 bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20 animate-slideInUp animation-delay-200">
              <h2 className="text-2xl font-bold gradient-text mb-6">
                Contact Information
              </h2>

              <div className="space-y-6">
                <div className="flex items-start group hover:transform hover:scale-[1.02] transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-sky-100 to-pink-100 rounded-xl flex items-center justify-center group-hover:from-sky-200 group-hover:to-pink-200 transition-colors">
                    <svg
                      className="w-6 h-6 text-gray-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      ></path>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      ></path>
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">
                      Address
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Sonali Singh Rao 559, krishnappa Reddy layout, <br/> 
                  Koramangala 8th Block, <br/> 
                  Koramangala, Bengaluru, Karnataka 560095
                    </p>
                  </div>
                </div>

                <div className="flex items-start group hover:transform hover:scale-[1.02] transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-sky-100 to-pink-100 rounded-xl flex items-center justify-center group-hover:from-sky-200 group-hover:to-pink-200 transition-colors">
                    <svg
                      className="w-6 h-6 text-gray-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      ></path>
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">Phone</h3>
                    <p className="text-sm text-gray-600 mt-1">+91 7259685931</p>
                  </div>
                </div>

                <div className="flex items-start group hover:transform hover:scale-[1.02] transition-all duration-300">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-sky-100 to-pink-100 rounded-xl flex items-center justify-center group-hover:from-sky-200 group-hover:to-pink-200 transition-colors">
                    <svg
                      className="w-6 h-6 text-gray-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.5"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      ></path>
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">Email</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      thecreativelust@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="lg:w-1/2">
            <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20 animate-slideInUp animation-delay-400">
              <h2 className="text-2xl font-bold gradient-text mb-6">
                Find Our Studio
              </h2>

              <div className="rounded-xl overflow-hidden shadow-lg transform hover:scale-[1.01] transition-all duration-300">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.424479269996!2d77.61668197484086!3d12.944667687368236!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae156fbce24f9f%3A0x986a6b42e9c32790!2sSONALI%20SINGH%20RAO%20resin%20artist%2Fepoxy%20furniture%2Fresin%20art%20workshop!5e0!3m2!1sen!2sin!4v1759076491790!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                ></iframe>
              </div>

              <div className="mt-6 p-4 bg-gradient-to-r from-sky-50 to-pink-50 rounded-xl">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Studio Hours
                </h3>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li className="flex justify-between py-2 border-b border-gray-200">
                    <span className="font-medium">Monday - Friday</span>
                    <span className="text-gray-700">9:00 AM - 6:00 PM</span>
                  </li>
                  <li className="flex justify-between py-2 border-b border-gray-200">
                    <span className="font-medium">Saturday</span>
                    <span className="text-gray-700">10:00 AM - 4:00 PM</span>
                  </li>
                  <li className="flex justify-between py-2">
                    <span className="font-medium">Sunday</span>
                    <span className="text-red-500">Closed</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-8 bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20 animate-slideInUp animation-delay-600">
              <h2 className="text-2xl font-bold gradient-text mb-6">
                Follow Our Journey
              </h2>

              <div className="flex space-x-4 justify-center">
                {[
                 
                  {
                    name: "Instagram",
                    icon:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
                    link: "https://www.instagram.com/sonalisinghrao/",
                  },
                  
                ].map((social, index) => (
                  <a
                    key={social.name}
                    href={social.link}
                    className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-sky-100 to-pink-100 text-gray-700 hover:from-sky-200 hover:to-pink-200 transform hover:scale-110 transition-all duration-300 shadow-sm hover:shadow-md"
                    style={{ animationDelay: `${index * 100 + 800}ms` }}
                  >
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d={social.icon} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
