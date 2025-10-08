"use client";
import React from "react";
import Image from "next/image";

export default function MoonlightPark() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-950 via-indigo-900 to-black text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-md shadow-lg">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-3xl font-extrabold text-blue-300 italic animate-pulse">🌙 Moonlight Park</h1>
          <ul className="flex gap-8 text-lg">
            <li><a href="#home" className="hover:text-blue-300">Home</a></li>
            <li><a href="#about" className="hover:text-blue-300">About</a></li>
            <li><a href="#contact" className="hover:text-blue-300">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="relative h-[80vh] flex flex-col items-center justify-center text-center">
        <Image
          src="/moon1.jpg"
          alt="Moonlight Park"
          fill
          className="object-cover brightness-50 z-[-1]"
        />
        <h2 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-indigo-400 mb-4 animate-bounce">
          Welcome to Moonlight Park
        </h2>
        <p className="text-xl italic text-gray-200 mb-4">Where dreams bloom under the glow of the moon.</p>
        <h3 className="text-2xl font-semibold text-sky-400">Created by Samra Manak</h3>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-indigo-950 to-blue-900 text-center">
        <h2 className="text-4xl font-bold text-sky-300 mb-6">About Moonlight Park</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed mb-10">
          Moonlight Park is a peaceful paradise where silver light dances on gentle waves of grass.
          Every corner whispers calmness, and every breeze carries a sparkle of serenity.
          Samra Manak designed this park as a symbol of peace, imagination, and endless beauty beneath the moonlit sky.
        </p>

        <div className="flex justify-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/moon2.jpg"
              alt="Moonlight Park View"
              width={500}
              height={350}
              className="rounded-3xl hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-t from-black via-indigo-950 to-blue-900 text-center">
        <h2 className="text-4xl font-bold text-blue-300 mb-8">Contact Us</h2>
        <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
          Visit Moonlight Park and step into the calmness of silver nights.  
          Reach out to <span className="text-sky-400 font-semibold">Samra Manak</span> to learn more.
        </p>

        <div className="flex justify-center">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/moon3.jpg"
              alt="Moonlight Night View"
              width={500}
              height={350}
              className="rounded-3xl hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        <div className="mt-10 text-lg">
          <p className="text-sky-300">📞 </p>
          <p className="text-gray-400 italic">Moonlight dreams await you here.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-center py-5 text-gray-400">
        <p>© 2025 Moonlight Park | Designed by <span className="text-blue-300">Samra Manak</span></p>
      </footer>
    </main>
  );
}
