import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Grid, List, ExternalLink, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '@/src/data/mockData';
import { cn } from '@/src/lib/utils';
import { Skeleton } from '@/src/components/ui/Skeleton';

export default function SectionTwo() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-40">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-32">
        <div className="text-center md:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-6xl md:text-8xl font-display font-black uppercase tracking-tighter mb-8 italic break-words"
          >
            Project <span className="gradient-text">Gallery</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-foreground/60 font-medium max-w-xl leading-relaxed"
          >
            A high-speed browsing experience for creative and technical work. Toggle between views to find what you need.
          </motion.p>
        </div>
        
        <div className="flex items-center gap-2 p-2 glass rounded-full">
          <button
            onClick={() => setViewMode('grid')}
            className={cn(
              "p-4 rounded-full transition-all duration-500",
              viewMode === 'grid' ? "bg-accent-blue text-white shadow-lg shadow-accent-blue/20" : "text-foreground/40 hover:text-foreground hover:bg-white/5"
            )}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={cn(
              "p-4 rounded-full transition-all duration-500",
              viewMode === 'list' ? "bg-accent-blue text-white shadow-lg shadow-accent-blue/20" : "text-foreground/40 hover:text-foreground hover:bg-white/5"
            )}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={cn(
              "grid gap-8",
              viewMode === 'grid' ? "grid-cols-2 md:grid-cols-4" : "grid-cols-1"
            )}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="premium-card">
                <Skeleton className={cn("bg-white/5 rounded-xl", viewMode === 'grid' ? "aspect-square" : "h-24 w-full")} />
              </div>
            ))}
          </motion.div>
        ) : viewMode === 'grid' ? (
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                className="premium-card group relative aspect-square overflow-hidden p-0"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                  <h4 className="font-display font-black uppercase text-xl mb-2 tracking-tighter">{project.title}</h4>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6 text-white/40">{project.author}</p>
                  <Link to={`/project/${project.id}`} className="w-full py-3 bg-white text-black text-[10px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-accent-blue hover:text-white transition-all duration-500 rounded-full">
                    View <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
            <button className="premium-card flex flex-col items-center justify-center gap-6 group border-dashed border-white/20">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent-blue group-hover:border-accent-blue transition-all duration-500">
                <Plus className="w-8 h-8" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/40 group-hover:text-foreground transition-colors">Add Project</span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="premium-card flex items-center gap-12 group p-6"
              >
                <div className="w-32 h-32 rounded-xl overflow-hidden shrink-0 grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-6 mb-4">
                    <h4 className="font-display font-black uppercase text-3xl tracking-tighter group-hover:gradient-text transition-all">{project.title}</h4>
                    <span className="px-4 py-1 glass rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-accent-blue">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/40">by {project.author}</p>
                </div>
                <div className="hidden md:flex items-center gap-16 font-bold uppercase tracking-[0.2em] text-[10px] text-foreground/20 group-hover:text-foreground/60 transition-colors">
                  <span>{project.views} views</span>
                  <span>{project.likes} likes</span>
                </div>
                <Link to={`/project/${project.id}`} className="p-5 glass rounded-full hover:bg-accent-blue hover:text-white transition-all duration-500">
                  <ExternalLink className="w-5 h-5" />
                </Link>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
