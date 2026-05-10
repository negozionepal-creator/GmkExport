
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Package, Tag, Ship, FileText, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';
import { pageContent } from '@/data/pageContent.js';

const ServicesPage = () => {
  const content = pageContent.services;

  const defaultServices = [
    {
      number: '01',
      icon: Package,
      title: 'Custom packaging',
      description: content.service_1
    },
    {
      number: '02',
      icon: Tag,
      title: 'Private labeling',
      description: content.service_2
    },
    {
      number: '03',
      icon: Ship,
      title: 'Shipment handling',
      description: content.service_3
    },
    {
      number: '04',
      icon: FileText,
      title: 'Documentation',
      description: content.service_4
    },
    {
      number: '05',
      icon: CheckCircle2,
      title: 'Custom clearance',
      description: content.service_5
    }
  ];

  return (
    <>
      <Helmet>
        <title>Services - GMK EXPORT</title>
        <meta name="description" content="Explore our comprehensive export services including custom packaging, private labeling, shipment handling, documentation, and customs clearance." />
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
              Our services
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Comprehensive export solutions tailored to your business needs
            </p>
          </motion.div>

          <div className="space-y-6">
            {defaultServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-1">
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-6">
                      <div className="flex-shrink-0">
                        <span className="text-6xl font-bold text-primary/20" style={{ fontVariantNumeric: 'tabular-nums' }}>
                          {service.number}
                        </span>
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center space-x-4 mb-3">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                            <service.icon className="h-6 w-6 text-primary" />
                          </div>
                          <h3 className="text-2xl font-semibold">{service.title}</h3>
                        </div>
                        <p className="text-muted-foreground leading-relaxed text-lg">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-16"
          >
            <Card className="shadow-lg bg-primary text-primary-foreground">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-3xl font-bold mb-4">Need a custom solution?</h2>
                <p className="text-lg opacity-90 mb-6 max-w-2xl mx-auto">
                  Every business has unique requirements. Contact us to discuss how we can tailor our services to meet your specific export needs.
                </p>
                <a href="/contact">
                  <button className="bg-primary-foreground text-primary px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-all duration-200 active:scale-95">
                    Contact us today
                  </button>
                </a>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ServicesPage;
