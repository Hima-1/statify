/* eslint-disable react/no-unescaped-entities */
import React from "react";
import { HelpGuideTemplate } from "../../ui/HelpGuideTemplate";
import { HelpCard, HelpAlert, HelpStep } from "../../ui/HelpLayout";
import {
  Palette,
  Type,
  Settings,
  Eye,
  Sliders,
  Layers,
  Box,
} from "lucide-react";

export const ChartConfiguration = () => {
  const sections = [
    {
      id: "ui-elements-control",
      title: "UI Elements Control Panel",
      description: "Hands-on guide for controlling chart visual elements",
      icon: Settings,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Visual Elements Interface"
            icon={Settings}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Learn to navigate and control every chart visual element using
              intuitive interface controls in Statify.
            </p>
          </HelpCard>

          <HelpStep
            number={1}
            title="Interactive Controls Workflow"
            description="Using interactive features:"
          >
            <div className="ml-4 space-y-3">
              <div className="grid gap-2 md:grid-cols-2">
                <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                  <h6 className="font-medium text-sm mb-2">
                    Real-time Updates
                  </h6>
                  <div className="space-y-1 text-xs">
                    <p>• Changes apply instantly</p>
                    <p>• No need for "Apply" button</p>
                    <p>• Undo/Redo support</p>
                  </div>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                  <h6 className="font-medium text-sm mb-2">Preset Templates</h6>
                  <div className="space-y-1 text-xs">
                    <p>• Professional themes</p>
                    <p>• Minimal/Clean styles</p>
                    <p>• Custom save/load</p>
                  </div>
                </div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">Advanced Controls</h6>
                <div className="space-y-1 text-xs">
                  <p>
                    • <strong>Responsive Design:</strong> Auto-adjust for
                    different screen sizes
                  </p>
                  <p>
                    • <strong>Export Optimization:</strong> Settings for
                    print/digital output
                  </p>
                  <p>
                    • <strong>Accessibility Mode:</strong> High contrast and
                    screen reader support
                  </p>
                </div>
              </div>
            </div>
          </HelpStep>

          <HelpAlert variant="info" title="UI Navigation Tips">
            <ul className="text-sm mt-2 space-y-1">
              <li>
                • <strong>Tab Organization:</strong> Related controls grouped in
                logical tabs
              </li>
              <li>
                • <strong>Context Help:</strong> Hover tooltips for each control
              </li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "chart-configuration-overview",
      title: "Chart Configuration Overview",
      description:
        "Comprehensive guide for configuring and customizing charts in Statify",
      icon: Type,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Chart Configuration System"
            icon={Type}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Statify provides a comprehensive chart configuration system to
              control every aspect of data visualization. Learn how to use
              various panels and controls.
            </p>
          </HelpCard>

          <HelpStep
            number={1}
            title="Opening the Panel"
            description="How to open the customization panel:"
          >
            <div className="ml-4 space-y-2">
              <p className="text-sm">1. Create chart using Chart Builder</p>
              <p className="text-sm">
                2. Click "Expand (&lt;)" button in chart toolbar
              </p>

              <p className="text-sm">
                3. Panel will open on the right side of screen
              </p>
              <p className="text-sm">
                4. Select tab according to element you want to customize
              </p>
            </div>
          </HelpStep>

          <HelpStep
            number={2}
            title="Title & Labels Tab"
            description="Setting chart titles and labels:"
          >
            <div className="ml-4 space-y-2">
              <p className="text-sm">
                <strong>Main Title:</strong> Input field for main title
              </p>
              <p className="text-sm">
                <strong>Subtitle:</strong> Add context or data period
              </p>
              <p className="text-sm">
                <strong>X-Axis Label:</strong> Description for horizontal axis
              </p>
              <p className="text-sm">
                <strong>Y-Axis Label:</strong> Description for vertical axis
              </p>
              <p className="text-sm">
                <strong>Y2-Axis Label:</strong> For dual-axis charts
              </p>
              <p className="text-sm">
                <strong>Z-Axis Label:</strong> For 3D charts
              </p>
            </div>
          </HelpStep>

          <HelpStep
            number={3}
            title="Real-time Preview"
            description="Viewing changes in real-time:"
          >
            <div className="ml-4 space-y-2">
              <p className="text-sm">
                • Every change is immediately visible in chart
              </p>
              <p className="text-sm">• Use "Reset" to return to defaults</p>

              <p className="text-sm">• "Cancel" to cancel all changes</p>
            </div>
          </HelpStep>

          <HelpAlert variant="tip" title="UI Tips">
            <ul className="text-sm mt-2 space-y-1">
              <li>• Collapse unused sections to save space</li>
              <li>• Hover tooltips provide additional information</li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "axis-interface-guide",
      title: "Axis Configuration Interface",
      description: "Practical guide for using axis configuration controls",
      icon: Sliders,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Axis Controls Walkthrough"
            icon={Sliders}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Master the axis configuration interface to control how your data
              is displayed and interpreted in your chart.
            </p>
          </HelpCard>

          <HelpStep
            number={1}
            title="Accessing Axis Settings"
            description="How to access and navigate axis controls:"
          >
            <div className="ml-4 space-y-3">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-1">Navigation Path</h6>
                <p className="text-xs">
                  Customization Panel → Axis Tab → Select Axis (X/Y/Y2/Z)
                </p>
              </div>
              <div className="grid gap-2 md:grid-cols-2">
                <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded text-xs">
                  <strong>X-Axis:</strong> Horizontal controls
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded text-xs">
                  <strong>Y-Axis:</strong> Primary vertical
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded text-xs">
                  <strong>Y2-Axis:</strong> Secondary vertical
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 p-2 rounded text-xs">
                  <strong>Z-Axis:</strong> 3D depth (if available)
                </div>
              </div>
            </div>
          </HelpStep>

          <HelpStep
            number={2}
            title="Scale Configuration Workflow"
            description="Step-by-step scale setup:"
          >
            <div className="ml-4 space-y-3">
              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">Manual Range Setup</h6>
                <div className="space-y-1 text-xs">
                  <p>1. Disable auto scale toggle</p>
                  <p>2. Input minimum value in "Min" field</p>
                  <p>3. Input maximum value in "Max" field</p>
                  <p>
                    4. Set tick interval in "Major Increment" field (optional)
                  </p>
                </div>
              </div>
            </div>
          </HelpStep>

          <HelpAlert variant="success" title="Interface Tips">
            <ul className="text-sm mt-2 space-y-1">
              <li>
                • <strong>Live Preview:</strong> Changes apply immediately for
                quick iteration
              </li>
              <li>
                • <strong>Reset Button:</strong> Return to auto-calculated
                defaults
              </li>
              <li>
                • <strong>Validation:</strong> Interface prevents invalid range
                combinations
              </li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "color-system-reference",
      title: "Color System Reference",
      description:
        "Technical documentation for color modes and D3 color scales",
      icon: Palette,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="D3 Color Scale Implementation"
            icon={Palette}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Statify implements D3.js color scales for consistent and
              scientifically-backed color schemes across different chart types.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Sequential Scales</h5>
                <ul className="text-sm space-y-1">
                  <li>• Blues, Greens, Greys</li>
                  <li>• Oranges, Purples, Reds</li>
                  <li>• Viridis, Plasma, Inferno</li>
                  <li>• Magma, Cividis, Turbo</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Best for continuous data with natural ordering
                </p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Diverging Scales</h5>
                <ul className="text-sm space-y-1">
                  <li>• BrBG, PiYG, PRGn</li>
                  <li>• PuOr, RdBu, RdGy</li>
                  <li>• RdYlBu, RdYlGn</li>
                  <li>• Spectral</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Ideal for data with meaningful center point
                </p>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Categorical Scales</h5>
                <ul className="text-sm space-y-1">
                  <li>• Category10, Category20</li>
                  <li>• Accent, Dark2, Paired</li>
                  <li>• Pastel1, Pastel2</li>
                  <li>• Set1, Set2, Set3</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  Optimized for distinct categorical data
                </p>
              </div>
            </div>
          </HelpCard>

          <HelpCard
            title="Color Mode Technical Specifications"
            icon={Settings}
            variant="feature"
          >
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Single Color Mode</h5>
                <ul className="text-sm space-y-1">
                  <li>• Applies uniform color to all data series</li>
                  <li>• Supports HEX color input (#RRGGBB)</li>
                  <li>• Includes preset color palette</li>
                  <li>• Interactive color picker with wheel interface</li>
                </ul>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Group Color Mode</h5>
                <ul className="text-sm space-y-1">
                  <li>• Predefined D3.js color scales</li>
                  <li>• Sequential, Diverging, Categorical types</li>
                  <li>• Carousel navigation between scale types</li>
                  <li>• One-click apply to chart series</li>
                </ul>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h5 className="font-medium mb-2">Custom Mode</h5>
                <ul className="text-sm space-y-1">
                  <li>• Manage multiple color groups for chart elements</li>
                  <li>
                    • Individual color picker (HEX input & visual) for each
                    group
                  </li>
                  <li>• Add or remove color groups dynamically</li>
                  <li>• Instant chart color update on any change</li>
                </ul>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "visual-design-guide",
      title: "Visual Design Best Practices",
      description: "Practical guide for effective visual design",
      icon: Palette,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Color Customization Panel Guide"
            icon={Palette}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Master the color customization interface to create professional
              and accessible visualizations with three powerful color modes.
            </p>
          </HelpCard>

          <HelpStep
            number={1}
            title="Choose Color Strategy"
            description="Determine color strategy based on data type:"
          >
            <div className="grid gap-3 md:grid-cols-2 ml-4">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-1">Categorical Data</h6>
                <p className="text-xs text-muted-foreground">
                  Use different colors for each category
                </p>
                <div className="flex gap-1 mt-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <div className="w-4 h-4 bg-green-500 rounded"></div>
                  <div className="w-4 h-4 bg-orange-500 rounded"></div>
                  <div className="w-4 h-4 bg-purple-500 rounded"></div>
                </div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-1">Sequential Data</h6>
                <p className="text-xs text-muted-foreground">
                  Use single color gradation
                </p>
                <div className="flex gap-1 mt-2">
                  <div className="w-4 h-4 bg-blue-200 rounded"></div>
                  <div className="w-4 h-4 bg-blue-400 rounded"></div>
                  <div className="w-4 h-4 bg-blue-600 rounded"></div>
                  <div className="w-4 h-4 bg-blue-800 rounded"></div>
                </div>
              </div>
            </div>
          </HelpStep>

          <HelpStep
            number={2}
            title="Using Color Mode Interface"
            description="Detailed steps to configure chart colors using three available modes:"
          >
            <div className="ml-4 space-y-3">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  🎨 Single Color Mode
                </h6>
                <div className="space-y-1 text-xs">
                  <p>
                    1. <strong>Open Appearance Tab:</strong> Click "Appearance"
                    tab in customization panel
                  </p>
                  <p>
                    2. <strong>Select Single Mode:</strong> Click "Single"
                    button in Color Mode section
                  </p>
                  <p>
                    3. <strong>Choose Color Method:</strong>
                  </p>
                  <div className="ml-4 space-y-1">
                    <p>
                      • <strong>Preset Colors:</strong> Click any color from the
                      8x3 grid of preset colors
                    </p>
                    <p>
                      • <strong>Hex Input:</strong> Type color code directly
                      (e.g., #FF5733)
                    </p>
                    <p>
                      • <strong>Custom Picker:</strong> Click "+" button to open
                      color wheel picker
                    </p>
                  </div>
                  <p>
                    4. <strong>Apply:</strong> Color changes apply instantly to
                    entire chart
                  </p>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  📊 Group Color Mode
                </h6>
                <div className="space-y-1 text-xs">
                  <p>
                    1. <strong>Select Group Mode:</strong> Click "Group" button
                  </p>
                  <p>
                    2. <strong>Choose Scale Type:</strong> Use arrow buttons to
                    navigate between:
                  </p>
                  <div className="ml-4 space-y-1">
                    <p>
                      • <strong>Sequential:</strong> Single-hue gradients (light
                      to dark)
                    </p>
                    <p>
                      • <strong>Diverging:</strong> Two-hue gradients (for data
                      with meaningful center)
                    </p>
                    <p>
                      • <strong>Categorical:</strong> Distinct colors for
                      different categories
                    </p>
                  </div>
                  <p>
                    3. <strong>Select Color Scale:</strong> Browse available
                    scales and click "Apply" button
                  </p>
                  <p>
                    4. <strong>Preview:</strong> See color gradient preview
                    before applying
                  </p>
                </div>
              </div>

              <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  🎭 Custom Color Mode
                </h6>
                <div className="space-y-1 text-xs">
                  <p>
                    1. <strong>Select Custom Mode:</strong> Click "Custom"
                    button
                  </p>
                  <p>
                    2. <strong>Edit Group Colors:</strong> Click colored circles
                    to open color picker for each group
                  </p>
                  <p>
                    3. <strong>Modify Colors:</strong>
                  </p>
                  <div className="ml-4 space-y-1">
                    <p>• Use color wheel picker for visual selection</p>
                    <p>• Type hex codes directly in input field</p>
                  </div>
                  <p>
                    4. <strong>Manage Groups:</strong>
                  </p>
                  <div className="ml-4 space-y-1">
                    <p>
                      • <strong>Add Color:</strong> Click "Add Color" button for
                      new group
                    </p>
                    <p>
                      • <strong>Remove Last:</strong> Click "Remove Last" to
                      delete last color
                    </p>
                  </div>
                  <p>
                    5. <strong>Real-time Update:</strong> Changes apply
                    immediately as you edit
                  </p>
                </div>
              </div>
            </div>
          </HelpStep>

          <HelpStep
            number={3}
            title="Advanced Color Interface Features"
            description="Explore advanced features and interface details:"
          >
            <div className="ml-4 space-y-3">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  🔧 Interface Controls
                </h6>
                <div className="space-y-1 text-xs">
                  <p>
                    • <strong>Color Preview:</strong> Live preview circles show
                    current selection
                  </p>
                  <p>
                    • <strong>Hex Validation:</strong> Input fields validate
                    color codes automatically
                  </p>
                  <p>
                    • <strong>Click Outside:</strong> Color pickers close when
                    clicking outside
                  </p>
                  <p>
                    • <strong>Scale Navigation:</strong> Arrow buttons cycle
                    through color scale types
                  </p>
                  <p>
                    • <strong>Instant Apply:</strong> All changes reflect
                    immediately in chart
                  </p>
                </div>
              </div>

              <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  📋 Preset Color Collections
                </h6>
                <div className="space-y-1 text-xs">
                  <p>
                    • <strong>D3 Category10:</strong> Standard categorical
                    colors for data visualization
                  </p>
                  <p>
                    • <strong>Popular Colors:</strong> Common colors including
                    black, gray, white, primary colors
                  </p>
                  <p>
                    • <strong>Sequential Scales:</strong> Single-hue
                    progressions (Blues, Greens, Reds, etc.)
                  </p>
                  <p>
                    • <strong>Diverging Scales:</strong> Two-hue scales (RdYlBu,
                    RdGy, PiYG, etc.)
                  </p>
                  <p>
                    • <strong>Categorical Scales:</strong> Distinct color sets
                    for categories
                  </p>
                </div>
              </div>

              <div className="bg-teal-50 dark:bg-teal-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  ⚡ Performance Features
                </h6>
                <div className="space-y-1 text-xs">
                  <p>
                    • <strong>Scaled Color Picker:</strong> Compact picker (55%
                    scale) saves space
                  </p>
                  <p>
                    • <strong>Scrollable Scales:</strong> Max height with scroll
                    for large scale collections
                  </p>
                  <p>
                    • <strong>Memory Efficient:</strong> Only active pickers are
                    rendered
                  </p>
                  <p>
                    • <strong>Responsive Grid:</strong> Color grid adapts to
                    available space
                  </p>
                </div>
              </div>
            </div>
          </HelpStep>

          <HelpStep
            number={4}
            title="Accessibility Checklist"
            description="Ensure charts are accessible for all users:"
          >
            <div className="ml-4 space-y-2">
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">✓ Color Contrast</h6>
                <p className="text-xs">Minimum 3:1 ratio for chart elements</p>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  ✓ Colorblind Friendly
                </h6>
                <p className="text-xs">
                  Avoid red-green combinations, use patterns when necessary
                </p>
              </div>
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  ✓ Print Compatibility
                </h6>
                <p className="text-xs">Test appearance in grayscale</p>
              </div>
            </div>
          </HelpStep>

          <HelpStep
            number={5}
            title="Color Customization Troubleshooting"
            description="Common issues and solutions:"
          >
            <div className="ml-4 space-y-3">
              <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">❌ Common Issues</h6>
                <div className="space-y-1 text-xs">
                  <p>
                    • <strong>Color Picker Won't Close:</strong> Click outside
                    the picker area or press Esc
                  </p>
                  <p>
                    • <strong>Invalid Hex Code:</strong> Ensure format is
                    #RRGGBB (e.g., #FF5733)
                  </p>
                  <p>
                    • <strong>Colors Not Applying:</strong> Check if chart type
                    supports color customization
                  </p>
                  <p>
                    • <strong>Scale Preview Missing:</strong> Try switching
                    between scale types
                  </p>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">✅ Quick Fixes</h6>
                <div className="space-y-1 text-xs">
                  <p>
                    • <strong>Reset Colors:</strong> Switch to different mode
                    and back to reset
                  </p>
                  <p>
                    • <strong>Copy Colors:</strong> Use hex input to copy colors
                    between charts
                  </p>

                  <p>
                    • <strong>Performance:</strong> Close unused color pickers
                    to improve performance
                  </p>
                </div>
              </div>
            </div>
          </HelpStep>

          <HelpAlert variant="tip" title="Pro Design Tips">
            <ul className="text-sm mt-2 space-y-1">
              <li>
                • <strong>Context Matters:</strong> Red for negative values,
                green for positive values
              </li>
              <li>
                • <strong>Less is More:</strong> Maximum 7 different colors in
                one chart
              </li>
              <li>
                • <strong>Mode Selection:</strong> Use Single for uniform
                charts, Group for data categories, Custom for brand colors
              </li>
              <li>
                • <strong>Quick Access:</strong> Hex input allows precise color
                matching to brand guidelines
              </li>
              <li>
                • <strong>Workflow Tip:</strong> Start with Group mode for quick
                setup, then switch to Custom for fine-tuning
              </li>
              <li>
                • <strong>Brand Consistency:</strong> Save frequently used hex
                codes for consistent branding across charts
              </li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },

    {
      id: "advanced-features-ui",
      title: "Advanced Features Interface",
      description: "Hands-on guide for advanced features in UI",
      icon: Eye,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Chart-Specific Controls"
            icon={Eye}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Explore advanced features that appear contextually based on
              selected chart type. Learn to maximize analytical power.
            </p>
          </HelpCard>

          <HelpStep
            number={1}
            title="Statistical Features Panel"
            description="Access and configure advanced statistical controls (Available for specific chart types only):"
          >
            <div className="ml-4 space-y-3">
              {/* Chart Type Compatibility Warning */}
              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200">
                <h5 className="font-medium text-yellow-800 mb-2">
                  ⚠️ Chart Type Compatibility
                </h5>
                <div className="space-y-2 text-sm text-yellow-700">
                  <p className="font-medium">
                    ✅ <strong>Error Bars available for:</strong>
                  </p>
                  <div className="ml-4 space-y-1">
                    <p>
                      • <strong>Error Bar Chart</strong> - Single series with
                      confidence intervals, standard error, or standard
                      deviation
                    </p>
                    <p>
                      • <strong>Clustered Error Bar Chart</strong> - Multiple
                      series comparison with error bars
                    </p>
                  </div>
                  <p className="font-medium mt-2">
                    ✅ <strong>Summary Statistics available for:</strong>
                  </p>
                  <div className="ml-4 space-y-1">
                    <p>
                      • <strong>Summary Point Plot</strong> - Statistical
                      measures (mean, median, mode, min, max)
                    </p>
                  </div>
                  <p className="font-medium mt-2">
                    ✅ <strong>Normal Curve available for:</strong>
                  </p>
                  <div className="ml-4 space-y-1">
                    <p>
                      • <strong>Histogram</strong> - Overlay normal distribution
                      curve
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  Error Bars Configuration
                </h6>
                <div className="space-y-1 text-xs">
                  <p>
                    1. <strong>Select Chart Type:</strong> Choose "Error Bar
                    Chart" or "Clustered Error Bar Chart"
                  </p>
                  <p>
                    2. <strong>Map Variables:</strong> Assign X (category) and Y
                    (value) variables
                  </p>
                  <p>
                    3. <strong>Access Error Bar Settings:</strong> Click "Error
                    Bar" in the Element tab of customization panel
                  </p>
                  <p>
                    4. <strong>Choose Error Type:</strong> Select CI (Confidence
                    Interval), SE (Standard Error), or SD (Standard Deviation)
                  </p>
                  <p>
                    5. <strong>Set Parameters:</strong> Configure confidence
                    level (%) for CI or multiplier values for SE/SD
                  </p>
                </div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  Summary Statistics Configuration
                </h6>
                <div className="space-y-1 text-xs">
                  <p>
                    1. <strong>Select Chart Type:</strong> Choose "Summary Point
                    Plot"
                  </p>
                  <p>
                    2. <strong>Map Variables:</strong> Assign X (category) and Y
                    (value) variables
                  </p>
                  <p>
                    3. <strong>Access Statistic Settings:</strong> Click
                    "Statistic" in the Element tab
                  </p>
                  <p>
                    4. <strong>Choose Statistical Function:</strong> Select from
                    dropdown menu (Mean, Median, Mode, Min, Max)
                  </p>
                  <p>
                    5. <strong>View Results:</strong> Chart displays selected
                    statistic for each category
                  </p>
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  Normal Curve Configuration
                </h6>
                <div className="text-xs space-y-1">
                  <p>
                    1. <strong>Select Chart Type:</strong> Choose "Histogram"
                  </p>
                  <p>
                    2. <strong>Map Variables:</strong> Assign continuous
                    variable to create histogram
                  </p>
                  <p>
                    3. <strong>Access Normal Curve Settings:</strong> Click
                    "Normal Curve" in the Element tab
                  </p>
                  <p>
                    4. <strong>Enable Display:</strong> Check "Show normal curve
                    on histogram"
                  </p>
                  <p>
                    5. <strong>View Results:</strong> Normal distribution curve
                    overlays on histogram bars
                  </p>
                </div>
              </div>
            </div>
          </HelpStep>

          <HelpStep
            number={2}
            title="3D Chart Controls Interface"
            description="Navigating and interacting with 3D charts:"
          >
            <div className="ml-4 space-y-3">
              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded">
                <h6 className="font-medium text-sm mb-2">
                  Rotation & Navigation
                </h6>
                <div className="space-y-1 text-xs">
                  <p>
                    • <strong>Rotate View:</strong> Click + drag (left mouse
                    button) to rotate around X & Y axes
                  </p>
                  <p>
                    • <strong>Zoom:</strong> Scroll mouse wheel in/out
                  </p>
                  <p>
                    • <strong>Pan:</strong> Right-click + drag, or hold{" "}
                    <kbd>Shift</kbd> + drag
                  </p>
                </div>
              </div>
            </div>
          </HelpStep>

          <HelpAlert variant="success" title="Feature Discovery Tips">
            <ul className="text-sm mt-2 space-y-1">
              <li>
                • <strong>Context-Sensitive:</strong> Features appear based on
                selected chart type
              </li>
              <li>
                • <strong>Progressive Disclosure:</strong> Advanced options
                expand when needed
              </li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },

    {
      id: "multi-axis-technical",
      title: "Multi-Axis System Architecture",
      description: "Technical implementation of multi-dimensional axis systems",
      icon: Settings,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Axis Transformation Mathematics"
            icon={Settings}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Advanced mathematical transformations and coordinate system
              implementations for multi-dimensional data visualization in
              Statify&apos;s chart engine. These transformations are used on all
              chart types for <strong>axis scaling</strong>,{" "}
              <strong>dual-axis charts</strong>, and <strong>3D charts</strong>.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Dual-Axis Synchronization</h5>
                <div className="text-xs space-y-1">
                  <p>• Independent scale domains</p>
                  <p>• Synchronized zoom/pan operations</p>
                  <p>• Cross-axis data correlation</p>
                  <p>• Tick alignment algorithms</p>
                </div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">3D Coordinate System</h5>
                <div className="text-xs space-y-1">
                  <p>• Orthographic projection matrix</p>
                  <p>• Camera position calculations</p>
                  <p>• Z-buffer depth sorting</p>
                  <p>• Perspective transformation</p>
                </div>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">Auto-scaling Algorithms</h5>
                <div className="text-xs space-y-1">
                  <p>• Nice number generation</p>
                  <p>• Optimal tick count calculation</p>
                  <p>• Domain padding strategies</p>
                  <p>• Outlier-resistant scaling</p>
                </div>
              </div>
            </div>
          </HelpCard>

          <HelpCard title="3D Implementation" icon={Layers} variant="feature">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h5 className="font-medium mb-2">3D Rendering Flow</h5>
                <div className="space-y-2 text-xs">
                  <div className="bg-white dark:bg-gray-900 p-2 rounded">
                    <strong>Data Mapping:</strong> Assign dataset fields to
                    X/Y/Z axes
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2 rounded">
                    <strong>Coordinate System:</strong> Configure{" "}
                    <code>grid3D</code> & axes
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2 rounded">
                    <strong>Camera & View:</strong> Adjust via{" "}
                    <code>viewControl</code>
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2 rounded">
                    <strong>Rendering:</strong> Apply lighting, shading &
                    effects
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h5 className="font-medium mb-2">3D Interaction Controls</h5>
                <div className="space-y-2 text-xs">
                  <div className="bg-white dark:bg-gray-900 p-2 rounded">
                    <strong>Rotate:</strong> Drag with left mouse button
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2 rounded">
                    <strong>Pan:</strong> Drag with right mouse button
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2 rounded">
                    <strong>Zoom:</strong> Scroll wheel or pinch gesture
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2 rounded">
                    <strong>Reset View:</strong> Double-click or use reset
                    button
                  </div>
                  <div className="bg-white dark:bg-gray-900 p-2 rounded">
                    <strong>Auto-Rotate:</strong> Enable in{" "}
                    <code>viewControl.autoRotate</code>
                  </div>
                </div>
              </div>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "3d-charts",
      title: "3D Charts Configuration",
      description:
        "Three-dimensional charts with X, Y, and Z axis configuration",
      icon: Box,
      content: (
        <div className="space-y-4">
          <HelpCard title="3D Chart Types" icon={Box} variant="feature">
            <p className="text-sm text-muted-foreground mb-3">
              3D charts provide an additional dimension for data visualization
              with interactive capabilities.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                <h5 className="font-medium mb-2">3D Chart Types</h5>
                <div className="space-y-2 text-xs">
                  <div>
                    • <strong>3D Bar:</strong> Standard vertical bars in 3D
                    space
                  </div>
                  <div>
                    • <strong>Clustered 3D Bar:</strong> Side-by-side bars
                    grouped by category
                  </div>
                  <div>
                    • <strong>Stacked 3D Bar:</strong> Bars stacked along the
                    Z-axis for cumulative values
                  </div>
                  <div>
                    • <strong>3D Scatter:</strong> Single-series points in
                    continuous 3D space
                  </div>
                  <div>
                    • <strong>Grouped 3D Scatter:</strong> Multiple point groups
                    distinguished by color/shape
                  </div>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                <h5 className="font-medium mb-2">3D Requirements</h5>
                <ul className="text-sm space-y-1">
                  <li>
                    • <strong>X-Axis (Bottom Left):</strong> Horizontal
                    dimension variable
                  </li>
                  <li>
                    • <strong>Y-Axis (Left):</strong> Vertical dimension
                    variable
                  </li>
                  <li>
                    • <strong>Z-Axis (Bottom Right):</strong> Depth dimension
                    variable
                  </li>
                  <li>• All three axes must be mapped for 3D charts</li>
                </ul>
              </div>
            </div>

            <div className="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-lg mt-3">
              <p className="text-sm font-medium mb-2">How to use:</p>
              <p className="text-sm text-muted-foreground">
                Select a 3D chart type and map variables to Bottom Left (X),
                Left (Y), and Bottom Right (Z) areas. 3D charts support
                interactive rotation, zoom, and pan using mouse controls.
              </p>
            </div>
          </HelpCard>
        </div>
      ),
    },
    {
      id: "advanced-charts",
      title: "Advanced Chart Types",
      description: "Specialized charts for advanced statistical analysis",
      icon: Settings,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Statistical Charts"
            icon={Settings}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground mb-3">
              Advanced chart types for specialized statistical analysis and data
              exploration.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Distribution Charts</h5>
                  <ul className="text-sm space-y-1">
                    <li>
                      • <strong>Violin Plot:</strong> Density distribution with
                      quartiles
                    </li>
                    <li>
                      • <strong>Density Chart:</strong> Probability density
                      visualization
                    </li>
                    <li>
                      • <strong>Q-Q Plot:</strong> Quantile-quantile comparison
                    </li>
                    <li>
                      • <strong>P-P Plot:</strong> Probability-probability
                      comparison
                    </li>
                    <li>
                      • <strong>Frequency Polygon:</strong> Line-based frequency
                      display
                    </li>
                  </ul>
                </div>

                <div className="bg-teal-50 dark:bg-teal-900/20 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Specialized Plots</h5>
                  <ul className="text-sm space-y-1">
                    <li>
                      • <strong>Stem and Leaf Plot:</strong> Data distribution
                      display
                    </li>
                    <li>
                      • <strong>Dot Plot:</strong> Individual data point
                      visualization
                    </li>
                    <li>
                      • <strong>Population Pyramid:</strong> Age/gender
                      distribution
                    </li>
                    <li>
                      • <strong>Grouped Scatter Plot:</strong> Multi-series
                      scatter
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Error Bar Variants</h5>
                  <ul className="text-sm space-y-1">
                    <li>
                      • <strong>Error Bar Chart:</strong> Single series with
                      error bars
                    </li>
                    <li>
                      • <strong>Clustered Error Bar Chart:</strong> Multiple
                      series comparison
                    </li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">
                    Both support CI (Confidence Interval), SE (Standard Error),
                    and SD (Standard Deviation) error types.
                  </p>
                </div>

                <div className="bg-pink-50 dark:bg-pink-900/20 p-3 rounded-lg">
                  <h5 className="font-medium mb-2">Area Charts</h5>
                  <ul className="text-sm space-y-1">
                    <li>
                      • <strong>Area Chart:</strong> Filled line chart
                    </li>
                    <li>
                      • <strong>Stacked Area Chart:</strong> Cumulative area
                      display
                    </li>
                  </ul>
                  <p className="text-xs text-muted-foreground mt-2">
                    Perfect for showing trends over time with emphasis on
                    magnitude.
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
      title: "Dynamic Configuration",
      content:
        "Chart configurations update in real-time. Use the preview to see changes immediately and adjust settings iteratively for optimal results.",
    },
    {
      type: "success" as const,
      title: "Statistical Features",
      content:
        "Enable error bars, summary statistics, and normal curves through the configuration panel. These features add analytical depth to your visualizations.",
    },
    {
      type: "warning" as const,
      title: "Error Bar Selection",
      content:
        "Choose CI for statistical inference, SE for sampling error representation, and SD for data variability. Each serves different analytical purposes.",
    },

    {
      type: "info" as const,
      title: "Axis Configuration",
      content:
        "Manual axis scaling gives you precise control over data presentation. Use logarithmic scales for exponential data and custom ranges for focused analysis.",
    },
  ];

  const relatedTopics = [
    {
      title: "Chart Types Guide",
      href: "/help/chart-guide/chart-types",
      description:
        "Complete overview of all available chart types and their specific use cases",
    },
    {
      title: "Mathematical Formulas",
      href: "/help/chart-guide/chart-formulas",
      description:
        "Technical reference for mathematical formulas and statistical calculations in charts",
    },
    {
      title: "Variable Mapping",
      href: "/help/chart-guide/variable-mapping",
      description:
        "Learn how to map your data variables to chart dimensions effectively",
    },
    {
      title: "Chart Export",
      href: "/help/chart-guide/export",
      description:
        "Export your configured charts in various formats for presentations and reports",
    },
  ];

  return (
    <HelpGuideTemplate
      title="Chart Customization Guide"
      description="Complete chart customization guide: titles, colors, axis, and styling options"
      category="Visualization"
      lastUpdated="2024-01-15"
      sections={sections}
      tips={tips}
      relatedTopics={relatedTopics}
    />
  );
};
