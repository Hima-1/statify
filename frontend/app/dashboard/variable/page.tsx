// app/dashboard/variables/page.tsx

'use client';

import React, { Suspense, useEffect } from 'react';
import { useTableRefStore } from '@/stores/useTableRefStore';
import { VariableTableSkeleton } from '@/components/ui/Skeletons';
import VariableTable from './components/variableTable';

export default function VariablesPage() {
  const { setViewMode } = useTableRefStore();

  // Set mode tampilan numeric untuk variabel
  useEffect(() => {
    setViewMode('numeric');
    return () => setViewMode('numeric');
  }, [setViewMode]);
  return (
    <div className="h-full w-full" data-testid="variable-page">
      <Suspense fallback={<VariableTableSkeleton data-testid="variable-table-loading" />}>
        <VariableTable />
      </Suspense>
    </div>
  );
}
