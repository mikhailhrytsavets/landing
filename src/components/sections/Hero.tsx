'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '@/data/products';

interface Tile {
  id: string;
  src: string | StaticImageData;
  alt: string;
  textLines: string[];
}

const TILE_LAYOUTS = [
  'col-span-2 row-span-1 md:row-span-2', // Большая плитка
  'col-span-1 row-span-1', // Маленький квадрат 2
  'col-span-1 row-span-1', // Маленький квадрат 3
  'hidden md:block col-span-1 row-span-1', // Маленький квадрат 4 (скрыт на мобильных)
  'hidden md:block col-span-1 row-span-1', // Маленький квадрат 5 (скрыт на мобильных)
];

const UPDATE_ORDER = [0, 1, 3, 2, 4];

const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const createTile = (
  product: (typeof products)[0],
  position: number,
  counter: number,
): Tile => ({
  id: `${product.id}-${position}-${counter}`,
  src: product.analyzedImage,
  alt: product.name,
  textLines: product.name.split(' '),
});

const ImageTile = ({
  id,
  src,
  alt,
  textLines,
}: {
  id: string;
  src: string | StaticImageData;
  alt: string;
  textLines: string[];
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.a
      href={`#${id.split('-')[0]}`}
      className="absolute inset-0 group rounded-2xl overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 1.0 } }}
      exit={{ opacity: 0, transition: { duration: 0.5, delay: 1.0 } }}
    >
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        quality={100}
        placeholder="blur"
        className="object-cover transition-transform duration-400 group-hover:scale-105"
        onLoad={() => setIsLoaded(true)}
      />
      <motion.div
        className="absolute inset-0 bg-black/50 flex items-center justify-center p-2"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <p className="text-white font-bold text-center uppercase leading-tight text-sm md:text-base lg:text-lg">
          {textLines.map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </p>
      </motion.div>
    </motion.a>
  );
};

export const Hero = () => {
  const [visibleTiles, setVisibleTiles] = useState<Tile[]>([]);
  const counterRef = useRef(0);
  const currentPositionRef = useRef(0);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const initialShuffledProducts = shuffleArray(products);
    const initialTiles = initialShuffledProducts
      .slice(0, 5)
      .map((product, index) =>
        createTile(product, index, counterRef.current++),
      );
    setVisibleTiles(initialTiles);

    const interval = setInterval(() => {
      if (isHoveringRef.current) return;

      setVisibleTiles((currentTiles) => {
        if (currentTiles.length === 0) return [];

        const positionIndex = currentPositionRef.current;
        const randomPosition = UPDATE_ORDER[positionIndex];
        currentPositionRef.current =
          (currentPositionRef.current + 1) % UPDATE_ORDER.length;

        const currentProductIds = currentTiles.map(
          (tile) => tile.id.split('-')[0],
        );
        const availableProducts = products.filter(
          (p) => !currentProductIds.includes(p.id),
        );

        if (availableProducts.length === 0) {
          return currentTiles;
        }

        const newProduct = shuffleArray(availableProducts)[0];

        const newTiles = [...currentTiles];
        newTiles[randomPosition] = createTile(
          newProduct,
          randomPosition,
          counterRef.current++,
        );

        return newTiles;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="main" className="pt-28 md:pt-32 pb-10 md:pb-16 bg-primary-bg">
      <div className="container-custom">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-0">
            {/* Left content area */}
            <div className="flex flex-col justify-center px-4 sm:px-6 lg:px-8 py-6 md:py-16 lg:py-20 text-center md:text-left order-2 md:order-1">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text mb-6">
                ИИ для анализа
                <br />
                медицинских изображений
              </h1>
              <p className="text-lg sm:text-xl text-text-light mb-10 max-w-lg mx-auto md:mx-0">
                Модели основаны на 2,5 миллионах исследований, размеченных
                квалифицированными врачами.
              </p>
              <div className="flex flex-col gap-4 max-w-sm mx-auto md:mx-0">
                <a
                  href="https://platform.prolight.ru/sign-up"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-center w-full bg-accent text-white hover:bg-accent-dark transition-colors duration-300 px-8 py-4 rounded-full text-lg font-medium"
                >
                  Попробовать бесплатно
                </a>
                <a
                  href="http://platform.prolight.ru/demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-center w-full bg-white text-accent border-2 border-accent hover:bg-accent/10 transition-colors duration-300 px-8 py-4 rounded-full text-lg font-medium"
                >
                  Посмотреть примеры
                </a>
              </div>
            </div>

            {/* Right medical images area */}
            <div
              className="grid grid-cols-2 md:grid-cols-4 grid-rows-2 gap-2 px-4 md:pl-0 md:pr-6 lg:pr-10 py-6 md:py-16 lg:py-20 min-h-[500px] md:min-h-[550px] order-1 md:order-2"
              onMouseEnter={() => (isHoveringRef.current = true)}
              onMouseLeave={() => (isHoveringRef.current = false)}
            >
              {visibleTiles.map((tile, index) => (
                <motion.div
                  key={index}
                  className={`${TILE_LAYOUTS[index]} relative`}
                >
                  <AnimatePresence>
                    <ImageTile
                      key={tile.id}
                      id={tile.id}
                      src={tile.src}
                      alt={tile.alt}
                      textLines={tile.textLines}
                    />
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
