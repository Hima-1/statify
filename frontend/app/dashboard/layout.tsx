'use client';

import '@/app/globals.css';
import Header from '@/app/dashboard/components/layout/Header';
import Footer from '@/app/dashboard/components/layout/Footer';
import React, { useState, lazy, Suspense, useEffect } from 'react';
import DataLoader from '@/components/ui/DataLoader';
import LoadingOverlay from '@/components/ui/LoadingOverlay';
import { useMobile } from '@/hooks/useMobile';
import { useModal } from '@/hooks/useModal';
import dynamic from 'next/dynamic';
import { OnbordaProvider } from 'onborda';

import ResultNavigationObserver from '@/components/Common/ResultNavigationObserver';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { Toaster } from '@/components/ui/sonner';

const SyncStatusClient = dynamic(() => import('@/components/ui/SyncStatus'), { ssr: false });

// Lazy load ModalManager for better performance
const ModalManager = lazy(() => import('@/components/Modals/ModalManager'));

// Fallback loading for modal
function ModalLoading() {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-current border-t-transparent text-primary" />
    </div>
  );
}

// Sidebar size configuration
const DEFAULT_SIDEBAR_WIDTH = 30;
const MIN_SIDEBAR_WIDTH = 0;
const MAX_SIDEBAR_WIDTH = 60;

/**
 * Main dashboard layout
 * Handles responsive display and modal management
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { isMobile } = useMobile();
  const { modals } = useModal();
  const hasOpenModal = modals.length > 0;

  const [sidebarWidth, setSidebarWidth] = useState(DEFAULT_SIDEBAR_WIDTH);

  // Key to remount panel on state change
  const desktopPanelGroupKey = isMobile
    ? 'mobile'
    : hasOpenModal
      ? 'desktop-sidebar-open'
      : 'desktop-sidebar-closed';

  const topModalId = modals.length > 0 ? modals[modals.length - 1].id : null;

  const showOnlyTopModal = (modalId: string) => topModalId === modalId;

  // Custom CSS for tour
  useEffect(() => {
    const style = document.createElement('style');
    style.id = 'onborda-custom-styles';
    style.innerHTML = `
            .onborda-tooltip {
                position: absolute !important;
                left: auto !important;
                top: auto !important;
                transform: none !important;
                z-index: 9999 !important;
            }
            .resize-content {
                position: relative !important; 
                overflow: visible !important;
            }
            .tour-card {
                max-width: 100% !important;
                box-sizing: border-box !important;
            }
            .arrow-container {
                position: relative !important;
                z-index: 10000 !important;
            }
        `;

    document.head.appendChild(style);

    return () => {
      const existingStyle = document.getElementById('onborda-custom-styles');
      if (existingStyle) existingStyle.remove();
    };
  }, []);

  return (
    <OnbordaProvider>
      <ResultNavigationObserver />
      <DataLoader />

      <div
        className="h-screen w-full flex flex-col dashboard-layout"
        data-testid="dashboard-layout"
      >
        <header
          className="flex-shrink-0 z-50 flex items-center justify-between"
          data-testid="dashboard-layout-header"
        >
          <Header />
          <SyncStatusClient />
        </header>
        <main
          className="flex-grow overflow-hidden relative bg-muted w-full"
          data-testid="dashboard-main-content"
        >
          {isMobile ? (
            <div className="h-full overflow-y-auto hide-scrollbar-x" data-testid="mobile-content">
              <LoadingOverlay>{children}</LoadingOverlay>
              {hasOpenModal && (
                <Suspense fallback={<ModalLoading />}>
                  <ModalManager customFilter={showOnlyTopModal} containerType="dialog" />
                </Suspense>
              )}
            </div>
          ) : (
            <ResizablePanelGroup
              direction="horizontal"
              key={desktopPanelGroupKey}
              className="overflow-hidden w-full"
              data-testid="desktop-resizable-panels"
            >
              <ResizablePanel
                defaultSize={hasOpenModal ? 100 - sidebarWidth : 100}
                minSize={hasOpenModal ? 100 - MAX_SIDEBAR_WIDTH : 100}
                maxSize={hasOpenModal ? 100 - MIN_SIDEBAR_WIDTH : 100}
                order={1}
                className="transition-all duration-300 ease-in-out"
                data-testid="main-content-panel"
              >
                <div
                  className="h-full overflow-y-auto overflow-x-hidden w-full"
                  data-testid="desktop-content"
                >
                  <LoadingOverlay>{children}</LoadingOverlay>
                </div>
              </ResizablePanel>

              {hasOpenModal && <ResizableHandle withHandle className="bg-border" />}

              <ResizablePanel
                defaultSize={hasOpenModal ? sidebarWidth : 0}
                minSize={hasOpenModal ? MIN_SIDEBAR_WIDTH : 0}
                maxSize={hasOpenModal ? MAX_SIDEBAR_WIDTH : 0}
                onResize={(size) => {
                  if (hasOpenModal) {
                    setSidebarWidth(size);
                  }
                }}
                collapsible
                collapsedSize={0}
                order={2}
                className="transition-all duration-300 ease-in-out"
                data-testid="sidebar-panel"
              >
                {hasOpenModal && (
                  <Suspense fallback={<ModalLoading />}>
                    <div className="h-full w-full resize-content">
                      <ModalManager customFilter={showOnlyTopModal} containerType="sidebar" />
                    </div>
                  </Suspense>
                )}
              </ResizablePanel>
            </ResizablePanelGroup>
          )}
        </main>
        <footer className="flex-shrink-0 border-t border-border" data-testid="dashboard-footer">
          <Footer />
        </footer>
      </div>
      <Toaster />
    </OnbordaProvider>
  );
}
