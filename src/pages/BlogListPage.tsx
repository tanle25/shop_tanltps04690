import { useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/mockData';
import { BlogCard } from '../components/BlogCard';

export default function BlogListPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPosts = BLOG_POSTS.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-20">
      {/* Hero Header */}
      <section className="bg-gray-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=2070" alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Tin tức Công nghệ</h1>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            Cập nhật những thông tin mới nhất về thị trường, đánh giá sản phẩm và xu hướng công nghệ tương lai.
          </p>
          
          <div className="max-w-xl mx-auto relative">
            <input 
              type="text" 
              placeholder="Tìm kiếm bài viết..." 
              className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl text-gray-900 outline-none shadow-xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-12">
          <Link to="/" className="hover:text-primary">Trang chủ</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 font-medium">Tin tức</span>
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Không tìm thấy bài viết nào phù hợp với tìm kiếm của bạn.</p>
          </div>
        )}

        {/* Pagination */}
        {filteredPosts.length > 0 && (
          <div className="mt-16 flex justify-center space-x-2">
            <button className="px-4 py-2 rounded-lg bg-primary text-white font-bold">1</button>
            <button className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100">2</button>
            <button className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100">3</button>
          </div>
        )}
      </div>
    </div>
  );
}
