"use client"

import Image from "next/image"

function Header() {
  return (
    <section
      id="home"
      className="w-full min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-16 bg-white"
    >
      {/* PROFILE IMAGE */}
      <div className="hero-ease w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden mb-5 ring-4 ring-pink-200">
        <Image
          src="/image2.jpeg"
          alt="profile"
          width={128}
          height={128}
          className="object-cover w-full h-full"
        />
      </div>

      {/* SMALL TEXT */}
      <p className="hero-ease text-gray-500 mb-2 text-base sm:text-lg">
        Hi! I&apos;m Emmanuel 👋
      </p>

      {/* LOCATION TAG */}
      <span className="hero-ease inline-block bg-pink-100 text-gray-900 text-xs sm:text-sm font-medium tracking-wide px-4 py-1.5 rounded-full mb-4">
        📍 Based in Nigeria
      </span>

      {/* BIG HEADING (pops up) */}
      <h1 className="hero-pop hero-delay-1 text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 leading-tight max-w-2xl">
        Web developer crafting clean, modern websites.
      </h1>

      {/* DESCRIPTION */}
      <p className="hero-ease hero-delay-2 text-gray-600 text-sm sm:text-base max-w-xl mt-5 leading-relaxed">
       I turn ideas into clean, responsive websites with HTML, CSS and JavaScript,
        while growing my skills in React and full-stack development.
      </p>

      {/* BUTTONS */}
      <div className="hero-ease hero-delay-2 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mt-8 w-full sm:w-auto max-w-xs sm:max-w-none">
        <a
          href="#contact"
          className="px-7 py-3 bg-black text-white rounded-full text-sm font-medium hover:opacity-80 transition"
        >
          Contact me →
        </a>
        <a
          href="#work"
          className="px-7 py-3 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-100 transition"
        >
          View my work ↓
        </a>
      </div>
    </section>
  )
}

export default Header