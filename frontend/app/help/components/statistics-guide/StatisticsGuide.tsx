import React from "react";
import {
  BookOpen,
  TrendingUp,
  Zap,
  Target,
} from "lucide-react";
import StandardizedGuideLayout from "./shared/StandardizedGuideLayout";
import { BasicGuideTab, AdvancedTab, TipsTab, QuickStartGuide } from "./tabs";
import { Frequencies } from "./frequencies";
import { DescriptiveAnalysis } from "./descriptive/DescriptiveAnalysis";
import { Explore } from "./explore";
import { Crosstabs } from "./crosstabs";
import { LinearRegression } from "./linear";
import { UnivariateGuide } from "./univariate/UnivariateGuide";
import { KMeansClustering } from "./k-means/KMeansClustering";
import {
  SumOfSquares,
  EMMeans,
  ParameterEstimates,
  LevenesTest,
  DesignMatrix,
  ContrastFactors,
  HeteroscedasticityTests,
  LackOfFitTests,
} from "./univariate";

// Import inferential statistics guides
import {
  OneSampleTTest,
  IndependentSamplesTTest,
  PairedSamplesTTest,
  LeveneTest as LeveneTestGuide,
  OneWayANOVA,
  TukeyTest,
  DuncanTest,
} from "./compare-means";

import {
  PearsonCorrelation,
  SpearmanCorrelation,
  PartialKendallTau,
} from "./correlate";

import {
  MannWhitneyU,
  KolmogorovSmirnov,
  SignTest,
  WilcoxonSignedRank,
  GoodnessOfFit,
  KruskalWallis,
  FriedmanTest,
  RunsTest,
} from "./nonparametric-tests";



import {
  Autocorrelation,
  BoxJenkinsModel,
  Decomposition,
  Smoothing,
  UnitRootTest,
} from "./time-series";

interface StatisticsGuideProps {
  section?: string;
}

export const StatisticsGuide: React.FC<StatisticsGuideProps> = ({ section }) => {
  // If section is provided, render the specific component
  if (section) {
    switch (section) {
      case "frequencies":
        return <Frequencies />;
      case "descriptives":
        return <DescriptiveAnalysis />;
      case "explore":
        return <Explore />;
      case "crosstabs":
        return <Crosstabs />;
      case 'autocorrelation':
        return <Autocorrelation />;
      case 'box-jenkins-model':
        return <BoxJenkinsModel />;
      case 'decomposition':
        return <Decomposition />;
      case 'smoothing':
        return <Smoothing />;
      case 'unit-root-test':
        return <UnitRootTest />;
      case "linear":
        return <LinearRegression />;
      case "k-means":
        return <KMeansClustering />;
      case "univariate":
        return <UnivariateGuide />;
      case "univariate-sum-of-squares":
        return <SumOfSquares />;
      case "univariate-emmeans":
        return <EMMeans />;
      case "univariate-parameter-estimates":
        return <ParameterEstimates />;
      case "univariate-levenes-test":
        return <LevenesTest />;
      case "univariate-design-matrix":
        return <DesignMatrix />;
      case "univariate-contrast-factors":
        return <ContrastFactors />;
      case "univariate-heteroscedasticity-tests":
        return <HeteroscedasticityTests />;
      case "univariate-lack-of-fit-tests":
        return <LackOfFitTests />;
      // Inferential Statistics - Compare Means
      case "one-sample-t-test":
        return <OneSampleTTest />;
      case "independent-samples-t-test":
        return <IndependentSamplesTTest />;
      case "paired-samples-t-test":
        return <PairedSamplesTTest />;
      case "levene-test":
        return <LeveneTestGuide />;
      case "one-way-anova":
        return <OneWayANOVA />;
      case "tukey-test":
        return <TukeyTest />;
      case "duncan-test":
        return <DuncanTest />;
      // Inferential Statistics - Correlation
      case "pearson-correlation":
        return <PearsonCorrelation />;
      case "spearman-correlation":
        return <SpearmanCorrelation />;
      case "partial-kendall-tau":
        return <PartialKendallTau />;
      // Inferential Statistics - Nonparametric
      case "mann-whitney-u":
        return <MannWhitneyU />;
      case "kolmogorov-smirnov":
        return <KolmogorovSmirnov />;
      case "sign-test":
        return <SignTest />;
      case "wilcoxon-signed-rank":
        return <WilcoxonSignedRank />;
      case "goodness-of-fit":
        return <GoodnessOfFit />;
      case "kruskal-wallis":
        return <KruskalWallis />;
      case "friedman-test":
        return <FriedmanTest />;
      case "runs-test":
        return <RunsTest />;
      default:
        break;
    }
  }

  const tabs = [
    {
      id: 'quick-start',
      label: 'Quick Start',
      icon: Zap,
      component: QuickStartGuide
    },
    {
      id: 'basic',
      label: 'Panduan Dasar',
      icon: BookOpen,
      component: BasicGuideTab
    },
    {
      id: 'advanced',
      label: 'Analisis Lanjutan',
      icon: TrendingUp,
      component: AdvancedTab
    },
    {
      id: 'tips',
      label: 'Tips & Trik',
      icon: Target,
      component: TipsTab
    }
  ];

  return (
    <StandardizedGuideLayout
      title="Panduan Analisis Statistik"
      description="Pelajari berbagai jenis analisis statistik yang tersedia dalam Statify"
      tabs={tabs}
      defaultTab="quick-start"
    />
  );
};
