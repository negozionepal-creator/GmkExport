
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Save, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import pb from '@/lib/pocketbaseClient';

const ContentManagement = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [aboutContent, setAboutContent] = useState({
    id: null,
    company_background: '',
    mission: '',
    vision: ''
  });
  const [tradeContent, setTradeContent] = useState({
    id: null,
    export_guides: '',
    incoterms_info: '',
    resources: ''
  });
  const [servicesContent, setServicesContent] = useState({
    id: null,
    service_1: '',
    service_2: '',
    service_3: '',
    service_4: '',
    service_5: ''
  });

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const [aboutData, tradeData, servicesData] = await Promise.all([
        pb.collection('content').getFullList({ filter: 'page_name = "about_us"', $autoCancel: false }),
        pb.collection('content').getFullList({ filter: 'page_name = "trade_guide"', $autoCancel: false }),
        pb.collection('content').getFullList({ filter: 'page_name = "services"', $autoCancel: false })
      ]);

      if (aboutData.length > 0) {
        setAboutContent({
          id: aboutData[0].id,
          company_background: aboutData[0].company_background || '',
          mission: aboutData[0].mission || '',
          vision: aboutData[0].vision || ''
        });
      }

      if (tradeData.length > 0) {
        setTradeContent({
          id: tradeData[0].id,
          export_guides: tradeData[0].export_guides || '',
          incoterms_info: tradeData[0].incoterms_info || '',
          resources: tradeData[0].resources || ''
        });
      }

      if (servicesData.length > 0) {
        setServicesContent({
          id: servicesData[0].id,
          service_1: servicesData[0].service_1 || '',
          service_2: servicesData[0].service_2 || '',
          service_3: servicesData[0].service_3 || '',
          service_4: servicesData[0].service_4 || '',
          service_5: servicesData[0].service_5 || ''
        });
      }
    } catch (error) {
      console.error('Error fetching content:', error);
      toast.error('Failed to load content');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAbout = async () => {
    setSaving(true);
    try {
      const data = {
        page_name: 'about_us',
        company_background: aboutContent.company_background,
        mission: aboutContent.mission,
        vision: aboutContent.vision
      };

      if (aboutContent.id) {
        await pb.collection('content').update(aboutContent.id, data, { $autoCancel: false });
      } else {
        const record = await pb.collection('content').create(data, { $autoCancel: false });
        setAboutContent({ ...aboutContent, id: record.id });
      }

      toast.success('About us content saved successfully');
    } catch (error) {
      console.error('Error saving content:', error);
      toast.error('Failed to save content');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTrade = async () => {
    setSaving(true);
    try {
      const data = {
        page_name: 'trade_guide',
        export_guides: tradeContent.export_guides,
        incoterms_info: tradeContent.incoterms_info,
        resources: tradeContent.resources
      };

      if (tradeContent.id) {
        await pb.collection('content').update(tradeContent.id, data, { $autoCancel: false });
      } else {
        const record = await pb.collection('content').create(data, { $autoCancel: false });
        setTradeContent({ ...tradeContent, id: record.id });
      }

      toast.success('Trade guide content saved successfully');
    } catch (error) {
      console.error('Error saving content:', error);
      toast.error('Failed to save content');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveServices = async () => {
    setSaving(true);
    try {
      const data = {
        page_name: 'services',
        service_1: servicesContent.service_1,
        service_2: servicesContent.service_2,
        service_3: servicesContent.service_3,
        service_4: servicesContent.service_4,
        service_5: servicesContent.service_5
      };

      if (servicesContent.id) {
        await pb.collection('content').update(servicesContent.id, data, { $autoCancel: false });
      } else {
        const record = await pb.collection('content').create(data, { $autoCancel: false });
        setServicesContent({ ...servicesContent, id: record.id });
      }

      toast.success('Services content saved successfully');
    } catch (error) {
      console.error('Error saving content:', error);
      toast.error('Failed to save content');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
            <p className="mt-4 text-muted-foreground">Loading content...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Content management - GMK EXPORT</title>
        <meta name="description" content="Manage website content for GMK EXPORT" />
      </Helmet>

      <Header />

      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <div className="flex items-center gap-4 mb-4">
              <Link to="/admin/dashboard">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
              <h1 className="text-3xl md:text-4xl font-bold">Content management</h1>
            </div>
            <p className="text-muted-foreground">Edit website content for different pages</p>
          </motion.div>

          <Tabs defaultValue="about" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="about">About us</TabsTrigger>
              <TabsTrigger value="trade">Trade guide</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
            </TabsList>

            <TabsContent value="about">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>About us page content</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="company_background">Company background</Label>
                    <Textarea
                      id="company_background"
                      value={aboutContent.company_background}
                      onChange={(e) => setAboutContent({ ...aboutContent, company_background: e.target.value })}
                      rows={6}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="mission">Mission statement</Label>
                    <Textarea
                      id="mission"
                      value={aboutContent.mission}
                      onChange={(e) => setAboutContent({ ...aboutContent, mission: e.target.value })}
                      rows={4}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="vision">Vision statement</Label>
                    <Textarea
                      id="vision"
                      value={aboutContent.vision}
                      onChange={(e) => setAboutContent({ ...aboutContent, vision: e.target.value })}
                      rows={4}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <Button onClick={handleSaveAbout} disabled={saving}>
                    <Save className="mr-2 h-4 w-4" />
                    {saving ? 'Saving...' : 'Save changes'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="trade">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Trade guide page content</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="export_guides">Export process overview</Label>
                    <Textarea
                      id="export_guides"
                      value={tradeContent.export_guides}
                      onChange={(e) => setTradeContent({ ...tradeContent, export_guides: e.target.value })}
                      rows={6}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="incoterms_info">Incoterms information</Label>
                    <Textarea
                      id="incoterms_info"
                      value={tradeContent.incoterms_info}
                      onChange={(e) => setTradeContent({ ...tradeContent, incoterms_info: e.target.value })}
                      rows={6}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="resources">Additional resources</Label>
                    <Textarea
                      id="resources"
                      value={tradeContent.resources}
                      onChange={(e) => setTradeContent({ ...tradeContent, resources: e.target.value })}
                      rows={4}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <Button onClick={handleSaveTrade} disabled={saving}>
                    <Save className="mr-2 h-4 w-4" />
                    {saving ? 'Saving...' : 'Save changes'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="services">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Services page content</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="service_1">Service 1: Custom packaging</Label>
                    <Textarea
                      id="service_1"
                      value={servicesContent.service_1}
                      onChange={(e) => setServicesContent({ ...servicesContent, service_1: e.target.value })}
                      rows={3}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="service_2">Service 2: Private labeling</Label>
                    <Textarea
                      id="service_2"
                      value={servicesContent.service_2}
                      onChange={(e) => setServicesContent({ ...servicesContent, service_2: e.target.value })}
                      rows={3}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="service_3">Service 3: Shipment handling</Label>
                    <Textarea
                      id="service_3"
                      value={servicesContent.service_3}
                      onChange={(e) => setServicesContent({ ...servicesContent, service_3: e.target.value })}
                      rows={3}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="service_4">Service 4: Documentation</Label>
                    <Textarea
                      id="service_4"
                      value={servicesContent.service_4}
                      onChange={(e) => setServicesContent({ ...servicesContent, service_4: e.target.value })}
                      rows={3}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <div>
                    <Label htmlFor="service_5">Service 5: Custom clearance</Label>
                    <Textarea
                      id="service_5"
                      value={servicesContent.service_5}
                      onChange={(e) => setServicesContent({ ...servicesContent, service_5: e.target.value })}
                      rows={3}
                      className="mt-1.5 text-foreground"
                    />
                  </div>
                  <Button onClick={handleSaveServices} disabled={saving}>
                    <Save className="mr-2 h-4 w-4" />
                    {saving ? 'Saving...' : 'Save changes'}
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ContentManagement;
