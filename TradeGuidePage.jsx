
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FileText, Ship, Globe, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import WhatsAppButton from '@/components/WhatsAppButton.jsx';
import { pageContent } from '@/data/pageContent.js';

const TradeGuidePage = () => {
  const displayContent = pageContent.trade_guide;

  const incoterms = [
    {
      term: 'FOB (Free on Board)',
      description: 'Seller delivers goods on board the vessel. Buyer bears all costs and risks from that point.'
    },
    {
      term: 'CIF (Cost, Insurance, and Freight)',
      description: 'Seller pays for shipping and insurance to the destination port. Risk transfers when goods are on board.'
    },
    {
      term: 'EXW (Ex Works)',
      description: 'Buyer collects goods from seller\'s premises and handles all shipping, insurance, and customs.'
    },
    {
      term: 'DDP (Delivered Duty Paid)',
      description: 'Seller delivers goods to buyer\'s location, paying all costs including duties and taxes.'
    }
  ];

  const exportSteps = [
    {
      number: '01',
      title: 'Inquiry and quotation',
      description: 'Contact us with your requirements. We provide detailed quotations including product specifications, pricing, and delivery terms.'
    },
    {
      number: '02',
      title: 'Order confirmation',
      description: 'Once you approve the quotation, we confirm the order details, payment terms, and delivery schedule.'
    },
    {
      number: '03',
      title: 'Production and quality check',
      description: 'We source or produce your order, conducting thorough quality inspections before shipment.'
    },
    {
      number: '04',
      title: 'Documentation and customs',
      description: 'We prepare all necessary export documents including commercial invoice, packing list, certificate of origin, and customs declarations.'
    },
    {
      number: '05',
      title: 'Shipment and delivery',
      description: 'Goods are shipped via your preferred method (air, sea, or land). We provide tracking information and ensure timely delivery.'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Trade guide - GMK EXPORT</title>
        <meta name="description" content="Learn about our export process, Incoterms, and international trade guidelines for importing Nepali products." />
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
              Trade guide
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Everything you need to know about importing from GMK EXPORT
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-16"
          >
            <Card className="shadow-lg bg-primary text-primary-foreground">
              <CardContent className="p-8 md:p-12">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center flex-shrink-0">
                    <Globe className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4">Export process overview</h2>
                    <p className="leading-relaxed text-lg opacity-90 whitespace-pre-line">
                      {displayContent.export_guides}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-semibold mb-8 text-center">How it works</h2>
            <div className="space-y-6">
              {exportSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                >
                  <Card className="shadow-lg hover:shadow-xl transition-shadow duration-200">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-6">
                        <div className="flex-shrink-0">
                          <span className="text-6xl font-bold text-primary/20" style={{ fontVariantNumeric: 'tabular-nums' }}>
                            {step.number}
                          </span>
                        </div>
                        <div className="flex-grow">
                          <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                          <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mb-16"
          >
            <Card className="shadow-lg">
              <CardContent className="p-8 md:p-12">
                <div className="flex items-start space-x-4 mb-8">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Ship className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4">Understanding Incoterms</h2>
                    <p className="text-muted-foreground leading-relaxed text-lg whitespace-pre-line mb-8">
                      {displayContent.incoterms_info}
                    </p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {incoterms.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-semibold mb-1">{item.term}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <Card className="shadow-lg bg-muted">
              <CardContent className="p-8 md:p-12">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-semibold mb-4">Additional resources</h2>
                    <p className="leading-relaxed text-lg whitespace-pre-line">
                      {displayContent.resources}
                    </p>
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

export default TradeGuidePage;
