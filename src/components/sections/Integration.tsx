'use client';

import React from 'react';
import Link from 'next/link';
import { Code, Server, Puzzle, Globe, CheckCircle } from 'lucide-react';

export const Integration = () => {
  return (
    <section id="integration" className="py-16 md:py-24 bg-primary-bg">
      <div className="container-custom">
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
              вариант обеспечивает максимальный уровень безопасности и контроля
              над данными. Установка и настройка производятся нашими инженерами.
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
              Готовое облачное решение для быстрого старта. Мы берем на себя всю
              техническую поддержку и обслуживание. Доступ к сервису
              предоставляется через интернет.
            </p>
          </div>
        </div>

        <div className="text-center mt-20">
          <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">
            Способы интеграции
          </h2>
          <p className="max-w-3xl mx-auto text-text-light">
            Все модели развертывания поддерживают следующие способы подключения
            и работы:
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
                Стандартный для отрасли вариант, который позволяет автоматически
                отправлять снимки на анализ и получать результаты в виде новых
                DICOM-серий (Secondary Capture и Structured Report).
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
                REST API для глубокой интеграции с МИС или любой другой системой
                клиники. Позволяет управлять анализом, отправлять исследования и
                получать результаты в структурированном виде.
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
              Готовое к работе облачное решение с интуитивно понятным
              интерфейсом. Не требует интеграции и подходит для быстрого старта
              и индивидуальной работы.
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-accent mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-text-light">
                  Встроенный DICOM-вьювер и хранилище
                </span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-accent mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-text-light">
                  Готовые примеры для демо-доступа
                </span>
              </div>
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 text-accent mr-3 mt-0.5 flex-shrink-0" />
                <span className="text-text-light">
                  Полный функционал ИИ-анализа
                </span>
              </div>
            </div>

            <div className="flex-grow" />

            <div className="space-y-3 mt-4">
              <Link
                href="http://platform.prolight.ru/sign-in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-accent hover:bg-accent-dark transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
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
      </div>
    </section>
  );
};
