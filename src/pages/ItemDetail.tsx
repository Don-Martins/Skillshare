import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Share2, Heart, Eye, Tag } from 'lucide-react';
import { projects } from '@/src/data/mockData';
import { useEffect } from 'react';

export default function ItemDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-black uppercase mb-6 tracking-tighter italic">Project not found</h2>
        <Link to="/explore" className="premium-button">Back to Explore</Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-5xl mx-auto px-6 py-40"
    >
      {/* Back Button */}
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/40 mb-16 hover:text-accent-blue transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        Back to Explore
      </button>

      {/* Header */}
      <div className="text-center mb-20">
        <div className="inline-block px-6 py-2 glass rounded-full text-[10px] font-bold uppercase tracking-[0.3em] text-accent-blue mb-8">
          {project.category}
        </div>
        <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-black uppercase tracking-tighter leading-[0.9] italic mb-8 break-words">
          {project.title}
        </h1>
        <div className="flex items-center justify-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground/40">
          <span>by {project.author}</span>
          <span className="w-1 h-1 rounded-full bg-white/10" />
          <span>{project.views} views</span>
        </div>
      </div>

      {/* Preview */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 1 }}
        className="premium-card p-2 mb-24"
      >
        <div className="rounded-xl overflow-hidden aspect-video border border-white/10">
          <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </motion.div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
        <div className="md:col-span-2 space-y-12">
          <div className="prose prose-invert max-w-none">
            <h2 className="text-3xl font-display font-black uppercase italic tracking-tighter mb-8">The Vision</h2>
            <p className="text-xl text-foreground/80 leading-relaxed font-medium">
              {project.description}
            </p>
            <div className="h-px bg-white/5 w-full my-12" />
            <p className="text-foreground/40 leading-loose">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
        </div>

        <div className="space-y-12">
          <div className="glass p-8 rounded-2xl space-y-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-foreground/40">Project Details</h4>
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/20">Status</span>
                <span className="text-xs font-bold text-accent-blue">Completed</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/20">Date</span>
                <span className="text-xs font-bold">Oct 2026</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold uppercase tracking-widest text-foreground/20">Role</span>
                <span className="text-xs font-bold">Lead Designer</span>
              </div>
            </div>
            
            <div className="pt-8 border-t border-white/5 flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="px-4 py-1 bg-white/5 rounded-full text-[10px] font-bold uppercase tracking-widest text-foreground/40">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button className="premium-button w-full">Interact with Project</button>
            <button className="premium-button-outline w-full flex items-center justify-center gap-3">
              <Share2 className="w-4 h-4" /> Share Project
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
