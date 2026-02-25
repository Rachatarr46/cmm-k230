"use client";

import Image from "next/image";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Ripple } from "@/components/ui/ripple";
import { HeroParallax } from "@/components/aceternity/ui/hero-parallax";
import { HeroHighlight } from "@/components/aceternity/ui/hero-highlight";
import { Sparkles } from "@/components/aceternity/ui/sparkles";
import { TextGenerateEffect } from "@/components/aceternity/ui/text-generate-effect";
import { BentoFeatureCard } from "@/components/BentoFeatureCard";
import { UseCaseCard } from "@/components/UseCaseCard";
import { QuickStartCard } from "@/components/QuickStartCard";
import { HeroVideoDialog } from "@/components/HeroVideoDialog";
import { GridPattern } from "@/components/aceternity/ui/grid-pattern";
import { DotPattern } from "@/components/aceternity/ui/dot-pattern";
import { Meteors } from "@/components/aceternity/ui/meteor";
import { features } from "@/data/features";
import { useCases } from "@/data/use-cases";
import { quickStartSteps } from "@/data/quick-start";
import { videos } from "@/data/videos";

export default function Home() {
  const products = [
    {
      title: "Robot 11",
      link: "",
      thumbnail: "/robot-11.jpg",
    },
    {
      title: "Robot 22",
      link: "",
      thumbnail: "/robot-22.jpg",
    },
    {
      title: "Robot 33",
      link: "",
      thumbnail: "/robot-33.jpg",
    },
    {
      title: "Robot 11",
      link: "",
      thumbnail: "/robot-11.jpg",
    },
    {
      title: "Robot 22",
      link: "",
      thumbnail: "/robot-22.jpg",
    },
    {
      title: "Robot 33",
      link: "",
      thumbnail: "/robot-33.jpg",
    },
    {
      title: "Robot 11",
      link: "",
      thumbnail: "/robot-11.jpg",
    },
    {
      title: "Robot 22",
      link: "",
      thumbnail: "/robot-22.jpg",
    },
    {
      title: "Robot 33",
      link: "",
      thumbnail: "/robot-33.jpg",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <HeroHighlight className="relative text-center px-4 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto">
          <Sparkles>
            <TextGenerateEffect
              words="Welcome to CMM-K230 Board"
              className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-4 sm:mb-6"
            />
          </Sparkles>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 dark:text-gray-400 mb-8 sm:mb-12 mt-4 sm:mt-8">
            Canmv K230 AI SoC Development Board
          </p>

          {/* Board Image */}
          <div className="flex justify-center my-8 sm:my-12">
            <div className="relative w-full max-w-3xl px-4">
              <div className="relative overflow-visible p-8">
                <Ripple />
                <Image
                  src="/k230-k.png"
                  alt="Canmv K230 Board"
                  width={800}
                  height={500}
                  className="w-full h-auto relative z-10"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Quick Links with Alert Dialog */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-black text-white hover:bg-gray-800 text-base sm:text-lg border-2 border-white shadow-lg">
                  View Specifications
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>K230 Specifications</AlertDialogTitle>
                  <AlertDialogDescription>
                    View detailed specifications of the Canmv K230 AI SoC Development Board.
                    Would you like to proceed to the specifications page?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogAction asChild>
                    <a href="/specs" className="inline-flex h-10 items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
                      Go to Specifications
                    </a>
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>

            <a href="/gpio-introduction">
              <Button className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white dark:bg-black text-black dark:text-white border-2 border-black dark:border-white hover:bg-gray-100 dark:hover:bg-gray-900 text-base sm:text-lg">
                Learn GPIO
              </Button>
            </a>
          </div>
        </div>
      </HeroHighlight>

      {/* Key Features Section - Bento Grid */}
      <section className="relative py-12 sm:py-16 md:py-24 px-4 bg-white dark:bg-black">
        <div className="absolute inset-0 opacity-40 dark:opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">
              Powerful Features
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
              Experience next-generation AI performance with cutting-edge hardware specifications
            </p>
          </div>

          {/* Asymmetrical Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 auto-rows-auto">
            {features.map((feature, index) => (
              <BentoFeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* What You Can Build Section */}
      <section className="relative py-12 sm:py-16 md:py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <Sparkles>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">
                What You Can Build
              </h2>
            </Sparkles>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
              Explore endless possibilities with K230's powerful AI capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {useCases.map((useCase, index) => (
              <UseCaseCard key={useCase.title} useCase={useCase} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Video Gallery Section */}
      <section className="relative py-12 sm:py-16 md:py-20 px-4 bg-gradient-to-b from-white to-gray-50 dark:from-black dark:to-gray-900">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-30 dark:opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0,0,0,0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0,0,0,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <Sparkles>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-2 sm:mb-4">
                Watch & Learn
              </h2>
            </Sparkles>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4">
              See K230 AI Board in action - Building autonomous robot cars from scratch
            </p>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {videos.map((video) => (
              <HeroVideoDialog key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* Hero Parallax - Product Showcase */}
      <HeroParallax products={products} />
    </>
  );
}
