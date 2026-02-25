"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { BorderBeam } from "@/components/aceternity/ui/border-beam";
import { WorldMap } from "@/components/aceternity/ui/world-map";
import { DottedMap } from "@/components/ui/dotted-map";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { Feature } from "@/data/features";
import { Play, Film, Camera, Video, Sparkles, Zap } from "lucide-react";

interface BentoFeatureCardProps {
  feature: Feature;
  index: number;
}

export function BentoFeatureCard({ feature, index }: BentoFeatureCardProps) {
  const isLarge = feature.size === "large";
  const hasWorldMap = feature.title === "AI Performance" || feature.title === "Video Capabilities";
  const hasDottedMap = feature.title === "AI Models";
  const hasOrbitingCircles = feature.title === "Video Capabilities";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={feature.span || ""}
    >
      <Card
        className={`
          relative overflow-hidden
          bg-gray-50 dark:bg-zinc-950
          border-2 border-gray-200 dark:border-zinc-800
          hover:border-gray-300 dark:hover:border-zinc-600
          transition-all duration-300 group
          h-[220px] sm:h-[280px] md:h-[320px]
          shadow-lg dark:shadow-2xl
        `}
      >
        <BorderBeam />

        {/* World Map Background for specific cards */}
        {hasWorldMap && (
          <WorldMap className="opacity-10 dark:opacity-20" dotSize={1} dotColor="rgba(0, 0, 0, 0.1)" />
        )}

        {/* Dotted Map Background for AI Models card */}
        {hasDottedMap && (
          <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-60 dark:opacity-70 overflow-hidden">
            <DottedMap
              width={300}
              height={150}
              dotRadius={1}
              className="text-gray-600 dark:text-gray-300"
            />
          </div>
        )}

        {/* Orbiting Circles Background for Video Capabilities card */}
        {hasOrbitingCircles && (
          <div className="absolute inset-0 z-0 opacity-50 dark:opacity-60 overflow-hidden pointer-events-none">
            <div className="absolute right-0 bottom-0 w-80 h-140 flex items-center justify-center">
              {/* Outer Circle */}
              <OrbitingCircles
                duration={25}
                radius={150}
                path={true}
                iconSize={45}
                reverse={false}
                className="opacity-100"
                pathClassName="stroke-black dark:stroke-white stroke-1"
              >
                <div className="h-10 w-10 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center shadow-lg">
                  <Play className="h-5 w-5 text-white dark:text-gray-900 fill-white dark:fill-gray-900" />
                </div>
                <div className="h-10 w-10 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center shadow-lg">
                  <Video className="h-5 w-5 text-white dark:text-gray-900" />
                </div>
                <div className="h-10 w-10 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center shadow-lg">
                  <Camera className="h-5 w-5 text-white dark:text-gray-900" />
                </div>
                <div className="h-10 w-10 rounded-full bg-gray-900 dark:bg-white flex items-center justify-center shadow-lg">
                  <Film className="h-5 w-5 text-white dark:text-gray-900" />
                </div>
              </OrbitingCircles>

              {/* Inner Circle */}
              <OrbitingCircles
                duration={18}
                radius={100}
                path={true}
                iconSize={35}
                reverse={true}
                className="opacity-100"
                pathClassName="stroke-black dark:stroke-white stroke-1"
              >
                <div className="h-8 w-8 rounded-full bg-gray-700 dark:bg-gray-300 shadow-md flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-white dark:text-gray-900" />
                </div>
                <div className="h-8 w-8 rounded-full bg-gray-700 dark:bg-gray-300 shadow-md flex items-center justify-center">
                  <Zap className="h-4 w-4 text-white dark:text-gray-900" />
                </div>
                <div className="h-8 w-8 rounded-full bg-gray-700 dark:bg-gray-300 shadow-md flex items-center justify-center">
                  <Play className="h-4 w-4 text-white dark:text-gray-900" />
                </div>
              </OrbitingCircles>
            </div>
          </div>
        )}

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }} />
        </div>

        {/* Content */}
        <div className="relative z-10 p-4 sm:p-5 md:p-6 h-full flex flex-col">
          {/* Icon */}
          <div className="inline-flex p-2 sm:p-3 rounded-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 mb-3 sm:mb-4 w-fit group-hover:border-gray-300 dark:group-hover:border-gray-600 transition-colors shadow-sm">
            <div className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
              {feature.icon}
            </div>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-base sm:text-lg mb-1.5 sm:mb-2 text-gray-900 dark:text-white group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
            {feature.title}
          </h3>

          {/* Value - prominent */}
          <div className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-3 text-gray-900 dark:text-white">
            {feature.value}
          </div>

          {/* Description */}
          <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 leading-relaxed flex-1">
            {feature.description}
          </p>
        </div>

        {/* Hover overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-100/0 via-gray-100/0 to-gray-200/0 dark:from-gray-800/0 dark:via-gray-800/0 dark:to-gray-700/0 group-hover:from-gray-100/50 group-hover:via-gray-100/20 group-hover:to-gray-200/50 dark:group-hover:from-gray-800/20 dark:group-hover:via-gray-800/0 dark:group-hover:to-gray-700/30 transition-all duration-300 pointer-events-none" />
      </Card>
    </motion.div>
  );
}
