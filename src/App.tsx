import { Suspense, lazy, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Layouts
import MainLayout from './layouts/MainLayout';
const DashboardLayout = lazy(() => import('./layouts/DashboardLayout'));

// Public Pages
import HomePage from './pages/HomePage';
const PlatformaPage = lazy(() => import('./pages/PlatformaPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const ManifestoPage = lazy(() => import('./pages/ManifestoPage'));
const GlossaryPage = lazy(() => import('./pages/GlossaryPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const EcosystemPage = lazy(() => import('./pages/EcosystemPage'));
const ServicesPage = lazy(() => import('./pages/ServicesCatalogPage'));
// Black Friday (reutilizar na próxima campanha):
// import BlackFridayRegulationPage from './pages/BlackFridayRegulationPage';
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const AcademyPage = lazy(() => import('./pages/AcademyPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const CheckoutSuccessPage = lazy(() => import('./pages/CheckoutSuccessPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const SignupPage = lazy(() => import('./pages/SignupPage'));
const AcademyLoginPage = lazy(() => import('./pages/AcademyLoginPage'));
const BlogPage = lazy(() => import('./pages/BlogPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const NovidadesPage = lazy(() => import('./pages/NovidadesPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const PrivacyPage = lazy(() => import('./pages/PrivacyPage'));
const CookiesPage = lazy(() => import('./pages/CookiesPage'));
const SoAPage = lazy(() => import('./pages/SoAPage'));
const AssetsPage = lazy(() => import('./pages/AssetsPage'));
const PartnersPage = lazy(() => import('./pages/PartnersPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

// Protected Pages
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const OrientoAcademyPage = lazy(() => import('./pages/OrientoAcademyPage'));
const PedagogicPanelPage = lazy(() => import('./pages/PedagogicPanelPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));
const FrameworksPage = lazy(() => import('./pages/FrameworksPage'));
const FrameworkGamePage = lazy(() => import('./pages/FrameworkGamePage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const IdeasPage = lazy(() => import('./pages/IdeasPage'));
const JourneyPage = lazy(() => import('./pages/JourneyPage'));
const SolutionsPage = lazy(() => import('./pages/SolutionsPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const CalendarPage = lazy(() => import('./pages/CalendarPage'));
const TasksPage = lazy(() => import('./pages/TasksPage'));
const FounderDashboardPage = lazy(() => import('./pages/FounderDashboardPage'));

// Auth
const ProtectedRoute = lazy(() => import('./components/auth/ProtectedRoute'));
const FounderRoute = lazy(() => import('./components/auth/FounderRoute'));
const FounderDashboardRoute = lazy(() => import('./components/auth/FounderDashboardRoute'));
const FeatureRoute = lazy(() => import('./components/auth/FeatureRoute'));
import ProtectedRouteSkeleton from './components/auth/ProtectedRouteSkeleton';
import MetaPixelTracker from './components/MetaPixelTracker';

const withProtectedSuspense = (element: React.ReactNode) => (
  <Suspense fallback={<ProtectedRouteSkeleton />}>{element}</Suspense>
);

function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === '/') return;

    let active = true;
    void import('./stores/authStore').then(({ useAuthStore }) => {
      if (active) void useAuthStore.getState().initAuth();
    });

    return () => {
      active = false;
    };
  }, [location.pathname]);

  return (
    <>
    <MetaPixelTracker />
    <Suspense fallback={<div className="min-h-[40vh] bg-[#101721]" aria-label="Carregando página" />}>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="/plataforma" element={<PlatformaPage />} />
          <Route path="/contato" element={<ContactPage />} />
          <Route path="sobre" element={<AboutPage />} />
          <Route path="manifesto" element={<ManifestoPage />} />
          <Route path="glossario" element={<GlossaryPage />} />
          <Route path="ecossistema" element={<EcosystemPage />} />
          <Route path="/servicos" element={<ServicesPage />} />
          <Route path="/serviços" element={<ServicesPage />} />
          {/* Black Friday (reutilizar na próxima campanha): <Route path="regulamento-black-friday" element={<BlackFridayRegulationPage />} /> */}
          <Route path="/servicos/:serviceSlug" element={<ServiceDetailPage />} />
          <Route path="/serviços/:serviceSlug" element={<ServiceDetailPage />} />
          <Route path="/academy" element={<AcademyPage />} />
          <Route path="/academy/login" element={<AcademyLoginPage />} />
          <Route path="planos" element={<PricingPage />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="checkout/success" element={<CheckoutSuccessPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="blog/:slug" element={<BlogPostPage />} />
          <Route path="novidades" element={<NovidadesPage />} />
          <Route path="termos" element={<TermsPage />} />
          <Route path="privacidade" element={<PrivacyPage />} />
          <Route path="cookies" element={<CookiesPage />} />
          <Route path="soa" element={<SoAPage />} />
          <Route path="assets" element={<AssetsPage />} />
          <Route path="parceiros" element={<PartnersPage />} />
        </Route>

        <Route path="/entrar" element={<LoginPage />} />
        <Route path="/cadastro" element={<SignupPage />} />

        <Route
          path="/dashboard"
          element={(
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          )}
        >
          <Route index element={withProtectedSuspense(<DashboardPage />)} />
          <Route path="insights" element={withProtectedSuspense(<InsightsPage />)} />
          <Route path="frameworks" element={<FeatureRoute feature="frameworks_access" screen="frameworks">{withProtectedSuspense(<FrameworksPage />)}</FeatureRoute>} />
          <Route path="frameworks/:id/game" element={<FeatureRoute feature="frameworks_access" screen="frameworks">{withProtectedSuspense(<FrameworkGamePage />)}</FeatureRoute>} />
          <Route path="projects" element={withProtectedSuspense(<ProjectsPage />)} />
          <Route path="ideas" element={<FeatureRoute feature="ideas_access" screen="ideas">{withProtectedSuspense(<IdeasPage />)}</FeatureRoute>} />
          <Route path="projects/:projectId" element={withProtectedSuspense(<ProjectsPage />)} />
          <Route path="tarefas" element={withProtectedSuspense(<TasksPage />)} />
          <Route path="jornada" element={withProtectedSuspense(<JourneyPage />)} />
          <Route path="academy" element={<FeatureRoute feature="academy_access" screen="academy">{withProtectedSuspense(<OrientoAcademyPage />)}</FeatureRoute>} />
          <Route
            path="pedagogico"
            element={(
              <FounderRoute>
                {withProtectedSuspense(<PedagogicPanelPage />)}
              </FounderRoute>
            )}
          />
          <Route path="solutions" element={withProtectedSuspense(<SolutionsPage />)} />
          <Route path="community" element={<FeatureRoute feature="premium_community" screen="community">{withProtectedSuspense(<CommunityPage />)}</FeatureRoute>} />
          <Route
            path="founder"
            element={(
              <FounderDashboardRoute>
                {withProtectedSuspense(<FounderDashboardPage />)}
              </FounderDashboardRoute>
            )}
          />
          <Route path="settings" element={withProtectedSuspense(<SettingsPage />)} />
          <Route path="calendario" element={withProtectedSuspense(<CalendarPage />)} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
    </>
  );
}

export default App;
