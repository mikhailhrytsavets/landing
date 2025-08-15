'use client';

import React, {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
} from 'react';
import { createPortal } from 'react-dom';
import { ReactCompareSlider } from 'react-compare-slider';
import { Maximize2, X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import { type Product } from '@/data/products';

type ImageStatus = 'loading' | 'loaded' | 'error';

interface ImageComparisonProps {
  product: Product;
  className?: string;
}

export default function ImageComparison({
  product,
  className = '',
}: ImageComparisonProps) {
  const [originalImageStatus, setOriginalImageStatus] =
    useState<ImageStatus>('loading');
  const [analyzedImageStatus, setAnalyzedImageStatus] =
    useState<ImageStatus>('loading');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [transformOrigin, setTransformOrigin] = useState('center center');
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const mouseDownTargetRef = useRef<EventTarget | null>(null);

  const allImagesLoaded =
    originalImageStatus === 'loaded' && analyzedImageStatus === 'loaded';

  useEffect(() => {
    setOriginalImageStatus('loading');
    setAnalyzedImageStatus('loading');

    const originalImg = new Image();
    originalImg.src = product.originalImage.src;
    originalImg.onload = () => setOriginalImageStatus('loaded');
    originalImg.onerror = () => setOriginalImageStatus('error');

    const analyzedImg = new Image();
    analyzedImg.src = product.analyzedImage.src;
    analyzedImg.onload = () => setAnalyzedImageStatus('loaded');
    analyzedImg.onerror = () => setAnalyzedImageStatus('error');
  }, [product]);

  // Закрытие модального окна по ESC и сброс зума
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isFullscreen) {
        handleFullscreenClose();
      }
    };

    if (isFullscreen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFullscreen]);

  // Обработчик движения мыши для обновления точки трансформации
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isFullscreen || !imageContainerRef.current) return;

      const container = imageContainerRef.current;
      const rect = container.getBoundingClientRect();

      // Проверяем, находится ли курсор внутри контейнера
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setTransformOrigin(`${x}% ${y}%`);
      }
    };

    if (isFullscreen) {
      document.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isFullscreen]);

  // Обработчик зума колесом мыши
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!isFullscreen) return;
      e.preventDefault();

      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      setZoom((prevZoom) => {
        const newZoom = prevZoom + delta;
        return Math.min(Math.max(newZoom, 1), 3);
      });
    };

    if (isFullscreen) {
      document.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      document.removeEventListener('wheel', handleWheel);
    };
  }, [isFullscreen]);

  const handleFullscreenOpen = () => {
    setIsFullscreen(true);
    resetZoom();
  };

  const resetZoom = useCallback(() => {
    setZoom(1);
    setTransformOrigin('center center');
  }, []);

  const handleFullscreenClose = useCallback(() => {
    setIsFullscreen(false);
    resetZoom();
  }, [resetZoom]);

  const handleZoomIn = () => {
    setZoom((prevZoom) => Math.min(prevZoom + 0.2, 3));
  };

  const handleZoomOut = () => {
    setZoom((prevZoom) => Math.max(prevZoom - 0.2, 1));
  };

  const itemOne = useMemo(
    () => (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={product.originalImage.src}
        alt={`Оригинал - ${product.name}`}
        className="block max-w-full h-auto max-h-[80vh]"
      />
    ),
    [product.originalImage.src, product.name],
  );

  const itemTwo = useMemo(
    () => (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={product.analyzedImage.src}
        alt={`Анализ ИИ - ${product.name}`}
        className="block max-w-full h-auto max-h-[80vh]"
      />
    ),
    [product.analyzedImage.src, product.name],
  );

  const itemOneFullscreen = useMemo(
    () => (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={product.originalImage.src}
        alt={`Оригинал - ${product.name}`}
        className="block max-w-full max-h-full object-contain"
        style={{
          maxHeight: 'calc(100vh - 120px)',
          maxWidth: 'calc(100vw - 32px)',
        }}
      />
    ),
    [product.originalImage.src, product.name],
  );

  const itemTwoFullscreen = useMemo(
    () => (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={product.analyzedImage.src}
        alt={`Анализ ИИ - ${product.name}`}
        className="block max-w-full max-h-full object-contain"
        style={{
          maxHeight: 'calc(100vh - 120px)',
          maxWidth: 'calc(100vw - 32px)',
        }}
      />
    ),
    [product.analyzedImage.src, product.name],
  );

  return (
    <>
      {/* Основной компаратор */}
      <div
        className={`relative w-full overflow-hidden rounded-2xl shadow-2xl bg-white flex justify-center items-center min-h-[400px] group ${className}`}
      >
        {!allImagesLoaded && (
          <div className="absolute inset-0 w-full h-full bg-gray-200 animate-pulse z-10" />
        )}

        <ReactCompareSlider
          style={{
            opacity: allImagesLoaded ? 1 : 0,
            transition: 'opacity 300ms ease-in-out',
          }}
          itemOne={itemOne}
          itemTwo={itemTwo}
        />

        {/* Кнопка полноэкранного просмотра */}
        {allImagesLoaded && (
          <button
            onClick={handleFullscreenOpen}
            className="absolute top-4 right-4 z-20 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-lg transition-all duration-200 opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
            title="Полноэкранный просмотр"
          >
            <Maximize2 className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Полноэкранное модальное окно */}
      {isFullscreen &&
        createPortal(
          <div className="fullscreen-modal fixed inset-0 z-[1001] bg-black bg-opacity-80 flex flex-col">
            {/* Шапка с кнопками и заголовком */}
            <div className="relative z-10 bg-black bg-opacity-50 p-4 flex justify-between items-center">
              <div className="text-white">
                <h3 className="text-xl font-semibold">{product.fullName}</h3>
                <p className="text-sm text-gray-300 mt-1">
                  Перетащите разделитель для сравнения • Колесо мыши для
                  масштабирования ({Math.round(zoom * 100)}%)
                </p>
              </div>

              <div className="flex items-center gap-2">
                {/* Кнопки управления зумом */}
                <div className="flex items-center gap-1 bg-white bg-opacity-20 rounded-lg p-1">
                  <button
                    onClick={handleZoomOut}
                    disabled={zoom <= 1}
                    className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    title="Уменьшить масштаб"
                  >
                    <ZoomOut className="w-5 h-5" />
                  </button>

                  <button
                    onClick={resetZoom}
                    className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded transition-all duration-200"
                    title="Сбросить масштаб (100%)"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleZoomIn}
                    disabled={zoom >= 3}
                    className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                    title="Увеличить масштаб"
                  >
                    <ZoomIn className="w-5 h-5" />
                  </button>
                </div>

                <button
                  onClick={handleFullscreenClose}
                  className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-3 rounded-full transition-all duration-200"
                  title="Закрыть (ESC)"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Область для изображения */}
            <div
              className="flex-1 flex items-center justify-center p-4 overflow-auto"
              onMouseDown={(e) => {
                mouseDownTargetRef.current = e.target;
              }}
              onMouseUp={(e) => {
                if (
                  e.target === e.currentTarget &&
                  mouseDownTargetRef.current === e.currentTarget
                ) {
                  handleFullscreenClose();
                }
                mouseDownTargetRef.current = null;
              }}
            >
              <div
                ref={imageContainerRef}
                className="relative flex items-center justify-center transition-transform duration-200 ease-out"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: transformOrigin,
                  maxHeight: 'calc(100vh - 120px)',
                  maxWidth: 'calc(100vw - 32px)',
                }}
              >
                <ReactCompareSlider
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                  itemOne={itemOneFullscreen}
                  itemTwo={itemTwoFullscreen}
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
