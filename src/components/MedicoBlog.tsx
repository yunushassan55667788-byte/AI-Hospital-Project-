import React from "react";
import { User, Calendar, BookOpen, ArrowRight } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  category: string;
  date: string;
  image: string;
}

const POSTS: BlogPost[] = [
  {
    id: "blog-1",
    title: "First Cattle Which Earth Unto Let Health For Can Get And See What You",
    excerpt: "New clinical protocols on predictive vital telemetry, reducing door-to-balloon time in acute myocardial infarction.",
    author: "JHON MIKE",
    category: "CLINIC, DOCTORS",
    date: "Aug 14, 2026",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=700",
  },
  {
    id: "blog-2",
    title: "Algorithmic Precision In Pediatric Emergency Airway Stratification",
    excerpt: "Evaluating multi-vital machine learning scores to identify occult respiratory failure before decompensation occurs.",
    author: "DR. SARAH CHEN",
    category: "TRIAGE, PEDIATRICS",
    date: "Aug 12, 2026",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=700",
  },
];

export default function MedicoBlog() {
  return (
    <section id="blog-news" className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white font-serif-heading">
            Our Blog
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-3">
            Latest emergency medicine case studies, algorithmic triage benchmarks, and clinical research.
          </p>
        </div>

        {/* Blog Posts (2-Column layout matching screenshot) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {POSTS.map((post) => (
            <div
              key={post.id}
              className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-xs hover:shadow-xl transition-all duration-300 group flex flex-col"
            >
              {/* Image */}
              <div className="aspect-16/10 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={post.image}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 flex flex-col flex-1">
                {/* Meta tags matching Colorlib */}
                <div className="flex items-center gap-4 text-[11px] font-bold tracking-wider text-slate-400 uppercase mb-3">
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3 text-[#2083fe]" />
                    {post.author}
                  </span>
                  <span className="text-slate-300">•</span>
                  <span className="flex items-center gap-1 text-[#2083fe]">
                    <BookOpen className="w-3 h-3" />
                    {post.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white font-serif-heading group-hover:text-[#2083fe] transition-colors leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-3 leading-relaxed flex-1">
                  {post.excerpt}
                </p>

                {/* Read more button */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">{post.date}</span>
                  <span className="text-xs font-bold text-[#2083fe] group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
