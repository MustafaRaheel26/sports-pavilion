import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ChevronRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544691371-34132376b4aa?q=80&w=2071&auto=format&fit=crop"
          alt="Sports Arena"
          className="w-full h-full object-cover opacity-40"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" />
      </div>

      {/* Animated Particles/Streaks (Simplified) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -100, y: Math.random() * 100 + "%" }}
            animate={{ 
              opacity: [0, 0.5, 0], 
              x: "110%", 
              transition: { duration: Math.random() * 5 + 5, repeat: Infinity, delay: i * 2 } 
            }}
            className="absolute h-[1px] w-64 bg-gradient-to-r from-transparent via-neon to-transparent blur-sm"
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1 rounded-full glass text-neon text-xs font-bold tracking-widest uppercase mb-6 border-neon/20">
            Karachi's Premier Entertainment Hub
          </span>
          <h1 className="text-5xl md:text-8xl font-black mb-6 leading-none uppercase italic">
            Experience <span className="text-neon text-glow">Ultimate</span> <br /> <span className="text-cyber text-glow-cyber">Fun</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 font-medium">
            Discover the best in Bowling, VR, and Fitness at <span className="text-white border-b border-neon/30">Sports Pavilion</span>. 
            Your destination for family fun and elite training.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="bg-neon text-white hover:bg-neon/90 font-black text-lg px-10 py-8 rounded-full glow-neon group border-none">
              GET ALL-ACCESS PASS
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-cyber/30 text-cyber hover:bg-cyber/10 font-bold text-lg px-10 py-8 rounded-full glow-cyber">
              EXPLORE ACTIVITIES
            </Button>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 max-w-4xl mx-auto"
        >
          {[
            { label: "Activities", value: "10+", color: "text-neon" },
            { label: "Followers", value: "139k+", color: "text-cyber" },
            { label: "Daily Visitors", value: "500+", color: "text-neon" },
            { label: "Fun Guaranteed", value: "100%", color: "text-cyber" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className={`text-3xl md:text-4xl font-black ${stat.color} mb-1`}>{stat.value}</div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-bold">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-neon to-transparent" />
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
      </motion.div>
    </section>
  );
}
