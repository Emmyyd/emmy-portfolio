"use client"
import { Globe, Utensils, ImageIcon } from "lucide-react"
import SectionHeading from "./SectionHeading"

const projects = [
 {
   icon: Globe,
   title: "DCakes E-Commerce",
   description: "A full-stack cake shop built with the MERN stack. Features product listings, a shopping cart, and an admin panel for managing products.",
   link: "https://dcakes-ecommerce.vercel.app/",
 },
 {
   icon: Globe,
   title: "Emmy Globes",
   description: "A React countries explorer app with live timezone clocks, search & filter by region, dark mode, and data for 250+ countries.",
   link: "https://emmy-globe.vercel.app/",
 },
 {
   icon: Utensils,
   title: "Emmy's Recipe",
   description: "A full-stack food ordering app built with the MERN stack. Features a menu, shopping cart, secure checkout, order tracking, and an admin panel for managing food items and orders.",
   link: "https://emmys-recipe.vercel.app/",
 },
 { icon: ImageIcon, title: "Project 4", description: "Working on it...", link: null },
]

export default function Work() {
 return (
   <section
     id="work"
     className="w-full px-[12%] py-20 scroll-mt-24"
   >
          <SectionHeading label="My portfolio" title="My latest work" />
     <p className="text-gray-600 -mt-6 mb-12 text-center max-w-2xl mx-auto leading-relaxed">
       Welcome to my web development portfolio! Explore a collection of projects showcasing my front-end and full-stack work.
     </p>

     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
       {projects.map((project, i) => (
         <div
           key={i}
           className="flex flex-col border border-gray-200 rounded-2xl p-6 bg-white hover:shadow-xl hover:-translate-y-1 transition duration-300"
         >
           <div className="w-11 h-11 flex items-center justify-center bg-pink-500 text-white rounded-lg mb-5">
             <project.icon className="w-5 h-5" />
           </div>

           <h3 className="text-xl font-semibold text-gray-900 mb-2">
             {project.title}
           </h3>

           <p className="text-sm text-gray-500 leading-relaxed mb-6">
             {project.description}
           </p>

           {project.link ? (
             <a
               href={project.link}
               target="_blank"
               rel="noopener noreferrer"
               className="mt-auto inline-flex items-center justify-center gap-2 self-start px-5 py-2.5 rounded-full bg-pink-500 text-white text-sm font-medium shadow-md shadow-pink-500/20 hover:bg-pink-600 hover:shadow-lg hover:-translate-y-0.5 transition duration-300"
             >
               View project <span aria-hidden="true">→</span>
             </a>
           ) : (
             <span className="mt-auto inline-flex items-center justify-center self-start px-5 py-2.5 rounded-full border border-gray-300 text-gray-400 text-sm font-medium">
               Coming soon
             </span>
           )}
         </div>
       ))}
     </div>
   </section>
 )
}