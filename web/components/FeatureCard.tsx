"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { BorderBeam } from "@/components/aceternity/ui/border-beam";
import { Feature } from "@/data/features";

interface FeatureCardProps {
  feature: Feature;
  index: number;
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Card className="relative h-full hover:shadow-xl transition-all duration-300 group cursor-pointer overflow-hidden">
        <BorderBeam />

        {/* Gradient background on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 opacity-0 group-hover:opacity-5 transition-opacity duration-300" />

        <CardContent className="p-6 relative">
          {/* Icon */}
          <div className="inline-flex p-3 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 mb-4">
            <span className="text-2xl">{feature.icon}</span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-xl mb-2 text-gray-900 dark:text-white">
            {feature.title}
          </h3>

          {/* Value */}
          <div className="text-3xl font-bold mb-3 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
            {feature.value}
          </div>

          {/* Description */}
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            {feature.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
