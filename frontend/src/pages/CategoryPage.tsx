import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { apiClient } from '@/lib/api';
import { ProductCard } from '@/components/ProductCard';

export const CategoryPage = () => {
  const { slug } = useParams();
  const [category, setCategory] = useState<any>(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategory = async () => {
      try {
        if (!slug) return;
        const categoryRes = await apiClient.getCategoryBySlug(slug);
        setCategory(categoryRes.data.data);

        const productsRes = await apiClient.getProducts({ category: slug });
        setProducts(productsRes.data.data);
      } catch (error) {
        console.error('Error fetching category:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategory();
  }, [slug]);

  if (loading) return <div className="text-center py-12">Loading...</div>;
  if (!category) return <div className="text-center py-12">Category not found</div>;

  return (
    <main className="min-h-screen container mx-auto px-4 py-8">
      <div className="mb-8">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-64 object-cover rounded-lg"
        />
        <h1 className="text-4xl font-bold mt-6 mb-2">{category.name}</h1>
        <p className="text-gray-600">{category.description}</p>
      </div>

      {/* Subcategories */}
      {category.subcategories && category.subcategories.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Subcategories</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {category.subcategories.map((sub: any) => (
              <div key={sub.slug} className="border rounded-lg p-4 text-center hover:shadow-lg cursor-pointer">
                <p className="font-semibold">{sub.name}</p>
                <p className="text-sm text-gray-600">{sub.count} items</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Products</h2>
        {products.length > 0 ? (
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
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600">No products found</p>
        )}
      </div>
    </main>
  );
};
