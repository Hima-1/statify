import React from 'react';
import StandardizedGuideLayout from '../../shared/StandardizedGuideLayout';
import { BookOpen, Sigma, BookMarked } from 'lucide-react';
import { OverviewTab } from './tabs/OverviewTab';
import { AlgorithmTab } from './tabs/AlgorithmTab';
import { ReferencesTab } from './tabs/ReferencesTab';

export const Smoothing: React.FC = () => {
  const tabs = [
    {
      id: 'overview',
      label: 'Ringkasan',
      icon: BookOpen,
      component: OverviewTab
    },
    {
      id: 'algorithm',
      label: 'Algoritma',
      icon: Sigma,
      component: AlgorithmTab
    },
    {
      id: 'references',
      label: 'Referensi',
      icon: BookMarked,
      component: ReferencesTab
    }
  ];

  return (
    <StandardizedGuideLayout
      title="Smoothing – Algoritma"
      description="Penjelasan rinci mengenai cara Statify melakukan peramalan dengan menggunakan metode Smoothing, termasuk Moving Average dan Exponential Smoothing."
      tabs={tabs}
      defaultTab="overview"
    />
  );
};