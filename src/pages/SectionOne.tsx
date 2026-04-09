import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '@/src/data/mockData';
import { cn } from '@/src/lib/utils';
import { Skeleton } from '@/src/components/ui/Skeleton';

const categories = ["All", "UI/UX Design", "Development", "Motion", "Architecture", "Engineering"];

export default function SectionOne() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         project.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-40">
      {/* Header */}
      <div className="text-center mb-32">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl sm:text-6xl md:text-8xl font-display font-black uppercase tracking-tighter mb-8 italic break-words"
        >
          Explore <span className="gradient-text">Innovation</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-foreground/60 font-medium max-w-2xl mx-auto leading-relaxed"
        >
          Discover the most innovative work from students around the globe. Filter by category or search for specific creators.
        </motion.p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-8 justify-between items-center mb-24 glass p-4 rounded-full px-8">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
                activeCategory === cat 
                  ? "bg-accent-blue text-white shadow-lg shadow-accent-blue/20" 
                  : "text-foreground/40 hover:text-foreground hover:bg-white/5"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/20" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-6 py-3 bg-white/5 border border-white/10 rounded-full text-xs font-medium focus:outline-none focus:border-accent-blue/50 transition-all placeholder:text-foreground/20"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={`skeleton-${i}`} className="premium-card">
                <Skeleton className="aspect-[4/3] rounded-xl mb-6 bg-white/5" />
                <div className="space-y-4">
                  <Skeleton className="h-3 w-24 bg-white/5" />
                  <Skeleton className="h-6 w-full bg-white/5" />
                  <Skeleton className="h-3 w-32 bg-white/5" />
                </div>
              </div>
            ))
          ) : filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="premium-card group"
            >
              <Link to={`/project/${project.id}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl mb-6 border border-white/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shadow-xl">
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-blue">{project.category}</span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/20">{project.views} views</span>
                  </div>
                  <h3 className="text-2xl font-display font-black uppercase tracking-tighter mb-2 group-hover:gradient-text transition-all">{project.title}</h3>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40">by {project.author}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredProjects.length === 0 && !isLoading && (
        <div className="py-40 text-center glass rounded-3xl">
          <p className="text-xl font-bold uppercase tracking-widest text-foreground/20 italic">No projects found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}
