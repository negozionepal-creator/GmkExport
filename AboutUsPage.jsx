
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Target, Eye, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';
import { pageContent } from '@/data/pageContent.js';

const AboutUsPage = () => {
  const displayContent = pageContent.about_us;

  return (
    <>
      <Helmet>
        <title>About us - GMK EXPORT</title>
        <meta name="description" content="Learn about GMK EXPORT, a leading exporter of premium Nepali products based in Kathmandu, Nepal." />
      </Helmet>

      <Header />
      <WhatsAppButton />

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              About GMK EXPORT
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Your trusted partner for authentic Nepali products
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-16"
          >
            <Card className="shadow-lg">
              <CardContent className="p-8 md:p-12">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4">Our story</h2>
                    <p className="text-muted-foreground leading-relaxed text-lg whitespace-pre-line">
                      {displayContent.company_background}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="h-full shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                      <Target className="h-6 w-6 text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold mb-4">Our mission</h3>
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {displayContent.mission}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="h-full shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Eye className="h-6 w-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold mb-4">Our vision</h3>
                      <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                        {displayContent.vision}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16"
          >
            <Card className="shadow-lg bg-muted">
              <CardContent className="p-8 md:p-12">
                <h3 className="text-2xl font-semibold mb-6 text-center">Our location</h3>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <p className="text-lg leading-relaxed mb-4">
                      We are proudly based in <span className="font-semibold">Kathmandu, Nepal</span>, the cultural and economic heart of the country. Our strategic location allows us to work directly with local artisans, producers, and suppliers, ensuring authentic products and competitive pricing.
                    </p>
                    <div className="space-y-2 text-muted-foreground">
                      <p><span className="font-medium text-foreground">Address:</span> Kathmandu, Nepal</p>
                      <p><span className="font-medium text-foreground">Email:</span> info.gmkexport@gmail.com</p>
                      <p><span className="font-medium text-foreground">Phone:</span> +977 9802084477</p>
                    </div>
                  </div>
                  <div className="h-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113032.64155582!2d85.2911!3d27.7172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2C%20Nepal!5e0!3m2!1sen!2s!4v1234567890"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="GMK EXPORT Location - Kathmandu, Nepal"
                    ></iframe>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default AboutUsPage;
