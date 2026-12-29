import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';
import { ArrowUpRight, ChevronRight } from 'lucide-react';

export default function BlogTeaser() {
  const posts = getAllPosts();
  if (!posts || posts.length === 0) return null;

  const featuredPost = posts.find(p => p.slug.includes('quantum-computing-ecosystem-map-2027')) || posts[0];
  const recentPosts = posts.filter(p => p.slug !== featuredPost.slug).slice(0, 2);

  return (
    <section className="py-20 sm:py-24 bg-[#F6F8F0] border-y border-[#E4E8DA] text-[#0D0F0C] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E4E8DA] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#D9F94C] ring-2 ring-[#4E6300]/20" />
              <span className="text-[11px] tracking-[0.2em] text-[#4A4F44] uppercase font-mono font-medium">
                Latest Article
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-light tracking-tight text-[#0D0F0C] leading-[1.12]">
              Engineering insights &amp; notes.
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#E4E8DA] text-xs font-mono uppercase tracking-widest text-[#0D0F0C] hover:bg-[#D9F94C] hover:border-[#D9F94C] transition-colors shrink-0"
          >
            View All Articles <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Compact Featured Post Card */}
        <Link href={`/blog/${featuredPost.slug}`} className="group block">
          <article className="bg-white rounded-3xl shadow-sm border border-[#E4E8DA] transition-all duration-300 hover:shadow-md hover:border-[#0D0F0C]/30 overflow-hidden flex flex-col md:flex-row">
            <div className="w-full md:w-2/5 relative min-h-[200px] md:min-h-[240px] overflow-hidden bg-[#F6F8F0]">
              <img
                src={featuredPost.image || "/images/blog/hybrid-hero.jpg"}
                alt={featuredPost.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute top-4 right-4 z-20">
                <div className="w-9 h-9 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center group-hover:bg-[#D9F94C] transition-colors shadow-xs">
                  <ArrowUpRight className="w-4 h-4 text-[#0D0F0C] transition-colors" />
                </div>
              </div>
            </div>

            <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col justify-center bg-white">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-widest text-[#5E6457] mb-3">
                <span className="text-[#4E6300] font-semibold">{featuredPost.date}</span>
                <span className="w-1 h-1 rounded-full bg-[#E4E8DA]" />
                <span>{featuredPost.author}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-light text-[#0D0F0C] mb-3 leading-snug group-hover:text-[#4E6300] transition-colors">
                {featuredPost.title}
              </h3>
              <p className="text-base text-[#4A4F44] leading-relaxed line-clamp-2 mb-5">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center text-xs font-mono uppercase tracking-widest text-[#0D0F0C] group-hover:text-[#4E6300] font-semibold transition-colors">
                Read Full Post <ChevronRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </article>
        </Link>

        {recentPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {recentPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <article className="h-full bg-white rounded-3xl border border-[#E4E8DA] p-7 hover:border-[#0D0F0C]/30 hover:shadow-sm transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#5E6457] mb-3">
                      <span className="text-[#4E6300] font-semibold">{post.date}</span>
                      <span className="w-7 h-7 rounded-full bg-[#F6F8F0] group-hover:bg-[#D9F94C] flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#0D0F0C]" />
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-light text-[#0D0F0C] group-hover:text-[#4E6300] transition-colors mb-2.5 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#4A4F44] leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
