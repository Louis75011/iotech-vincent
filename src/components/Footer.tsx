import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-slate-50 pt-16 pb-8 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-xl font-bold tracking-tighter text-slate-900 mb-6 block">
              IØTech
            </Link>
            <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
              <p className="text-sm text-slate-500 leading-relaxed">
                Votre partenaire informatique en Charente-Maritime
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-sm text-slate-600 hover:text-brand-accent transition-colors">Accueil</Link></li>
              <li><Link to="/blog" className="text-sm text-slate-600 hover:text-brand-accent transition-colors">Blog</Link></li>
              <li><Link to="/a-propos" className="text-sm text-slate-600 hover:text-brand-accent transition-colors">À propos</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6">Contact</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-sm text-slate-600 hover:text-brand-accent transition-colors">Contact</Link></li>
              <li><a href="/rss" className="text-sm text-slate-600 hover:text-brand-accent transition-colors">Flux RSS</a></li>
            </ul>
          </div>

          {/* Socials/Extra placeholder */}
          <div className="hidden md:block">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-6">Localisation</h4>
            <p className="text-sm text-slate-600">
              Saint-Pierre-d'Oléron<br />Charente-Maritime (17)
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            Powered by EmDash
          </p>
          <div className="flex items-center gap-6">
             <div className="flex items-center bg-slate-900 rounded-full px-4 py-1.5 text-[10px] text-white font-medium">
                <span className="opacity-60 mr-2 uppercase tracking-widest">EmDash</span>
                <div className="w-6 h-3 bg-white/20 rounded-full relative">
                  <div className="absolute right-0.5 top-0.5 w-2 h-2 bg-white rounded-full"></div>
                </div>
                <span className="ml-2 uppercase tracking-widest">Edit</span>
             </div>
             <div className="flex items-center gap-4 text-slate-400">
               <button className="hover:text-brand-accent transition-colors">
                  <svg size={16} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 5a7 7 0 100 14 7 7 0 000-14z" /></svg>
               </button>
               <button className="hover:text-brand-accent transition-colors">
                  <svg size={16} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
               </button>
               <button className="hover:text-brand-accent transition-colors">
                  <svg size={16} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
               </button>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
