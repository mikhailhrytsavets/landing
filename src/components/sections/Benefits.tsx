'use client';

import React from 'react';
import { Activity, Shield, Clock, Minimize, Users, Server } from 'lucide-react';

interface Benefit {
  title: string;
  description: string;
  icon: React.ElementType;
}

interface Stat {
  value: string;
  label: string;
}

const benefits: Benefit[] = [
  {
    title: 'Снижение нагрузки на врачей',
    description:
      'Автоматическая предварительная диагностика позволяет врачам сосредоточиться на наиболее важных случаях',
    icon: Minimize,
  },
  {
    title: 'Повышение точности диагностики',
    description:
      'ИИ-система анализирует снимки с высокой точностью, выявляя даже малозаметные изменения',
    icon: Shield,
  },
  {
    title: 'Ускорение процесса диагностики',
    description:
      'Быстрая обработка медицинских изображений сокращает время постановки диагноза',
    icon: Clock,
  },
  {
    title: 'Снижение количества ошибок',
    description:
      'Двойная проверка снимков искусственным интеллектом минимизирует риск пропуска патологий',
    icon: Activity,
  },
  {
    title: 'Стандартизация процесса',
    description:
      'Единообразный подход к анализу медицинских изображений во всех подразделениях',
    icon: Users,
  },
  {
    title: 'Доступность 24/7',
    description:
      'Система работает круглосуточно, обеспечивая непрерывную поддержку диагностического процесса',
    icon: Server,
  },
];

const stats: Stat[] = [
  { value: '>95%', label: 'Точность диагностики' },
  { value: '3x', label: 'Ускорение процесса' },
  { value: '24/7', label: 'Доступность системы' },
  { value: '50%', label: 'Снижение нагрузки' },
];

const BenefitCard = ({ benefit }: { benefit: Benefit }) => (
  <div className="bg-white rounded-2xl p-6 shadow-md h-full transition-transform duration-300 hover:scale-[1.02]">
    <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
      <benefit.icon className="w-6 h-6 text-white" />
    </div>
    <h3 className="text-lg font-semibold text-text mb-2">{benefit.title}</h3>
    <p className="text-text-light">{benefit.description}</p>
  </div>
);

const StatCard = ({ stat }: { stat: Stat }) => (
  <div className="text-center transition-transform duration-300 hover:scale-[1.05]">
    <div className="text-5xl font-bold text-accent mb-2">{stat.value}</div>
    <div className="text-base text-text">
      {stat.label.split(' ').map((word: string, i: number) => (
        <span key={i} className="block">
          {word}
        </span>
      ))}
    </div>
  </div>
);

export const Benefits = () => {
  return (
    <section id="benefits" className="py-10 md:py-16 bg-primary-bg">
      {/* Benefits Section */}
      <div className="container-custom">
        <div className="mb-16 md:mb-24">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
            Преимущества
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit: Benefit, index: number) => (
              <BenefitCard key={index} benefit={benefit} />
            ))}
          </div>
        </div>

        {/* Statistics Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
            Наша статистика
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <StatCard key={index} stat={stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
