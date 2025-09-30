"use client";
import { motion } from "framer-motion";
import { Playfair_Display, Montserrat, Cormorant_Garamond } from "next/font/google";

// Fonts
const playfair = Playfair_Display({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700"],
  variable: '--font-playfair'
});

const montserrat = Montserrat({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600"],
  variable: '--font-montserrat'
});

const cormorant = Cormorant_Garamond({ 
  subsets: ["latin"], 
  weight: ["300", "400", "500", "600"],
  variable: '--font-cormorant'
});

export default function AboutPage() {
  return (
    <main className={`${montserrat.variable} ${playfair.variable} ${cormorant.variable} bg-gradient-to-br from-sky-50 via-white to-pink-50 text-gray-800 pt-[150px]`}>
      
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-playfair text-4xl md:text-5xl font-medium mb-6 text-gray-900 tracking-wide"
        >
          About Sonali Singh Rao
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="w-24 h-1 bg-gradient-to-r from-sky-400 to-pink-400 mx-auto mb-6 rounded-full"
        ></motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light"
        >
          Welcome to a world where creativity meets elegance. Each resin piece is meticulously handcrafted with passion, 
          telling a unique story through vibrant colors and organic forms.
        </motion.p>
      </section>

      {/* Artist Story */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 md:order-1"
        >
          <h2 className="font-cormorant text-2xl md:text-3xl font-medium mb-6 text-gray-900 tracking-wide">
            The Artist Behind the Art
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4 font-light">
            With over <span className="text-sky-600 font-normal">8 years of dedicated experience</span> in resin artistry, 
            Sonali Singh Rao has pioneered a unique approach that blends modern techniques with timeless elegance. 
            Her journey began as a passionate exploration of colors and forms, evolving into a profound love affair with resin as a medium.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4 font-light">
            Each creation is a <span className="text-pink-600 font-normal">labor of love</span>, infused with positive energy and meticulous 
            attention to detail that makes every piece truly one-of-a-kind. Sonali believes that resin has the magical ability to 
            capture fleeting moments of beauty and preserve them forever.
          </p>
          <p className="text-gray-600 leading-relaxed font-light">
            "I don't just create art; I capture emotions, memories, and the very essence of nature's beauty suspended in time."
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="order-1 md:order-2 flex justify-center"
        >
          <div className="relative w-full h-80 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-100 to-pink-100 rounded-2xl shadow-lg"></div>
            <div className="absolute right-0 bottom-0 w-5/6 h-5/6 border-2 border-white rounded-2xl flex items-center justify-center bg-gradient-to-br from-sky-50 to-pink-50 shadow-xl">
              <div className="text-center p-8">
                <div className="w-30 h-30 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  {/* <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg> */}
                  <img src="/images/img18.jpg" className="rounded-full"/>
                </div>
                <p className="font-cormorant text-sky-700 italic text-lg">"Capturing the fluid dance of light<br />and essence of nature in every piece"</p>
                <p className="text-sm text-gray-500 mt-2">- Sonali Singh Rao</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Artistic Philosophy */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-cormorant text-2xl md:text-3xl font-medium mb-12 text-center text-gray-900 tracking-wide"
          >
            Artistic Philosophy
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                title: "Emotion in Motion", 
                desc: "Every piece captures the fluid dance of light and the essence of nature, suspended in a glass-like finish that tells a unique story.",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-sky-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                  </svg>
                )
              },
              { 
                title: "Wearable Art", 
                desc: "From swirling galaxies to serene seascapes, these are wearable fragments of art for you to cherish and carry with you always.",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9m0 9c-5 0-9-4-9-9s4-9 9-9" />
                  </svg>
                )
              },
              { 
                title: "Timeless Legacy", 
                desc: "Blending modern techniques with eternal beauty, each piece is designed to be cherished for generations to come.",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.2 }}
                className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 text-center group hover:transform hover:scale-105"
              >
                <div className="flex justify-center mb-6">
                  <div className="p-3 bg-white rounded-full shadow-md group-hover:shadow-lg transition-shadow">
                    {item.icon}
                  </div>
                </div>
                <h3 className="font-playfair text-xl font-medium mb-4 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed font-light">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Expertise */}
      <section className="bg-gradient-to-r from-sky-500 to-pink-500 py-16 text-white">
        <div className="max-w-6xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-cormorant text-2xl md:text-3xl font-medium mb-12 text-center tracking-wide"
          >
            8 Years of Artistic Excellence
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { number: "1000+", label: "Art Pieces Created" },
              { number: "8+", label: "Years Experience" },
              { number: "45K+", label: "Happy Customers" },
              { number: "500+", label: "Custom Designs" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                <div className="text-3xl font-bold font-playfair mb-2">{stat.number}</div>
                <div className="text-white/90 text-sm font-light">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Process */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-cormorant text-2xl md:text-3xl font-medium mb-12 text-center text-gray-900 tracking-wide"
        >
          The Creative Journey
        </motion.h2>
        
        <div className="grid md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-gradient-to-br from-sky-50 to-pink-50 p-8 rounded-2xl shadow-lg"
          >
            <h3 className="font-playfair text-xl font-medium mb-6 text-sky-800 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
              Masterful Techniques
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-sky-200 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-sky-700" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-light">Dirty pour techniques creating mesmerizing organic patterns</span>
              </li>
              <li className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-sky-200 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-sky-700" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-light">Geode art replicating nature's crystalline beauty</span>
              </li>
              <li className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-sky-200 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-sky-700" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-light">River tables blending wood and resin in perfect harmony</span>
              </li>
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="bg-gradient-to-br from-pink-50 to-amber-50 p-8 rounded-2xl shadow-lg"
          >
            <h3 className="font-playfair text-xl font-medium mb-6 text-pink-800 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Creative Inspiration
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-pink-200 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <div className="h-2 w-2 rounded-full bg-pink-600"></div>
                </div>
                <span className="font-light">Nature's colors: ocean blues, forest greens, sunset hues</span>
              </li>
              <li className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-pink-200 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <div className="h-2 w-2 rounded-full bg-pink-600"></div>
                </div>
                <span className="font-light">Cosmic patterns: galaxies, nebulas, and celestial bodies</span>
              </li>
              <li className="flex items-start">
                <div className="h-6 w-6 rounded-full bg-pink-200 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                  <div className="h-2 w-2 rounded-full bg-pink-600"></div>
                </div>
                <span className="font-light">Emotional landscapes: joy, tranquility, passion, wonder</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-gradient-to-r from-sky-500 to-pink-500 rounded-3xl p-12 text-white shadow-2xl"
        >
          <h2 className="font-cormorant text-2xl md:text-3xl font-medium mb-6 tracking-wide">
            Own a Piece of Captured Beauty
          </h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-lg mb-8 max-w-2xl mx-auto font-light text-white/90"
          >
            Each resin creation is a unique fragment of art, waiting to tell its story in your space. 
            Let's create something beautiful together.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <a
              href="/gallery"
              className="bg-white text-sky-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl"
            >
              Explore Gallery
            </a>
            <a
              href="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-sky-600 transition-all duration-300 font-semibold"
            >
              Commission Art
            </a>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}