import { memo, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Github, Linkedin, Instagram, Mail, MapPin, Phone, Rocket, Sparkles, ArrowRight, Heart, ArrowUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { newsletterService } from '../../services/newsletterService';
// Black Friday (reutilizar na próxima campanha):
// import BlackFridaySeal from '../../bf-2026/BlackFridaySeal';

const BackToTopButton = memo(({ onClick }: { onClick: () => void }) => (
  <div
    data-back-to-top-wrapper
    className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 pointer-events-none opacity-0 translate-y-4 scale-95 transition-all duration-300 ease-out"
    aria-hidden="true"
  >
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-3 rounded-full border border-[#FFF200]/30 bg-black/75 px-5 py-3 text-sm font-semibold text-[#FFF200] shadow-2xl shadow-black/40 backdrop-blur-md transition-all hover:border-[#FFF200] hover:bg-black/85 hover:text-[#FFF200]"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FFF200] to-[#FFF200] shadow-none">
        <ArrowUp className="w-4 h-4 text-black" />
      </div>
      Voltar ao topo
    </button>
  </div>
));

BackToTopButton.displayName = 'BackToTopButton';

const Footer = () => {
  const { t } = useTranslation();
  const lastScrollYRef = useRef(0);
  const footerRef = useRef<HTMLElement | null>(null);
  const footerActivatedRef = useRef(false);
  const backToTopVisibleRef = useRef(false);
  const backToTopWrapperRef = useRef<HTMLDivElement | null>(null);
  
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    backToTopWrapperRef.current = document.querySelector('[data-back-to-top-wrapper]');
    lastScrollYRef.current = window.scrollY;

    const syncBackToTopVisibility = (visible: boolean) => {
      if (backToTopVisibleRef.current === visible) return;

      backToTopVisibleRef.current = visible;

      const wrapper = backToTopWrapperRef.current;
      if (!wrapper) return;

      wrapper.setAttribute('aria-hidden', visible ? 'false' : 'true');
      wrapper.style.pointerEvents = visible ? 'auto' : 'none';
      wrapper.classList.toggle('opacity-0', !visible);
      wrapper.classList.toggle('translate-y-4', !visible);
      wrapper.classList.toggle('scale-95', !visible);
      wrapper.classList.toggle('opacity-100', visible);
      wrapper.classList.toggle('translate-y-0', visible);
      wrapper.classList.toggle('scale-100', visible);
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollYRef.current;
      const isScrollingUp = scrollDelta < -4;
      const isScrollingDown = scrollDelta > 4;
      const footerRect = footerRef.current?.getBoundingClientRect();
      const footerInView = !!footerRect && footerRect.top <= window.innerHeight && footerRect.bottom >= 0;

      if (footerInView && currentScrollY > 120) {
        footerActivatedRef.current = true;
        syncBackToTopVisibility(true);
      } else if (currentScrollY <= 120) {
        syncBackToTopVisibility(false);
        footerActivatedRef.current = false;
      } else if (footerActivatedRef.current && isScrollingUp) {
        syncBackToTopVisibility(true);
      } else if (isScrollingDown) {
        syncBackToTopVisibility(false);
      }

      lastScrollYRef.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleLinkClick = () => {
    window.scrollTo(0, 0);
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    const result = await newsletterService.subscribe(email);

    if (result.success) {
      setStatus('success');
      setMessage('Obrigado por se inscrever! Verifique seu e-mail em breve.');
      setEmail('');
    } else {
      setStatus('error');
      setMessage(result.error || 'Erro ao se inscrever. Tente novamente.');
    }

    // Resetar status após 5 segundos
    setTimeout(() => {
      setStatus('idle');
      setMessage('');
    }, 5000);
  };
  
  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/fernandoramalhooficial/', label: 'LinkedIn', color: 'hover:text-blue-600' },
    { icon: Instagram, href: 'https://instagram.com/orientohub', label: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Github, href: '#', label: 'GitHub', color: 'hover:text-gray-400' },
  ];

  const navigationLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/sobre', label: t('nav.about') },
    { to: '/manifesto', label: 'Manifesto' },
    { to: '/ecossistema', label: t('nav.ecosystem') },
    { to: '/parceiros', label: 'Nossos parceiros' },
    { to: '/planos', label: t('nav.pricing') },
    { to: '/blog', label: t('nav.blog') },
    { to: '/glossario', label: 'Glossário' },
    { to: '/academy', label: 'Academy' },
    // Black Friday (reutilizar na próxima campanha):
    // { to: '/regulamento-black-friday', label: 'Regulamento Black Friday' },
  ];

  const legalLinks = [
    { to: '/termos', label: t('legal.termsOfService') },
    { to: '/privacidade', label: t('legal.privacyPolicy') },
    { to: '/cookies', label: t('legal.cookiesPolicy') },
  ];

  const contactInfo = [
    { icon: Mail, text: 'fernando@orientohub.com.br' },
    { icon: Phone, text: '+55 (14) 99861-8547' },
    { icon: MapPin, text: 'Pompeia, Brasil' },
  ];
  
  return (
    <footer ref={footerRef} className="relative bg-gradient-to-br from-black via-gray-900 to-black text-white overflow-hidden">
      {/* Animated background elements */}

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #FFF200 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="relative z-10">
        {/* Newsletter Section */}
        <div className="border-b border-gray-800">
          <div className="container-custom py-16">
            <motion.div 
              className="max-w-4xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FFF200]/40 bg-black/30 px-3.5 py-2 mb-6 shadow-none backdrop-blur-md">
                <Mail className="h-3.5 w-3.5 text-[#FFF200]" aria-hidden="true" />
                <span className="h-3 w-px bg-[#FFF200]/40" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white sm:text-xs">IDEIAS EM MOVIMENTO</span>
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Conteúdo para fazer suas ideias{' '}
                <span className="bg-gradient-to-r from-[#FFF200] via-[#FFF200] to-[#FFF200]/80 bg-clip-text text-transparent">
                  avançarem
                </span>
              </h3>
              
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Estratégia, validação, frameworks e aprendizados práticos para transformar ideias em projetos e soluções.
              </p>

              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
                <div className="flex-1 relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Seu melhor e-mail"
                    required
                    disabled={status === 'loading' || status === 'success'}
                    className="w-full px-6 py-4 bg-gray-800/50 border-2 border-gray-700 rounded-xl text-white placeholder-gray-500 focus:border-[#FFF200] focus:outline-none transition-all backdrop-blur-sm disabled:opacity-50"
                  />
                  {message && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`absolute -bottom-6 left-0 text-xs font-semibold ${status === 'error' ? 'text-red-500' : 'text-green-500'}`}
                    >
                      {message}
                    </motion.p>
                  )}
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={status === 'loading' || status === 'success'}
                  className="group px-8 py-4 bg-[#FFF200] hover:bg-[#FFF200] hover:opacity-90 shadow-none text-black font-bold rounded-xl transition-all shadow-none hover:shadow-none flex items-center justify-center gap-2 disabled:bg-gray-600 disabled:shadow-none"
                >
                  {status === 'loading' ? 'Inscrevendo...' : (
                    <>
                      {status === 'success' ? 'Inscrito!' : 'Inscrever-se'}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="container-custom py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
            {/* Logo and description */}
<div className="lg:col-span-2">
  <Link to="/" onClick={handleLinkClick} className="inline-flex items-center group mb-6">
    <div className="relative">
      <div className="absolute inset-0 bg-[#FFF200]/100/20 rounded-lg blur-xl group-hover:blur-2xl transition-all" />
      <img 
        src="/orientohub.png" 
        alt="Orientohub" 
        className="relative h-10 w-auto"
      />
    </div>
  </Link>
              
              <p className="text-gray-400 leading-relaxed mb-6 max-w-sm">
                Um ecossistema para dar direção a ideias, organizar projetos e construir soluções.
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className={`group relative w-12 h-12 bg-gray-800/50 hover:bg-gray-700 rounded-xl flex items-center justify-center transition-all border border-gray-700 hover:border-[#FFF200]/50 ${social.color}`}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="absolute inset-0 bg-[#FFF200]/100/0 group-hover:bg-[#FFF200]/100/10 rounded-xl transition-all" />
                    <social.icon className="w-5 h-5 relative z-10" />
                    <span className="sr-only">{social.label}</span>
                  </motion.a>
                ))}
              </div>
              {/* Black Friday (reutilizar na próxima campanha):
              <div className="mt-4 inline-flex rounded-xl bg-gradient-to-r from-[#b89b00] via-[#fff9a6] to-[#b89b00] p-px shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
                <div className="inline-flex items-center gap-2 rounded-[11px] bg-gradient-to-br from-[#292929] via-[#080808] to-[#1b1b1b] px-2.5 py-2 sm:gap-3 sm:px-3">
                  <BlackFridaySeal className="h-8 w-auto" />
                  <span className="h-7 w-px bg-gradient-to-b from-transparent via-[#FFF200]/70 to-transparent" aria-hidden="true" />
                  <span className="text-xs font-black uppercase leading-tight tracking-tight text-white">\r
              */}
            </div>
            
            {/* Navigation */}
            <div>
              <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-6 flex items-center gap-2">
                <div className="w-1 h-4 bg-[#FFF200]/100 rounded-full" />
                Navegação
              </h3>
              <ul className="space-y-3">
                {navigationLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      to={link.to}
                      onClick={handleLinkClick}
                      className="group text-gray-400 hover:text-[#FFF200] transition-colors flex items-center gap-2"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Legal */}
            <div>
              <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-6 flex items-center gap-2">
                <div className="w-1 h-4 bg-[#FFF200]/100 rounded-full" />
                Legal
              </h3>
              <ul className="space-y-3">
                {legalLinks.map((link, index) => (
                  <li key={index}>
                    <Link 
                      to={link.to}
                      onClick={handleLinkClick}
                      className="group text-gray-400 hover:text-[#FFF200] transition-colors flex items-center gap-2"
                    >
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -ml-6 group-hover:ml-0 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider mb-6 flex items-center gap-2">
                <div className="w-1 h-4 bg-[#FFF200]/100 rounded-full" />
                Contato
              </h3>
              <ul className="space-y-4">
                {contactInfo.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-gray-400">
                    <item.icon className="w-5 h-5 text-[#FFF200] flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-800">
          <div className="container-custom py-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span>&copy; {currentYear} Orientohub.</span>
                <span className="hidden sm:inline">Feito com</span>
                <Heart className="w-4 h-4 text-[#FFF200] fill-[#FFF200] animate-pulse" />
                <span className="hidden sm:inline">para founders</span>
              </div>

              <div className="flex items-center gap-6">
                <div className="relative group flex items-center">
                  <a 
                    href="https://penttiacybersecurity.vercel.app" 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <img 
                      src="/selo-penttia.png" 
                      alt="Selo de Auditoria de Cybersegurança Penttia" 
                      className="h-14 w-auto opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                  
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-max opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200 z-50">
                    <div className="bg-gray-800/95 backdrop-blur-sm text-gray-200 font-medium text-xs rounded-lg py-2 px-3 shadow-xl border border-gray-700 flex items-center gap-3">
                      <span>Auditoria de Cybersegurança</span>
                      <a 
                        href="https://penttiacybersecurity.vercel.app" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-center bg-[#FFF200] text-black rounded-full w-5 h-5 hover:scale-110 transition-transform"
                      >
                        <ArrowRight className="w-3 h-3 -rotate-45" />
                      </a>
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-gray-700" />
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-gray-800/95" />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-500 text-xs">
                  <Rocket className="w-4 h-4 text-[#FFF200]" />
                  <span>v3.0.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <BackToTopButton onClick={scrollToTop} />
    </footer>
  );
};

export default Footer;
