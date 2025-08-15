import Image from 'next/image';

const partners = [
  {
    name: 'Агентство стратегических инициатив',
    logo: '/images/partner_asi.jpg',
    url: 'https://asi.ru',
  },
  {
    name: 'Государственный комитет по науке и технологиям',
    logo: '/images/partner_gknt.png',
    url: 'https://gknt.gov.by',
  },
  {
    name: 'Центр диагностики и телемедицины',
    logo: '/images/partner_telemed.png',
    url: 'https://npcmr.ru',
  },
  {
    name: 'Mosgorzdrav.ru',
    logo: '/images/partner_mosgorzdrav.png',
    url: 'https://mosgorzdrav.ru',
  },
];

const Partners = () => {
  return (
    <section id="partners" className="py-10 md:py-16 bg-primary-bg">
      <div className="container-custom">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-text mb-12">
            Наши партнеры
          </h2>
          <div className="mx-auto grid max-w-lg grid-cols-2 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-2 sm:gap-x-10 lg:mx-0 lg:max-w-none lg:grid-cols-4">
            {partners.map((partner) => (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:opacity-75 transition-opacity duration-200"
              >
                <Image
                  className="col-span-2 max-h-12 w-full object-contain lg:col-span-1"
                  src={partner.logo}
                  alt={partner.name}
                  width={200}
                  height={60}
                  unoptimized
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
