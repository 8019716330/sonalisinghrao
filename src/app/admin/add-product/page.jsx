"use client";

import { useState } from "react";

export default function AddProductPage() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    } else {
      setImage(null);
      setPreview(null);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreview(null);
    document.getElementById("imageInput").value = "";
  };

  const normalizeText = (str) => {
    return str.replace(/\s+/g, " ").trim(); // collapse multiple spaces → single, remove start/end
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("title", normalizeText(title));
      formData.append("category", normalizeText(category));
      if (image) formData.append("image", image);

      const res = await fetch("/api/products", { method: "POST", body: formData });
      const data = await res.json();

      if (res.ok) {
        setSuccess("Product added successfully!");
        setTitle("");
        setCategory("");
        handleRemoveImage();
        setTimeout(() => setSuccess(""), 3000);
      } else {
        setError(data.message || "Failed to add product");
      }
    } catch (error) {
      setError("Something went wrong: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const clearForm = () => {
    setTitle("");
    setCategory("");
    handleRemoveImage();
    setError("");
    setSuccess("");
  };

  return (
    <div className="mt-[155px] min-h-screen bg-[#F7EFE2] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#788365] mb-4">
            Add New Product
          </h1>
          <div className="w-20 h-1 bg-[#A9B492] mx-auto rounded-full mb-4"></div>
          <p className="text-[#555] text-lg">Add a new product to your collection</p>
        </div>

        <div className="bg-[#FFFFFF] rounded-2xl shadow-md p-8 border border-[#A9B492]/30">
          {/* Messages */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 shadow-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 shadow-sm">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Product Title */}
            <div>
              <label className="block text-sm font-semibold text-[#788365] mb-2">
                Product Title
              </label>
              <input
                type="text"
                placeholder="Enter product title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 border border-[#A9B492]/50 rounded-xl focus:ring-2 focus:ring-[#788365] focus:border-[#788365] bg-white text-[#333]"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm font-semibold text-[#788365] mb-2">
                Category
              </label>
              <input
                type="text"
                placeholder="Enter category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
                className="w-full px-4 py-3 border border-[#A9B492]/50 rounded-xl focus:ring-2 focus:ring-[#788365] focus:border-[#788365] bg-white text-[#333]"
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-[#788365] mb-2">
                Product Image
              </label>
              <div className="border-2 border-dashed border-[#A9B492]/50 rounded-xl p-6 text-center hover:border-[#788365] transition-colors duration-300">
                <input
                  type="file"
                  accept="image/*"
                  id="imageInput"
                  onChange={handleImageChange}
                  className="hidden"
                />
                <label htmlFor="imageInput" className="cursor-pointer">
                  <svg
                    className="w-12 h-12 text-[#A9B492] mx-auto mb-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2
                         l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6
                         20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0
                         00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-[#333] mb-1">Click to upload an image</p>
                  <p className="text-[#788365] text-sm">PNG, JPG, JPEG up to 10MB</p>
                </label>
              </div>
            </div>

            {/* Preview */}
            {preview && (
              <div className="bg-[#F7EFE2] rounded-2xl p-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm font-semibold text-[#788365]">
                    Image Preview
                  </span>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="text-red-500 hover:text-red-700 transition-colors text-sm"
                  >
                    Remove
                  </button>
                </div>
                <img
                  src={preview}
                  alt="preview"
                  className="w-full h-64 object-contain rounded-lg shadow-sm"
                />
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 px-6 bg-[#788365] text-white font-semibold rounded-full shadow-md hover:bg-[#A9B492] transition-all duration-300 disabled:opacity-50 flex items-center justify-center"
              >
                {loading ? "Adding Product..." : "Add Product"}
              </button>

              <button
                type="button"
                onClick={clearForm}
                className="px-6 py-3 bg-white text-[#333] border border-[#A9B492]/50 font-semibold rounded-full shadow-sm hover:bg-[#F7EFE2] transition"
              >
                Clear
              </button>
            </div>
          </form>

          {/* Info */}
          <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-[#A9B492]/30">
            <div className="text-center p-4 bg-[#F7EFE2] rounded-xl">
              <div className="text-lg font-bold text-[#788365]">Required</div>
              <div className="text-sm text-[#333]">Title & Category</div>
            </div>
            <div className="text-center p-4 bg-[#F7EFE2] rounded-xl">
              <div className="text-lg font-bold text-[#A9B492]">Optional</div>
              <div className="text-sm text-[#333]">Image Upload</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
