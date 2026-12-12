import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroAndTrust } from './components/HeroAndTrust';
import {
  CapabilitiesAndEnterprise,
  type SdkTabId,
} from './components/CapabilitiesAndEnterprise';
import { DashboardPreview } from './components/DashboardPreview';
import {
  LiveDemoSection,
  type InPageNotificationPayload,
} from './components/LiveDemoSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsAndFooter } from './components/TestimonialsAndFooter';
import {
  AuthModal,
  EnterpriseModal,
  PushToastStack,
} from './components/ActionModals';

export default function App() {
  const [authModal, setAuthModal] = useState<{
    open: boolean;
    mode: 'signup' | 'login';
  }>({ open: false, mode: 'signup' });
  const [enterpriseOpen, setEnterpriseOpen] = useState(false);
  const [activeSdkTab, setActiveSdkTab] = useState<SdkTabId>('curl');
  const [pushToasts, setPushToasts] = useState<InPageNotificationPayload[]>([]);

  const handleOpenAuth = useCallback((mode: 'signup' | 'login') => {
    setAuthModal({ open: true, mode });
  }, []);

  const handleDismissToast = useCallback((id: string) => {
    setPushToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleInPagePush = useCallback((payload: InPageNotificationPayload) => {
    setPushToasts((prev) => [payload, ...prev].slice(0, 3));
    setTimeout(() => {
      setPushToasts((prev) => prev.filter((item) => item.id !== payload.id));
    }, 6000);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#2D3138]">
      <Navbar onOpenAuth={handleOpenAuth} />

      <main className="flex-1">
        <HeroAndTrust onOpenAuth={handleOpenAuth} />

        <CapabilitiesAndEnterprise
          activeSdkTab={activeSdkTab}
          onSelectSdkTab={setActiveSdkTab}
          onOpenEnterprise={() => setEnterpriseOpen(true)}
        />

        <DashboardPreview />

        <LiveDemoSection
          onInPagePush={handleInPagePush}
          onOpenSupport={() => setEnterpriseOpen(true)}
        />

        <PricingSection
          onOpenAuth={handleOpenAuth}
          onOpenEnterprise={() => setEnterpriseOpen(true)}
        />

        <TestimonialsAndFooter
          onOpenAuth={handleOpenAuth}
          onOpenEnterprise={() => setEnterpriseOpen(true)}
        />
      </main>

      {/* Modals & Live Demo Notification Toast Stack */}
      <AuthModal
        isOpen={authModal.open}
        initialMode={authModal.mode}
        onClose={() => setAuthModal((prev) => ({ ...prev, open: false }))}
      />
      <EnterpriseModal
        isOpen={enterpriseOpen}
        onClose={() => setEnterpriseOpen(false)}
      />
      <PushToastStack toasts={pushToasts} onDismiss={handleDismissToast} />
    </div>
  );
}
