"use client";
import React from "react";

const HomePage = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 px-6">
      {/* Hero Section */}
      <section className="text-center max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
          Welcome to Our Business
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          We provide modern solutions to help your business grow faster, smarter
          and more efficiently.
        </p>
        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          Get Started
        </button>
      </section>

      {/* Services Section */}
      <section className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 max-w-5xl w-full">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Consulting</h3>
          <p className="mt-2 text-gray-600">
            Professional advice to guide your business in the right direction.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Development</h3>
          <p className="mt-2 text-gray-600">
            Custom web and app development tailored to your needs.
          </p>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <h3 className="text-xl font-semibold text-gray-800">Marketing</h3>
          <p className="mt-2 text-gray-600">
            Strategies that help your brand reach the right audience.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 text-sm">
        © {new Date().getFullYear()} Our Business. All rights reserved.
      </footer>
    </main>
  );
};

export default HomePage;