import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-primary-bg py-8">
      <div className="container-custom">
        <div className="bg-white rounded-3xl xl:rounded-2xl lg:rounded-2xl md:rounded-2xl sm:rounded-xl xs:rounded-xl p-6 md:p-10 shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            {/* Logo and company info */}
            <div className="flex flex-col items-start space-y-4">
              <Image
                src="/images/logo.svg"
                alt="Просвет"
                width={150}
                height={40}
                className="h-10 w-auto"
              />
              <div className="text-text text-sm leading-relaxed">
                <p className="font-semibold">
                  ООО &quot;Оксиджен Технолоджиес Рус&quot;
                </p>
                <p>ИНН: 7751229654</p>
                <p>ОГРН: 1227700486529</p>
              </div>
            </div>

            {/* Contact info */}
            <div className="flex flex-col space-y-3 text-text text-sm">
              <div className="flex items-center space-x-2">
                <span>Email:</span>
                <a
                  href="mailto:info@prolight.ru"
                  className="text-accent hover:underline"
                >
                  info@prolight.ru
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <span>Телефон:</span>
                <a
                  href="tel:+79818700769"
                  className="text-accent hover:underline"
                >
                  +7 981 870 07 69
                </a>
              </div>
              <div className="text-xs text-text-light max-w-xs">
                121205, РФ, г. Москва, вн.тер.г. муниципальный округ Можайский,
                тер. инновационного центра Сколково, б-р Большой, д. 42, стр. 1
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-col space-y-2 text-sm">
              <Link href="/policy" className="text-accent hover:underline">
                Политика конфиденциальности
              </Link>
              <Link
                href="/personaldata"
                className="text-accent hover:underline"
              >
                Согласие на обработку данных
              </Link>
            </div>
          </div>

          {/* Bottom section */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center text-xs text-text-light">
            <p>
              © 2025 ООО &quot;Оксиджен Технолоджиес Рус&quot;. Все права
              защищены.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
