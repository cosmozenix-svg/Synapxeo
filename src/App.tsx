import { motion } from "motion/react";
import { Facebook, Youtube, Twitch, Twitter, Play, Gamepad2 } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-200 font-sans selection:bg-emerald-500/30">
      {/* Header Section */}
      <header className="relative w-full">
        {/* Cover Image */}
        <div className="w-full h-64 md:h-96 lg:h-[450px] overflow-hidden relative">
           <div className="absolute inset-0 bg-neutral-950/30 z-10"></div>
           <img 
             src="https://cdn.phototourl.com/free/2026-05-30-d8899c46-ef15-4d2e-8ceb-d32ceff703b4.png"
             alt="SYNAPXEO Cover"
             className="w-full h-full object-cover"
           />
           {/* Navbar embedded in cover */}
           <nav className="absolute top-0 left-0 w-full p-6 z-20 flex justify-between items-center">
             <motion.div 
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-2xl md:text-3xl font-heading font-extrabold tracking-widest text-white shadow-black drop-shadow-md"
             >
               SYNAP<span className="text-emerald-500">X</span>EO
             </motion.div>
             <div className="flex gap-4">
               <a href="#video-hub" className="text-white hover:text-emerald-400 transition-colors uppercase tracking-widest text-xs md:text-sm font-medium">Videos</a>
               <a href="#connect" className="text-white hover:text-emerald-400 transition-colors uppercase tracking-widest text-xs md:text-sm font-medium">Connect</a>
             </div>
           </nav>
        </div>

        {/* Profile Picture */}
        <div className="max-w-6xl mx-auto px-6 relative z-30">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute -top-16 md:-top-24 w-32 md:w-48 h-32 md:h-48 rounded-full border-4 border-neutral-950 overflow-hidden shadow-2xl"
          >
            <img 
              src="https://cdn.phototourl.com/free/2026-05-30-007071fc-e7e1-4821-8d46-8ee499eca73c.jpg" 
              alt="SYNAPXEO Profile"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-24 md:pt-36 pb-24 space-y-32">
        {/* About / Bio Section */}
        <section className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-8"
          >
             <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-white tracking-tight">
               SYNAPXEO
             </h1>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: 0.15, duration: 0.7, ease: "easeOut" }}
            className="space-y-4 text-lg md:text-2xl text-neutral-300 leading-relaxed font-light mt-6"
          >
            <p>Welcome to SYNAPXEO! 🎮 | Crafting adventures, one block at a time. 🟦 | Dive into my world of Minecraft, where imagination meets reality. ✨ | Subscribe for epic builds, survival challenges, and all things Minecraft. ⚔️ | Let's build something amazing together!</p>
          </motion.div>
        </section>

        {/* Video Gallery Section */}
        <section id="video-hub">
          <motion.div
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true, margin: "-50px" }}
             transition={{ duration: 0.7, ease: "easeOut" }}
             className="flex items-center gap-4 mb-12"
          >
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
              <Gamepad2 className="w-6 h-6 text-emerald-500" />
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-wide uppercase">Latest Adventures</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item, i) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                className="group relative aspect-video bg-neutral-900 rounded-2xl overflow-hidden border border-neutral-800 hover:border-emerald-500/50 transition-all duration-300 cursor-pointer shadow-lg"
              >
                <div className="absolute inset-0 bg-neutral-950/80 group-hover:bg-neutral-950/60 transition-colors duration-300 z-10" />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-emerald-500 transition-all duration-300 shadow-xl">
                    <Play className="w-6 h-6 ml-1" fill="currentColor" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 p-6 z-20 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="h-1 w-12 bg-emerald-500 mb-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>
                  <h3 className="font-heading font-semibold text-lg md:text-xl text-white truncate drop-shadow-md">Adventure #{item}</h3>
                  <p className="text-sm text-neutral-400 mt-1 flex items-center gap-2">
                    <Youtube className="w-4 h-4 text-neutral-500" /> Coming Soon
                  </p>
                </div>
                {/* Decorative placeholder grid */}
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Connect / Contact Section */}
      <footer id="connect" className="border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-6xl mx-auto px-6 py-24 flex flex-col items-center">
          <motion.div
             initial={{ opacity: 0, scale: 0.9, y: 30 }}
             whileInView={{ opacity: 1, scale: 1, y: 0 }}
             viewport={{ once: true, margin: "-50px" }}
             transition={{ duration: 0.7, ease: "easeOut" }}
             className="text-center mb-16"
          >
             <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">Join The Community</h2>
             <p className="text-lg text-neutral-400 max-w-lg mx-auto font-light">Connect with SYNAPXEO across platforms and never miss an update from the world of Minecraft.</p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-6 md:gap-8">
            <motion.a 
              href="#" 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
              className="flex items-center gap-4 px-8 py-5 rounded-2xl bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all duration-300 group ring-1 ring-[#1877F2]/20 hover:ring-[#1877F2] hover:shadow-lg hover:shadow-[#1877F2]/20"
              title="Facebook Gaming Page"
            >
              <Facebook className="w-8 h-8 group-hover:scale-110 transition-transform" />
              <span className="font-heading font-semibold tracking-wide hidden sm:block">Facebook Gaming</span>
            </motion.a>
            <motion.a 
               href="#" 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
               className="flex items-center justify-center p-5 rounded-2xl bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all duration-300 group ring-1 ring-neutral-800 hover:ring-neutral-700"
            >
              <Youtube className="w-8 h-8 group-hover:scale-110 transition-transform" />
            </motion.a>
            <motion.a 
               href="#" 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3, duration: 0.5, ease: "easeOut" }}
               className="flex items-center justify-center p-5 rounded-2xl bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all duration-300 group ring-1 ring-neutral-800 hover:ring-neutral-700"
            >
              <Twitch className="w-8 h-8 group-hover:scale-110 transition-transform" />
            </motion.a>
            <motion.a 
               href="#" 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4, duration: 0.5, ease: "easeOut" }}
               className="flex items-center justify-center p-5 rounded-2xl bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white transition-all duration-300 group ring-1 ring-neutral-800 hover:ring-neutral-700"
            >
              <Twitter className="w-8 h-8 group-hover:scale-110 transition-transform" fill="currentColor" />
            </motion.a>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-24 text-center text-neutral-600 text-sm font-light"
          >
            <p>&copy; {new Date().getFullYear()} SYNAPXEO. All rights reserved.</p>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}
