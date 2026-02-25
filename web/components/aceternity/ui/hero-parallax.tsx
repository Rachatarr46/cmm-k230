"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";

export const HeroParallax = ({
  products,
  className = "",
}: {
  products: {
    title: string;
    link: string;
    thumbnail: string;
  }[];
  className?: string;
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const springConfig = { stiffness: 300, damping: 30, bounce: 100 };

  const translateX = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, 1000]),
    springConfig
  );

  const translateXReverse = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, -1000]),
    springConfig
  );

  const rotateX = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [15, 0]),
    springConfig
  );

  const opacity = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [0.2, 1]),
    springConfig
  );

  const rotateZ = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [20, 0]),
    springConfig
  );

  const translateY = useSpring(
    useTransform(scrollYProgress, [0, 0.2], [-700, 500]),
    springConfig
  );

  const firstRow = products.slice(0, 3);
  const secondRow = products.slice(3, 6);
  const thirdRow = products.slice(6, 9);

  return (
    <div
      ref={ref}
      className={`relative flex h-[300vh] flex-col self-auto overflow-hidden py-4 antialiased [perspective:1000px] [transform-style:preserve-3d] ${className}`}
    >
      <div className="relative left-0 top-0 mx-auto w-full max-w-7xl px-4 py-8 md:py-4">
        <h2 className="text-2xl font-bold dark:text-white md:text-7xl">
          The Ultimate <br /> development studio
        </h2>
        <p className="mt-8 max-w-2xl text-base dark:text-neutral-200 md:text-xl">
          We build beautiful products with the latest technologies and frameworks.
          We are a team of passionate developers and designers that love to build
          amazing products.
        </p>
      </div>

      <motion.div
        style={{
          rotateX,
          rotateZ,
          translateY,
          opacity,
        }}
      >
        <motion.div className="mb-20 flex flex-row-reverse space-x-20 space-x-reverse px-4">
          {firstRow.map((product) => (
            <ProductCard
              key={product.title}
              product={product}
              translate={translateX}
            />
          ))}
        </motion.div>

        <motion.div className="mb-20 flex flex-row space-x-20 px-4">
          {secondRow.map((product) => (
            <ProductCard
              key={product.title}
              product={product}
              translate={translateXReverse}
            />
          ))}
        </motion.div>

        <motion.div className="flex flex-row-reverse space-x-20 space-x-reverse px-4">
          {thirdRow.map((product) => (
            <ProductCard
              key={product.title}
              product={product}
              translate={translateX}
            />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

const ProductCard = ({
  product,
  translate,
}: {
  product: {
    title: string;
    link: string;
    thumbnail: string;
  };
  translate: MotionValue<number>;
}) => {
  // Determine object position based on title
  const getObjectPosition = () => {
    if (product.title === "Robot 22") {
      return { objectPosition: "50% 30%" }; // Custom: center horizontal, 30% from top
    }
    if (product.title === "Robot 33") {
      return { objectPosition: "50% 40%" }; // Custom: center horizontal, 40% from top
    }
    return {}; // Default: center
  };

  return (
    <motion.div
      style={{
        x: translate,
      }}
      whileHover={{
        y: -20,
      }}
      className="group/product relative h-[400px] w-[500px] flex-shrink-0 md:h-[450px] md:w-[600px] lg:h-[500px] lg:w-[700px]"
    >
      <img
        src={product.thumbnail}
        height={700}
        width={700}
        style={getObjectPosition()}
        className="absolute inset-0 h-full w-full object-cover rounded-2xl group-hover/product:shadow-2xl"
        alt={product.title}
      />
      <div className="pointer-events-none absolute inset-0 h-full w-full bg-black opacity-0 group-hover/product:opacity-80 rounded-2xl"></div>
      <h2 className="absolute bottom-4 left-4 text-white text-lg md:text-xl font-bold opacity-0 group-hover/product:opacity-100">
        {product.title}
      </h2>
    </motion.div>
  );
};
