// app/dashboard/result/page.tsx

'use client';

import React, { Suspense } from 'react';
import { ResultsSkeleton, SidebarSkeleton } from '@/components/ui/Skeletons';
import Sidebar from './components/Sidebar';
import ResultOutput from './components/ResultOutput';

/**
 * Halaman hasil analisis statistik
 */
export default function ResultPage() {
  return (
    <div
      className="grid grid-cols-[auto_1fr] h-full w-full overflow-hidden"
      data-testid="result-page"
    >
      <Suspense fallback={<SidebarSkeleton data-testid="result-sidebar-loading" />}>
        <Sidebar />
      </Suspense>
      <div className="h-full overflow-auto min-w-0" data-testid="result-content">
        <Suspense fallback={<ResultsSkeleton data-testid="result-output-loading" />}>
          <ResultOutput />
        </Suspense>
      </div>
    </div>
  );
}
