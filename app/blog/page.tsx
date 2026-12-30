import Link from 'next/link';
import { getAllPosts } from '@/lib/mdx';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  alternates: { canonical: '/blog' },
  description:
    'Visual guides and engineering deep-dives on quantum computing, logical vs. physical qubits, Shor’s algorithm, Harvest Now Decrypt Later, and post-quantum cryptography migration.',
  openGraph: {
    title: 'Blog | QuantaLabs',
    description:
      'Visual guides and engineering deep-dives on quantum computing, error correction, Shor’s algorithm, and post-quantum cryptography migration.',
    url: '/blog',
  },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  if (!posts || posts.length === 0) {
    return <div className="min-h-screen pt-32 text-center text-gray-500">No posts found.</div>;
  }

  // Feature the 2027 Quantum Computing Ecosystem Map post
  const featuredPost = posts.find(p => p.slug.includes('quantum-computing-ecosystem-map-2027')) || posts[0];
  const regularPosts = posts.filter(p => p.slug !== featuredPost.slug);

  return (
    <div className="min-h-screen bg-transparent text-[#0D0F0C] font-sans pb-32">
      {/* Hero Section */}
      <div className="relative pt-32 pb-12 md:pt-40 md:pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 border-b border-[#E4E8DA] pb-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl md:text-7xl font-display font-light tracking-tight mb-6 leading-[1.05] text-[#0D0F0C] break-words">
                The <span className="text-[#4E6300]">QuantaLabs</span> Blog.
              </h1>
              <p className="text-lg md:text-xl text-[#4A4F44] font-normal leading-relaxed">
                Technical guides, research, and deep-dives into quantum computing tooling, post-quantum cryptography, and CBOM architecture.
              </p>
            </div>
            <div className="hidden md:block mb-2">
              <div className="text-xs font-mono uppercase tracking-widest text-[#5E6457] text-right">
                Total Articles <br />
                <span className="text-[#0D0F0C] text-xl font-medium">{posts.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        {/* Featured Post */}
        <Link href={`/blog/${featuredPost.slug}`} className="group block mb-16 md:mb-20">
          <article className="bg-white rounded-3xl shadow-sm border border-[#E4E8DA] transition-all duration-300 hover:shadow-md hover:border-[#0D0F0C]/30 overflow-hidden flex flex-col lg:flex-row">

            <div className="w-full lg:w-1/2 relative min-h-[300px] lg:min-h-[420px] overflow-hidden bg-[#F6F8F0]">
              <img
                src={featuredPost.image || "/images/blog/hybrid-hero.jpg"}
                alt={featuredPost.title}
                className="absolute inset-0 w-full h-full object-cover hue-rotate-[72deg] saturate-90 group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute top-4 right-4 md:top-6 md:right-6 z-20">
                <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center group-hover:bg-[#D9F94C] transition-all duration-300 shadow-xs">
                  <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 text-[#0D0F0C]" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 z-20">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D9F94C] text-[#0D0F0C] text-xs font-mono font-medium uppercase tracking-widest shadow-xs">
                  Featured Article
                </span>
              </div>
            </div>

            <div className="w-full lg:w-1/2 p-8 md:p-14 flex flex-col justify-center bg-white">
              <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-[#5E6457] mb-4 md:mb-5">
                <span className="text-[#4E6300] font-semibold">{featuredPost.date}</span>
                <span className="w-1 h-1 rounded-full bg-[#E4E8DA]"></span>
                <span>{featuredPost.author}</span>
              </div>
              <h2 className="text-2xl md:text-4xl font-display font-light text-[#0D0F0C] mb-4 md:mb-5 leading-tight md:leading-[1.12] group-hover:text-[#4E6300] transition-colors duration-300">
                {featuredPost.title}
              </h2>
              <p className="text-base text-[#4A4F44] leading-relaxed line-clamp-3 md:line-clamp-4 mb-6 md:mb-8">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center text-xs font-mono uppercase tracking-widest text-[#0D0F0C] group-hover:text-[#4E6300] font-semibold transition-colors">
                Read Full Post <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

          </article>
        </Link>

        {/* Regular Posts Grid */}
        <div className="flex items-center justify-between border-b border-[#E4E8DA] pb-4 mb-8 md:mb-10">
          <h3 className="text-xl md:text-2xl font-display font-light text-[#0D0F0C]">Recent Publications</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {regularPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex h-full">
              <article className="flex flex-col h-full w-full bg-white rounded-3xl border border-[#E4E8DA] overflow-hidden hover:border-[#0D0F0C]/30 hover:shadow-md transition-all duration-300">
                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-4 md:mb-5">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#4E6300] font-semibold">
                      {post.date}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#F6F8F0] group-hover:bg-[#D9F94C] flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4 text-[#0D0F0C]" />
                    </span>
                  </div>
                  <h2 className="text-lg md:text-xl font-display font-normal text-[#0D0F0C] mb-3 leading-snug group-hover:text-[#4E6300] transition-colors duration-300">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#4A4F44] leading-relaxed line-clamp-3 md:line-clamp-4 mb-6 flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-4 border-t border-[#E4E8DA] flex items-center justify-between text-xs font-mono uppercase tracking-widest">
                    <span className="text-[#5E6457]">{post.author}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
