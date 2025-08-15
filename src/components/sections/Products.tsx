'use client';

import React from 'react';
import { ReactCompareSlider } from 'react-compare-slider';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Product, products } from '@/data/products';

const ProductCard = ({ product }: { product: Product }) => {
  const [imagesLoadedCount, setImagesLoadedCount] = React.useState(0);

  const handleImageLoaded = React.useCallback(() => {
    setImagesLoadedCount((prev) => prev + 1);
  }, []);

  const allImagesLoaded = imagesLoadedCount >= 2;

  React.useEffect(() => {
    // Reset loaded count when product changes
    setImagesLoadedCount(0);
  }, [product.id]);

  return (
    <Link
      href={`/products/${product.id}`}
      className="block group cursor-pointer"
    >
      <div
        id={product.id}
        className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col transition-all duration-300 group-hover:shadow-lg group-hover:scale-[1.02] group-hover:border-accent/20"
      >
        <div className="aspect-square w-full relative overflow-hidden">
          <div
            className="w-full h-full transition-opacity duration-300 ease-in-out"
            style={{ opacity: allImagesLoaded ? 1 : 0 }}
          >
            <ReactCompareSlider
              itemOne={
                <Image
                  src={product.originalImage}
                  alt={`Оригинал - ${product.name}`}
                  layout="fill"
                  objectFit="cover"
                  onLoadingComplete={handleImageLoaded}
                  onError={handleImageLoaded}
                  priority={false}
                />
              }
              itemTwo={
                <Image
                  src={product.analyzedImage}
                  alt={`Анализ ИИ - ${product.name}`}
                  layout="fill"
                  objectFit="cover"
                  onLoadingComplete={handleImageLoaded}
                  onError={handleImageLoaded}
                  priority={false}
                />
              }
              className="w-full h-full"
              changePositionOnHover={false}
              onlyHandleDraggable={true}
              style={
                {
                  touchAction: 'pan-y pinch-zoom',
                } as React.CSSProperties
              }
            />
          </div>
          {!allImagesLoaded && (
            <div className="absolute inset-0 w-full h-full bg-gray-200 animate-pulse z-10" />
          )}

          {/* Overlay button */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium shadow-lg">
              Подробнее
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-text group-hover:text-accent transition-colors duration-300 flex-1">
              {product.name}
            </h3>
            <ArrowUpRight className="w-5 h-5 text-text-light group-hover:text-accent transition-colors duration-300 flex-shrink-0 ml-2" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export const Products = () => {
  return (
    <section id="products" className="py-10 md:py-16 bg-primary-bg">
      <div className="container-custom">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
          Продукты
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
