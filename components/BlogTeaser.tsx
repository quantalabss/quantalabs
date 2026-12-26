import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';
import { ArrowUpRight, ChevronRight } from 'lucide-react';

export default function BlogTeaser() {
  const posts = getAllPosts();
  if (!posts || posts.length === 0) return null;

  const featuredPost = posts.find(p => p.slug.includes('pqc-tls')) || posts.find(p => p.slug.includes('hybrid')) || posts[0];
  const recentPosts = posts.filter(p => p.slug !== featuredPost.slug).slice(0, 2);

  return (
    <section className="py-20 sm:py-24 bg-transparent text-[#141413] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-200 mb-4 shadow-xs">
              <span className="w-1.5 h-1.5 bg-[#C04A2B]" />
              <span className="text-[11px] tracking-[0.2em] text-gray-500 uppercase font-mono font-medium">
                Latest Article
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium tracking-tight text-[#141413] leading-[1.12]">
              Engineering insights &amp; notes.
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#141413] hover:text-[#C04A2B] transition-colors shrink-0"
          >
            View All Articles <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Compact Featured Post Card */}
        <Link href={`/blog/${featuredPost.slug}`} className="group block">
          <article className="bg-white shadow-sm border border-[#e8e6dc] transition-all duration-300 hover:shadow-md hover:border-[#C04A2B] overflow-hidden flex flex-col md:flex-row">
            <div className="w-full md:w-2/5 relative min-h-[200px] md:min-h-[240px] overflow-hidden bg-gray-100">
              <img
                src={featuredPost.image || "/images/blog/hybrid-hero.jpg"}
                alt={featuredPost.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute top-3 right-3 z-20">
                <div className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center group-hover:bg-[#C04A2B] transition-colors shadow-xs">
                  <ArrowUpRight className="w-4 h-4 text-[#141413] group-hover:text-white transition-colors" />
                </div>
              </div>
            </div>

            <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col justify-center bg-white">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-widest text-[#6b6961] mb-3">
                <span className="text-[#C04A2B] font-semibold">{featuredPost.date}</span>
                <span className="w-1 h-1 rounded-full bg-[#d4d1c7]" />
                <span>{featuredPost.author}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-[#141413] mb-3 leading-snug group-hover:text-[#C04A2B] transition-colors">
                {featuredPost.title}
              </h3>
              <p className="text-base text-[#4a4843] leading-relaxed line-clamp-2 mb-5">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center text-xs font-mono uppercase tracking-widest text-[#141413] group-hover:text-[#C04A2B] font-semibold transition-colors">
                Read Full Post <ChevronRight className="w-3.5 h-3.5 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </article>
        </Link>

        {recentPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {recentPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
                <article className="h-full bg-white border border-[#e8e6dc] p-7 hover:border-[#C04A2B] transition-colors flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#6b6961] mb-3">
                      <span className="text-[#C04A2B] font-semibold">{post.date}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#6b6961] group-hover:text-[#C04A2B] transition-colors" />
                    </div>
                    <h3 className="text-xl font-display font-medium text-[#141413] group-hover:text-[#C04A2B] transition-colors mb-2.5 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#4a4843] leading-relaxed line-clamp-2">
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
