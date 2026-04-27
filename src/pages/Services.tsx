import { motion } from "motion/react";
import { ShieldCheck, HardDrive, Headphones, Wrench, Lightbulb, Globe } from "lucide-react";

const services = [
  {
    title: "Réseau",
    description: "Installation et maintenance de vos infrastructures réseau filaire et Wi-Fi pour PME.",
    icon: HardDrive,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Assistance",
    description: "Support informatique réactif pour vos collaborateurs, en présentiel ou à distance.",
    icon: Headphones,
    color: "bg-indigo-50 text-indigo-600",
  },
  {
    title: "Cybersécurité",
    description: "Audit, protection et sensibilisation pour sécuriser vos données et systèmes.",
    icon: ShieldCheck,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Dépannage",
    description: "Intervention rapide sur vos postes, serveurs et périphériques en cas de panne.",
    icon: Wrench,
    color: "bg-rose-50 text-rose-600",
  },
  {
    title: "Conseils",
    description: "Accompagnement stratégique pour vos projets informatiques et choix technologiques.",
    icon: Lightbulb,
    color: "bg-amber-50 text-amber-600",
  },
  {
    title: "Site Web",
    description: "Création de sites vitrines et e-commerce modernes, adaptés à votre activité.",
    icon: Globe,
    color: "bg-sky-50 text-sky-600",
  },
];

export default function Services() {
  return (
    <div className="pt-20">
      <section className="bg-brand-blue py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-brand-blue to-cyan-900/40 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-4 block">
              IØTech
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Nos services
            </h1>
            <p className="text-xl text-white/70 max-w-2xl leading-relaxed">
              Une offre complète pour les PME et indépendants de Charente-Maritime
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-10 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200 transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-all group-hover:scale-110 shadow-sm ${service.color}`}>
                  <service.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-6 group-hover:text-brand-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed text-lg mb-8">
                  {service.description}
                </p>
                {/* Specific bullets could be added here similar to the about page for more detail */}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
