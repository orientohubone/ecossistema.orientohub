import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * O código base do Meta Pixel (index.html) já dispara o PageView do primeiro carregamento.
 * Como o site é uma SPA, as próximas navegações não recarregam a página,
 * então disparamos um novo PageView a cada mudança de rota.
 */
const MetaPixelTracker = () => {
  const location = useLocation();
  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    window.fbq?.('track', 'PageView');
  }, [location.pathname]);

  return null;
};

export default MetaPixelTracker;
