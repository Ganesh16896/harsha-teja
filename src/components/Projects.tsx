"use client";

import { motion } from "framer-motion";

const PROJECTS = [
  {
    title: "Data Analytics Platform",
    category: "SQL Server / Python / Azure",
    image: "https://images.unsplash.com/photo-1551288049-bbbda5366a7a?q=80&w=2070&auto=format&fit=crop",
    description: "Processed 2M+ transaction records using statistical analysis for business insights. Automated reporting tools, reducing manual time by 70%.",
    link: "#",
  },
  {
    title: "BI Reporting System",
    category: "SQL / Azure SQL / Excel",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    description: "Designed SQL schemas for 500K+ product records, improving latency by 65%. Developed text mining tools for customer feedback analysis.",
    link: "#",
  },
  {
    title: "Predictive Analytics Solution",
    category: "Python / Statistical Modeling",
    image: "https://images.unsplash.com/photo-1504868584819-f8e90ece2cd1?q=80&w=2070&auto=format&fit=crop",
    description: "Applied statistical methods to 1M+ records to predict customer behavior. Developed mathematical models with 80% forecast accuracy.",
    link: "#",
  },
];

export default function Projects() {
  return (
    <section className="relative min-h-screen bg-[#121212] py-24 px-8 md:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-5xl font-bold tracking-tighter mb-4">Selected Works</h2>
            <p className="text-white/50 text-xl max-w-md italic">
              A curated collection of digital experiments and professional productions.
            </p>
          </div>
          <div className="text-right">
            <span className="text-sm font-mono text-white/30 uppercase tracking-widest">/ Scroll to explore</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all hover:border-white/20"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <p className="text-sm font-mono text-white/40 uppercase tracking-widest mb-2">
                  {project.category}
                </p>
                <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                <p className="text-white/60 text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-medium group-hover:text-white transition-colors text-white/60">
                  View Case Study
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    <path
                      d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
                      fill="currentColor"
                      fillRule="evenodd"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                </div>
              </div>
              {/* Subtle Glow Effect */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-white/5 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
