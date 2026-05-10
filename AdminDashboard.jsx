
import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Package, FolderOpen, Image, FileText, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import { useAuth } from '@/contexts/AuthContext.jsx';
import pb from '@/lib/pocketbaseClient';

const AdminDashboard = () => {
  const { currentUser, logout } = useAuth();
  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    gallery: 0,
    inquiries: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [products, categories, gallery, inquiries] = await Promise.all([
          pb.collection('products').getList(1, 1, { $autoCancel: false }),
          pb.collection('categories').getList(1, 1, { $autoCancel: false }),
          pb.collection('gallery').getList(1, 1, { $autoCancel: false }),
          pb.collection('inquiries').getList(1, 1, { $autoCancel: false })
        ]);

        setStats({
          products: products.totalItems,
          categories: categories.totalItems,
          gallery: gallery.totalItems,
          inquiries: inquiries.totalItems
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { title: 'Total products', value: stats.products, icon: Package, color: 'bg-primary/10 text-primary' },
    { title: 'Categories', value: stats.categories, icon: FolderOpen, color: 'bg-secondary/10 text-secondary' },
    { title: 'Gallery images', value: stats.gallery, icon: Image, color: 'bg-accent/10 text-accent' },
    { title: 'Inquiries', value: stats.inquiries, icon: FileText, color: 'bg-destructive/10 text-destructive' }
  ];

  const quickActions = [
    { title: 'Manage products', path: '/admin/products', icon: Package },
    { title: 'Manage categories', path: '/admin/categories', icon: FolderOpen },
    { title: 'Manage gallery', path: '/admin/gallery', icon: Image },
    { title: 'Edit content', path: '/admin/content', icon: FileText }
  ];

  return (
    <>
      <Helmet>
        <title>Admin dashboard - GMK EXPORT</title>
        <meta name="description" content="Admin dashboard for GMK EXPORT management system" />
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
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">Admin dashboard</h1>
                <p className="text-muted-foreground">
                  Welcome back, {currentUser?.email || 'Admin'}
                </p>
              </div>
              <Button variant="outline" onClick={logout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </motion.div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-muted rounded-2xl h-32 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {statCards.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-muted-foreground mb-1">{stat.title}</p>
                          <p className="text-3xl font-bold" style={{ fontVariantNumeric: 'tabular-nums' }}>{stat.value}</p>
                        </div>
                        <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                          <stat.icon className="h-6 w-6" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Quick actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quickActions.map((action, index) => (
                    <Link key={index} to={action.path}>
                      <Button variant="outline" className="w-full justify-start h-auto py-4">
                        <action.icon className="mr-3 h-5 w-5" />
                        <span className="text-base">{action.title}</span>
                      </Button>
                    </Link>
                  ))}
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

export default AdminDashboard;
