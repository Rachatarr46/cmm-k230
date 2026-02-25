"use client";

import Link from "next/link";
import { HeroHighlight } from "@/components/aceternity/ui/hero-highlight";
import { Sparkles } from "@/components/aceternity/ui/sparkles";
import { TextGenerateEffect } from "@/components/aceternity/ui/text-generate-effect";
import { motion } from "framer-motion";

type Product = {
  id: number;
  title: string;
  description: string;
  price: string;
  originalPrice: string;
  discount: number;
  image: string;
};

export default function OrderPage() {
  const products: Product[] = [
    {
      id: 1,
      title: "CMM-K230 Board",
      description: "บอร์ดพัฒนา AI SoC รุ่น K230 สำหรับโปรเจกต์ AI",
      price: "5,990",
      originalPrice: "7,990",
      discount: 25,
      image: "/k230-product.png",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <HeroHighlight className="relative text-center px-3 py-3 sm:py-4 md:py-6">
        <div className="max-w-4xl mx-auto">
          <Sparkles>
            <TextGenerateEffect
              words="สั่งซื้อสินค้า"
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-3 md:mb-4"
            />
          </Sparkles>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-gray-600 dark:text-gray-400 mb-3 sm:mb-4 md:mb-6 mt-1 sm:mt-2 md:mt-4">
            เลือกซื้อสินค้าและอุปกรณ์สำหรับโปรเจกต์ของคุณ
          </p>
        </div>
      </HeroHighlight>

      {/* Products Grid */}
      <section className="relative px-3 sm:px-4 py-6 sm:py-8 md:py-12 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const ProductCard = ({ product }: { product: Product }) => {
  return (
    <div className="group">
      <motion.div
        whileHover={{
          y: -8,
        }}
        className="relative h-[280px] sm:h-[320px] md:h-[350px] lg:h-[400px] w-full rounded-xl sm:rounded-2xl overflow-hidden bg-gray-100 dark:bg-gray-900 pointer-events-none cursor-not-allowed"
      >
        {/* Background Image */}
        <img
          src={product.image}
          alt={product.title}
          className="absolute inset-0 h-full w-full object-contain p-4 sm:p-6 md:p-8 bg-gray-100 dark:bg-gray-900"
        />

        {/* Always visible overlay on mobile, hover on desktop */}
        <div className="absolute inset-0 h-full w-full bg-gradient-to-t from-black/30 via-black/20 to-transparent rounded-xl sm:rounded-2xl"></div>

        {/* Content - Always visible */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6 text-white">
          <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-1 sm:mb-2">
            {product.title}
          </h3>
          <p className="text-xs sm:text-sm md:text-base text-gray-200 mb-2 sm:mb-3 md:mb-4 line-clamp-2">
            {product.description}
          </p>
          <div className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold text-orange-400">
            ฿{product.price}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
