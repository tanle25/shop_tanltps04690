import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, ChevronDown, LayoutGrid, List } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { cn, formatCurrency } from '../lib/utils';

export default function ProductListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const categoryFilter = searchParams.get('category') || 'all';
  const sortFilter = searchParams.get('sort') || 'newest';
  const searchFilter = searchParams.get('search') || '';

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];

    if (categoryFilter !== 'all') {
      result = result.filter(p => p.category.toLowerCase() === CATEGORIES.find(c => c.slug === categoryFilter)?.name.toLowerCase());
    }

    if (searchFilter) {
      result = result.filter(p => p.name.toLowerCase().includes(searchFilter.toLowerCase()));
    }

    switch (sortFilter) {
      case 'price-asc':
        result.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
    }

    return result;
  }, [categoryFilter, sortFilter, searchFilter]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 space-y-8 shrink-0">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Danh mục
            </h3>
            <div className="space-y-2">
              <button 
                onClick={() => setSearchParams({ ...Object.fromEntries(searchParams), category: 'all' })}
                className={cn(
                  "w-full text-left px-4 py-2 rounded-lg text-sm transition-colors",
                  categoryFilter === 'all' ? "bg-primary text-white font-bold" : "text-gray-600 hover:bg-gray-100"
                )}
              >
                Tất cả sản phẩm
              </button>
              {CATEGORIES.map((cat) => (
                <button 
                  key={cat.id}
                  onClick={() => setSearchParams({ ...Object.fromEntries(searchParams), category: cat.slug })}
                  className={cn(
                    "w-full text-left px-4 py-2 rounded-lg text-sm transition-colors",
                    categoryFilter === cat.slug ? "bg-primary text-white font-bold" : "text-gray-600 hover:bg-gray-100"
                  )}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Khoảng giá</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="p1" className="rounded border-gray-300 text-primary focus:ring-primary" />
                <label htmlFor="p1" className="text-sm text-gray-600">Dưới 5 triệu</label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="p2" className="rounded border-gray-300 text-primary focus:ring-primary" />
                <label htmlFor="p2" className="text-sm text-gray-600">5 - 15 triệu</label>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="p3" className="rounded border-gray-300 text-primary focus:ring-primary" />
                <label htmlFor="p3" className="text-sm text-gray-600">Trên 15 triệu</label>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Trạng thái</h3>
            <div className="flex items-center space-x-2">
              <input type="checkbox" id="stock" className="rounded border-gray-300 text-primary focus:ring-primary" />
              <label htmlFor="stock" className="text-sm text-gray-600">Còn hàng</label>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Toolbar */}
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-sm text-gray-500">
              Hiển thị <span className="font-bold text-gray-900">{filteredProducts.length}</span> sản phẩm
              {searchFilter && <span> cho "{searchFilter}"</span>}
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center bg-gray-100 rounded-lg p-1">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={cn("p-1.5 rounded-md transition-all", viewMode === 'grid' ? "bg-white shadow-sm text-primary" : "text-gray-400")}
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={cn("p-1.5 rounded-md transition-all", viewMode === 'list' ? "bg-white shadow-sm text-primary" : "text-gray-400")}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              <div className="relative">
                <select 
                  value={sortFilter}
                  onChange={(e) => setSearchParams({ ...Object.fromEntries(searchParams), sort: e.target.value })}
                  className="appearance-none pl-4 pr-10 py-2 bg-gray-100 border-none rounded-lg text-sm font-medium focus:ring-2 focus:ring-primary outline-none"
                >
                  <option value="newest">Mới nhất</option>
                  <option value="price-asc">Giá tăng dần</option>
                  <option value="price-desc">Giá giảm dần</option>
                  <option value="popular">Bán chạy nhất</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length > 0 ? (
            <div className={cn(
              "grid gap-6",
              viewMode === 'grid' ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
            )}>
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
              <div className="text-gray-400 mb-4">
                <Search className="w-12 h-12 mx-auto" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
              <p className="text-gray-500">Vui lòng thử lại với từ khóa hoặc bộ lọc khác.</p>
              <button 
                onClick={() => setSearchParams({})}
                className="mt-6 px-6 py-2 bg-primary text-white rounded-lg font-bold"
              >
                Xóa tất cả bộ lọc
              </button>
            </div>
          )}

          {/* Pagination */}
          {filteredProducts.length > 0 && (
            <div className="mt-12 flex justify-center space-x-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100">1</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold">2</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100">3</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100">...</button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-100">10</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
