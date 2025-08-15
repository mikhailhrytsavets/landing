'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export const CookieNotification = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Проверяем, показывалось ли уведомление ранее
    const hasSeenCookieNotification = localStorage.getItem(
      'cookieNotificationSeen',
    );
    if (!hasSeenCookieNotification) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieNotificationSeen', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-[20px] right-[20px] z-[9999] w-[600px] max-w-[calc(100vw-40px)]">
      <div className="bg-white rounded-[12px] shadow-[0px_0px_2px_rgba(0,0,0,0.1)] p-[20px] flex items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-[16px] font-inter text-[#3a3a3a] leading-[1.25] text-left">
            Продолжая использовать настоящий сайт, вы даете{' '}
            <span className="text-black">согласие</span> на обработку файлов
            cookie в целях обеспечения функционирования сайта в соответствии с{' '}
            <Link
              href="/policy"
              target="_blank"
              rel="noreferrer noopener"
              className="text-[#0067ff] hover:underline"
            >
              Политикой
            </Link>
          </p>
        </div>
        <div className="flex-shrink-0">
          <button
            onClick={handleAccept}
            className="bg-[#eaecf2] text-black text-[16px] font-inter font-[500] leading-[1.25] px-[16px] py-[8px] rounded-[5px] hover:bg-[#e8e8e8] hover:text-[#111111] transition-all duration-200"
          >
            ок
          </button>
        </div>
      </div>
    </div>
  );
};
