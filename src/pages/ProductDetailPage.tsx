import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Share2, ShieldCheck, Truck, RotateCcw, ChevronRight, Star } from 'lucide-react';
import { PRODUCTS } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { formatCurrency, cn } from '../lib/utils';
import { motion } from 'motion/react';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = PRODUCTS.find(p => p.slug === slug) || PRODUCTS[0];
  const [mainImage, setMainImage] = useState(product.thumbnail);
  const [quantity, setQuantity] = useState(1);
  const [selectedAttributes, setSelectedAttributes] = useState<Record<string, string>>({});

  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAttributeSelect = (name: string, option: string) => {
    setSelectedAttributes(prev => ({ ...prev, [name]: option }));
  };

  return (
    <div className="pb-20">
      {/* Breadcrumbs */}
      <div className="bg-gray-100 py-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link to="/" className="hover:text-primary">Trang chủ</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/products" className="hover:text-primary">Sản phẩm</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 font-medium line-clamp-1">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Product Gallery */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-square rounded-3xl overflow-hidden border border-gray-100 bg-white"
            >
              <img 
                src={mainImage} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[product.thumbnail, ...product.gallery].map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={cn(
                    "aspect-square rounded-xl overflow-hidden border-2 transition-all",
                    mainImage === img ? "border-primary" : "border-transparent hover:border-gray-200"
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">{product.category}</span>
                <span className="text-xs text-gray-400">SKU: {product.sku}</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">{product.name}</h1>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center text-yellow-400">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                </div>
                <span className="text-sm text-gray-500">(128 đánh giá)</span>
                <span className="text-sm text-green-600 font-medium">Còn hàng</span>
              </div>
              <div className="flex items-baseline space-x-4">
                <span className="text-4xl font-bold text-primary">
                  {formatCurrency(product.salePrice || product.price)}
                </span>
                {product.salePrice && (
                  <span className="text-xl text-gray-400 line-through">
                    {formatCurrency(product.price)}
                  </span>
                )}
              </div>
            </div>

            <p className="text-gray-600 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* Attributes (Variable Product) */}
            {product.type === 'variable' && product.attributes?.map((attr) => (
              <div key={attr.name} className="space-y-3">
                <h4 className="font-bold text-gray-900">{attr.name}: <span className="text-primary">{selectedAttributes[attr.name] || 'Chưa chọn'}</span></h4>
                <div className="flex flex-wrap gap-3">
                  {attr.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => handleAttributeSelect(attr.name, opt)}
                      className={cn(
                        "px-4 py-2 rounded-xl border text-sm font-medium transition-all",
                        selectedAttributes[attr.name] === opt 
                          ? "border-primary bg-primary/5 text-primary" 
                          : "border-gray-200 text-gray-600 hover:border-gray-400"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* Quantity & Actions */}
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden w-fit">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-gray-100 transition-colors"
                >
                  -
                </button>
                <span className="px-6 py-3 font-bold text-gray-900 border-x border-gray-200">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
              <button className="flex-1 bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center space-x-2 shadow-lg shadow-primary/20">
                <ShoppingCart className="w-5 h-5" />
                <span>Thêm vào giỏ hàng</span>
              </button>
              <button className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <Heart className="w-6 h-6 text-gray-400" />
              </button>
              <button className="p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                <Share2 className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-100">
              <div className="flex flex-col items-center text-center space-y-2">
                <Truck className="w-6 h-6 text-primary" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Giao hàng nhanh</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Bảo hành 12 tháng</span>
              </div>
              <div className="flex flex-col items-center text-center space-y-2">
                <RotateCcw className="w-6 h-6 text-primary" />
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">30 ngày đổi trả</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Description */}
        <div className="mb-20">
          <div className="border-b border-gray-200 mb-10">
            <div className="flex space-x-12">
              <button className="pb-4 border-b-2 border-primary text-primary font-bold">Mô tả chi tiết</button>
              <button className="pb-4 text-gray-500 hover:text-gray-900 transition-colors">Thông số kỹ thuật</button>
              <button className="pb-4 text-gray-500 hover:text-gray-900 transition-colors">Đánh giá (128)</button>
            </div>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="markdown-body" dangerouslySetInnerHTML={{ __html: product.description }}></div>
          </div>
        </div>

        {/* Related Products */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Sản phẩm liên quan</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
