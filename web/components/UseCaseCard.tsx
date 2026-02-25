"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { BorderBeam } from "@/components/aceternity/ui/border-beam";
import { UseCase } from "@/data/use-cases";

interface UseCaseCardProps {
  useCase: UseCase;
  index: number;
}

export function UseCaseCard({ useCase, index }: UseCaseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link href={useCase.link}>
        <Card className="relative h-full hover:shadow-2xl transition-all duration-300 group cursor-pointer overflow-hidden">
          <BorderBeam />

          {/* Image Container */}
          <div className="relative h-48 overflow-hidden">
            <Image
              src={useCase.image}
              alt={useCase.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-blue-500 to-purple-500 opacity-20" />
          </div>

          <CardContent className="p-4 sm:p-5 md:p-6">
            {/* Title */}
            <h3 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {useCase.title}
            </h3>

            {/* Description */}
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3 sm:mb-4">
              {useCase.description}
            </p>

            {/* Learn More Link */}
            <div className="text-xs sm:text-sm font-semibold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent flex items-center gap-2">
              Learn More
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
