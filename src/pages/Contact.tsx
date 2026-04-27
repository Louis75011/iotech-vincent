import { motion } from "motion/react";
import { Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-20">
      <section className="bg-brand-blue py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-blue to-teal-900 opacity-30"></div>
        <div className="max-w-4xl mx-auto px-4 md:px-6 relative z-10">
          <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-4 block">
            IØTech
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Nous contacter
          </h1>
          <p className="text-xl text-white/70">
            Un projet, une panne ou une question ? Réponse rapide pour les PME et indépendants.
          </p>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="-mt-32 md:-mt-40 relative z-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-[2rem] p-8 md:p-12 shadow-2xl shadow-slate-200 border border-slate-100"
            >
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest ml-1">Prénom</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none transition-all"
                    placeholder="Votre prénom"
                  />
                </div>
                <div className="space-y-2">
                   <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest ml-1">Nom</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none transition-all"
                    placeholder="Votre nom"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                   <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest ml-1">Email</label>
                  <input
                    type="email"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none transition-all"
                    placeholder="votre@email.com"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                   <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest ml-1">Téléphone</label>
                  <input
                    type="tel"
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none transition-all"
                    placeholder="06 XX XX XX XX"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                   <label className="text-sm font-semibold text-slate-400 uppercase tracking-widest ml-1">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent outline-none transition-all resize-none"
                    placeholder="Expliquez-nous votre besoin..."
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button
                    type="button"
                    className="inline-flex items-center gap-3 px-10 py-5 bg-brand-accent text-white font-bold rounded-xl hover:bg-brand-accent/90 transition-all shadow-lg shadow-brand-accent/20 active:scale-95"
                  >
                    Envoyer <Send size={20} />
                  </button>
                </div>
              </form>

              <div className="mt-12 pt-12 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-600">
                <div>
                   <h4 className="text-slate-900 font-bold mb-2">Adresse :</h4>
                   <p className="text-sm leading-relaxed">Saint-Pierre-d'Oléron, Charente-Maritime</p>
                </div>
                <div>
                   <h4 className="text-slate-900 font-bold mb-2">Horaires :</h4>
                   <p className="text-sm leading-relaxed">lundi-vendredi, 9h-18h</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
