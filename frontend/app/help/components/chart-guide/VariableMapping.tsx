/* eslint-disable react/no-unescaped-entities */
import React from "react";
import { HelpGuideTemplate } from "../../ui/HelpGuideTemplate";
import { HelpCard, HelpAlert, HelpStep } from "../../ui/HelpLayout";
import { Move, Target, Layers, ArrowRight, Database } from "lucide-react";

export const VariableMapping = () => {
  const sections = [
    {
      id: "mapping-basics",
      title: "Variable Mapping Basics",
      description:
        "Understanding the concept of mapping variables to chart elements",
      icon: Target,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Overview: Variable Mapping in Statify"
            variant="step"
          >
            <p className="mb-4">
              Variable mapping is the foundation of chart creation in Statify.
              It determines how variables in your dataset are assigned to
              different visual chart elements, controlling how your data will be
              represented and interpreted.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">
                  🎯 What is Variable Mapping?
                </h4>
                <p className="text-sm text-blue-700">
                  The process of connecting your data columns to chart elements
                  such as axes, colors, and grouping to create meaningful
                  visualizations.
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">
                  🎨 Why It's Important
                </h4>
                <p className="text-sm text-green-700">
                  Proper mapping ensures your charts accurately represent data
                  and effectively communicate insights to your audience.
                </p>
              </div>
            </div>
          </HelpCard>

          <HelpCard
            title="What is Variable Mapping?"
            icon={Target}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Variable mapping is the process of connecting variables from
              dataset to visual chart elements such as axes, colors, sizes, and
              grouping.
            </p>
          </HelpCard>

          <HelpStep
            number={1}
            title="Drag & Drop Interface"
            description="How to use the mapping interface:"
          >
            <ul className="text-sm space-y-1 ml-4">
              <li>• Drag variables from left panel</li>
              <li>• Drop to appropriate mapping area</li>
              <li>• Multiple variables can be mapped to same area</li>
              <li>• Double-click area to check and remove mapping</li>
            </ul>
          </HelpStep>

          <HelpStep
            number={2}
            title="Mapping Areas"
            description="Available mapping areas:"
          >
            <ul className="text-sm space-y-1 ml-4">
              <li>
                • <strong>Left (Y-axis):</strong> Primary vertical axis for
                numerical values
              </li>
              <li>
                • <strong>Bottom (X-axis):</strong> Primary horizontal axis for
                categorical or continuous variables
              </li>
              <li>
                • <strong>Right (Y2-axis):</strong> Secondary vertical axis for
                dual-axis charts
              </li>
              <li>
                • <strong>Bottom2 (Z-axis):</strong> Third dimension for 3D
                charts
              </li>
              <li>
                • <strong>Color/Group:</strong> Group data by categories using
                different colors
              </li>
              <li>
                • <strong>High/Low/Close:</strong> Special variables for
                financial and range charts
              </li>
            </ul>
          </HelpStep>

          <HelpCard
            title="Step-by-Step: Creating Charts with Variable Mapping"
            variant="step"
          >
            <div className="space-y-4">
              <HelpStep
                number={1}
                title="Select Chart Type"
                description="Choose the appropriate chart for your data"
              >
                <p className="text-sm ml-4">
                  Navigate to the chart builder and select from 43 available
                  chart types based on your analysis needs.
                </p>
              </HelpStep>

              <HelpStep
                number={2}
                title="Identify Required Variables"
                description="Check what variables your chart needs"
              >
                <ul className="text-sm ml-4 space-y-1">
                  <li>
                    • Basic charts: Side (numeric) + Bottom
                    (categorical/numeric)
                  </li>
                  <li>• Clustered charts: + Color variable for grouping</li>
                  <li>• Financial charts: + High, Low, Close variables</li>
                  <li>• 3D charts: + Bottom2 (Z-axis) variable</li>
                  <li>• Dual-axis charts: + Side2 (Y2-axis) variable</li>
                </ul>
              </HelpStep>

              <HelpStep
                number={3}
                title="Drag and Drop Variables"
                description="Map your variables to chart areas"
              >
                <ul className="text-sm ml-4 space-y-1">
                  <li>• Drag numeric variables to Side area (Y-axis)</li>
                  <li>• Drag categorical variables to Bottom area (X-axis)</li>
                  <li>• Add Color variable for grouping if needed</li>
                  <li>
                    • Use special areas (High/Low/Close) for financial charts
                  </li>
                </ul>
              </HelpStep>

              <HelpStep
                number={4}
                title="Validate and Preview"
                description="Check your chart before generating"
              >
                <ul className="text-sm ml-4 space-y-1">
                  <li>• Ensure all required variables are mapped</li>
                  <li>• Check variable types match chart requirements</li>
                  <li>• Use chart preview for immediate feedback</li>
                  <li>• Adjust mappings if needed</li>
                </ul>
              </HelpStep>

              <HelpStep
                number={5}
                title="Generate Chart"
                description="Create your visualization"
              >
                <p className="text-sm ml-4">
                  Click "Generate Chart" to create your visualization with the
                  mapped variables.
                </p>
              </HelpStep>
            </div>
          </HelpCard>

          <HelpCard title="Managing Variables in Drop Areas" variant="step">
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">
                  📋 Viewing Mapped Variables
                </h4>
                <p className="text-sm text-blue-700 mb-2">
                  To see all variables currently mapped to a drop area:
                </p>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Click on any drop area (Side, Bottom, Color, etc.)</li>
                  <li>
                    • A modal will open showing all variables in that area
                  </li>
                  <li>
                    • Variables are displayed with their names clearly visible
                  </li>
                  <li>• The modal title indicates which area you're viewing</li>
                </ul>
              </div>

              <div className="p-4 bg-red-50 rounded-lg">
                <h4 className="font-semibold text-red-800 mb-2">
                  🗑️ Removing Variables
                </h4>
                <p className="text-sm text-red-700 mb-2">
                  To remove variables from drop areas:
                </p>
                <ul className="text-sm text-red-700 space-y-1">
                  <li>• Click on the drop area containing the variable</li>
                  <li>
                    • In the opened modal, find the variable you want to remove
                  </li>
                  <li>• Click the red "✕" button next to the variable name</li>
                  <li>
                    • The variable will be immediately removed from the area
                  </li>
                  <li>• Close the modal by clicking the "Close" button</li>
                </ul>
              </div>

              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">
                  💡 Quick Tips
                </h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>
                    • Drop areas show variable names when variables are mapped
                  </li>
                  <li>
                    • Empty drop areas display placeholder text (e.g., "Side
                    Variable?")
                  </li>
                  <li>
                    • You can remove multiple variables from the same area
                  </li>
                  <li>
                    • Changes take effect immediately in the chart preview
                  </li>
                </ul>
              </div>
            </div>
          </HelpCard>

          <HelpCard title="Pro Tips" variant="step">
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="font-medium text-blue-800 mb-2">
                  💡 Expert Advice:
                </p>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>
                    • Check chart type requirements before mapping variables
                  </li>
                  <li>• Use the chart preview to validate your mappings</li>
                  <li>
                    • Clustered charts always require Color variable for
                    grouping
                  </li>
                  <li>• Financial charts need High, Low, Close variables</li>
                  <li>• 3D charts require Side, Bottom, and Bottom2 mapping</li>
                  <li>
                    • Click drop areas to view and manage mapped variables
                  </li>
                </ul>
              </div>
            </div>
          </HelpCard>

          <HelpAlert variant="info" title="Variable Types">
            <ul className="text-sm mt-2 space-y-1">
              <li>
                • <strong>Nominal:</strong> Categories without order (Gender,
                Region)
              </li>
              <li>
                • <strong>Ordinal:</strong> Categories with order (Education
                Level)
              </li>
              <li>
                • <strong>Scale:</strong> Continuous numeric (Age, Income,
                Score)
              </li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "axis-mapping",
      title: "Axis Mapping",
      description: "Mapping variables to X and Y axes",
      icon: ArrowRight,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="X-Axis and Y-Axis Mapping"
            icon={ArrowRight}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Variable selection for axes determines the basic chart structure
              and the type of analysis that can be performed.
            </p>
          </HelpCard>

          <div className="grid gap-4 md:grid-cols-2">
            <HelpCard title="Bottom (X-axis) Guidelines" variant="step">
              <ul className="text-sm space-y-1">
                <li>
                  • <strong>Bar Charts:</strong> Categorical variable
                </li>
                <li>
                  • <strong>Line Charts:</strong> Time/continuous variable
                </li>
                <li>
                  • <strong>Boxplots:</strong> Categorical variable for grouping
                </li>
                <li>
                  • <strong>Pie Chart:</strong> Categorical variable
                </li>
              </ul>
            </HelpCard>

            <HelpCard title="Side (Y-axis) Guidelines" variant="step">
              <ul className="text-sm space-y-1">
                <li>• Usually numeric variable (scale)</li>
                <li>• For horizontal bar: categorical variable</li>
                <li>• Multiple Y variables for comparison</li>
                <li>• Right-axis for dual-scale charts</li>
              </ul>
            </HelpCard>
          </div>

          <HelpStep
            number={1}
            title="Multiple Variables per Axis"
            description="Using multiple variables in one axis:"
          >
            <div className="ml-4 space-y-2">
              <p className="text-sm">• Drag multiple variables to same area</p>
              <p className="text-sm">
                • Chart will create separate series for each variable
              </p>
              <p className="text-sm">• Useful for comparison analysis</p>
              <p className="text-sm">
                • Ensure variables have comparable scale
              </p>
            </div>
          </HelpStep>

          <HelpAlert variant="warning" title="Common Mistakes">
            <ul className="text-sm mt-2 space-y-1">
              <li>• Mapping categorical variable to Y-axis for bar chart</li>
              <li>• Using nominal variable for line chart X-axis</li>
              <li>• Mixing different scales without normalization</li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "color-grouping",
      title: "Color & Grouping",
      description: "Using colors for grouping and differentiation",
      icon: Layers,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Color Mapping for Grouping"
            icon={Layers}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Color mapping enables visualization of additional data dimensions
              and makes comparisons between groups clearer.
            </p>
          </HelpCard>

          <HelpStep
            number={1}
            title="Categorical Color Mapping"
            description="Using categorical variables for colors:"
          >
            <ul className="text-sm space-y-1 ml-4">
              <li>• Each category gets different color</li>
              <li>• Ideal for nominal and ordinal variables</li>
              <li>• Maximum 10-12 categories for readability</li>
              <li>• Creates separate series in legend</li>
            </ul>
          </HelpStep>

          <HelpStep
            number={2}
            title="Continuous Color Mapping"
            description="Using numeric variables for color gradation:"
          >
            <ul className="text-sm space-y-1 ml-4">
              <li>• Color gradient based on values</li>
              <li>• Useful for heatmaps and bubble charts</li>
              <li>• Color scale can be customized</li>
              <li>• Shows color legend with range values</li>
            </ul>
          </HelpStep>

          <HelpStep
            number={3}
            title="Chart Type Specific Usage"
            description="Color mapping for various chart types:"
          >
            <div className="ml-4 space-y-2">
              <p className="text-sm">
                <strong>Bar Charts:</strong> Grouping categories or highlighting
              </p>
              <p className="text-sm">
                <strong>Line Charts:</strong> Multiple series comparison
              </p>
              <p className="text-sm">
                <strong>3D Charts:</strong> Third dimension visualization
              </p>
              <p className="text-sm">
                <strong>Pie Charts:</strong> Slice categories (required)
              </p>
            </div>
          </HelpStep>

          <HelpAlert variant="tip" title="Color Best Practices">
            <ul className="text-sm mt-2 space-y-1">
              <li>• Use contrasting colors for categories</li>
              <li>• Consistent color scheme across related charts</li>
              <li>• Consider colorblind-friendly palettes</li>
              <li>• Color mapping is required for clustered chart types</li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "advanced-mapping",
      title: "Advanced Mapping",
      description: "Size, filter, and specialized mapping for complex charts",
      icon: Database,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Advanced Mapping Options"
            icon={Database}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Advanced mapping enables multidimensional visualization and more
              sophisticated data analysis.
            </p>
          </HelpCard>

          <div className="grid gap-4 md:grid-cols-2">
            <HelpCard title="Dual-Axis Mapping" variant="step">
              <ul className="text-sm space-y-1">
                <li>• Right (Y2-axis) for secondary vertical axis</li>
                <li>• Used in dual-axis charts like "Vertical Bar & Line"</li>
                <li>• Allows different scales on left and right axes</li>
                <li>• Useful for comparing different measurement units</li>
              </ul>
            </HelpCard>

            <HelpCard title="3D Mapping" variant="step">
              <ul className="text-sm space-y-1">
                <li>• Bottom2 (Z-axis) for third dimension</li>
                <li>• Used in 3D visualizations</li>
                <li>• Requires Side, Bottom, and Bottom2 variables</li>
                <li>• Creates three-dimensional data representation</li>
              </ul>
            </HelpCard>
          </div>

          <HelpStep
            number={1}
            title="Specialized Chart Mappings"
            description="Specialized mapping for specific chart types:"
          >
            <div className="ml-4 space-y-2">
              <p className="text-sm">
                <strong>High-Low-Close:</strong> High, Low, Close variables
              </p>
              <p className="text-sm">
                <strong>Error Bars:</strong> Mean variable + error calculation
              </p>
              <p className="text-sm">
                <strong>3D Charts:</strong> X, Y, Z axis mapping
              </p>
              <p className="text-sm">
                <strong>Boxplots:</strong> Grouping variable + numeric variable
              </p>
            </div>
          </HelpStep>

          <HelpStep
            number={2}
            title="Multiple Grouping Variables"
            description="Using multiple variables for grouping:"
          >
            <div className="ml-4 space-y-2">
              <p className="text-sm">• Primary grouping: Color mapping</p>
              <p className="text-sm">
                • Secondary grouping: Panel/facet splitting
              </p>
              <p className="text-sm">
                • Tertiary grouping: Size or shape mapping
              </p>
            </div>
          </HelpStep>

          <HelpAlert variant="info" title="Mapping Validation">
            <p className="text-sm mt-2">
              Statify will validate mapping and provide warnings if variable
              combinations don't match the selected chart type.
            </p>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "troubleshooting",
      title: "Troubleshooting Mapping",
      description: "Solving common problems in variable mapping",
      icon: Move,
      content: (
        <div className="space-y-4">
          <HelpCard title="Common Mapping Issues" icon={Move} variant="feature">
            <p className="text-sm text-muted-foreground">
              Guide to solving problems that often occur in the variable mapping
              process.
            </p>
          </HelpCard>

          <div className="space-y-4">
            <HelpCard title="Chart Not Appearing" variant="step">
              <div className="text-sm space-y-1">
                <p>
                  <strong>Possible Causes:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Missing required mappings (Side, Bottom)</li>
                  <li>• Wrong variable types for chart areas</li>
                  <li>• Special charts missing required variables</li>
                </ul>
                <p className="mt-2">
                  <strong>Solutions:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Ensure numeric variables in Side area</li>
                  <li>• Map categorical variables to Bottom area</li>
                  <li>• Check clustered charts have Color variable</li>
                </ul>
              </div>
            </HelpCard>

            <HelpCard title="Colors Not As Expected" variant="step">
              <div className="text-sm space-y-1">
                <p>
                  <strong>Possible Causes:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Color variable not mapped to Color area</li>
                  <li>• Chart type doesn't support color mapping</li>
                  <li>• Variable lacks distinct categories</li>
                </ul>
                <p className="mt-2">
                  <strong>Solutions:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Drag variable to Color/Group area</li>
                  <li>• Check chart type requirements</li>
                  <li>• Ensure clustered charts have Color mapping</li>
                </ul>
              </div>
            </HelpCard>

            <HelpCard title="Scale Issues" variant="step">
              <div className="text-sm space-y-1">
                <p>
                  <strong>Possible Causes:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Numeric variables in wrong areas</li>
                  <li>• Missing right-axis mapping for dual-axis</li>
                  <li>• Incomplete 3D chart mapping</li>
                </ul>
                <p className="mt-2">
                  <strong>Solutions:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Move numeric variables to Side area</li>
                  <li>• Use right axis for dual-axis charts</li>
                  <li>• Map all three dimensions for 3D charts</li>
                </ul>
              </div>
            </HelpCard>
          </div>

          <HelpAlert variant="success" title="Quick Fixes">
            <ul className="text-sm mt-2 space-y-1">
              <li>• Drag numeric variables to Side area (Y-axis)</li>
              <li>• Drag categorical variables to Bottom area (X-axis)</li>
              <li>• Use Color area for grouping in clustered charts</li>
              <li>• Check chart-specific requirements (High/Low/Close)</li>
              <li>
                • Use Right Axis for dual-axis charts, Bottom2 for 3D charts
              </li>
              <li>• Click drop zones to open variable selection modal</li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
  ];

  const tips = [
    {
      type: "tip" as const,
      title: "Start Simple",
      content:
        "Start with basic mapping (X, Y) before adding color, size, or grouping variables.",
    },
    {
      type: "info" as const,
      title: "Variable Types Matter",
      content:
        "Ensure variable measurement level (nominal, ordinal, scale) matches its usage in the chart.",
    },
    {
      type: "success" as const,
      title: "Preview is Your Friend",
      content:
        "Use real-time preview to see mapping results before generating final chart.",
    },
  ];

  const relatedTopics = [
    { title: "Chart Types Reference", href: "/help/chart-guide/chart-types" },
    { title: "Basic Charts Guide", href: "/help/chart-guide/basic-charts" },
    {
      title: "Advanced Charts Guide",
      href: "/help/chart-guide/advanced-charts",
    },
    { title: "Data Management", href: "/help/data-guide" },
  ];

  return (
    <HelpGuideTemplate
      title="Variable Mapping Guide"
      description="Complete guide to mapping variables to chart elements for effective data visualization"
      category="Visualization"
      lastUpdated="2024-01-15"
      sections={sections}
      tips={tips}
      relatedTopics={relatedTopics}
    />
  );
};
