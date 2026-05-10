
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';
import { galleryImages } from '@/data/galleryImages.js';

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const galleryCategories = [
    { value: 'all', label: 'All images' },
    { value: 'products', label: 'Products' },
    { value: 'packaging', label: 'Packaging' },
    { value: 'production', label: 'Production' }
  ];

  const filteredImages = selectedCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Gallery - GMK EXPORT</title>
        <meta name="description" content="View our gallery showcasing our products, packaging, and production processes." />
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
              Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore our collection of product images, packaging, and production facilities
            </p>
          </motion.div>

          <div className="mb-12">
            <div className="flex flex-wrap gap-3 justify-center">
              {galleryCategories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? 'default' : 'outline'}
                  onClick={() => setSelectedCategory(category.value)}
                  className="transition-all duration-200"
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>

          {filteredImages.length > 0 ? (
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="mb-6 break-inside-avoid"
                >
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-200 group">
                    {image.image ? (
                      <img
                        src={image.image}
                        alt={image.title || 'Gallery image'}
                        className="w-full h-auto object-cover"
                      />
                    ) : (
                      <div className="w-full aspect-square bg-muted flex items-center justify-center">
                        <ImageIcon className="h-16 w-16 text-muted-foreground" />
                      </div>
                    )}
                    {image.title && (
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <p className="text-white font-medium">{image.title}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <ImageIcon className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
              <h3 className="text-2xl font-semibold mb-2">No images found</h3>
              <p className="text-muted-foreground mb-6">
                {selectedCategory === 'all'
                  ? 'No images available at the moment'
                  : 'No images in this category'}
              </p>
              {selectedCategory !== 'all' && (
                <Button onClick={() => setSelectedCategory('all')}>
                  View all images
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

export default GalleryPage;
