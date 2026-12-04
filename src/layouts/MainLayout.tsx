import { Outlet, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Header from '../components/layout/Header';
import { HomeFooter } from '../components/home/HomeFooter';

const Footer = lazy(() => import('../components/layout/Footer'));
const ContactFab = lazy(() => import('../components/layout/ContactFab'));
// Black Friday (reutilizar na próxima campanha):
// import BlackFridayBanner from '../bf-2026/BlackFridayBanner';

const MainLayout = () => {
  const location = useLocation();
  const slimScrollRoutes = new Set([
    '/sobre',
    '/manifesto',
    '/ecossistema',
    '/planos',
    '/blog',
    '/glossario',
  ]);
  const isHomePage = location.pathname === '/';
  const usesSlimScrollIndicator = slimScrollRoutes.has(location.pathname);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrollIndicatorVisible, setIsScrollIndicatorVisible] = useState(false);
  const scrollIndicatorTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    let secondFrame = 0;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        if (location.hash) {
          const targetId = decodeURIComponent(location.hash.slice(1));
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        window.scrollTo({ top: 0, left: 0 });
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.classList.toggle('home-scrollbar-hidden', usesSlimScrollIndicator);
    document.documentElement.classList.toggle('home-scrollbar-hidden', usesSlimScrollIndicator);

    return () => {
      document.body.classList.remove('home-scrollbar-hidden');
      document.documentElement.classList.remove('home-scrollbar-hidden');
    };
  }, [usesSlimScrollIndicator]);

  useEffect(() => {
    if (!usesSlimScrollIndicator) {
      setScrollProgress(0);
      setIsScrollIndicatorVisible(false);
      return;
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nextProgress = scrollHeight > 0 ? Math.min(scrollTop / scrollHeight, 1) : 0;

      setScrollProgress(nextProgress);
      setIsScrollIndicatorVisible(scrollTop > 0);

      if (scrollIndicatorTimeoutRef.current) {
        window.clearTimeout(scrollIndicatorTimeoutRef.current);
      }

      scrollIndicatorTimeoutRef.current = window.setTimeout(() => {
        setIsScrollIndicatorVisible(false);
      }, 700);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollIndicatorTimeoutRef.current) {
        window.clearTimeout(scrollIndicatorTimeoutRef.current);
      }
    };
  }, [usesSlimScrollIndicator]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className={`fixed inset-0 -z-50 ${isHomePage ? 'bg-[#0c121b]' : 'bg-gradient-to-br from-black via-gray-900 to-black'}`} />
      {/* Black Friday (reutilizar na próxima campanha): <BlackFridayBanner /> */}
      <Header />
      {usesSlimScrollIndicator && (
        <div className="pointer-events-none fixed right-0 top-24 bottom-0 z-40 hidden md:flex items-center">
          <div className="relative h-full w-[4px] rounded-full bg-transparent">
            <div
              className="absolute left-0 w-[4px] rounded-full bg-primary-500 shadow-[0_0_10px_rgba(255,215,0,0.45)]"
              style={{
                height: '72px',
                top: `clamp(0px, calc(${scrollProgress * 100}% - 36px), calc(100% - 72px))`,
                opacity: isScrollIndicatorVisible ? 0.9 : 0,
                transition: 'opacity 220ms ease-out',
              }}
            />
          </div>
        </div>
      )}
      <main className="flex-grow">
        <Outlet />
      </main>
      {isHomePage ? (
        <HomeFooter />
      ) : (
        <Suspense fallback={null}>
          <Footer />
          <ContactFab />
        </Suspense>
      )}
    </div>
  );
};

export default MainLayout;
