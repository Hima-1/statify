/* eslint-disable react/no-unescaped-entities */
import React from "react";
import { HelpGuideTemplate } from "../../ui/HelpGuideTemplate";
import { HelpCard, HelpAlert, HelpStep } from "../../ui/HelpLayout";
import {
  BarChart3,
  LineChart,
  PieChart,
  TrendingUp,
  BookOpen,
} from "lucide-react";

export const ChartTypes = () => {
  const sections = [
    {
      id: "chart-types",
      title: "Chart Types",
      description: "All available chart types for data visualization",
      icon: BarChart3,
      content: (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <HelpCard title="Vertical Bar Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Compare values across categories
                </p>
                <p>
                  <strong>Data:</strong> X-axis (categorical), Y-axis (numeric)
                </p>
                <p>
                  <strong>Best for:</strong> Categories with short names
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Horizontal Bar Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Compare values across categories
                </p>
                <p>
                  <strong>Data:</strong> X-axis (numeric), Y-axis (categorical)
                </p>
                <p>
                  <strong>Best for:</strong> Categories with long names
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Line Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Show trends over time
                </p>
                <p>
                  <strong>Data:</strong> X-axis (time/continuous), Y-axis
                  (numeric)
                </p>
                <p>
                  <strong>Best for:</strong> Time series data
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Pie Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Show proportions of a whole
                </p>
                <p>
                  <strong>Data:</strong> Color (categorical), Size (numeric)
                </p>
                <p>
                  <strong>Best for:</strong> 3-7 categories with clear
                  differences
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Area Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Show volume and trends
                </p>
                <p>
                  <strong>Data:</strong> X-axis (time), Y-axis (numeric)
                </p>
                <p>
                  <strong>Best for:</strong> Emphasizing magnitude of change
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Histogram" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Show frequency distribution
                </p>
                <p>
                  <strong>Data:</strong> X-axis (continuous numeric)
                </p>
                <p>
                  <strong>Best for:</strong> Understanding data distribution
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Scatter Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Show relationship between two
                  variables
                </p>
                <p>
                  <strong>Data:</strong> X-axis (numeric), Y-axis (numeric)
                </p>
                <p>
                  <strong>Best for:</strong> Correlation analysis
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Scatter Plot With Fit Line" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Scatter plot with regression line
                </p>
                <p>
                  <strong>Data:</strong> X-axis (numeric), Y-axis (numeric)
                </p>
                <p>
                  <strong>Shows:</strong> Trend line and correlation
                </p>
              </div>
            </HelpCard>

            <HelpCard
              title="Scatter Plot With Multiple Fit Line"
              variant="step"
            >
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Multiple regression lines by groups
                </p>
                <p>
                  <strong>Data:</strong> X, Y (numeric), Color (categorical)
                </p>
                <p>
                  <strong>Shows:</strong> Different trends per group
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Boxplot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Distribution and outlier detection
                </p>
                <p>
                  <strong>Data:</strong> Y-axis (numeric), X-axis (categorical)
                </p>
                <p>
                  <strong>Shows:</strong> Quartiles, median, outliers
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Vertical Stacked Bar Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Show total and composition
                </p>
                <p>
                  <strong>Data:</strong> X-axis (categorical), Y-axis (numeric),
                  Color (categorical)
                </p>
                <p>
                  <strong>Best for:</strong> Part-to-whole relationships
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Horizontal Stacked Bar Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Horizontal stacked comparison
                </p>
                <p>
                  <strong>Data:</strong> X-axis (numeric), Y-axis (categorical),
                  Color (categorical)
                </p>
                <p>
                  <strong>Best for:</strong> Long category names
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Clustered Bar Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Compare sub-groups side by side
                </p>
                <p>
                  <strong>Data:</strong> X-axis (categorical), Y-axis (numeric),
                  Color (categorical)
                </p>
                <p>
                  <strong>Best for:</strong> Group comparisons
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Multiple Line Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Multiple trends over time
                </p>
                <p>
                  <strong>Data:</strong> X-axis (time), Y-axis (numeric), Color
                  (categorical)
                </p>
                <p>
                  <strong>Best for:</strong> Comparing multiple series
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Error Bar Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Mean with confidence intervals
                </p>
                <p>
                  <strong>Data:</strong> X-axis (categorical), Y-axis (numeric)
                </p>
                <p>
                  <strong>Options:</strong> CI, SE, SD error bars
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Stacked Area Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Show cumulative totals over time
                </p>
                <p>
                  <strong>Data:</strong> X-axis (time), Y-axis (numeric), Color
                  (categorical)
                </p>
                <p>
                  <strong>Best for:</strong> Part-to-whole over time
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Grouped Scatter Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Scatter plot with grouping
                </p>
                <p>
                  <strong>Data:</strong> X, Y (numeric), Color (categorical)
                </p>
                <p>
                  <strong>Shows:</strong> Relationships by groups
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Dot Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Simple value comparison
                </p>
                <p>
                  <strong>Data:</strong> X-axis (categorical), Y-axis (numeric)
                </p>
                <p>
                  <strong>Best for:</strong> Precise value reading
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Population Pyramid" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Demographic structure
                </p>
                <p>
                  <strong>Data:</strong> Age groups, gender, population
                </p>
                <p>
                  <strong>Format:</strong> Back-to-back bar chart
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Frequency Polygon" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Line-based histogram alternative
                </p>
                <p>
                  <strong>Data:</strong> Single numeric variable
                </p>
                <p>
                  <strong>Shows:</strong> Frequency distribution as line
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Clustered Error Bar Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Error bars with grouping
                </p>
                <p>
                  <strong>Data:</strong> X-axis (categorical), Y-axis (numeric),
                  Color (categorical)
                </p>
                <p>
                  <strong>Shows:</strong> Group means with error bars
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Scatter Plot Matrix" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Multiple variable relationships
                </p>
                <p>
                  <strong>Data:</strong> Multiple numeric variables
                </p>
                <p>
                  <strong>Shows:</strong> All pairwise correlations
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Stacked Histogram" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Distribution comparison by groups
                </p>
                <p>
                  <strong>Data:</strong> X-axis (numeric), Color (categorical)
                </p>
                <p>
                  <strong>Shows:</strong> Overlapping distributions
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Clustered Boxplot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Distribution comparison by groups
                </p>
                <p>
                  <strong>Data:</strong> Y-axis (numeric), X-axis (categorical),
                  Color (categorical)
                </p>
                <p>
                  <strong>Shows:</strong> Side-by-side distributions
                </p>
              </div>
            </HelpCard>

            <HelpCard title="1-D Boxplot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Single variable distribution
                </p>
                <p>
                  <strong>Data:</strong> Single numeric variable
                </p>
                <p>
                  <strong>Shows:</strong> Distribution summary
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Simple Range Bar" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Show value ranges
                </p>
                <p>
                  <strong>Data:</strong> X-axis (categorical), Low/High
                  (numeric)
                </p>
                <p>
                  <strong>Shows:</strong> Min-max ranges
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Clustered Range Bar" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Compare ranges across groups
                </p>
                <p>
                  <strong>Data:</strong> X-axis (categorical), Low/High
                  (numeric), Color (categorical)
                </p>
                <p>
                  <strong>Shows:</strong> Group range comparisons
                </p>
              </div>
            </HelpCard>

            <HelpCard title="High-Low-Close Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Financial data visualization
                </p>
                <p>
                  <strong>Data:</strong> High, Low, Close variables
                </p>
                <p>
                  <strong>Shows:</strong> Price ranges and closing values
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Difference Area" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Comparing two series
                </p>
                <p>
                  <strong>Data:</strong> Two numeric series over time
                </p>
                <p>
                  <strong>Highlights:</strong> Differences between series
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Vertical Bar & Line Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Dual chart type visualization
                </p>
                <p>
                  <strong>Data:</strong> Variables with different scales
                </p>
                <p>
                  <strong>Combines:</strong> Bar and line elements
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Dual Axes Scatter Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Two different Y-axis scales
                </p>
                <p>
                  <strong>Data:</strong> X (numeric), Y1, Y2 (different scales)
                </p>
                <p>
                  <strong>Shows:</strong> Two relationships simultaneously
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Drop Line Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Line chart with reference lines
                </p>
                <p>
                  <strong>Data:</strong> X-axis (continuous), Y-axis (numeric)
                </p>
                <p>
                  <strong>Features:</strong> Vertical lines to axis
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Summary Point Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Statistical summaries per group
                </p>
                <p>
                  <strong>Data:</strong> Grouping variable, numeric variable
                </p>
                <p>
                  <strong>Statistics:</strong> Mean, median, mode, min, max
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Stem And Leaf Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Distribution with actual values
                </p>
                <p>
                  <strong>Data:</strong> Single numeric variable
                </p>
                <p>
                  <strong>Preserves:</strong> Original data values
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Violin Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Distribution with density
                  information
                </p>
                <p>
                  <strong>Data:</strong> Y-axis (numeric), X-axis (categorical)
                </p>
                <p>
                  <strong>Combines:</strong> Boxplot + density plot
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Density Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Smooth distribution curve
                </p>
                <p>
                  <strong>Data:</strong> Single numeric variable
                </p>
                <p>
                  <strong>Alternative:</strong> Histogram with smooth curve
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Q-Q Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Test distribution normality
                </p>
                <p>
                  <strong>Data:</strong> Single numeric variable
                </p>
                <p>
                  <strong>Compares:</strong> Sample vs theoretical quantiles
                </p>
              </div>
            </HelpCard>

            <HelpCard title="P-P Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Test distribution probability
                </p>
                <p>
                  <strong>Data:</strong> Single numeric variable
                </p>
                <p>
                  <strong>Compares:</strong> Cumulative probabilities
                </p>
              </div>
            </HelpCard>

            <HelpCard title="3D Bar Chart " variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> 3D visualization of categorical data
                </p>
                <p>
                  <strong>Data:</strong> X, Y (categorical), Z (numeric)
                </p>
                <p>
                  <strong>Features:</strong> Interactive rotation, zoom
                </p>
              </div>
            </HelpCard>

            <HelpCard title="3D Scatter Plot" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> Correlation of three numeric
                  variables
                </p>
                <p>
                  <strong>Data:</strong> X, Y, Z (all numeric)
                </p>
                <p>
                  <strong>Features:</strong> Interactive 3D rotation
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Clustered 3D Bar Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> 3D grouped bar visualization
                </p>
                <p>
                  <strong>Data:</strong> X, Y (categorical), Z (numeric), Color
                  (categorical)
                </p>
                <p>
                  <strong>Features:</strong> Interactive 3D grouping
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Stacked 3D Bar Chart" variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> 3D stacked bar visualization
                </p>
                <p>
                  <strong>Data:</strong> X, Y (categorical), Z (numeric), Color
                  (categorical)
                </p>
                <p>
                  <strong>Features:</strong> Interactive 3D stacking
                </p>
              </div>
            </HelpCard>

            <HelpCard title="Grouped 3D Scatter Plot " variant="step">
              <div className="text-sm space-y-2">
                <p>
                  <strong>Purpose:</strong> 3D scatter with grouping
                </p>
                <p>
                  <strong>Data:</strong> X, Y, Z (numeric), Color (categorical)
                </p>
                <p>
                  <strong>Features:</strong> Interactive 3D group visualization
                </p>
              </div>
            </HelpCard>
          </div>
        </div>
      ),
    },
    // {
    //   id: "stacked-clustered",
    //   title: "Stacked & Clustered Variants",
    //   description: "Variations for multiple series comparison",
    //   icon: BookOpen,
    //   content: (
    //     <div className="space-y-4">
    //       <HelpCard
    //         title="Stacked vs Clustered Charts"
    //         icon={BookOpen}
    //         variant="feature"
    //       >
    //         <p className="text-sm text-muted-foreground">
    //           Stacked charts show total composition, while clustered charts
    //           facilitate comparison between sub-groups.
    //         </p>
    //       </HelpCard>

    //       <div className="grid gap-4 md:grid-cols-2">
    //         <HelpCard title="Stacked Charts" variant="step">
    //           <ul className="text-sm space-y-1">
    //             <li>
    //               • <strong>Vertical/Horizontal Stacked Bar</strong>
    //             </li>
    //             <li>
    //               • <strong>Stacked Area Chart</strong>
    //             </li>
    //             <li>
    //               • <strong>Stacked Histogram</strong>
    //             </li>
    //             <li>
    //               • <strong>Stacked 3D Bar Chart</strong>
    //             </li>
    //           </ul>
    //           <p className="text-sm mt-2 text-muted-foreground">
    //             <strong>Best for:</strong> Showing total and contribution of
    //             each part
    //           </p>
    //         </HelpCard>

    //         <HelpCard title="Clustered Charts" variant="step">
    //           <ul className="text-sm space-y-1">
    //             <li>
    //               • <strong>Clustered Bar Chart</strong>
    //             </li>
    //             <li>
    //               • <strong>Clustered Error Bar Chart</strong>
    //             </li>
    //             <li>
    //               • <strong>Clustered Boxplot</strong>
    //             </li>
    //             <li>
    //               • <strong>Clustered 3D Bar Chart</strong>
    //             </li>
    //           </ul>
    //           <p className="text-sm mt-2 text-muted-foreground">
    //             <strong>Best for:</strong> Comparing values between sub-groups
    //           </p>
    //         </HelpCard>
    //       </div>

    //       <HelpAlert
    //         variant="tip"
    //         title="Choosing Between Stacked and Clustered"
    //       >
    //         <ul className="text-sm mt-2 space-y-1">
    //           <li>
    //             • <strong>Stacked:</strong> When total value is important
    //           </li>
    //           <li>
    //             • <strong>Clustered:</strong> When comparison between groups is
    //             important
    //           </li>
    //           <li>
    //             • <strong>Consider:</strong> Number of categories and
    //             readability
    //           </li>
    //         </ul>
    //       </HelpAlert>
    //     </div>
    //   ),
    // },
  ];

  const tips = [
    {
      type: "tip" as const,
      title: "Chart Selection",
      content:
        "Choose chart type based on data type and analysis purpose. Bar for categories, line for trends, boxplot for distribution.",
    },
    {
      type: "info" as const,
      title: "Data Requirements",
      content:
        "Each chart type has different data requirements. Check variable mapping requirements before selecting chart.",
    },
    {
      type: "success" as const,
      title: "Start Simple",
      content:
        "Start with basic charts before using advanced or specialized charts. Complexity must be justified by insight.",
    },
  ];

  const relatedTopics = [
    { title: "Variable Mapping", href: "/help/chart-guide/variable-mapping" },
    { title: "Chart Customization", href: "/help/chart-guide/customization" },
    { title: "Chart Export", href: "/help/chart-guide/export" },
  ];

  return (
    <HelpGuideTemplate
      title="Chart Types Reference"
      description="Complete reference of all chart types available in Statify with usage guidelines"
      category="Visualization"
      lastUpdated="2024-01-15"
      sections={sections}
      tips={tips}
      relatedTopics={relatedTopics}
    />
  );
};
