"use client";
import DeleteProductButton from "@/app/Components/DeleteProductButton.jsx/DeleteProductButton";
import { useEffect, useState } from "react";

export default function DeleteProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching products: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Remove deleted product from state
  const handleDeleted = (id) => {
    setProducts((prev) => prev.filter((p) => p._id !== id));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-gradient-to-r from-sky-400 to-pink-400 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Delete Products
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-400 to-pink-400 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 text-lg">Admin Panel - Manage Products</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-sky-500">{products.length}</div>
              <div className="text-gray-600">Total Products</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-pink-500">
                {new Set(products.map(p => p.category)).size}
              </div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-gray-600">
                {products.filter(p => !p.image).length}
              </div>
              <div className="text-gray-600">Without Images</div>
            </div>
          </div>

          {/* Products Table */}
          {products.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <p className="text-gray-500 text-xl mb-4">No products found</p>
              <p className="text-gray-400">Add some products to see them here</p>
            </div>
          ) : (
            <div className="overflow-x-auto bg-white rounded-2xl shadow-lg">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-sky-50 to-pink-50">
                    <th className="border border-gray-200 px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Product Title
                    </th>
                    <th className="border border-gray-200 px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Category
                    </th>
                    <th className="border border-gray-200 px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Image
                    </th>
                    <th className="border border-gray-200 px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="border border-gray-200 px-6 py-4 text-gray-800 font-medium">
                        {product.title}
                      </td>
                      <td className="border border-gray-200 px-6 py-4">
                        <span className="bg-gradient-to-r from-sky-100 to-pink-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                          {product.category}
                        </span>
                      </td>
                      <td className="border border-gray-200 px-6 py-4">
                        {product.image ? (
                          <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-200">
                            <img 
                              src={product.image} 
                              alt={product.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <span className="text-gray-400 text-sm">No image</span>
                        )}
                      </td>
                      <td className="border border-gray-200 px-6 py-4">
                        <DeleteProductButton
                          productId={product._id}
                          onDeleted={handleDeleted}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Warning Message */}
          {products.length > 0 && (
            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-yellow-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <span className="text-yellow-700 font-medium">Warning: Deleted products cannot be recovered</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}