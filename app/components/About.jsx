"use client"

import Image from "next/image"
import SectionHeading from "./SectionHeading"

function About() {
  return (
    <section
      id="about"
            className="w-full px-[12%] py-20 scroll-mt-24"
    >
      {/* TITLE */}
            {/* TITLE */}
      <SectionHeading label="Introduction" title="About me" />

      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* IMAGE */}
        <div className="w-64 h-64 relative rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/image3.jpeg"
            alt="about"
            fill
            className="object-cover"
          />
        </div>

        {/* CONTENT */}
        <div className="flex-1">
          <p className="text-gray-600 leading-relaxed mb-8">
            I am a frontend developer passionate about building clean and modern websites. I enjoy creating user-friendly interfaces and bringing ideas to life using code.
          </p>

          {/* CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-2xl p-6 text-center bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <h3 className="text-lg font-semibold mb-2">Languages</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                HTML, CSS, JavaScript, React, Next.js
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-6 text-center bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <h3 className="text-lg font-semibold mb-2">Education</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Self-taught, always learning
              </p>
            </div>

            <div className="border border-gray-200 rounded-2xl p-6 text-center bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <h3 className="text-lg font-semibold mb-2">Projects</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Built full-stack apps like DCakes and Emmy&apos;s Recipe
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About