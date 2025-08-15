import { Hero } from '@/components/sections/Hero';
import { Products } from '@/components/sections/Products';
import { Benefits } from '@/components/sections/Benefits';
import { Contact } from '@/components/sections/Contact';
import Partners from '@/components/sections/Partners';
import { Integration } from '@/components/sections/Integration';

export default function Home() {
  return (
    <main>
      <Hero />
      <Products />
      <Benefits />
      <Integration />
      <Partners />
      <Contact />
    </main>
  );
}
