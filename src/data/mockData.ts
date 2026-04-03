import { Product, BlogPost, Category } from '../types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Điện thoại', slug: 'dien-thoai', image: 'https://picsum.photos/seed/phone/400/400' },
  { id: '2', name: 'Laptop', slug: 'laptop', image: 'https://picsum.photos/seed/laptop/400/400' },
  { id: '3', name: 'Phụ kiện', slug: 'phu-kien', image: 'https://picsum.photos/seed/acc/400/400' },
  { id: '4', name: 'Đồng hồ', slug: 'dong-ho', image: 'https://picsum.photos/seed/watch/400/400' },
];

export const PRODUCTS: Product[] = Array.from({ length: 20 }).map((_, i) => ({
  id: `${i + 1}`,
  name: `Sản phẩm công nghệ ${i + 1}`,
  slug: `san-pham-cong-nghe-${i + 1}`,
  type: i % 5 === 0 ? 'variable' : 'simple',
  category: CATEGORIES[i % CATEGORIES.length].name,
  price: 15000000 + i * 500000,
  salePrice: i % 3 === 0 ? 12000000 + i * 500000 : undefined,
  shortDescription: 'Đây là mô tả ngắn gọn cho sản phẩm công nghệ hiện đại này.',
  description: '<p>Đây là mô tả chi tiết cho sản phẩm. Sản phẩm có thiết kế sang trọng, hiệu năng mạnh mẽ và nhiều tính năng đột phá.</p><ul><li>Hiệu năng cực đỉnh</li><li>Màn hình sắc nét</li><li>Pin trâu</li></ul>',
  thumbnail: `https://picsum.photos/seed/product${i}/600/600`,
  gallery: [
    `https://picsum.photos/seed/product${i}a/600/600`,
    `https://picsum.photos/seed/product${i}b/600/600`,
    `https://picsum.photos/seed/product${i}c/600/600`,
  ],
  sku: `SKU-${1000 + i}`,
  stock: 10 + i,
  status: 'active',
  createdAt: new Date().toISOString(),
  attributes: i % 5 === 0 ? [
    { name: 'Màu sắc', options: ['Đen', 'Trắng', 'Xanh'] },
    { name: 'Dung lượng', options: ['128GB', '256GB'] }
  ] : undefined,
  variants: i % 5 === 0 ? [
    { id: 'v1', attributes: { 'Màu sắc': 'Đen', 'Dung lượng': '128GB' }, price: 15000000, sku: `SKU-${1000 + i}-B128`, stock: 5 },
    { id: 'v2', attributes: { 'Màu sắc': 'Trắng', 'Dung lượng': '256GB' }, price: 17000000, sku: `SKU-${1000 + i}-W256`, stock: 3 },
  ] : undefined,
}));

export const BLOG_POSTS: BlogPost[] = Array.from({ length: 6 }).map((_, i) => ({
  id: `${i + 1}`,
  title: `Xu hướng công nghệ năm 202${i + 4}`,
  slug: `xu-huong-cong-nghe-202${i + 4}`,
  excerpt: 'Khám phá những xu hướng công nghệ mới nhất sẽ thay đổi thế giới trong tương lai gần.',
  content: '<p>Nội dung chi tiết của bài viết blog về công nghệ. Chúng ta đang sống trong một kỷ nguyên số hóa mạnh mẽ...</p>',
  thumbnail: `https://picsum.photos/seed/blog${i}/800/450`,
  category: 'Tin tức',
  author: 'Admin',
  createdAt: new Date().toISOString(),
}));
