import React from "react";
import { HelpGuideTemplate } from "../../ui/HelpGuideTemplate";
import { HelpCard, HelpAlert, HelpStep } from "../../ui/HelpLayout";
import {
  BarChart3,
  TrendingUp,
  Target,
  Activity,
  BarChart,
  LineChart,
  AreaChart,
  Settings,
} from "lucide-react";

export const ChartFormulas = () => {
  const sections = [
    {
      id: "overview",
      title: "Mathematical Formulas Overview",
      description:
        "Technical reference for mathematical formulas and statistical calculations in Statify charts",
      icon: BarChart3,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Mathematical Foundation"
            icon={Settings}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              This guide provides comprehensive documentation for mathematical
              formulas, statistical calculations, and algorithmic
              implementations used across different chart types in Statify.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                  Statistical Features:
                </h4>
                <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
                  <li>• Error bar calculations (CI, SD, SE)</li>
                  <li>• Summary statistics formulas</li>
                  <li>• Normal distribution overlays</li>
                </ul>
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h4 className="font-semibold text-green-800 dark:text-green-200 mb-2">
                  Advanced Chart Types:
                </h4>
                <ul className="text-sm text-green-700 dark:text-green-300 space-y-1">
                  <li>• 3D chart configuration </li>
                  <li>• Multi-axis chart setup</li>
                  <li>• Distribution analysis charts</li>
                  <li>• Specialized plot configurations</li>
                </ul>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "statistical-formulas",
      title: "Error Calculation for Error Bar & Clustered Error Bar",
      description:
        "Mathematical foundations for error bars and statistical features",
      icon: Activity,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Error Bar Mathematical Definitions"
            icon={BarChart3}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Comprehensive mathematical formulas and statistical foundations
              for error bar calculations implemented in Statify&apos;s chart
              system. These formulas are used in{" "}
              <strong>Error Bar Chart</strong> and{" "}
              <strong>Clustered Error Bar Chart</strong>.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Confidence Interval (CI)</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-2">
                  CI = x̄ ± (z<sub>α/2</sub> × SE)
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <p>• x̄ = sample mean</p>
                  <p>
                    • z<sub>α/2</sub> = z-score (normal distribution critical
                    value)
                  </p>
                  <p>• α = significance level (0.05 for 95% CI)</p>
                  <p>• SE = standard error</p>
                  <p>• Z-Score Formula: z = (x - μ) / σ</p>
                  <p>• For 95% CI: z = 1.96, For 99% CI: z = 2.576</p>
                  <p>• Two-tailed z-score for confidence intervals</p>
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Standard Error (SE)</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-2">
                  SE = s / √n
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <p>• s = sample standard deviation</p>
                  <p>• n = sample size</p>
                  <p>• SE measures sampling distribution spread</p>
                  <p>• Used for inferential statistics and error bars</p>
                </div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Standard Deviation (SD)</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-2">
                  s = √[Σ(x<sub>i</sub> - x̄)² / (n-1)]
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <p>
                    • x<sub>i</sub> = individual data points
                  </p>
                  <p>• x̄ = sample mean</p>
                  <p>• n = sample size</p>
                  <p>• Bessel&apos;s correction (n-1) for unbiased estimate</p>
                </div>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mt-4">
                <h5 className="font-medium mb-2">Variance Calculation</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-2">
                  s² = Σ(x<sub>i</sub> - x̄)² / (n-1)
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Implementation:</strong>
                  </p>
                  <p>• Calculated using statistical functions</p>
                  <p>• Used as intermediate step for standard deviation</p>
                  <p>• Sample variance with Bessel&apos;s correction</p>
                </div>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "summary-point-algorithms",
      title: "Summary Statistics for Summary Point Plot",
      description:
        "Technical implementation of descriptive statistics calculations",
      icon: Target,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Computational Algorithms"
            icon={Target}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Advanced algorithms and computational methods for calculating
              descriptive statistics with numerical stability and efficiency
              considerations. These formulas are used in{" "}
              <strong>Summary Point Plot</strong>.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Arithmetic Mean (μ)</h5>
                  <div className="bg-white dark:bg-gray-800 p-2 rounded text-xs font-mono mb-2">
                    μ = (Σx<sub>i</sub>) / n
                  </div>
                  <div className="text-xs space-y-1">
                    <p className="text-muted-foreground">
                      Sum of all values divided by the number of observations
                    </p>
                    <p>
                      <strong>Implementation:</strong>
                    </p>
                    <p>• Calculated using statistical libraries</p>
                    <p>• Automatically handles missing values</p>
                    <p>• Optimized for large datasets</p>
                  </div>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Median (Q2)</h5>
                  <div className="bg-white dark:bg-gray-800 p-2 rounded text-xs font-mono mb-2">
                    Q2 = x<sub>(n+1)/2</sub> for odd n<br />
                    Q2 = (x<sub>n/2</sub> + x<sub>n/2+1</sub>) / 2 for even n
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Middle value when data is sorted in ascending order
                  </p>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Mode</h5>
                  <div className="bg-white dark:bg-gray-800 p-2 rounded text-xs font-mono mb-2">
                    Mode = x<sub>i</sub> where f(x<sub>i</sub>) = max(f(x))
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Most frequently occurring value in the dataset
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Minimum Value</h5>
                  <div className="bg-white dark:bg-gray-800 p-2 rounded text-xs font-mono mb-2">
                    min = min{"{"}x<sub>1</sub>, x<sub>2</sub>, ..., x
                    <sub>n</sub>
                    {"}"}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Smallest value in the dataset
                  </p>
                </div>

                <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Maximum Value</h5>
                  <div className="bg-white dark:bg-gray-800 p-2 rounded text-xs font-mono mb-2">
                    max = max{"{"}x<sub>1</sub>, x<sub>2</sub>, ..., x
                    <sub>n</sub>
                    {"}"}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Largest value in the dataset
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Implementation Notes</h5>
                  <p className="text-xs text-muted-foreground">
                    • All calculations use optimized statistical functions •
                    Automatic handling of missing values • Designed for large
                    datasets • Safe number processing with error handling
                  </p>
                </div>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "histogram-normal-curve",
      title: "Histogram Normal Curve",
      description: "Normal distribution overlay for histogram charts",
      icon: BarChart,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Normal Distribution PDF"
            icon={BarChart}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Mathematical formula for normal distribution curve overlay on
              histogram charts. This formula is used in{" "}
              <strong>Histogram Normal Curve</strong>.
            </p>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <h5 className="font-medium mb-2">Normal Distribution PDF</h5>
              <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-3">
                f(x) = (1/(σ√(2π))) × e^(-½((x-μ)/σ)²)
              </div>
              <div className="text-xs space-y-1">
                <p>
                  <strong>Implementation:</strong>
                </p>
                <p>• μ̂ = sample mean estimation</p>
                <p>• σ̂ = sample standard deviation</p>
                <p>• Curve scaling: pdf × N × binWidth to match histogram</p>
                <p>• 100 sample points for smooth curve generation</p>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "density-chart",
      title: "Density Chart",
      description: "Kernel density estimation for smooth distribution curves",
      icon: LineChart,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Kernel Density Estimation"
            icon={LineChart}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Mathematical formulas for kernel density estimation used in
              density charts. These formulas are used in{" "}
              <strong>Density Chart</strong>.
            </p>

            <div className="space-y-4">
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Kernel Density Estimation</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-3">
                  f̂(x) = (1/nh) Σ K((x-xᵢ)/h)
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Implementation:</strong>
                  </p>
                  <p>• n = number of data points</p>
                  <p>• h = bandwidth (smoothing parameter)</p>
                  <p>• K = kernel function (Epanechnikov)</p>
                  <p>• 50 sample points for smooth curve generation</p>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Epanechnikov Kernel</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-3">
                  K(t) = 0.75 × (1 - t²), if |t| ≤ 1<br />
                  K(t) = 0, if |t| &gt; 1
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <p>• t = (x - xᵢ) / h</p>
                  <p>• h = bandwidth parameter</p>
                  <p>• Optimal kernel for minimizing mean squared error</p>
                </div>
              </div>

              <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
                <h5 className="font-medium mb-2">
                  Silverman&apos;s Bandwidth Selection
                </h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-3">
                  h = 0.9 × min(σ, IQR/1.34) × n^(-0.2)
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Implementation:</strong>
                  </p>
                  <p>• σ = standard deviation</p>
                  <p>• IQR = Q3 - Q1 (interquartile range)</p>
                  <p>• n^(-0.2) = n^(-1/5) for optimal bandwidth</p>
                  <p>• Rule of thumb for Gaussian-like distributions</p>
                </div>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "histogram-violin-binning",
      title: "Sturgess Rule for Histogram & Violin Plot",
      description:
        "Sturges' Rule for optimal binning in histogram and violin plot",
      icon: AreaChart,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Sturges' Rule for Histogram Binning"
            icon={AreaChart}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Mathematical formula for determining optimal number of bins in
              histogram and violin plots. This formula is used in{" "}
              <strong>Histogram</strong> and <strong>Violin Plot</strong>.
            </p>

            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg">
              <h5 className="font-medium mb-2">
                Sturges&apos; Rule for Bin Count
              </h5>
              <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-3">
                k = 1 + 3.3 × log₁₀(n) (Sturges&apos; Rule)
              </div>
              <div className="text-xs space-y-2">
                <p>
                  <strong>Explanation:</strong>
                </p>
                <p>
                  To create effective histograms or violin plots, data is
                  divided into groups called &quot;bins&quot;. The number of
                  bins determines how detailed the chart appears.
                </p>
                <p>
                  More data requires more bins to keep the chart clear and
                  readable. This formula automatically determines the optimal
                  number of bins based on the dataset size.
                </p>
                <p>
                  This approach ensures the resulting chart is neither too rough
                  nor too smooth, allowing data patterns to be clearly visible.
                </p>
                <p>
                  For very large or small datasets, you can also manually adjust
                  the number of bins to suit your specific needs.
                </p>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "boxplot-configuration",
      title: "Boxplot (Box-and-Whisker Plot)",
      description:
        "Charts that display five-number summary and outlier detection",
      icon: AreaChart,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Five-Number Summary"
            icon={AreaChart}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Boxplot displays five important statistics: minimum, Q1, median,
              Q3, and maximum. These formulas are specifically used in{" "}
              <strong>Boxplot</strong> to display data distribution and outlier
              detection.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                <h5 className="font-medium text-sm mb-1">
                  Q1 (First Quartile)
                </h5>
                <p className="text-xs text-muted-foreground">
                  25% of data falls below this value
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                <h5 className="font-medium text-sm mb-1">Q2 (Median)</h5>
                <p className="text-xs text-muted-foreground">
                  50% of data falls below this value
                </p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                <h5 className="font-medium text-sm mb-1">
                  Q3 (Third Quartile)
                </h5>
                <p className="text-xs text-muted-foreground">
                  75% of data falls below this value
                </p>
              </div>
            </div>

            <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <h5 className="font-medium mb-2">IQR & Outlier Detection:</h5>
              <div className="space-y-2 text-sm">
                <div>
                  <strong>IQR:</strong> <code>IQR = Q3 - Q1</code>
                </div>
                <div>
                  <strong>Lower Fence:</strong> <code>Q1 - 1.5 × IQR</code>
                </div>
                <div>
                  <strong>Upper Fence:</strong> <code>Q3 + 1.5 × IQR</code>
                </div>
                <div>
                  <strong>Outliers:</strong> Data points outside Lower/Upper
                  Fence
                </div>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "linear-regression",
      title: "Linear Regression for Scatter Plot",
      description: "Mathematical formulas for linear regression analysis",
      icon: TrendingUp,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Linear Regression Calculations"
            icon={TrendingUp}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Mathematical formulas for linear regression analysis used in
              scatter plots with fit lines. These formulas are used in{" "}
              <strong>Scatter Plot with Fit Line</strong>.
            </p>

            <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Slope</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-3">
                  slope = Σ(xᵢ - x̄)(yᵢ - ȳ) / Σ(xᵢ - x̄)²
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Implementation:</strong>
                  </p>
                  <p>• ssxy = sum of cross products of deviations</p>
                  <p>• ssxx = sum of squared deviations of x</p>
                  <p>• slope = ssxy / ssxx</p>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Intercept</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-3">
                  intercept = ȳ - slope × x̄
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <p>• ȳ = mean of y values</p>
                  <p>• x̄ = mean of x values</p>
                  <p>• Regression line passes through (x̄, ȳ)</p>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Regression Equation</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-3">
                  Y = slope × X + intercept
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Display:</strong>
                  </p>
                  <p>
                    • Equation shown on chart as &quot;Y = slopeX +
                    intercept&quot;
                  </p>
                  <p>• Regression line drawn using calculated parameters</p>
                </div>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "error-bar-types",
      title: "Error Bar Type Calculations",
      description: "Detailed formulas for different error bar types",
      icon: Activity,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Error Bar Mathematical Implementations"
            icon={Activity}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Comprehensive mathematical formulas for different types of error
              bars used in statistical charts. These formulas are used in
              various charts with error bars.
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Standard Deviation Error</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-2">
                  Error = SD × multiplier
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <p>• SD = sample standard deviation</p>
                  <p>• multiplier = user-defined scaling factor</p>
                  <p>• Shows data variability around mean</p>
                </div>
              </div>

              <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Standard Error Bar</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-2">
                  Error = (SD / √n) × multiplier
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <p>• SD = sample standard deviation</p>
                  <p>• n = sample size</p>
                  <p>• multiplier = user-defined scaling factor</p>
                  <p>• Shows uncertainty in mean estimate</p>
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Confidence Interval Error</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-2">
                  Error = z × (SD / √n)
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <p>• z = z-score from normal distribution table</p>
                  <p>• SD = sample standard deviation</p>
                  <p>• n = sample size</p>
                  <p>• Based on confidence level (e.g., 95%)</p>
                </div>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "z-score-calculation",
      title: "Z-Score Calculation for Confidence Intervals",
      description:
        "Mathematical implementation of z-score for confidence intervals",
      icon: Target,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Z-Score Mathematical Implementation"
            icon={Target}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Mathematical formula for z-score calculation for confidence
              intervals and statistical computations. This formula is used in
              various charts with confidence intervals.
            </p>

            <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Z-Score Calculation</h5>
                <div className="bg-white dark:bg-gray-800 p-3 rounded text-sm font-mono mb-3">
                  z = Φ⁻¹((1 + p) / 2)
                </div>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Where:</strong>
                  </p>
                  <p>
                    • p = confidence level as probability (e.g., 0.95 for 95%)
                  </p>
                  <p>• Φ⁻¹ = inverse normal cumulative distribution function</p>
                  <p>• (1 + p) / 2 converts to two-tailed probability</p>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Implementation Details</h5>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Function Usage:</strong>
                  </p>
                  <p>
                    • Built-in statistical functions for confidence intervals
                  </p>
                  <p>
                    • Confidence level converted from percentage (95% → 0.95)
                  </p>
                  <p>• Uses statistical distribution functions</p>
                  <p>• Returns critical value for normal distribution</p>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Common Z-Values</h5>
                <div className="text-xs space-y-1">
                  <p>
                    <strong>Standard Confidence Levels:</strong>
                  </p>
                  <p>• 90% CI: z ≈ 1.645</p>
                  <p>• 95% CI: z ≈ 1.960</p>
                  <p>• 99% CI: z ≈ 2.576</p>
                  <p>
                    • Calculated dynamically using inverse normal distribution
                  </p>
                </div>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
  ];

  const tips = [
    {
      type: "tip" as const,
      title: "Mathematical Accuracy",
      content:
        "All mathematical formulas are implemented with high accuracy using standard statistical libraries and stable numerical algorithms.",
    },
    {
      type: "info" as const,
      title: "Formula Implementation",
      content:
        "Formula implementations use statistical libraries and specialized algorithms for efficient and accurate calculations.",
    },
    {
      type: "success" as const,
      title: "Formula Validation",
      content:
        "Each formula has been validated against statistical standards and tested with various datasets to ensure consistent results.",
    },
    {
      type: "warning" as const,
      title: "Implementation Notes",
      content:
        "Support for various error bar types with accurate confidence intervals, optimal density estimation for charts, and complete statistical calculations with numerical stability.",
    },
  ];

  const relatedTopics = [
    {
      title: "Chart Types Guide",
      href: "/help/chart-guide/chart-types",
      description:
        "Complete overview of all available chart types including 2D, 3D, and statistical charts",
    },
    {
      title: "Variable Mapping",
      href: "/help/chart-guide/variable-mapping",
      description:
        "How to map data variables to chart dimensions and configure data relationships",
    },
  ];

  return (
    <HelpGuideTemplate
      title="Mathematical Formulas Reference"
      description="Technical reference for mathematical formulas, statistical calculations, and algorithmic implementations used in Statify charts"
      category="Mathematics"
      lastUpdated="2024-01-15"
      sections={sections}
      tips={tips}
      relatedTopics={relatedTopics}
    />
  );
};
