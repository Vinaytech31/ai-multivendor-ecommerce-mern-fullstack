import { useEffect, useState } from 'react';
import { apiClient } from '@/lib/api';
import { CategoriesGrid } from '@/components/CategoriesGrid';
import { HomeHero } from '@/components/HomeHero';
import { ProductCard } from '@/components/ProductCard';
import { FlashDeals } from '@/components/FlashDeals';
import { Testimonials } from '@/components/Testimonials';
import { SplashScreen } from '@/components/SplashScreen';

export const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [flashDeals, setFlashDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, productsRes, dealsRes] = await Promise.all([
          apiClient.getCategories(),
          apiClient.getProducts({ limit: 8 }),
          apiClient.getFlashDeals(),
        ]);

        setCategories(categoriesRes.data.data || []);
        setProducts(productsRes.data.data || []);
        setFlashDeals(dealsRes.data.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (showSplash) return <SplashScreen />;

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <HomeHero />

        {categories.length > 0 && <CategoriesGrid categories={categories} />}

        {flashDeals.length > 0 && <FlashDeals products={flashDeals} />}

        {/* Featured Products */}
        <section className="py-12">
          <h2 className="text-3xl font-bold mb-8">Featured Products</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {products.map((product: any) => (
              <ProductCard
                key={product._id}
                id={product._id}
                title={product.title}
                price={product.price}
                originalPrice={product.originalPrice}
                image={product.image}
                rating={product.rating}
                badge={product.badge}
              />
            ))}
          </div>
        </section>

        <Testimonials />
      </div>
    </main>
  );
};
