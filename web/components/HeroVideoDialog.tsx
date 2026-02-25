"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { BorderBeam } from "@/components/aceternity/ui/border-beam";
import { Play, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroVideoDialogProps {
  video: {
    id: string;
    title: string;
    description: string;
    thumbnail: string;
    videoSrc?: string;
    youtubeId?: string;
    duration?: string;
  };
  className?: string;
}

export function HeroVideoDialog({ video, className }: HeroVideoDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className={cn("relative group cursor-pointer", className)}
        onClick={() => setIsOpen(true)}
      >
        <Card className="relative overflow-hidden hover:shadow-2xl transition-all duration-300 group bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700">
          <BorderBeam />

          {/* Thumbnail Container */}
          <div className="relative aspect-video overflow-hidden bg-gray-900">
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-60 group-hover:opacity-70 transition-opacity" />

            {/* Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className="relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity animate-pulse" />
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-white rounded-full flex items-center justify-center shadow-2xl">
                  <Play className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 fill-blue-600 ml-1" />
                </div>
              </motion.div>
            </div>

            {/* Duration Badge */}
            {video.duration && (
              <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs sm:text-sm px-2 py-1 rounded-md font-medium backdrop-blur-sm">
                {video.duration}
              </div>
            )}

            {/* "Watch Now" Badge - appears on hover */}
            <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-blue-600 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg">
                Watch Now
              </div>
            </div>
          </div>

          {/* Content */}
          <CardContent className="p-4 sm:p-5">
            <h3 className="font-bold text-base sm:text-lg mb-2 text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
              {video.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
              {video.description}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Video Dialog/Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl w-full p-0 overflow-hidden bg-black">
          <div className="relative w-full aspect-video bg-black">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Player */}
            {video.youtubeId ? (
              <iframe
                src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&showinfo=0`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                title={video.title}
              />
            ) : (
              <video
                src={video.videoSrc}
                controls
                autoPlay
                className="w-full h-full"
                preload="metadata"
              />
            )}
          </div>

          {/* Video Info */}
          <div className="p-6 bg-gray-900">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-white">
                {video.title}
              </DialogTitle>
              <DialogDescription className="text-gray-400 text-base mt-2">
                {video.description}
              </DialogDescription>
            </DialogHeader>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
