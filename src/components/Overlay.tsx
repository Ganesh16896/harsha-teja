"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="pointer-events-none absolute inset-0 z-10 w-full h-[500vh]">
      {/* Intro - Left */}
      <Scene progress={scrollYProgress}
        range={[0, 0.1, 0.2]}
        position="left"
      >
        <h2 className="text-4xl font-light tracking-tighter md:text-8xl">
          Harsha Teja <br /> <span className="font-bold">Belide</span>
        </h2>
        <p className="mt-4 text-lg font-mono tracking-widest text-white/40 uppercase">
          Data Analyst | Data Scientist
        </p>
      </Scene>

      {/* Education - Right */}
      <Scene progress={scrollYProgress} range={[0.2, 0.28, 0.35]} position="left">
        <p className="text-sm font-mono text-white/40 uppercase tracking-[0.3em] mb-4">Education</p>
        <h3 className="text-3xl md:text-5xl font-light leading-tight mb-4">
          Master of Science in <span className="font-semibold italic">Data Science</span>
        </h3>
        <p className="text-white/60 text-lg">University of Massachusetts Dartmouth</p>
        <p className="text-white/40 font-mono text-sm mt-2">2023 — 2024</p>
      </Scene>

      {/* Experience 1: Capgemini - Left */}
      <Scene progress={scrollYProgress} range={[0.4, 0.48, 0.55]} position="left">
        <p className="text-sm font-mono text-white/40 uppercase tracking-[0.3em] mb-4">Experience</p>
        <h3 className="text-3xl md:text-4xl font-light leading-tight mb-6">
          Data Analyst at <span className="font-semibold">Capgemini</span>
        </h3>
        <ul className="space-y-3 text-white/60 text-base md:text-lg max-w-lg">
          <li className="flex gap-3">
            <span className="text-white font-bold">500K+</span> records processed daily via SQL optimization.
          </li>
          <li className="">
            Automated Python/Excel dashboards boosting efficiency by <span className="text-white font-bold">60%</span>.
          </li>
          <li className="">
            Reduced processing errors by <span className="text-white font-bold">45%</span> through statistical analysis.
          </li>
          <li className="flex gap-3 text-sm font-mono text-white/40">
            / Cincinnati, OH (2024-2026)
          </li>
        </ul>
      </Scene>

      {/* Experience 2: Infosys - Right */}
      <Scene progress={scrollYProgress} range={[0.6, 0.68, 0.75]} position="left">
        <p className="text-sm font-mono text-white/40 uppercase tracking-[0.3em] mb-4 text-left w-full">Legacy</p>
        <h3 className="text-3xl md:text-4xl font-light leading-tight mb-6 text-left w-full">
          Data Analyst at <span className="font-semibold">Infosys</span>
        </h3>
        <ul className="space-y-3 text-white/60 text-base md:text-lg max-w-lg ml-auto text-left">
          <li className=" ">
            Developed algorithms to analyze customer trends across <span className="text-white font-bold">15K+</span> accounts.
          </li>
          <li className="">
            Drove <span className="text-white font-bold">40%</span> improvement in metrics via monitoring.
          </li>
          <li className="">
            Boosted operational efficiency by <span className="text-white font-bold">35%</span> through trend analysis.
          </li>
          <li className=" text-sm font-mono text-white/40">
            / Hyderabad, India (2022-2023)
          </li>
        </ul>
      </Scene>

      {/* Skills - Left */}
      <Scene progress={scrollYProgress} range={[0.8, 0.88, 0.95]} position="left">
        <p className="text-sm font-mono text-white/40 uppercase tracking-[0.3em] mb-4">Stack</p>
        <h3 className="text-3xl md:text-5xl font-light leading-tight mb-6">
          Expertise in <br />
          <span className="font-semibold">SQL, Python, Azure</span>
        </h3>
        <div className="flex flex-wrap gap-3 max-w-md">
          {["PostgreSQL", "JavaScript", "C#", "Spark", "NoSQL", "REST APIs", "Power BI"].map(skill => (
            <span key={skill} className="px-3 py-1 border border-white/10 rounded-full text-xs font-mono text-white/60">
              {skill}
            </span>
          ))}
        </div>
      </Scene>
    </div>
  );
}

interface SceneProps {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number, number];
  position: 'left' | 'right' | 'center';
  isInitial?: boolean;
}

function Scene({ children, progress, range, position, isInitial }: SceneProps) {
  const opacity = useTransform(
    progress,
    range,
    isInitial ? [1, 1, 0] : [0, 1, 0]
  );

  const y = useTransform(
    progress,
    [range[0], range[2]],
    [30, -30]
  );

  const alignmentClasses = {
    left: "justify-start text-left ml-0 mr-auto md:p-24",
    right: "justify-end text-right mr-0 ml-auto md:p-24",
    center: "justify-center text-center p-8"
  };

  return (
    <motion.div
      style={{ opacity, y }}
      className={`sticky top-0 flex h-screen w-full items-center ${alignmentClasses[position]} p-8`}
    >
      <div className="max-w-3xl">
        {children}
      </div>
    </motion.div>
  );
}
