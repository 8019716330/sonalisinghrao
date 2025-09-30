"use client";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function AllWorksPage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(false);

  const categories = [
    "All",
    "Side Table",
    "Center Table",
    "Dining Table",
    "Conference Table",
    "Wall Art",
    "Clocks",
    "Sculptures",
  ];

  useEffect(() => {
    setLoading(true);
    fetch("/api/products")
      .then((res) => res.json())
      .then((dbData) => {
        setProducts(dbData);
        setFilteredProducts(dbData);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleFilter = (category) => {
    setActiveCategory(category);
    setLoading(true);

    setTimeout(() => {
      if (category === "All") {
        setFilteredProducts(products);
      } else {
        setFilteredProducts(products.filter((item) => item.category === category));
      }
      setLoading(false);
    }, 300);
  };

  return (
    <div className="mt-[155px] min-h-screen bg-gradient-to-br from-[#F7EFE2] to-[#FFFFFF] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#788365] mb-4">
            All Products
          </h1>
          <div className="w-20 h-1 bg-[#A9B492] mx-auto rounded-full mb-4"></div>
          <p className="text-[#788365] text-lg">
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1 ? "product" : "products"} available
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleFilter(cat)}
              className={`px-5 py-3 font-medium transition-all duration-300 transform hover:scale-105
                ${
                  activeCategory === cat
                    ? "bg-[#788365] text-white shadow-md"
                    : "bg-white text-[#788365] border border-[#A9B492] hover:bg-[#F7EFE2]"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Loading Indicator */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-[#A9B492]"></div>
          </div>
        ) : (
          <>
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {filteredProducts.map((item) => (
                <div
                  key={item._id || item.id}
                  className="bg-white shadow-md hover:shadow-xl transition-all duration-300 group overflow-hidden border border-[#F7EFE2]"
                >
                  <div className="relative h-80 w-full overflow-hidden">
                    <Image
                      src={item.image || item.src_relative}
                      alt={item.title || item.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#788365]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 bg-[#F7EFE2] text-[#788365] px-3 py-1 rounded-full text-xs font-semibold shadow">
                      {item.category}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-[#788365] mb-2 line-clamp-2">
                      {item.title || item.alt}
                    </h3>
                    {item.description && (
                      <p className="text-[#A9B492] text-sm leading-relaxed line-clamp-2 mb-4">
                        {item.description}
                      </p>
                    )}

                    <a
                      href={`https://wa.me/7259685931?text=Hi, I'm interested in ${
                        item.title || item.alt
                      }`}
                      className="w-full bg-[#788365] text-white font-semibold py-3 px-4 text-center block hover:bg-[#A9B492] transform hover:scale-105 transition-all duration-300"
                    >
                      Inquire Now
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && !loading && (
              <div className="text-center py-20">
                <div className="text-[#A9B492] mb-4">
                  <svg
                    className="w-24 h-24 mx-auto"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                    />
                  </svg>
                </div>
                <p className="text-[#788365] text-xl mb-4">
                  No products found in this category
                </p>
                <button
                  onClick={() => handleFilter("All")}
                  className="px-6 py-3 bg-[#788365] text-white rounded-full hover:bg-[#A9B492] transition-all"
                >
                  View All Products
                </button>
              </div>
            )}
          </>
        )}

        {/* Category Stats */}
        {filteredProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-[#F7EFE2] rounded-2xl p-6 text-center shadow">
              <div className="text-2xl font-bold text-[#788365]">
                {filteredProducts.length}
              </div>
              <div className="text-[#A9B492]">
                Products in {activeCategory}
              </div>
            </div>
            <div className="bg-[#F7EFE2] rounded-2xl p-6 text-center shadow">
              <div className="text-2xl font-bold text-[#A9B492]">
                {activeCategory}
              </div>
              <div className="text-[#788365]">Current Category</div>
            </div>
            <div className="bg-[#F7EFE2] rounded-2xl p-6 text-center shadow">
              <div className="text-2xl font-bold text-[#788365]">
                {products.length}
              </div>
              <div className="text-[#A9B492]">Total Products</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
