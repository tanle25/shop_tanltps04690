import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../lib/utils';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const discount = product.salePrice 
    ? Math.round(((product.price - product.salePrice) / product.price) * 100) 
    : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 flex flex-col h-full"
    >
      <Link to={`/products/${product.slug}`} className="block relative aspect-square overflow-hidden shrink-0">
        <img 
          src={product.thumbnail} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {discount > 0 && (
          <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">
            -{discount}%
          </div>
        )}
      </Link>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-bold text-primary uppercase tracking-wider bg-primary/5 px-2 py-0.5 rounded">
            {product.category}
          </span>
          {product.stock > 0 && (
            <div className="flex items-center text-[10px] text-emerald-600 font-medium">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              Còn hàng
            </div>
          )}
        </div>

        <Link to={`/products/${product.slug}`} className="block font-bold text-gray-900 hover:text-primary transition-colors line-clamp-2 text-lg mb-2 leading-tight">
          {product.name}
        </Link>

        <p className="text-sm text-gray-500 line-clamp-2 mb-4 flex-1">
          {product.shortDescription}
        </p>

        <div className="flex items-center space-x-2 mb-5">
          <span className="text-xl font-bold text-primary">
            {formatCurrency(product.salePrice || product.price)}
          </span>
          {product.salePrice && (
            <span className="text-sm text-gray-400 line-through">
              {formatCurrency(product.price)}
            </span>
          )}
        </div>
        
        <button className="w-full py-3 bg-primary hover:bg-primary-dark text-white text-sm font-bold rounded-xl transition-all flex items-center justify-center space-x-2 shadow-sm hover:shadow-md active:scale-[0.98]">
          <ShoppingCart className="w-4 h-4" />
          <span>Mua ngay</span>
        </button>
      </div>
    </motion.div>
  );
}
