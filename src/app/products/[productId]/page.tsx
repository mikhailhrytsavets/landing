import { products } from '@/data/products';
import ProductDetails from '@/app/products/[productId]/ProductDetails';
import { Metadata } from 'next';

export async function generateStaticParams() {
  return products.map((product) => ({
    productId: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ productId: string }>;
}): Promise<Metadata> {
  const { productId } = await params;
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return {
      title: 'Продукт не найден - Просвет',
      description: 'Запрошенный продукт не найден',
    };
  }

  return {
    title: `${product.fullName} - Просвет`,
    description:
      product.description ||
      `${product.fullName} - ИИ для анализа медицинских изображений`,
    openGraph: {
      title: `${product.fullName} - Просвет`,
      description:
        product.description ||
        `${product.fullName} - ИИ для анализа медицинских изображений`,
      images: [
        {
          url: product.analyzedImage.src,
          width: 800,
          height: 600,
          alt: product.fullName,
        },
      ],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ productId: string }>;
}) {
  const { productId } = await params;
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="flex items-center justify-center h-screen bg-primary-bg">
        <h1 className="text-2xl text-text">Продукт не найден</h1>
      </div>
    );
  }

  return <ProductDetails product={product} />;
}
