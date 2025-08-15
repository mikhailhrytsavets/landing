'use client';

import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, Phone, MapPin, Building, Info, Send } from 'lucide-react';

interface IFormInput {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

const contactDetails = [
  {
    icon: Mail,
    type: 'Email',
    value: 'info@prolight.ru',
    href: 'mailto:info@prolight.ru',
  },
  {
    icon: Phone,
    type: 'Телефон',
    value: '+7 981 870 07 69',
    href: 'tel:+79818700769',
  },
  {
    icon: MapPin,
    type: 'Адрес',
    value:
      '121205, РФ, г. Москва, вн.тер.г. муниципальный округ Можайский, тер. инновационного центра Сколково, б-р Большой, д. 42, стр. 1',
  },
];

const companyDetails = [
  {
    icon: Building,
    type: 'ООО «Оксиджен Технолоджиес Рус»',
    value: 'Разработчик систем поддержки принятия врачебных решений',
  },
  {
    icon: Info,
    type: 'Реквизиты',
    value: 'ИНН: 7751229654\nОГРН: 1227700486529',
  },
];

export const Contact = () => {
  const [formData, setFormData] = useState<IFormInput>({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Partial<IFormInput>>({});

  const validate = () => {
    const newErrors: Partial<IFormInput> = {};
    if (!formData.name) newErrors.name = 'Это поле обязательно';
    if (!formData.email) {
      newErrors.email = 'Это поле обязательно';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Некорректный email';
    }
    if (!formData.message) newErrors.message = 'Это поле обязательно';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/notification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'prolight-landing' }),
      });

      if (response.ok) {
        toast.success(
          'Сообщение отправлено! Мы свяжемся с вами в ближайшее время.',
        );
        setFormData({ name: '', email: '', phone: '', message: '' });
        setErrors({});
      } else {
        toast.error(
          'Ошибка отправки. Пожалуйста, попробуйте позже или свяжитесь с нами по email.',
        );
        console.error(response);
      }
    } catch (err) {
      toast.error(
        'Ошибка отправки. Пожалуйста, попробуйте позже или свяжитесь с нами по email.',
      );
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-10 md:py-16 bg-primary-bg">
      <div className="container-custom">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left side: Contact info */}
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-text mb-8">
                Свяжитесь с нами
              </h2>
              <div className="space-y-6">
                {contactDetails.map(({ icon: Icon, type, value, href }) => (
                  <div key={type} className="flex items-start">
                    <Icon className="w-6 h-6 text-accent mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-text">{type}</h4>
                      {href ? (
                        <a
                          href={href}
                          className="text-text-light hover:text-accent transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-text-light whitespace-pre-line">
                          {value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
                <div className="pt-6 border-t border-gray-200 space-y-6">
                  {companyDetails.map(({ icon: Icon, type, value }) => (
                    <div key={type} className="flex items-start">
                      <Icon className="w-6 h-6 text-accent mr-4 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-text">{type}</h4>
                        <p className="text-text-light whitespace-pre-line">
                          {value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right side: Form */}
            <div>
              <h3 className="text-2xl font-semibold text-text mb-6">
                Напишите нам
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <input
                    name="name"
                    placeholder="Ваше имя"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 bg-primary-bg rounded-lg border-2 ${errors.name ? 'border-red-500' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-accent`}
                  />
                  {errors.name && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.name}
                    </span>
                  )}
                </div>
                <div>
                  <input
                    name="email"
                    type="email"
                    placeholder="Ваш email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 bg-primary-bg rounded-lg border-2 ${errors.email ? 'border-red-500' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-accent`}
                  />
                  {errors.email && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.email}
                    </span>
                  )}
                </div>
                <div>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Ваш телефон (необязательно)"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-primary-bg rounded-lg border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-accent"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Ваше сообщение"
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    rows={4}
                    className={`w-full px-4 py-3 bg-primary-bg rounded-lg border-2 resize-none ${errors.message ? 'border-red-500' : 'border-transparent'} focus:outline-none focus:ring-2 focus:ring-accent`}
                  />
                  {errors.message && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors.message}
                    </span>
                  )}
                </div>
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-accent text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center disabled:bg-gray-400"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    {isSubmitting ? 'Отправка...' : 'Отправить'}
                  </button>
                </div>
              </form>
              <p className="text-xs text-text-light mt-4 text-center">
                Нажимая кнопку, вы соглашаетесь с{' '}
                <a href="/policy" className="text-accent hover:underline">
                  политикой конфиденциальности
                </a>{' '}
                и{' '}
                <a href="/personaldata" className="text-accent hover:underline">
                  условиями обработки персональных данных
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
