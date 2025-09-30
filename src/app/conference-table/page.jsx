"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ConferenceTablePage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    Promise.all([
      fetch("/api/products").then((res) => res.json()).catch(() => []),
      // fetch("/images_data.json").then((res) => res.json()).catch(() => []),
    ])
      .then(([dbData]) => {
        const allData = [...dbData];
        const conferenceTables = allData.filter(
          (item) => item.category === "Conference Table"
        );
        setItems(conferenceTables);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mt-[100px] min-h-screen bg-gradient-to-br from-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Conference Tables
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-400 to-pink-400 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 text-lg">
            {items.length} {items.length === 1 ? 'conference table' : 'conference tables'} available
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-gradient-to-r from-sky-400 to-pink-400"></div>
          </div>
        ) : (
          <>
            {/* Products Grid - Responsive layout */}
            {/* Small: 1 image, Medium: 2 images, Large: 3 images */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((item) => (
                <div
                  key={item._id || item.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden"
                >
                  <div className="relative h-80 w-full overflow-hidden">
                    <Image
                      src={item.image || item.src_relative}
                      alt={item.title || item.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-semibold">
                      Conference Table
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                      {item.title || item.alt}
                    </h3>
                    {item.description && (
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-4">
                        {item.description}
                      </p>
                    )}
                    
                    <a 
                      href={`https://wa.me/7259685931?text=Hi, I'm interested in this Conference Table: ${item.title || item.alt}`}
                      className="w-full bg-gradient-to-r from-sky-400 to-pink-400 text-white font-semibold py-3 px-4 rounded-full text-center block hover:from-sky-500 hover:to-pink-500 transform hover:scale-105 transition-all duration-300"
                    >
                      Inquire Now
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {items.length === 0 && !loading && (
              <div className="text-center py-20">
                <div className="text-gray-400 mb-4">
                  <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17 21v-2a4 4 0 00-4-4H5" />
                  </svg>
                </div>
                <p className="text-gray-500 text-xl mb-4">No conference tables found</p>
                <Link 
                  href="/all-products"
                  className="px-6 py-3 bg-gradient-to-r from-sky-400 to-pink-400 text-white rounded-full hover:shadow-lg transition-all"
                >
                  View All Products
                </Link>
              </div>
            )}
          </>
        )}

        {/* Stats Summary */}
        {items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-sky-500">{items.length}</div>
              <div className="text-gray-600">Conference Tables</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-pink-500">Professional</div>
              <div className="text-gray-600">Quality</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-gray-600">Custom</div>
              <div className="text-gray-600">Sizes Available</div>
            </div>
          </div>
        )}

        {/* Back to All Products */}
        <div className="text-center mt-12">
          <Link
            href="/all-products"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sky-400 to-pink-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            View All Categories
          </Link>
        </div>
      </div>
    </div>
  );
}