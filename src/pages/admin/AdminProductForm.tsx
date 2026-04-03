import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Save, 
  X, 
  Upload, 
  Plus, 
  Trash2, 
  Settings,
  Image as ImageIcon,
  ChevronRight
} from 'lucide-react';
import { RichTextEditor } from '../../components/RichTextEditor';
import { CATEGORIES, PRODUCTS } from '../../data/mockData';
import { cn } from '../../lib/utils';
import { ProductType, ProductAttribute, ProductVariant } from '../../types';

export default function AdminProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const existingProduct = isEdit ? PRODUCTS.find(p => p.id === id) : null;

  const [productType, setProductType] = useState<ProductType>(existingProduct?.type || 'simple');
  const [description, setDescription] = useState(existingProduct?.description || '');
  const [attributes, setAttributes] = useState<ProductAttribute[]>(existingProduct?.attributes || []);
  const [variants, setVariants] = useState<ProductVariant[]>(existingProduct?.variants || []);

  const addAttribute = () => {
    setAttributes([...attributes, { name: '', options: [] }]);
  };

  const removeAttribute = (index: number) => {
    setAttributes(attributes.filter((_, i) => i !== index));
  };

  const updateAttributeName = (index: number, name: string) => {
    const newAttrs = [...attributes];
    newAttrs[index].name = name;
    setAttributes(newAttrs);
  };

  const addOption = (index: number, option: string) => {
    if (!option.trim()) return;
    const newAttrs = [...attributes];
    if (!newAttrs[index].options.includes(option)) {
      newAttrs[index].options.push(option);
      setAttributes(newAttrs);
    }
  };

  const removeOption = (attrIndex: number, optIndex: number) => {
    const newAttrs = [...attributes];
    newAttrs[attrIndex].options = newAttrs[attrIndex].options.filter((_, i) => i !== optIndex);
    setAttributes(newAttrs);
  };

  return (
    <div className="p-8 pb-24 max-w-6xl mx-auto">
      {/* Header Actions */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{isEdit ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}</h2>
          <p className="text-sm text-gray-500">Điền đầy đủ thông tin bên dưới để {isEdit ? 'cập nhật' : 'tạo'} sản phẩm.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => navigate('/admin/products')}
            className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Hủy bỏ
          </button>
          <button className="px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center space-x-2 hover:bg-primary-dark transition-all shadow-lg shadow-primary/20">
            <Save className="w-5 h-5" />
            <span>Lưu sản phẩm</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Main Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Basic Info */}
          <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Thông tin cơ bản</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Tên sản phẩm</label>
                <input 
                  type="text" 
                  defaultValue={existingProduct?.name}
                  placeholder="Nhập tên sản phẩm..." 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-primary transition-all"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Slug (Đường dẫn)</label>
                  <input 
                    type="text" 
                    defaultValue={existingProduct?.slug}
                    placeholder="san-pham-moi" 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-primary transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Danh mục</label>
                  <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-primary transition-all appearance-none">
                    {CATEGORIES.map(cat => <option key={cat.id} selected={existingProduct?.category === cat.name}>{cat.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Mô tả ngắn</label>
                <textarea 
                  rows={3}
                  defaultValue={existingProduct?.shortDescription}
                  placeholder="Nhập mô tả ngắn gọn về sản phẩm..." 
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-primary transition-all resize-none"
                />
              </div>
            </div>
          </section>

          {/* Description Editor */}
          <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Mô tả chi tiết</h3>
            <RichTextEditor value={description} onChange={setDescription} />
          </section>

          {/* Product Type & Inventory */}
          <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-lg font-bold text-gray-900">Loại sản phẩm & Dữ liệu</h3>
              <div className="flex bg-gray-100 p-1 rounded-xl">
                <button 
                  onClick={() => setProductType('simple')}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-sm font-bold transition-all",
                    productType === 'simple' ? "bg-white text-primary shadow-sm" : "text-gray-500"
                  )}
                >
                  Sản phẩm thường
                </button>
                <button 
                  onClick={() => setProductType('variable')}
                  className={cn(
                    "px-4 py-1.5 rounded-lg text-sm font-bold transition-all",
                    productType === 'variable' ? "bg-white text-primary shadow-sm" : "text-gray-500"
                  )}
                >
                  Sản phẩm biến thể
                </button>
              </div>
            </div>

            {productType === 'simple' ? (
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Giá bán (VND)</label>
                  <input type="number" defaultValue={existingProduct?.price} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-primary transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Giá khuyến mãi (VND)</label>
                  <input type="number" defaultValue={existingProduct?.salePrice} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-primary transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">SKU</label>
                  <input type="text" defaultValue={existingProduct?.sku} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-primary transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Số lượng tồn kho</label>
                  <input type="number" defaultValue={existingProduct?.stock} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-primary transition-all" />
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {/* Attributes Management */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-gray-900">Thuộc tính sản phẩm</h4>
                    <button 
                      onClick={addAttribute}
                      className="text-sm text-primary font-bold flex items-center space-x-1 hover:underline"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Thêm thuộc tính</span>
                    </button>
                  </div>
                  
                  <div className="space-y-4">
                    {attributes.map((attr, idx) => (
                      <div key={idx} className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-4">
                        <div className="flex items-center justify-between">
                          <input 
                            type="text" 
                            value={attr.name}
                            onChange={(e) => updateAttributeName(idx, e.target.value)}
                            placeholder="Tên thuộc tính (VD: Màu sắc, Size...)"
                            className="bg-transparent border-none font-bold text-gray-900 outline-none placeholder:text-gray-400"
                          />
                          <button onClick={() => removeAttribute(idx)} className="text-red-400 hover:text-red-600">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {attr.options.map((opt, optIdx) => (
                            <span key={optIdx} className="px-3 py-1 bg-white border border-gray-200 rounded-lg text-xs font-medium flex items-center space-x-2">
                              <span>{opt}</span>
                              <button onClick={() => removeOption(idx, optIdx)} className="text-gray-400 hover:text-red-500">
                                <X className="w-3 h-3" />
                              </button>
                            </span>
                          ))}
                          <input 
                            type="text" 
                            placeholder="Thêm lựa chọn..."
                            className="px-3 py-1 bg-white border border-dashed border-gray-300 rounded-lg text-xs outline-none focus:border-primary"
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                addOption(idx, e.currentTarget.value);
                                e.currentTarget.value = '';
                              }
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Variants Preview Placeholder */}
                <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex items-center space-x-3 text-blue-600 mb-2">
                    <Settings className="w-5 h-5" />
                    <h4 className="font-bold">Quản lý biến thể</h4>
                  </div>
                  <p className="text-sm text-blue-600/80">
                    Hệ thống sẽ tự động tạo các biến thể dựa trên thuộc tính bạn đã thêm. Bạn có thể chỉnh sửa giá và tồn kho cho từng biến thể sau khi lưu thuộc tính.
                  </p>
                </div>
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Media & Status */}
        <div className="space-y-8">
          {/* Status */}
          <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Trạng thái</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-emerald-50 border border-emerald-100 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className="text-sm font-bold text-emerald-700">Đang hoạt động</span>
                </div>
                <button className="text-xs font-bold text-emerald-600 hover:underline">Thay đổi</button>
              </div>
              <button className="w-full py-3 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:bg-gray-50 transition-colors">
                Lưu bản nháp
              </button>
            </div>
          </section>

          {/* Media */}
          <section className="bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-gray-900 border-b border-gray-100 pb-4">Hình ảnh</h3>
            
            {/* Thumbnail */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-gray-700">Ảnh đại diện</label>
              <div className="aspect-square rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center space-y-2 group hover:border-primary transition-all cursor-pointer overflow-hidden relative">
                {existingProduct?.thumbnail ? (
                  <img src={existingProduct.thumbnail} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                ) : (
                  <>
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                      <Upload className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium text-gray-500">Tải ảnh lên</span>
                  </>
                )}
              </div>
            </div>

            {/* Gallery */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-gray-700">Thư viện ảnh</label>
              <div className="grid grid-cols-3 gap-2">
                {existingProduct?.gallery.map((img, i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden border border-gray-200 relative group">
                    <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <button className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
                <button className="aspect-square rounded-lg border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition-all">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
