'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/#products', label: 'Продукты' },
  { href: '/#benefits', label: 'Преимущества' },
  { href: '/#integration', label: 'Интеграция' },
  { href: '/#contact', label: 'Контакты' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Блокировка прокрутки при открытии мобильного меню
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    }

    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'pt-2' : 'pt-4'}`}
      >
        <div className="container-custom">
          <div className="bg-white rounded-2xl shadow-lg transition-all duration-300 flex items-center justify-between w-full h-16 md:h-20 px-4 md:px-6">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <Image
                src="/images/logo.svg"
                alt="Просвет"
                width={160}
                height={40}
                className="w-28 md:w-40 h-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-x-6 xl:gap-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-text hover:text-accent transition-colors duration-200 text-base"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Auth buttons - Desktop */}
            <div className="hidden lg:flex items-center gap-x-4">
              <a
                href="https://platform.prolight.ru/sign-in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text hover:text-accent transition-colors duration-200 text-base"
              >
                Войти
              </a>
              <a
                href="https://platform.prolight.ru/sign-up"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-bg text-text hover:bg-gray-200 transition-colors duration-200 px-6 py-2.5 rounded-full text-base font-medium"
              >
                Попробовать
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(true)} className="text-text">
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[1000] lg:hidden transition-opacity duration-300 ${isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        style={{ touchAction: 'none' }}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/30"
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Menu Panel */}
        <div
          className={`absolute top-0 right-0 h-full bg-white w-full max-w-sm p-6 transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-lg font-semibold">Меню</h3>
            <button onClick={() => setIsMenuOpen(false)}>
              <X size={28} />
            </button>
          </div>

          <nav className="flex flex-col items-center gap-y-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-xl text-text hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-6 w-full border-t border-gray-200 mt-4 flex flex-col items-center gap-y-4">
              <a
                href="https://platform.prolight.ru/sign-in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl text-text hover:text-accent transition-colors"
              >
                Войти
              </a>
              <a
                href="https://platform.prolight.ru/sign-up"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-white w-full max-w-[200px] text-center py-3 rounded-full text-lg font-medium"
              >
                Попробовать
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export { Header };
