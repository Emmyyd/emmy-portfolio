"use client"
import { Globe, LayoutGrid, Settings, ImageIcon } from "lucide-react"
import SectionHeading from "./SectionHeading"

const services = [
  {
    icon: Globe,
    title: "Web design",
    description: "Building fast, responsive websites that look great on every screen, from phones to desktops.",
  },
  {
    icon: LayoutGrid,
    title: "Mobile app",
    description: "Creating mobile-friendly apps and experiences that feel smooth and easy to use.",
  },
  {
    icon: Settings,
    title: "UI/UX design",
    description: "Designing clean, simple interfaces that give users a seamless experience.",
  },
  {
    icon: ImageIcon,
    title: "Graphics design",
    description: "Creative design solutions that enhance visual communication.",
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="w-full px-[12%] py-20 scroll-mt-24"
    >
      {/* TITLE - CENTERED */}
            {/* TITLE - CENTERED */}
      <SectionHeading label="What I offer" title="My Services" bigLabel />

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, i) => (
          <div
            key={i}
            className="border border-gray-200 rounded-2xl p-6 bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300"
          >
            {/* ICON */}
            <div className="w-11 h-11 flex items-center justify-center bg-pink-500 text-white rounded-lg mb-5">
              <service.icon className="w-5 h-5" />
            </div>

            {/* TITLE */}
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              {service.title}
            </h3>

            {/* TEXT */}
            <p className="text-sm text-gray-500 leading-relaxed">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}