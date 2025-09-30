"use client";
import React, { useState } from "react";
import { Dancing_Script } from "next/font/google";

const dancing = Dancing_Script({ subsets: ["latin"], weight: ["700"] });

const Logos = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/join-newsletters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", phone: "" });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full mb-5 bg-[#F7EFE2] border border-[#A9B492]/30 p-6 flex flex-col md:flex-row items-center justify-between gap-6 rounded-xl shadow-sm relative mt-8">
      {/* Left Section */}
      <div className="text-center md:text-left">
        <h2 className={`${dancing.className} text-2xl md:text-3xl text-[#788365]`}>
          Join Our Workshop
        </h2>
      </div>

      {/* Middle Text */}
      <div>
        <p className="text-lg md:text-xl text-[#333] font-medium italic tracking-wide leading-relaxed">
          Learn, practice & grow <br /> with our creative sessions
        </p>
      </div>

      {/* Right Section (Form) */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col md:flex-row items-center gap-2 w-full md:w-auto"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full md:w-40 px-3 py-2 border border-[#A9B492]/50 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#A9B492] font-medium bg-white"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full md:w-56 px-3 py-2 border border-[#A9B492]/50 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#788365] font-medium bg-white"
        />
        <input
          type="number"
          name="phone"
          placeholder="Mobile"
          value={formData.phone}
          onChange={handleChange}
          required
          className="w-full md:w-56 px-3 py-2 border border-[#A9B492]/50 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#788365] font-medium bg-white"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-5 py-2 bg-[#788365] text-white hover:bg-[#A9B492] transition font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Registering..." : "JOIN NOW"}
        </button>
      </form>

      {/* Status Messages */}
      {submitStatus === "success" && (
        <div className="absolute bottom-2 right-2 bg-green-100 text-green-800 px-3 py-1 rounded text-sm shadow">
          You are registered! 🎉
        </div>
      )}
      {submitStatus === "error" && (
        <div className="absolute bottom-2 right-2 bg-red-100 text-red-800 px-3 py-1 rounded text-sm shadow">
          Something went wrong. Please try again.
        </div>
      )}
    </div>
  );
};

export default Logos;
