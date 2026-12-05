import { lazy, Suspense, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';
import { Header } from '@/components/Header';
import { CartProvider } from '@/contexts/CartContext';
import { Footer } from '@/components/Footer';

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [location]);
  return null;
}
import HomePage from '@/pages/HomePage';

// Route-level code splitting: the home page ships in the main bundle, every
// other page (and Leaflet, which only Find Us needs) loads on first visit.
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const MenuPage = lazy(() => import('@/pages/MenuPage'));
const MenuItemDetailPage = lazy(() => import('@/pages/MenuItemDetailPage'));
const OrderPage = lazy(() => import('@/pages/OrderPage'));
const FindUsPage = lazy(() => import('@/pages/FindUsPage'));
const NotFound = lazy(() => import('@/pages/not-found'));

/** Keeps <html dir> and <html lang> in sync with i18next language */
function DirectionSync() {
  const { i18n } = useTranslation();
  useEffect(() => {
    const lng = i18n.resolvedLanguage ?? 'en';
    document.documentElement.dir = i18n.dir(lng);
    document.documentElement.lang = lng;
  }, [i18n, i18n.resolvedLanguage]);
  return null;
}

function Router() {
  const { t } = useTranslation();
  return (
    <div className="min-h-[100dvh] flex flex-col">
      <DirectionSync />
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {t('a11y.skipToContent')}
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Switch>
            <Route path="/" component={HomePage} />
            <Route path="/about" component={AboutPage} />
            <Route path="/menu" component={MenuPage} />
            <Route path="/menu/:id" component={MenuItemDetailPage} />
            <Route path="/order" component={OrderPage} />
            <Route path="/find-us" component={FindUsPage} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </CartProvider>
  );
}

export default App;
