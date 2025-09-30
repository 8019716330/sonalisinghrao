"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function AllProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header Skeleton */}
          <div className="text-center mb-12">
            <div className="h-10 bg-gray-200 rounded-lg w-64 mx-auto mb-4 animate-pulse"></div>
            <div className="h-4 bg-gray-200 rounded w-48 mx-auto animate-pulse"></div>
          </div>
          
          {/* Products Grid Skeleton */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-lg p-6 animate-pulse">
                <div className="bg-gray-200 h-80 w-full mb-4 rounded-xl"></div>
                <div className="bg-gray-200 h-6 w-3/4 mb-2 rounded"></div>
                <div className="bg-gray-200 h-4 w-1/2 mb-2 rounded"></div>
                <div className="bg-gray-200 h-5 w-1/4 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-[140px] bg-gradient-to-br from-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">All Products</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-400 to-pink-400 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 text-lg">
            {products.length} {products.length === 1 ? 'product' : 'products'} available
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-gray-400 mb-4">
              <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <p className="text-gray-500 text-xl">No products available yet.</p>
            <Link 
              href="/"
              className="inline-block mt-6 px-6 py-3 bg-gradient-to-r from-sky-400 to-pink-400 text-white rounded-full hover:shadow-lg transition-all"
            >
              Return to Home
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={product.image || "/placeholder.jpg"}
                    alt={product.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Price Badge */}
                  {/* <div className="absolute top-4 right-4 bg-gradient-to-r from-sky-400 to-pink-400 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                    ₹{product.price}
                  </div> */}
                </div>
                
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">
                    {product.title}
                  </h2>
                  <p className="text-gray-500 text-sm mb-3 capitalize">{product.category}</p>
                  
                  {product.description && (
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-2 mb-4">
                      {product.description}
                    </p>
                  )}
                  
                  <Link 
                    href={`https://wa.me/7259685931?text=Hi, I'm interested in ${product.title} (₹${product.price})`}
                    className="w-full bg-gradient-to-r from-sky-400 to-pink-400 text-white font-semibold py-3 px-4 rounded-full text-center block hover:from-sky-500 hover:to-pink-500 transform hover:scale-105 transition-all duration-300"
                  >
                    Inquire Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Back to Home */}
        <div className="text-center mt-12">
          <Link
            href="/"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sky-400 to-pink-400 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </div>

        {/* Stats Summary */}
        {products.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
              <div className="text-3xl font-bold text-sky-500">{products.length}</div>
              <div className="text-gray-600">Total Products</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
              <div className="text-3xl font-bold text-pink-500">
                {new Set(products.map(p => p.category)).size}
              </div>
              <div className="text-gray-600">Categories</div>
            </div>
            {/* <div className="bg-white rounded-2xl p-6 text-center shadow-lg">
              <div className="text-3xl font-bold text-gray-600">
                ₹{Math.min(...products.map(p => p.price))} - ₹{Math.max(...products.map(p => p.price))}
              </div>
              <div className="text-gray-600">Price Range</div>
            </div> */}
          </div>
        )}
      </div>
    </div>
  );
}