import { DataTableSkeleton } from '@/components/ui/Skeletons';

// Komponen loading halaman Data
export default function DataLoading() {
  return (
    <div className="z-0 h-full w-full" data-testid="data-loading">
      <DataTableSkeleton data-testid="data-table-skeleton" />
    </div>
  );
}
