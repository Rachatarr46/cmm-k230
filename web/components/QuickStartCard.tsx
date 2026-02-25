"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { BorderBeam } from "@/components/aceternity/ui/border-beam";
import { Highlight } from "@/components/aceternity/ui/highlight";
import { QuickStartStep } from "@/data/quick-start";

interface QuickStartCardProps {
  step: QuickStartStep;
  index: number;
}

export function QuickStartCard({ step, index }: QuickStartCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <Link href={step.link}>
        <Card className="relative hover:shadow-xl transition-all duration-300 group cursor-pointer">
          <BorderBeam />

          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              {/* Step Number */}
              <div className="flex-shrink-0">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform">
                  {step.step}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* Icon + Title */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{step.icon}</span>
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {step.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-3">
                  {step.description}
                </p>

                {/* Arrow Indicator */}
                <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
                  <span>Get Started</span>
                  <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
