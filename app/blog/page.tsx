import Nav from "@/app/components/Nav";
import CtaStrip from "@/app/components/CtaStrip";
import Footer from "@/app/components/Footer";

type Post = {
  category: string;
  date: string;
  headline: string;
  subheadline: string;
  excerpt: string;
};

const posts: Post[] = [
  {
    category: "Product Analytics",
    date: "April 14, 2026",
    headline: "Why Most Product Funnels Break at Step 3",
    subheadline: "And What to Do About It",
    excerpt:
      "After analyzing thousands of product funnels, one pattern shows up again and again: step 3 is where users disappear. Here is what the data tells us and how leading teams are fixing it.",
  },
  {
    category: "Strategy",
    date: "March 28, 2026",
    headline: "The Case Against Vanity Metrics",
    subheadline: "What to Track Instead",
    excerpt:
      "Monthly active users looks great in a board deck. But it tells you almost nothing about whether your product is actually working. Here is what to measure instead.",
  },
];

function BlogCard({ post }: { post: Post }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-8 flex flex-col justify-between hover:border-indigo-100 hover:shadow-md transition-all">
      <div>
        <div className="flex items-center gap-4 mb-6">
          <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-xs text-gray-400">{post.date}</span>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-1 leading-snug">
          {post.headline}
        </h2>
        <p className="text-base text-indigo-500 font-medium mb-4">
          {post.subheadline}
        </p>
        <p className="text-sm text-gray-500 leading-relaxed">
          {post.excerpt}
        </p>
      </div>
      <div className="mt-8">
        
          <a href="#"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          Read article
        </a>
      </div>
    </div>
  );
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      <Nav />

      <section className="bg-indigo-50 py-20 px-6 text-center border-b border-indigo-100">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            The Pulse Blog
          </h1>
          <p className="text-xl text-gray-500 leading-relaxed">
            Product analytics insights, case studies, and best practices for modern product teams.
          </p>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post: Post) => (
            <BlogCard key={post.headline} post={post} />
          ))}
        </div>
      </section>

      <CtaStrip />
      <Footer />
    </main>
  );
}