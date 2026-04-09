import { motion } from 'motion/react';
import { ArrowUpRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';
import { projects } from '@/src/data/mockData';

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-40 pb-32 md:pt-56 md:pb-48 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-black uppercase tracking-tighter leading-[0.9] mb-8 italic break-words">
              Innovate. <span className="gradient-text">Showcase</span>.
            </h1>
            <p className="text-xl text-foreground/60 font-medium max-w-lg mb-12 leading-relaxed">
              The premium platform for student creators to build their legacy and connect with global opportunities.
            </p>
            <div className="flex flex-wrap gap-6">
              <button className="premium-button">Get Started</button>
              <button className="premium-button-outline">Explore Projects</button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="premium-card p-2 bg-gradient-to-br from-white/10 to-transparent">
              <div className="rounded-xl overflow-hidden border border-white/10 aspect-[4/3] relative">
                <img 
                  src="https://picsum.photos/seed/dashboard/1200/900" 
                  alt="Dashboard Preview" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
            </div>
            {/* Floating elements */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 glass p-6 rounded-2xl hidden md:block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-blue/20 flex items-center justify-center">
                  <Zap className="text-accent-blue w-6 h-6" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/40">Active Projects</p>
                  <p className="text-xl font-black uppercase tracking-tighter">1,284</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-32 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-20">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter italic mb-4">Featured</h2>
              <p className="text-foreground/40 font-medium uppercase tracking-[0.2em] text-xs">Handpicked student innovation</p>
            </div>
            <Link to="/explore" className="text-xs font-bold uppercase tracking-[0.2em] text-accent-blue hover:underline">View All</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.slice(0, 3).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="premium-card group"
              >
                <div className="aspect-[4/3] rounded-xl overflow-hidden mb-8 border border-white/5 relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center">
                      <ArrowUpRight className="w-6 h-6" />
                    </button>
                  </div>
                </div>
                <h3 className="text-2xl font-display font-black uppercase tracking-tighter mb-2">{project.title}</h3>
                <p className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-6">by {project.author}</p>
                <Link to={`/project/${project.id}`} className="text-[10px] font-black uppercase tracking-[0.3em] text-accent-blue group-hover:underline">View Details</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter italic mb-6">Top Highlights</h2>
            <p className="text-foreground/40 font-medium uppercase tracking-[0.2em] text-xs">The best of SkillSpace this week</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {projects.slice(0, 8).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="aspect-square rounded-2xl overflow-hidden border border-white/5 group relative"
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-white/60 mb-1">{project.category}</p>
                  <p className="text-sm font-black uppercase tracking-tighter text-white">{project.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Preview Blocks */}
      <section className="py-32 px-6 bg-muted/20">
        <div className="max-w-7xl mx-auto space-y-48">
          {/* Block 1 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-accent-blue font-black uppercase tracking-[0.3em] text-[10px] mb-6">Section One</h4>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-[0.9] mb-8 italic break-words">
                Advanced <span className="gradient-text">Explorer</span> System.
              </h2>
              <p className="text-lg text-foreground/60 font-medium mb-12 leading-relaxed">
                Discover innovative work through our powerful filtering and search system. Find exactly what you're looking for in seconds.
              </p>
              <Link to="/explore">
                <button className="premium-button">View More</button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="premium-card p-4"
            >
              <div className="rounded-xl overflow-hidden aspect-video border border-white/10">
                <img src="https://picsum.photos/seed/explore/1200/800" alt="Explorer Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          </div>

          {/* Block 2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:order-2"
            >
              <h4 className="text-accent-purple font-black uppercase tracking-[0.3em] text-[10px] mb-6">Section Two</h4>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-[0.9] mb-8 italic break-words">
                Dynamic <span className="gradient-text">Gallery</span> Layouts.
              </h2>
              <p className="text-lg text-foreground/60 font-medium mb-12 leading-relaxed">
                Switch between grid and list views to browse projects in the way that suits you best. A high-speed browsing experience.
              </p>
              <Link to="/gallery">
                <button className="premium-button">View More</button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="premium-card p-4 lg:order-1"
            >
              <div className="rounded-xl overflow-hidden aspect-video border border-white/10">
                <img src="https://picsum.photos/seed/gallery/1200/800" alt="Gallery Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          </div>

          {/* Block 3 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h4 className="text-accent-blue font-black uppercase tracking-[0.3em] text-[10px] mb-6">Section Three</h4>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-black uppercase tracking-tighter leading-[0.9] mb-8 italic break-words">
                Premium <span className="gradient-text">Portfolios</span>.
              </h2>
              <p className="text-lg text-foreground/60 font-medium mb-12 leading-relaxed">
                Every student gets a high-end portfolio page that highlights their skills, projects, and professional achievements.
              </p>
              <button className="premium-button">View More</button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="premium-card p-4"
            >
              <div className="rounded-xl overflow-hidden aspect-video border border-white/10">
                <img src="https://picsum.photos/seed/portfolio/1200/800" alt="Portfolio Preview" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-48 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/5 to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-display font-black uppercase tracking-tighter leading-[0.9] mb-10 italic break-words">
              Ready to <span className="gradient-text">Join</span> the Future?
            </h2>
            <p className="text-xl text-foreground/60 font-medium mb-16 leading-relaxed">
              Join thousands of students who are already showcasing their genius and connecting with global opportunities.
            </p>
            <button className="premium-button px-16 py-6 text-sm">Get Started Now</button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
