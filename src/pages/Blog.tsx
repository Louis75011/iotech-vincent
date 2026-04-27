import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const blogPosts = [
  {
    id: 1,
    title: "Cybersécurité pour les TPE : les 5 réflexes essentiels",
    excerpt: "Plus de 60 % des cyberattaques en France visent des TPE et PME. Les mesures de base sont accessibles à toutes les structures — voici les fondamentaux à mettre en place dès aujourd'hui.",
    date: "23 avril 2026",
    readTime: "2 min de lecture",
  },
  {
    id: 2,
    title: "Optimiser son PC Windows sans dépenser un euro",
    excerpt: "Votre ordinateur commence à ramer ? Avant d'en changer, quelques réglages simples peuvent lui redonner une seconde jeunesse et améliorer votre productivité au quotidien.",
    date: "23 avril 2026",
    readTime: "2 min de lecture",
  },
  {
    id: 3,
    title: "Passer à Linux : pourquoi et comment pour une PME",
    excerpt: "Linux n'est plus réservé aux développeurs. De nombreuses PME migrent pour réduire leurs coûts et améliorer leur sécurité. Tour d'horizon des avantages et des étapes d'une migration réussie.",
    date: "23 avril 2026",
    readTime: "2 min de lecture",
  },
];

export default function Blog() {
  return (
    <div className="pt-20">
      <section className="bg-brand-blue py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-brand-blue to-teal-900/30 opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-brand-accent text-xs font-bold uppercase tracking-widest mb-4 block">
              IØTech
            </span>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Blog
            </h1>
            <p className="text-xl text-white/70 max-w-2xl leading-relaxed">
              Actualités, conseils et bonnes pratiques informatiques pour PME et indépendants.
            </p>
            <div className="mt-8 text-brand-accent text-xs font-bold uppercase tracking-widest">
              3 articles
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="space-y-16">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative pb-16 border-b border-slate-100 last:border-0"
              >
                <div className="text-xs font-medium text-slate-400 mb-4 flex items-center gap-3">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 group-hover:text-brand-accent transition-colors leading-tight">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h2>
                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                  {post.excerpt}
                </p>
                <Link 
                  to={`/blog/${post.id}`} 
                  className="inline-flex items-center gap-2 text-brand-accent font-bold hover:gap-3 transition-all"
                >
                  Lire la suite <ArrowRight size={18} />
                </Link>
                <div className="absolute top-0 -left-6 bottom-16 w-1 hover:bg-brand-accent transition-colors"></div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
