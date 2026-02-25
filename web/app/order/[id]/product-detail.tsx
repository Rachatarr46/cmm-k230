"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  rating: number;
  reviews: number;
  sold: number;
  images: string[];
  description: string;
  specifications: Array<{ label: string; value: string }>;
}

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 dark:bg-gray-900 px-3 sm:px-4 py-2 sm:py-3">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 truncate">
            หน้าแรก &gt; สั่งซื้อสินค้า &gt; {product.name}
          </p>
        </div>
      </div>

      {/* Product Detail Section */}
      <div className="bg-white dark:bg-black px-3 sm:px-4 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Left: Images */}
            <div className="space-y-3 sm:space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square bg-gray-100 dark:bg-gray-900 rounded-lg overflow-hidden border">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-contain p-4 sm:p-6 md:p-8"
                />
              </div>

              {/* Thumbnail Images */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative aspect-square bg-gray-100 dark:bg-gray-900 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === idx
                        ? "border-black dark:border-white"
                        : "border-transparent hover:border-gray-300 dark:hover:border-gray-700"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      fill
                      className="object-contain p-2 sm:p-3"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="space-y-4 sm:space-y-6">
              {/* Product Name */}
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
                  {product.name}
                </h1>
              </div>

              {/* Price Section */}
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-3 sm:p-4 space-y-2">
                {product.discount > 0 && (
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="bg-orange-500 text-white text-xs sm:text-sm font-semibold px-2 py-1 rounded">
                      {product.discount}%
                    </span>
                    <span className="text-gray-600 dark:text-gray-400 line-through text-base sm:text-lg">
                      ฿{product.originalPrice.toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-bold text-orange-600 dark:text-orange-400">
                    ฿{product.price.toLocaleString()}
                  </span>
                  <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                    ต่อชิ้น
                  </span>
                </div>
              </div>

              {/* Rating & Sold */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                  <span className="text-gray-900 dark:text-white font-semibold">
                    {product.rating}
                  </span>
                </div>
                <span className="text-gray-600 dark:text-gray-400">
                  |
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                  {product.reviews.toLocaleString()} รีวิว
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                  |
                </span>
                <span className="text-gray-600 dark:text-gray-400">
                  {product.sold.toLocaleString()} ขายแล้ว
                </span>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200 dark:border-gray-800"></div>

              {/* Quantity Selector */}
              <div className="space-y-2">
                <p className="text-gray-700 dark:text-gray-300 font-medium text-sm sm:text-base">
                  จำนวน
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                  <div className="flex items-center border-2 border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 sm:px-4 py-2 text-lg sm:text-xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 sm:w-20 text-center py-2 border-x border-gray-300 dark:border-gray-700 bg-white dark:bg-black text-gray-900 dark:text-white text-sm sm:text-base"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 sm:px-4 py-2 text-lg sm:text-xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">
                    มีสินค้าทั้งหมด 999 ชิ้น
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="flex-1 h-12 sm:h-14 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-base sm:text-lg border-2 border-orange-500"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  เพิ่มลงตะกร้า
                </Button>
                <a
                  href="https://line.me/ti/p/~@chiangmaimaker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 sm:h-14 bg-black dark:bg-white text-white dark:text-black hover:bg-gray-800 dark:hover:bg-gray-200 font-semibold text-base sm:text-lg border-2 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md transition-all cursor-pointer"
                >
                  ซื้อเลย
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="bg-white dark:bg-black px-4 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
            รายละเอียดสินค้า
          </h2>
          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 sm:p-6">
            <pre className="whitespace-pre-wrap font-sans text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
              {product.description}
            </pre>
          </div>
        </div>
      </div>

      {/* Specifications */}
      {product.specifications && (
        <div className="bg-white dark:bg-black px-4 py-8">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6">
              รายละเอียดเฉพาะ
            </h2>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg divide-y divide-gray-200 dark:divide-gray-800">
              {product.specifications.map((spec, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 sm:p-4">
                  <span className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                    {spec.label}
                  </span>
                  <span className="text-gray-900 dark:text-white font-medium text-sm sm:text-base sm:col-span-2">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
