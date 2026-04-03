import { Search, ArrowRight, Star, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PRODUCTS, BLOG_POSTS, CATEGORIES } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { BlogCard } from '../components/BlogCard';
import { motion } from 'motion/react';

export default function HomePage() {
  const featuredProducts = PRODUCTS.slice(0, 8);
  const latestPosts = BLOG_POSTS.slice(0, 3);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[650px] flex items-center overflow-hidden bg-gray-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=2070" 
            alt="Hero Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/60 to-transparent"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary rounded-full text-sm font-bold mb-6">
                Công nghệ mới nhất 2024
              </span>
              <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
                Nâng tầm trải nghiệm <br />
                <span className="text-primary">Kỹ thuật số</span> của bạn
              </h1>
              <p className="text-lg text-gray-300 mb-10 leading-relaxed">
                Khám phá bộ sưu tập các thiết bị công nghệ đỉnh cao từ những thương hiệu hàng đầu thế giới. Ưu đãi lên đến 40% cho khách hàng mới.
              </p>
              
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-10">
                <Link to="/products" className="px-8 py-4 bg-primary hover:bg-primary-dark text-white rounded-xl font-bold transition-all flex items-center justify-center space-x-2">
                  <span>Mua sắm ngay</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <div className="relative flex-1 max-w-sm">
                  <input 
                    type="text" 
                    placeholder="Tìm kiếm sản phẩm..." 
                    className="w-full h-full pl-12 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl text-white outline-none focus:bg-white/20 transition-all"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Truck className="w-8 h-8" />, title: "Miễn phí vận chuyển", desc: "Cho đơn hàng từ 2 triệu" },
            { icon: <ShieldCheck className="w-8 h-8" />, title: "Bảo hành chính hãng", desc: "Cam kết 100% chính hãng" },
            { icon: <RotateCcw className="w-8 h-8" />, title: "Đổi trả dễ dàng", desc: "Trong vòng 30 ngày" },
            { icon: <Star className="w-8 h-8" />, title: "Hỗ trợ 24/7", desc: "Tận tâm và chuyên nghiệp" },
          ].map((feature, i) => (
            <div key={i} className="flex items-center space-x-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <div className="text-primary">{feature.icon}</div>
              <div>
                <h3 className="font-bold text-gray-900">{feature.title}</h3>
                <p className="text-sm text-gray-500">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Danh mục nổi bật</h2>
            <p className="text-gray-500">Khám phá các nhóm sản phẩm theo nhu cầu của bạn</p>
          </div>
          <Link to="/products" className="text-primary font-bold hover:underline">Xem tất cả</Link>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <Link 
              key={cat.id} 
              to={`/products?category=${cat.slug}`}
              className="group relative h-48 rounded-2xl overflow-hidden"
            >
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                <span className="text-white text-xl font-bold">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Sản phẩm nổi bật</h2>
            <p className="text-gray-500">Những thiết bị được yêu thích nhất trong tuần qua</p>
          </div>
          <Link to="/products" className="text-primary font-bold hover:underline">Xem tất cả</Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Banner Quảng Cáo */}
      <section className="container mx-auto px-4">
        <div className="relative rounded-3xl overflow-hidden h-[300px] flex items-center">
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072" 
            alt="Promo" 
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
          <div className="relative z-10 px-12 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ưu đãi Laptop Gaming</h2>
            <p className="text-white/80 mb-8">Giảm ngay 5 triệu đồng cho các dòng Laptop Gaming RTX 40-series. Số lượng có hạn!</p>
            <Link to="/products?category=laptop" className="px-6 py-3 bg-white text-primary rounded-xl font-bold hover:bg-gray-100 transition-colors">
              Nhận ưu đãi ngay
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Tin tức & Bài viết</h2>
            <p className="text-gray-500">Cập nhật những thông tin công nghệ mới nhất</p>
          </div>
          <Link to="/blog" className="text-primary font-bold hover:underline">Xem tất cả</Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Feedback */}
      <section className="bg-white py-20 border-y border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Khách hàng nói gì về chúng tôi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-8 bg-gray-50 rounded-2xl">
                <div className="flex justify-center mb-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-6">
                  "Dịch vụ tuyệt vời, sản phẩm đóng gói rất cẩn thận và giao hàng nhanh chóng. Tôi rất hài lòng với chiếc laptop mới mua tại đây."
                </p>
                <div className="flex items-center justify-center space-x-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-900">Nguyễn Văn A</div>
                    <div className="text-xs text-gray-500">Khách hàng thân thiết</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
