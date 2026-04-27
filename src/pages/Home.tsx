import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ShieldCheck, HardDrive, Headphones, Wrench, Lightbulb, Globe, ArrowRight } from "lucide-react";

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

const blogPosts = [
  {
    id: 1,
    title: "Cybersécurité pour les TPE : les 5 réflexes essentiels",
    excerpt: "Plus de 60 % des cyberattaques en France visent des TPE et PME. Les mesures de base sont accessibles...",
    date: "23 avril 2026",
    thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Optimiser son PC Windows sans dépenser un euro",
    excerpt: "Votre ordinateur commence à ramer ? Avant d'en changer, quelques réglages simples peuvent lui redonner une seconde jeunesse...",
    date: "23 avril 2026",
    thumbnail: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Passer à Linux : pourquoi et comment pour une PME",
    excerpt: "Linux n'est plus réservé aux développeurs. De nombreuses PME migrent pour réduire leurs coûts et améliorer leur sécurité...",
    date: "23 avril 2026",
    thumbnail: "https://images.unsplash.com/photo-1629654297299-c85062116341?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-brand-blue">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue via-brand-blue to-teal-900/30"></div>
        <div className="absolute top-0 right-0 w-2/3 h-full bg-[radial-gradient(circle_at_70%_30%,rgba(2,132,199,0.15)_0%,transparent_60%)]"></div>
        
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-3 py-1 bg-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-widest rounded-full mb-6">
              Prestataire Informatique PME
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-8">
              L'informatique de confiance pour <span className="text-brand-accent">votre entreprise</span>
            </h1>
            <p className="text-xl text-white/70 leading-relaxed mb-10 max-w-xl">
              IØTech accompagne les PME de Charente-Maritime dans leur quotidien numérique : réseau, assistance, cybersécurité, dépannage et création de sites web.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-8 py-4 bg-brand-accent hover:bg-brand-accent/90 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-accent/20"
              >
                Nous contacter
              </Link>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 py-8 border-t border-white/5 bg-white/5 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-wrap justify-center md:justify-between items-center gap-8 text-white/40 text-xs font-bold uppercase tracking-widest">
            <div className="flex items-center gap-3">
              <span>Depuis 2020</span>
            </div>
            <div className="flex items-center gap-3">
              <span>Saint-Pierre-d'Oléron</span>
            </div>
            <div className="flex items-center gap-3">
              <span>Charente-Maritime</span>
            </div>
            <div className="flex items-center gap-3">
              <span>Assistance rapide</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Nos services</h2>
            <p className="text-slate-500 max-w-2xl">
              Une offre complète pour couvrir tous vos besoins informatiques.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-white border border-slate-100 hover:border-brand-accent/30 hover:shadow-xl hover:shadow-slate-200/50 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${service.color}`}>
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-brand-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-500 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Counterpart Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-16">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Actualités</h2>
              <p className="text-slate-500 max-w-2xl text-lg leading-relaxed">
                Retrouvez nos derniers conseils et analyses pour les entreprises.
              </p>
            </div>
            <Link to="/blog" className="hidden md:flex items-center gap-2 text-brand-accent font-semibold hover:gap-3 transition-all">
              Tous les articles <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {blogPosts.map((post) => (
              <motion.article
                key={post.id}
                whileHover={{ y: -5 }}
                className="flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all border border-slate-100"
              >
                <div className="aspect-video relative overflow-hidden">
                  {/* In a real app we'd use the provided screenshot thumbnails from the reference image, but here I'll use placeholders that look informative */}
                  <div className="absolute inset-0 bg-slate-200 flex items-center justify-center">
                    <img 
                      src={post.thumbnail} 
                      alt={post.title} 
                      className="w-full h-full object-cover opacity-80" 
                    />
                    <div className="absolute inset-0 bg-brand-blue/20"></div>
                  </div>
                </div>
                <div className="p-8">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
                    {post.date}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 line-clamp-3 italic">
                    {post.excerpt}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
          
          <Link to="/blog" className="flex md:hidden items-center justify-center gap-2 text-brand-accent font-semibold mt-10">
            Tous les articles <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-brand-blue to-brand-blue text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.2)_0%,transparent_100%)]"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Un projet ? Une panne ? Une question ?</h2>
          <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
            Notre équipe est disponible pour vous répondre rapidement.
          </p>
          <Link
            to="/contact"
            className="px-10 py-5 bg-brand-accent hover:bg-brand-accent/90 text-white font-bold rounded-2xl transition-all shadow-xl shadow-brand-accent/20"
          >
            Contactez-nous
          </Link>
        </div>
      </section>
    </div>
  );
}
