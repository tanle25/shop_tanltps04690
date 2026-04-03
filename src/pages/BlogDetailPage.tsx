import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Share2, ChevronRight, ArrowLeft } from 'lucide-react';
import { BLOG_POSTS } from '../data/mockData';
import { BlogCard } from '../components/BlogCard';
import { formatDate } from '../lib/utils';
import { motion } from 'motion/react';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find(p => p.slug === slug) || BLOG_POSTS[0];
  const relatedPosts = BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 3);

  return (
    <div className="pb-20">
      {/* Breadcrumbs */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary">Trang chủ</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/blog" className="hover:text-primary">Tin tức</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium line-clamp-1">{post.title}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Link to="/blog" className="inline-flex items-center space-x-2 text-primary font-bold mb-8 hover:-translate-x-1 transition-transform">
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại danh sách</span>
            </Link>

            <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 mb-10 pb-10 border-b border-gray-100">
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.createdAt)}</span>
              </div>
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>Đăng bởi {post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">{post.category}</span>
              </div>
            </div>

            <div className="aspect-video rounded-3xl overflow-hidden mb-12 shadow-2xl">
              <img 
                src={post.thumbnail} 
                alt={post.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="markdown-body prose prose-lg max-w-none mb-16" dangerouslySetInnerHTML={{ __html: post.content }}>
              {/* Content rendered via dangerouslySetInnerHTML */}
            </div>

            <div className="flex items-center justify-between py-8 border-y border-gray-100 mb-20">
              <div className="flex items-center space-x-4">
                <span className="font-bold text-gray-900">Chia sẻ bài viết:</span>
                <button className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">f</button>
                <button className="w-10 h-10 bg-sky-500 text-white rounded-full flex items-center justify-center hover:bg-sky-600 transition-colors">t</button>
                <button className="w-10 h-10 bg-gray-200 text-gray-600 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Related Posts */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">Bài viết liên quan</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map(p => (
                <BlogCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
