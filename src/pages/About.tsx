import { motion } from "motion/react";
import { Shield, Headphones, Monitor, Globe, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="bg-brand-blue py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-blue to-teal-900/50 opacity-40"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-4 block">
              À propos de IØTech
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Vincent Bariteau,<br />informaticien indépendant
            </h1>
            <p className="text-xl text-white/70 max-w-2xl">
              Prestataire de confiance pour les PME et indépendants de l'île d'Oléron et de la Charente-Maritime.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-8 pb-4 border-b border-slate-100">Mon histoire</h2>
              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  Tout commença lors du Noël en 2001 où j'eus mon premier ordinateur. Dès lors, l'informatique ne me quitta plus. Autodidacte passionné, je passai mes années à démonter, comprendre, réparer et assembler — transformant chaque panne en apprentissage.
                </p>
                <p>
                  Après des années à aider famille, amis et voisins à résoudre leurs problèmes informatiques, il devint évident que cette passion pouvait devenir un métier à part entière. En 2020, je franchis le pas et fondai IØTech à Saint-Pierre-d'Oléron.
                </p>
                <p>
                  Mon objectif est simple : apporter aux petites entreprises de Charente-Maritime le même niveau de service et d'expertise que celui dont bénéficient les grandes structures, à des tarifs adaptés à leur réalité.
                </p>
                <p>
                  Depuis lors, j'interviens auprès d'artisans, de commerçants, de professions libérales et d'associations pour qu'ils puissent se concentrer sur leur cœur de métier, l'informatique en moins.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative group"
            >
              <div className="overflow-hidden rounded-3xl shadow-2xl shadow-slate-200">
                <img
                  src="https://i.ibb.co/xKtKZPkp/vincent-profile.jpg"
                  alt="Vincent Bariteau"
                  className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="mt-6">
                <h4 className="text-xl font-bold text-slate-900">Vincent Bariteau</h4>
                <p className="text-slate-500 text-sm">Fondateur — IØTech</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-slate-900 mb-16">Domaines d'expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-4">Infrastructure & Réseau</h3>
              <ul className="space-y-3">
                {["Installation et configuration réseau (filaire, Wi-Fi)", "Mise en place de VPN et pare-feu", "Administration de serveurs Windows et Linux", "NAS, sauvegardes et plans de continuité", "Supervision et monitoring réseau"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-600 text-sm">
                    <span className="text-brand-accent mt-0.5">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-4">Cybersécurité</h3>
              <ul className="space-y-3">
                {["Audit de sécurité informatique", "Mise en place de solutions antivirus/EDR", "Sensibilisation du personnel (phishing, mots de passe)", "Chiffrement des données sensibles", "Plan de reprise d'activité (PRA)"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-600 text-sm">
                    <span className="text-brand-accent mt-0.5">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-4">Assistance & Dépannage</h3>
              <ul className="space-y-3">
                {["Support utilisateurs en présentiel ou à distance", "Dépannage postes, serveurs et périphériques", "Récupération de données", "Migration et installation de logiciels métier", "Optimisation et nettoyage de systèmes"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-600 text-sm">
                    <span className="text-brand-accent mt-0.5">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200">
              <h3 className="text-xs font-bold text-brand-accent uppercase tracking-widest mb-4">Web & Conseils</h3>
              <ul className="space-y-3">
                {["Création de sites vitrines et e-commerce", "Hébergement et maintenance de sites web", "Conseil en achat de matériel informatique", "Migration vers le cloud (Microsoft 365, Google Workspace)", "Accompagnement à la transformation numérique"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-slate-600 text-sm">
                    <span className="text-brand-accent mt-0.5">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Zone Intervention */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
             <div className="flex-1">
                <h2 className="text-3xl font-bold text-slate-900 mb-8">Zone d'intervention</h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  Basé à <strong>Saint-Pierre-d'Oléron</strong>, j'interviens sur l'ensemble de l'île d'Oléron et en Charente-Maritime (17).
                </p>
                <div className="space-y-4">
                  {[
                    "île d'Oléron (Saint-Pierre, Saint-Trojan, Le Château, Dolus...)",
                    "Rochefort et agglomération",
                    "Saintes et Saintonge",
                    "La Rochelle et environs",
                    "Intervention à distance possible partout en France"
                  ].map((zone) => (
                    <div key={zone} className="flex items-center gap-3 text-slate-600">
                       <span className="w-2 h-2 rounded-full bg-brand-accent"></span>
                       <span>{zone}</span>
                    </div>
                  ))}
                </div>
             </div>
             <div className="flex-1 w-full p-12 bg-brand-blue rounded-[3rem] text-white relative overflow-hidden group">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(2,132,199,0.3)_0%,transparent_70%)] opacity-50"></div>
                <h3 className="text-3xl font-bold mb-6 relative z-10">Un projet ? Une urgence ?</h3>
                <Link 
                  to="/contact" 
                  className="inline-flex items-center gap-3 px-8 py-4 bg-brand-accent hover:bg-white hover:text-brand-accent text-white font-bold rounded-2xl transition-all relative z-10"
                >
                  Nous contacter <ChevronRight size={20} />
                </Link>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
}
