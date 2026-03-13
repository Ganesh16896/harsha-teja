import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col bg-[#121212]">
      {/* Scrollytelling Section */}
      <section className="relative">
        <ScrollyCanvas />
        <Overlay />
      </section>

      {/* Projects Section */}
      <Projects />

      {/* Footer */}
      <footer className="py-24 px-8 md:px-24 border-t border-white/5 bg-[#121212]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div className="flex flex-col gap-4">
            <h4 className="text-white/30 font-mono text-xs uppercase tracking-[0.3em]">Contact</h4>
            <div className="flex flex-col gap-1 text-lg font-light">
              <p>belideharshateja@gmail.com</p>
              <p>+1 508 441 4722</p>
              <p className="text-white/40">New Bedford, MA, 02740</p>
            </div>
          </div>
          <p className="text-white/20 font-mono text-[10px] uppercase tracking-[0.4em] md:text-right">
            © 2026 Harsha Teja Belide. <br className="hidden md:block" /> Built with Next.js & Framer Motion.
          </p>
        </div>
      </footer>
    </main>
  );
}
