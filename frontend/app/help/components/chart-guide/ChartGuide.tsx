/* eslint-disable react/no-unescaped-entities */
import React from "react";
import { HelpGuideTemplate } from "../../ui/HelpGuideTemplate";
import { HelpCard, HelpAlert, HelpStep } from "../../ui/HelpLayout";
import {
  BarChart3,
  PieChart,
  LineChart,
  TrendingUp,
  Settings,
  Palette,
  Target,
  Move,
} from "lucide-react";

export const ChartGuide = () => {
  const sections = [
    {
      id: "header",
      title: "",
      description: "",
      icon: BarChart3,
      content: (
        <div className="mb-8">
          <div className="flex items-center justify-center mb-6 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-500 rounded-full">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Chart Builder
                </h1>
                <p className="text-lg text-gray-600 mt-1">
                  Create stunning data visualizations with ease
                </p>
              </div>
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "overview",
      title: "About Chart Builder",
      description: "Understanding chart creation features in Statify",
      icon: BarChart3,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="What is Chart Builder?"
            icon={BarChart3}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Chart Builder is a powerful feature in Statify that allows you to
              create various types of data visualizations easily. From simple
              bar charts to complex 3D visualizations.
            </p>
          </HelpCard>

          <HelpAlert variant="info" title="Key Features">
            <ul className="text-sm mt-2 space-y-1">
              <li>• 45+ available chart types</li>
              <li>• Drag & drop variable mapping</li>
              <li>• Color and styling customization</li>
              <li>• Export to SVG and PNG</li>
              <li>• Real-time preview</li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "getting-started",
      title: "Getting Started with Chart Builder",
      description: "Basic steps to create your first chart",
      icon: Settings,
      content: (
        <div className="space-y-4">
          <HelpStep
            number={1}
            title="Open Chart Builder"
            description="Click the 'Graphs' menu in the main toolbar, then select 'Chart Builder'."
          />
          <HelpStep
            number={2}
            title="Choose Chart Type"
            description="Select from 50+ available chart types according to your data and analysis goals."
          />
          <HelpStep
            number={3}
            title="Map Variables"
            description="Drag variables from the list to appropriate areas (X-axis, Y-axis, Color, etc.)."
          />
          <HelpStep
            number={4}
            title="Customize"
            description="Adjust titles, colors, axis labels, and other settings."
          />
          <HelpStep
            number={5}
            title="Generate & Export"
            description="Click 'Generate Chart' to create the chart, then export if needed."
          />
        </div>
      ),
    },
    {
      id: "chart-builder-overview",
      title: "Chart Builder Overview",
      description:
        "Understanding features and how Chart Builder works in Statify",
      icon: Target,
      content: (
        <div className="space-y-4">
          <HelpCard title="What is Chart Builder?" variant="step">
            <p className="mb-4">
              Chart Builder is a main feature in Statify that allows you to
              create various types of data visualizations easily and quickly.
              With an intuitive drag-and-drop interface, you can transform raw
              data into informative and attractive charts.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">
                  🎯 Key Features
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• 43+ chart types available</li>
                  <li>• Drag & drop variable mapping</li>
                  <li>• Real-time preview</li>
                  <li>• Color and styling customization</li>
                  <li>• Export to SVG and PNG</li>
                </ul>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">
                  🎨 Advantages
                </h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>• User-friendly interface</li>
                  <li>• No coding required</li>
                  <li>• High-quality results</li>
                  <li>• Supports various data formats</li>
                  <li>• Automatic validation</li>
                </ul>
              </div>
            </div>
          </HelpCard>

          <HelpCard title="How Chart Builder Works" variant="step">
            <div className="space-y-4">
              <HelpStep
                number={1}
                title="Access Chart Builder"
                description="Open the chart creation feature"
              >
                <p className="text-sm ml-4">
                  Click the 'Graphs' menu in the main toolbar, then select
                  'Chart Builder' to open the chart creation interface.
                </p>
              </HelpStep>

              <HelpStep
                number={2}
                title="Choose Chart Type"
                description="Determine the appropriate visualization type"
              >
                <p className="text-sm ml-4">
                  Select from 43+ available chart types based on your data type
                  and analysis goals.
                </p>
              </HelpStep>

              <HelpStep
                number={3}
                title="Variable Mapping"
                description="Connect data with visual elements"
              >
                <p className="text-sm ml-4">
                  Drag variables from the left panel to appropriate areas (axes,
                  color, grouping) using the drag-and-drop interface.
                </p>
              </HelpStep>

              <HelpStep
                number={4}
                title="Customization"
                description="Adjust chart appearance"
              >
                <p className="text-sm ml-4">
                  Set titles, axis labels, colors, and other settings according
                  to your presentation needs.
                </p>
              </HelpStep>

              <HelpStep
                number={5}
                title="Generate & Export"
                description="Create and save chart"
              >
                <p className="text-sm ml-4">
                  Click 'Generate Chart' to create the chart, then export in the
                  desired format.
                </p>
              </HelpStep>
            </div>
          </HelpCard>

          <HelpCard
            title="Chart Builder Components"
            icon={Move}
            variant="feature"
          >
            <div className="grid gap-3 md:grid-cols-2">
              <div className="p-3 border rounded-lg">
                <h4 className="font-semibold mb-2">Left Panel</h4>
                <ul className="text-sm space-y-1">
                  <li>
                    • <strong>Variable List:</strong> List of all variables in
                    the dataset
                  </li>
                  <li>
                    • <strong>Chart Types:</strong> Available chart type options
                  </li>
                  <li>
                    • <strong>Drag Source:</strong> Area to start drag
                    operations
                  </li>
                </ul>
              </div>
              <div className="p-3 border rounded-lg">
                <h4 className="font-semibold mb-2">Right Panel</h4>
                <ul className="text-sm space-y-1">
                  <li>
                    • <strong>Chart Preview:</strong> Real-time chart preview
                  </li>
                  <li>
                    • <strong>Drop Zones:</strong> Areas for variable mapping
                  </li>
                  <li>
                    • <strong>Customization Panel:</strong> Styling and format
                    settings
                  </li>
                </ul>
              </div>
            </div>
          </HelpCard>

          <HelpAlert variant="info" title="Tips for Using Chart Builder">
            <ul className="text-sm mt-2 space-y-1">
              <li>
                • Ensure data is imported and cleaned before creating charts
              </li>
              <li>
                • Choose chart types that match your data type and analysis
                goals
              </li>
              <li>• Use preview to see results in real-time</li>
              <li>
                • Utilize customization features to create attractive charts
              </li>
              <li>• Export in formats suitable for your presentation needs</li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "chart-categories",
      title: "Chart Categories",
      description: "Types of charts available",
      icon: PieChart,
      content: (
        <div className="grid gap-4 md:grid-cols-2">
          <HelpCard title="Basic Charts" icon={BarChart3} variant="step">
            <p className="text-sm text-muted-foreground mb-2">
              Basic charts for general visualization:
            </p>
            <ul className="text-sm space-y-1">
              <li>• Bar Chart (Vertical/Horizontal)</li>
              <li>• Line Chart</li>
              <li>• Pie Chart</li>
              <li>• Area Chart</li>
              <li>• Histogram</li>
            </ul>
          </HelpCard>

          <HelpCard title="Statistical Charts" icon={LineChart} variant="step">
            <p className="text-sm text-muted-foreground mb-2">
              Charts for statistical analysis:
            </p>
            <ul className="text-sm space-y-1">
              <li>• Boxplot</li>
              <li>• Histogram</li>
              <li>• Error Bar Chart</li>
              <li>• Q-Q Plot</li>
              <li>• Violin Plot</li>
            </ul>
          </HelpCard>

          <HelpCard title="Advanced Charts" icon={TrendingUp} variant="step">
            <p className="text-sm text-muted-foreground mb-2">
              Advanced charts for complex analysis:
            </p>
            <ul className="text-sm space-y-1">
              <li>• 3D Bar Chart </li>
              <li>• 3D Scatter Plot</li>
              <li>• Population Pyramid</li>
              <li>• High-Low-Close Chart</li>
              <li>• Dual Axes Charts</li>
            </ul>
          </HelpCard>

          <HelpCard title="Specialized Charts" icon={Palette} variant="step">
            <p className="text-sm text-muted-foreground mb-2">
              Specialized charts for specific needs:
            </p>
            <ul className="text-sm space-y-1">
              <li>• Stem and Leaf Plot</li>
              <li>• Density Chart</li>
              <li>• Summary Point Plot</li>
              <li>• Drop Line Chart</li>
              <li>• Violin Plot</li>
            </ul>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "chart-options",
      title: "Chart-Specific Options",
      description: "Advanced configuration options for specific chart types",
      icon: Settings,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Error Bar Chart Options"
            icon={BarChart3}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Error Bar charts have special <code>errorBar</code> configuration{" "}
              that appears in the <strong>right panel</strong> after selecting
              chart type and mapping variables:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-3 bg-blue-50 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">
                  📊 Error Type Options
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>
                    • <strong>CI (Confidence Interval):</strong> With
                    confidenceLevel option
                  </li>
                  <li>
                    • <strong>SD (Standard Deviation):</strong> With multiplier
                    option
                  </li>
                  <li>
                    • <strong>SE (Standard Error):</strong> With multiplier
                    option
                  </li>
                </ul>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <h4 className="font-semibold text-green-800 mb-2">
                  ⚙️ Configuration Structure
                </h4>
                <ul className="text-sm text-green-700 space-y-1">
                  <li>
                    • <code>errorBar.ci.confidenceLevel</code>
                  </li>
                  <li>
                    • <code>errorBar.se.multiplier</code>
                  </li>
                  <li>
                    • <code>errorBar.sd.multiplier</code>
                  </li>
                </ul>
              </div>
            </div>
          </HelpCard>

          <HelpCard
            title="Summary Point Plot Options"
            icon={Target}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Summary Point Plot has special <code>statistic: true</code>{" "}
              configuration that enables selection of summary statistics type.
              Options are available in the{" "}
              <strong>Chart Configuration Panel</strong>:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-3 bg-purple-50 rounded-lg">
                <h4 className="font-semibold text-purple-800 mb-2">
                  📈 Available Statistics
                </h4>
                <ul className="text-sm text-purple-700 space-y-1">
                  <li>
                    • <strong>Mean:</strong> Average value
                  </li>
                  <li>
                    • <strong>Median:</strong> Middle value
                  </li>
                  <li>
                    • <strong>Mode:</strong> Most frequently occurring value
                  </li>
                  <li>
                    • <strong>Min:</strong> Minimum value
                  </li>
                  <li>
                    • <strong>Max:</strong> Maximum value
                  </li>
                </ul>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <h4 className="font-semibold text-orange-800 mb-2">
                  🎯 Configuration
                </h4>
                <ul className="text-sm text-orange-700 space-y-1">
                  <li>
                    • Property <code>statistic: true</code>
                  </li>
                  <li>• Right panel after selecting chart</li>
                  <li>• "Summary Type" dropdown</li>
                  <li>• Available after Y-axis mapping</li>
                </ul>
              </div>
            </div>
          </HelpCard>

          <HelpCard
            title="Struktur Konfigurasi Chart"
            icon={Move}
            variant="step"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Each chart type has configuration defined in{" "}
              <code>ChartConfigOptions</code>:
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-3 bg-slate-50 rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">
                  🔧 General Configuration
                </h4>
                <ul className="text-sm text-slate-700 space-y-1">
                  <li>
                    • <code>title</code>, <code>subtitle</code>
                  </li>
                  <li>
                    • <code>titleColor</code>, <code>subtitleColor</code>
                  </li>
                  <li>
                    • <code>titleFontSize</code>, <code>subtitleFontSize</code>
                  </li>
                  <li>
                    • <code>chartColors</code>
                  </li>
                  <li>
                    • <code>axis</code> (x, y, y1, y2, z)
                  </li>
                </ul>
              </div>
              <div className="p-3 bg-amber-50 rounded-lg">
                <h4 className="font-semibold text-amber-800 mb-2">
                  ⚡ Special Configuration
                </h4>
                <ul className="text-sm text-amber-700 space-y-1">
                  <li>
                    • <code>errorBar</code> (Error Bar Charts)
                  </li>
                  <li>
                    • <code>statistic</code> (Summary Point Plot)
                  </li>
                  <li>
                    • <code>normalCurve</code> (Histogram)
                  </li>
                  <li>• Axis types: Single, Dual, 3D</li>
                </ul>
              </div>
            </div>
          </HelpCard>

          <HelpCard
            title="Contoh Konfigurasi Chart"
            icon={Settings}
            variant="feature"
          >
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">
                  📊 Error Bar Chart
                </h4>
                <pre className="text-xs bg-white p-2 rounded border overflow-x-auto">
                  {`"Error Bar Chart": {
  title: true,
  subtitle: true,
  chartColors: true,
  errorBar: {
    ci: { confidenceLevel: true },
    se: { multiplier: true },
    sd: { multiplier: true }
  },
  axis: { x: {...}, y: {...} }
}`}
                </pre>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">
                  📈 Summary Point Plot
                </h4>
                <pre className="text-xs bg-white p-2 rounded border overflow-x-auto">
                  {`"Summary Point Plot": {
  title: true,
  subtitle: true,
  chartColors: true,
  statistic: true,
  axis: { x: {...}, y: {...} }
}`}
                </pre>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">
                  📊 Histogram with Normal Curve
                </h4>
                <pre className="text-xs bg-white p-2 rounded border overflow-x-auto">
                  {`Histogram: {
  title: true,
  subtitle: true,
  chartColors: true,
  normalCurve: true,
  axis: { x: {...}, y: {...} }
}`}
                </pre>
              </div>
            </div>
          </HelpCard>

          <HelpAlert variant="info" title="How Chart Configuration Works">
            <ul className="text-sm mt-2 space-y-1">
              <li>
                • <strong>Configuration File:</strong>{" "}
                <code>ChartConfigOptions.ts</code> defines all options
              </li>
              <li>
                • <strong>Dynamic:</strong> Options appear based on selected{" "}
                <code>ChartType</code>
              </li>
              <li>
                • <strong>Conditional:</strong> Special options only appear if{" "}
                <code>true</code> in configuration
              </li>
              <li>
                • <strong>Interface:</strong> Right panel displays options
                according to chart configuration
              </li>
              <li>
                • <strong>Axis Types:</strong> SingleYAxis, DualYAxis, or
                ThreeDAxis
              </li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
  ];

  const tips = [
    {
      type: "tip" as const,
      title: "Chart Selection",
      content:
        "Choose chart types based on data type and analysis goals. Bar charts for categories, line charts for trends, boxplots for distributions.",
    },
    {
      type: "info" as const,
      title: "Variable Mapping",
      content:
        "Ensure mapped variables match measurement scales. Nominal variables for grouping, ordinal/interval for axes.",
    },
    {
      type: "success" as const,
      title: "Real-time Preview",
      content:
        "Use the preview feature to see chart results in real-time before final generation.",
    },
    {
      type: "warning" as const,
      title: "Drag & Drop Interface",
      content:
        "Use the drag & drop interface to map variables. Drag from left panel to appropriate areas, click to remove.",
    },
  ];

  const relatedTopics = [
    {
      title: "Chart Configuration Guide",
      href: "/help/chart-guide/chart-configuration",
    },
    {
      title: "Variable Mapping Guide",
      href: "/help/chart-guide/variable-mapping",
    },
    { title: "Basic Charts Guide", href: "/help/chart-guide/basic-charts" },
    {
      title: "Advanced Charts Guide",
      href: "/help/chart-guide/advanced-charts",
    },
    { title: "Chart Customization", href: "/help/chart-guide/customization" },
    { title: "Export Charts", href: "/help/chart-guide/export" },
  ];

  return (
    <HelpGuideTemplate
      title="Chart Builder Guide"
      description="Complete guide to using Chart Builder for creating attractive data visualizations"
      category="Visualization"
      lastUpdated="2024-01-15"
      sections={sections}
      tips={tips}
      relatedTopics={relatedTopics}
    />
  );
};
