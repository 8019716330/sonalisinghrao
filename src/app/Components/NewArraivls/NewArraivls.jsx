"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const whatsappNumber = 7259685931;
  const productsPerPage = 6;

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Pagination logic
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = products.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(products.length / productsPerPage);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F7EFE2] py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-bold text-[#788365] mb-4">
              New Products
            </h1>
            <div className="w-20 h-1 bg-[#A9B492] mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-2xl shadow-lg animate-pulse"
              >
                <div className="bg-[#F7EFE2] h-64 w-full mb-4 rounded-xl"></div>
                <div className="bg-[#F7EFE2] h-6 w-3/4 mb-2 rounded"></div>
                <div className="bg-[#F7EFE2] h-4 w-1/2 mb-2 rounded"></div>
                <div className="bg-[#F7EFE2] h-5 w-1/4 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className="z-10 min-h-screen bg-[#F7EFE2] py-12 px-4 sm:px-6 lg:px-8"
      id="Prods"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#000] mb-4">
            Products
          </h1>
          <div className="w-20 h-1 bg-[#A9B492] mx-auto rounded-full mb-4"></div>
          <p className="text-[#333] text-lg">
            Discover our latest resin art creations
          </p>
        </motion.div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentProducts.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="bg-white overflow-hidden group"
            >
              <div className="relative w-full h-64 sm:h-80 md:h-96 overflow-hidden">
                <Image
                  src={product.image || "/placeholder.jpg"}
                  alt={product.category || "product image"}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-semibold text-[#000] line-clamp-1">
                    {product.title}
                  </h2>
                </div>

                <p className="text-sm text-[#000] mb-3 capitalize">
                  {product.category}
                </p>

                <p className="text-[#000] text-sm leading-relaxed line-clamp-2 mb-4">
                  {product.description}
                </p>

                <Link
                  href={`https://wa.me/${whatsappNumber}?text=Hi, I am interested in ${product.title}`}
                  className="w-full bg-[#788365] text-white font-semibold py-3 px-6 text-center block hover:bg-[#A9B492] transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Inquire on WhatsApp
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center mt-12 space-x-2"
          >
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  currentPage === i + 1
                    ? "bg-[#788365] text-white shadow-lg"
                    : "bg-white text-[#788365] border border-[#A9B492] hover:bg-[#F7EFE2]"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </motion.div>
        )}

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          viewport={{ once: true }}
          className="flex justify-center mt-12"
        >
          <Link
            href="/all-products"
            className="px-8 py-3 bg-[#788365] text-white font-semibold shadow-lg hover:bg-[#A9B492] transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
          >
            <span>View All Products</span>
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

        {/* Stats Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12"
        >
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-[#F7EFE2]">
            <div className="text-3xl font-bold text-[#000]">
              {products.length}
            </div>
            <div className="text-[#000]">Total Products</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-[#F7EFE2]">
            <div className="text-3xl font-bold text-[#000]">
              {new Set(products.map((p) => p.category)).size}
            </div>
            <div className="text-[#000]">Categories</div>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-[#F7EFE2]">
            <div className="text-3xl font-bold text-[#000]">
              {currentPage}
            </div>
            <div className="text-[#000]">Current Page</div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default NewArrivals;
