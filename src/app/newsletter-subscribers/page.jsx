// app/newsletter-subscribers/page.js
import Link from "next/link";
import JoinModel from "../models/Join";
import dbConnect from "../utils/db";

export default async function NewsletterSubscribers() {
  await dbConnect();

  // Sort by latest
  const subscribers = await JoinModel.find({}).sort({ createdAt: -1 });

  return (
    <div className="min-h-screen bg-gradient-to-br mt-[130px] from-white to-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className={`text-4xl md:text-5xl font-bold text-gray-800 mb-4`}>
            Intrested in Workshop
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-400 to-pink-400 mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 text-lg">
            {subscribers.length}{" "}
            {subscribers.length === 1 ? "subscriber" : "subscribers"}
          </p>
        </div>

        {/* Subscribers List */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {subscribers.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <div className="text-gray-400 mb-4">
                <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <p className="text-gray-500 text-lg">No subscribers yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {subscribers.map((sub, index) => (
                <div
                  key={sub._id}
                  className={`px-6 py-4 flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0 ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-gradient-to-r hover:from-sky-50 hover:to-pink-50 transition-colors duration-200`}
                >
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {sub.name || "Unnamed Subscriber"}
                    </h3>
                    <p className="text-gray-600 flex items-center gap-2">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {sub.email}
                    </p>
                    <p className="text-gray-600 flex items-center gap-2">
                      {sub.phone}
                    </p>
                  </div>
                  <div className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
                    {new Date(sub.createdAt).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Back to Home Button */}
        <div className="text-center mt-8">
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
        {subscribers.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-sky-500">{subscribers.length}</div>
              <div className="text-sm text-gray-600">Total Subscribers</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-pink-500">
                {new Set(subscribers.map(sub => new Date(sub.createdAt).toDateString())).size}
              </div>
              <div className="text-sm text-gray-600">Active Days</div>
            </div>
            <div className="bg-white rounded-lg p-4 text-center shadow-sm border border-gray-100">
              <div className="text-2xl font-bold text-gray-500">
                {subscribers.filter(sub => sub.name && sub.name.trim() !== '').length}
              </div>
              <div className="text-sm text-gray-600">Named Subscribers</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}