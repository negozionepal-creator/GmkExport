
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';
import { Link } from 'react-router-dom';
import { products } from '@/data/products.js';
import { categories } from '@/data/categories.js';

const ProductsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Products - GMK EXPORT</title>
        <meta name="description" content="Browse our extensive catalog of premium Nepali export products including Pashmina, Handicrafts, Carpets, Herbs & Tea, and more." />
      </Helmet>

      <Header />
      <WhatsAppButton />

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Our products
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore our comprehensive range of authentic Nepali products available for export
            </p>
          </motion.div>

          <div className="mb-12">
            <div className="flex flex-wrap gap-3 justify-center">
              <Button
                variant={selectedCategory === 'all' ? 'default' : 'outline'}
                onClick={() => setSelectedCategory('all')}
                className="transition-all duration-200"
              >
                All products
              </Button>
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category.id)}
                  className="transition-all duration-200"
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1 h-full flex flex-col">
                    <div className="relative h-64">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-muted flex items-center justify-center">
                          <Package className="h-16 w-16 text-muted-foreground" />
                        </div>
                      )}
                      <div className="absolute top-4 left-4">
                        <span className="inline-block px-3 py-1 bg-background/90 backdrop-blur-sm text-foreground text-xs font-medium rounded-full">
                          {product.categoryName || 'Uncategorized'}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-semibold mb-3">{product.name}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-4 line-clamp-3 flex-grow">
                        {product.description}
                      </p>
                      {product.export_details && (
                        <p className="text-sm text-muted-foreground mb-4 border-l-2 border-primary pl-3">
                          {product.export_details}
                        </p>
                      )}
                      <div className="mt-auto">
                        <Link to="/contact">
                          <Button variant="outline" className="w-full">
                            Request quote
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <Package className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
              <h3 className="text-2xl font-semibold mb-2">No products found</h3>
              <p className="text-muted-foreground mb-6">
                {selectedCategory === 'all'
                  ? 'No products available at the moment'
                  : 'No products in this category'}
              </p>
              {selectedCategory !== 'all' && (
                <Button onClick={() => setSelectedCategory('all')}>
                  View all products
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ProductsPage;
