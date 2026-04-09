import { Link } from 'react-router-dom';
import { Github, Twitter, Instagram, Zap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center shadow-lg shadow-accent-blue/20">
                <Zap className="text-white w-5 h-5 fill-white" />
              </div>
              <span className="font-display font-black text-3xl tracking-tighter uppercase italic">SkillSpace</span>
            </Link>
            <p className="text-foreground/60 font-medium max-w-sm leading-relaxed text-sm">
              The premium platform for students to showcase their best work, connect with peers, and build their professional identity.
            </p>
          </div>
          
          <div>
            <h4 className="font-display font-black uppercase tracking-[0.2em] text-[10px] mb-10 text-foreground/40">Platform</h4>
            <ul className="space-y-4 text-sm font-medium text-foreground/60">
              <li><Link to="/explore" className="hover:text-accent-blue transition-colors">Explore Projects</Link></li>
              <li><Link to="/gallery" className="hover:text-accent-blue transition-colors">Gallery</Link></li>
              <li><Link to="#" className="hover:text-accent-blue transition-colors">Top Users</Link></li>
              <li><Link to="#" className="hover:text-accent-blue transition-colors">Hire Talent</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-black uppercase tracking-[0.2em] text-[10px] mb-10 text-foreground/40">Resources</h4>
            <ul className="space-y-4 text-sm font-medium text-foreground/60">
              <li><Link to="#" className="hover:text-accent-blue transition-colors">Documentation</Link></li>
              <li><Link to="#" className="hover:text-accent-blue transition-colors">Help Center</Link></li>
              <li><Link to="#" className="hover:text-accent-blue transition-colors">Community</Link></li>
              <li><Link to="#" className="hover:text-accent-blue transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5" />
      </div>
    </footer>
  );
}
