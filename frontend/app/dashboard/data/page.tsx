'use client';

import React, { Suspense, useEffect } from 'react';
import { DataTableSkeleton } from '@/components/ui/Skeletons';
import { useTableRefStore } from '@/stores/useTableRefStore';
import Index from './components/dataTable';

export default function DataPage() {
  const { setViewMode } = useTableRefStore();

  // Setel mode tampilan numerik untuk halaman Data
  useEffect(() => {
    setViewMode('numeric');
    return () => setViewMode('numeric');
  }, [setViewMode]);

  return (
    <div className="z-0 h-full w-full" data-testid="data-page">
      <Suspense fallback={<DataTableSkeleton data-testid="data-table-loading" />}>
        <Index />
      </Suspense>
    </div>
  );
}
