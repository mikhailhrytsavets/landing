'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  Plus,
  Minus,
  CheckCircle,
  Stethoscope,
  School,
  Activity,
  UploadCloud,
  Cpu,
  Ruler,
  FileText,
  Download,
  BookUser,
  Tag,
  Code,
  Server,
  Puzzle,
  Globe,
  Search,
  AlertTriangle,
  Users,
  Clock,
  Scissors,
  Baby,
} from 'lucide-react';
import { type Product } from '@/data/products';
import ImageComparison from '@/components/ui/ImageComparison';
import { Contact } from '@/components/sections/Contact';

// A mapping from icon names (string) to actual components
const iconMap: {
  [key: string]: React.ComponentType<React.SVGProps<SVGSVGElement>>;
} = {
  UploadCloud,
  Cpu,
  Ruler,
  FileText,
  School,
  Stethoscope,
  Activity,
  CheckCircle,
  Search,
  AlertTriangle,
  Users,
  Clock,
  Scissors,
  Baby,
};

const FaqItem = ({ faq }: { faq: { question: string; answer: string } }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="w-full flex justify-between items-center text-left text-lg font-medium text-text focus:outline-none transition-colors duration-200 hover:text-accent"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{faq.question}</span>
        <div className="transition-transform duration-300">
          {isOpen ? (
            <Minus className="w-6 h-6 text-accent" />
          ) : (
            <Plus className="w-6 h-6 text-text-light" />
          )}
        </div>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="text-base text-text-light prose max-w-none pb-2">
          <p>{faq.answer}</p>
        </div>
      </div>
    </div>
  );
};

