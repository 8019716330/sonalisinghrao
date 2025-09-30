"use client";
import Image from "next/image";
import Link from "next/link";
import { Dancing_Script, Playfair_Display } from "next/font/google";
import { motion } from "framer-motion";

// Fonts
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["700"] });
const dancing = Dancing_Script({ subsets: ["latin"], weight: ["700"] });

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      duration: 0.8,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const imageVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const floatVariants = {
  float: {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

const pulseVariants = {
  pulse: {
    scale: [1, 1.05, 1],
    opacity: [0.7, 1, 0.7],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  },
};

export default function ArtsAbout() {
  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/917259685931?text=Hello%20Sonali%20Singh%20Rao`,
      "_blank"
    );
  };

  return (
    <motion.section
      className="min-h-screen bg-[#fff] relative overflow-hidden"
      id="About"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      {/* Page Title */}
      <motion.div
        className="relative z-10 pt-8 pb-4 text-center"
        variants={itemVariants}
      >
        <h1
          className={`${playfair.className} text-4xl md:text-5xl font-bold text-[#788365]`}
        >
          ABOUT ME
        </h1>
        <motion.div
          className="w-20 h-1 bg-gradient-to-r from-[#A9B492] to-[#788365] mx-auto mt-2 rounded-full"
          initial={{ width: 0 }}
          whileInView={{ width: 80 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
      </motion.div>

      <div className="flex flex-col md:flex-row">
        {/* Left Section - Image with Overlay */}
        <motion.div
          className="relative md:w-1/2 w-full h-[80vh] sm:h-[80vh] md:h-screen"
          variants={imageVariants}
        >
          <Image
            src="/images/about.jpeg"
            alt="Resin Art Creation Process"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 flex flex-col justify-center px-6 pb-12 md:pb-20">
            <motion.div
              className="bg-[#F7EFE2]/80 backdrop-blur-md border border-[#A9B492]/40 text-[#000] p-6 mt-5 max-w-md rounded-xl shadow-2xl"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="text-sm leading-relaxed font-serif">
                Welcome to a world where creativity meets elegance. Each resin
                piece is meticulously handcrafted with passion, telling a unique
                story through vibrant colors and organic forms. We capture the
                fluid dance of light and the essence of nature, suspending it in
                a glass-like finish. From swirling galaxies to serene seascapes,
                these are wearable fragments of art for you to cherish.
              </p>
            </motion.div>
            <motion.h2
              className={`${dancing.className} text-4xl md:text-5xl font-bold text-[#FFFFFF] mt-6`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Greetings, Beautiful Soul...
            </motion.h2>
          </div>

          {/* Floating decorative elements */}
          <motion.div
            className="absolute top-6 left-6 text-white/80"
            variants={floatVariants}
            animate="float"
          >
            <svg
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path d="M12 2L2 7L12 12L22 7L12 2Z" strokeWidth="1.5" />
            </svg>
          </motion.div>
        </motion.div>

        {/* Right Section - Content */}
        <motion.div
          className="md:w-1/2 w-full flex flex-col justify-center items-center p-8 md:p-12 relative bg-[#fff]"
          variants={containerVariants}
        >
          <div className="flex flex-col items-center max-w-md">
            {/* Profile Image */}
            <motion.div className="relative group" variants={itemVariants}>
              <motion.div
                className="absolute -inset-2 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-100"
                variants={pulseVariants}
                animate="pulse"
              />
              <motion.div
                className="relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Image
                  src="/img18.jpg"
                  alt="Sonali Singh Rao - Resin Artist"
                  width={280}
                  height={280}
                  className="rounded-full object-cover border-4 border-[#FFFFFF] shadow-2xl"
                />
              </motion.div>
            </motion.div>

            {/* Title and Name */}
            <motion.div variants={itemVariants}>
              <h2
                className={`${playfair.className} text-4xl font-bold text-[#788365] mt-8 mb-2 text-center`}
              >
                Meet the Artist
              </h2>
              <div
                className={`${dancing.className} text-2xl text-[#A9B492] mb-6 text-center`}
              >
                Sonali Singh Rao
              </div>
            </motion.div>

            {/* WhatsApp Button */}
            <motion.button
              onClick={handleWhatsAppClick}
              className="bg-[#788365] text-white font-semibold p-3 w-[140px] rounded-full cursor-pointer shadow-lg hover:bg-[#A9B492] transition-all duration-300 transform hover:scale-105 mb-6 flex items-center justify-center gap-2"
              variants={itemVariants}
              whileHover={{
                scale: 1.1,
                boxShadow: "0 10px 25px rgba(120, 131, 101, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.285A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Message
            </motion.button>

            {/* Description */}
            <motion.div
              className="bg-gradient-to-br from-[#F7EFE2] to-[#FFFFFF] border border-[#A9B492] text-[#000] p-6 rounded-2xl shadow-lg"
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              }}
            >
              <p className="text-sm leading-relaxed">
                With over 8 years of experience in resin artistry, I specialize
                in creating breathtaking pieces that blend modern techniques
                with timeless elegance. Each creation is a labor of love,
                infused with positive energy and attention to detail that makes
                every piece truly one-of-a-kind.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-2 gap-4 mt-8 w-full"
              variants={containerVariants}
            >
              <motion.div
                className="text-center p-4 bg-[#FFFFFF] rounded-lg shadow-sm border border-[#F7EFE2] hover:shadow-md transition-shadow"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-[#788365] text-2xl font-bold">45K+</div>
                <div className="text-sm text-[#A9B492] mt-1">Happy Clients</div>
              </motion.div>
              <motion.div
                className="text-center p-4 bg-[#FFFFFF] rounded-lg shadow-sm border border-[#F7EFE2] hover:shadow-md transition-shadow"
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className="text-[#A9B492] text-2xl font-bold">8+</div>
                <div className="text-sm text-[#788365] mt-1">
                  Years Experience
                </div>
              </motion.div>
            </motion.div>

            {/* CTA Button */}
            <motion.div variants={itemVariants}>
              <Link
                href="/gallery"
                className="mt-8 px-8 py-3 bg-[#788365] text-white font-semibold  shadow-sm hover:shadow-md flex items-center justify-center gap-2"
              >
                <span>Explore My Collection</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}