export default function ProductDetails({ product }: { product: Product }) {
  return (
    <div className="bg-primary-bg text-text min-h-screen">
      <div className="container-custom pt-28 md:pt-32 pb-10 md:pb-16">
        {/* Breadcrumbs */}
        <div className="flex items-center text-sm text-text-light mb-8 md:mb-12">
          <Link href="/" className="hover:text-accent">
            Главная
          </Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <Link href="/#products" className="hover:text-accent">
            Продукты
          </Link>
          <ChevronRight className="w-4 h-4 mx-1" />
          <span className="font-medium text-text">{product.fullName}</span>
        </div>

        {/* Hero Section */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-text mb-6">
            {product.fullName}
          </h1>
          {product.description && (
            <p className="text-xl text-text-light max-w-4xl mx-auto leading-relaxed">
              {product.description}
            </p>
          )}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-start mb-16 md:mb-24">
          {/* Image Comparator */}
          <div className="lg:sticky lg:top-28">
            <ImageComparison product={product} />
          </div>

          {/* Key Features */}
          <div>
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md">
              <h2 className="text-2xl md:text-3xl font-semibold text-text mb-6">
                Ключевые возможности
              </h2>
              <div className="space-y-4">
                {product.items.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-accent mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-text-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            {product.demoLink && (
              <div className="mt-8">
                <Link
                  href={product.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-8 py-4 border border-transparent text-lg font-medium rounded-xl text-white bg-accent hover:bg-accent-dark transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Посмотреть демо исследования
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Metrics Section */}
        {product.metrics && product.metrics.length > 0 && (
          <section className="mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
              Эффективность решения
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {product.metrics.map((metric, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl shadow-md text-center transition-transform duration-300 hover:scale-[1.02]"
                >
                  <p className="text-5xl font-bold text-accent mb-3">
                    {metric.title}
                  </p>
                  <p className="text-xl font-semibold text-text mb-4">
                    {metric.value}
                  </p>
                  <p className="text-text-light leading-relaxed">
                    {metric.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Clinical Applications */}
        {product.benefits && product.benefits.length > 0 && (
          <section className="py-10 md:py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
              Применение в клинической практике
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {product.benefits.map((benefit, index) => {
                const IconComponent = iconMap[benefit.icon];
                return (
                  <div
                    key={index}
                    className="bg-white p-8 rounded-2xl shadow-md transition-transform duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-start mb-4">
                      <div className="bg-accent-light p-3 rounded-full mr-4 flex-shrink-0">
                        {IconComponent && (
                          <IconComponent className="w-8 h-8 text-accent" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-2xl font-semibold text-text mb-3">
                          {benefit.title}
                        </h3>
                        <p className="text-text-light leading-relaxed">
                          {benefit.text}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* How It Works Section */}
        {product.howItWorks && (
          <section className="py-10 md:py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
              Как это работает
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {product.howItWorks.map((step, index) => {
                const IconComponent = iconMap[step.icon];
                return (
                  <div
                    key={index}
                    className="bg-white p-6 md:p-8 rounded-2xl shadow-md transition-transform duration-300 hover:scale-[1.02] relative"
                  >
                    {/* Step number badge */}
                    <div className="absolute -top-3 left-6 bg-accent text-white text-sm font-semibold px-3 py-1 rounded-full">
                      Шаг {index + 1}
                    </div>

                    <div className="flex justify-center mb-6 mt-4">
                      <div className="bg-accent-light p-4 rounded-full">
                        {IconComponent && (
                          <IconComponent className="w-10 h-10 text-accent" />
                        )}
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-text mb-3 text-center">
                      {step.title}
                    </h3>
                    <p className="text-text-light text-sm text-center leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Integration and Access */}
        <section className="py-10 md:py-16">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
              Модели развертывания
            </h2>
            <p className="max-w-3xl mx-auto text-text-light">
              Выберите удобный вариант: облачный сервис для быстрого старта или
              установка на ваши серверы для максимального контроля.
            </p>
          </div>

          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md flex flex-col transition-transform duration-300 hover:scale-[1.02]">
              <div className="flex items-center mb-4">
                <div className="bg-accent p-3 rounded-full mr-4">
                  <Puzzle className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-text">
                  Локальная установка (On-premise)
                </h3>
              </div>
              <p className="text-text-light">
                Сервис разворачивается полностью в вашей IT-инфраструктуре. Этот
                вариант обеспечивает максимальный уровень безопасности и
                контроля над данными. Установка и настройка производятся нашими
                инженерами.
              </p>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md flex flex-col transition-transform duration-300 hover:scale-[1.02]">
              <div className="flex items-center mb-4">
                <div className="bg-accent p-3 rounded-full mr-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-text">
                  Облачная платформа (SaaS)
                </h3>
              </div>
              <p className="text-text-light">
                Готовое облачное решение для быстрого старта. Мы берем на себя
                всю техническую поддержку и обслуживание. Доступ к сервису
                предоставляется через интернет.
              </p>
            </div>
          </div>

          <div className="text-center mt-20">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
              Способы интеграции и доступа
            </h2>
            <p className="max-w-3xl mx-auto text-text-light">
              Все модели развертывания поддерживают следующие способы
              подключения и работы с программным модулем «{product.fullName}»:
            </p>
          </div>

          <div className="max-w-7xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            <div className="lg:col-span-3 space-y-8">
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md transition-transform duration-300 hover:scale-[1.02]">
                <div className="flex items-center mb-4">
                  <div className="bg-gray-100 p-3 rounded-full mr-4">
                    <Server className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-text">
                    Интеграция с PACS
                  </h3>
                </div>
                <p className="text-text-light">
                  Стандартный для отрасли вариант, который позволяет
                  автоматически отправлять снимки на анализ и получать
                  результаты в виде новых DICOM-серий (Secondary Capture и
                  Structured Report).
                </p>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md transition-transform duration-300 hover:scale-[1.02]">
                <div className="flex items-center mb-4">
                  <div className="bg-gray-100 p-3 rounded-full mr-4">
                    <Code className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold text-text">
                    API-интеграция
                  </h3>
                </div>
                <p className="text-text-light">
                  REST API для глубокой интеграции с МИС или любой другой
                  системой клиники. Позволяет управлять анализом, отправлять
                  исследования и получать результаты в структурированном виде.
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-2xl shadow-md flex flex-col h-full transition-transform duration-300 hover:scale-[1.02]">
              <div className="flex items-center mb-6">
                <div className="bg-accent p-3 rounded-full mr-4">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-text">
                    Веб-платформа
                  </h3>
                  <p className="text-accent font-medium">Prolight Platform</p>
                </div>
              </div>

              <p className="text-text-light leading-relaxed mb-6">
                Для быстрого старта и тестирования мы предоставляем доступ к
                модулю через нашу облачную платформу, которая включает
                DICOM-вьювер и инструменты для работы с исследованиями.
              </p>

              <div className="flex-grow" />

              <div className="space-y-3 mt-4">
                {product.demoLink && (
                  <Link
                    href={product.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-accent hover:bg-accent-dark transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                  >
                    Посмотреть демо исследования
                  </Link>
                )}
                <Link
                  href="http://platform.prolight.ru/sign-in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-6 py-3 border-2 border-accent text-base font-medium rounded-lg text-accent bg-white hover:bg-accent hover:text-white transition-all duration-200"
                >
                  Войти в платформу
                </Link>
                <Link
                  href="http://platform.prolight.ru/sign-up"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full px-6 py-3 border-2 border-accent text-base font-medium rounded-lg text-accent bg-white hover:bg-accent hover:text-white transition-all duration-200"
                >
                  Зарегистрироваться
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Documentation */}
        {(product.userManualLink || product.installationGuideLink) && (
          <section className="py-10 md:py-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
              Документация
            </h2>
            <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-8">
              {product.userManualLink && (
                <div className="bg-white p-6 rounded-2xl shadow-md text-center transition-transform duration-300 hover:scale-[1.02] flex flex-col items-center justify-center">
                  <BookUser className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-semibold text-text mb-3">
                    Руководство пользователя
                  </h3>
                  <Link
                    href={product.userManualLink}
                    className="font-medium text-accent hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Скачать PDF
                  </Link>
                </div>
              )}
              {product.installationGuideLink && (
                <div className="bg-white p-6 rounded-2xl shadow-md text-center transition-transform duration-300 hover:scale-[1.02] flex flex-col items-center justify-center">
                  <Download className="w-10 h-10 text-accent mb-4" />
                  <h3 className="text-xl font-semibold text-text mb-3">
                    Руководство по интеграции и установке
                  </h3>
                  <Link
                    href={product.installationGuideLink}
                    className="font-medium text-accent hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Скачать PDF
                  </Link>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Cost Section */}
        {product.cost && (
          <section className="pb-10 md:pb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
              Стоимость
            </h2>
            <div className="max-w-lg mx-auto">
              <div className="bg-white p-8 rounded-2xl shadow-md text-center transition-transform duration-300 hover:scale-[1.02]">
                <Tag className="w-10 h-10 text-accent mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-text mb-3">
                  Лицензирование
                </h3>
                <p className="text-text-light">{product.cost}</p>
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        {product.faq && product.faq.length > 0 && (
          <section className="py-10 md:py-10">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
              Часто задаваемые вопросы
            </h2>
            <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-md">
              {product.faq.map((faqItem, index) => (
                <FaqItem key={index} faq={faqItem} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Contact Section */}
      <div className="container-custom">
        <div className="text-center pt-4 md:pt-8 pb-4 md:pb-6">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            Остались вопросы?
          </h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            Свяжитесь с нами для получения подробной консультации по продукту
          </p>
        </div>
      </div>
      <div className="-mt-6 md:-mt-8 mb-10">
        <Contact />
      </div>
    </div>
  );
}
