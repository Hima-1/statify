/* eslint-disable react/no-unescaped-entities */
import React from "react";
import { HelpGuideTemplate } from "../../ui/HelpGuideTemplate";
import { HelpCard, HelpAlert, HelpStep } from "../../ui/HelpLayout";
import { Download, Image, FileText, Share, Settings } from "lucide-react";

export const ChartExport = () => {
  const sections = [
    {
      id: "export-formats",
      title: "Export Formats",
      description: "Available file formats for chart export",
      icon: Download,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Available Export Formats"
            icon={Download}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Statify supports various export formats to meet different
              presentation, publication, and sharing needs.
            </p>
            <ul className="text-sm space-y-1">
              <li>
                • <strong>PNG:</strong> High quality raster format with
                transparency support
              </li>
              <li>
                • <strong>SVG:</strong> Vector format, infinitely scalable
                without quality loss
              </li>
            </ul>
            <p className="text-xs text-muted-foreground mt-2">
              Both formats support copy to clipboard and download functionality.
            </p>
          </HelpCard>

          <HelpAlert variant="info" title="Format Recommendations">
            <ul className="text-sm mt-2 space-y-1">
              <li>
                • <strong>PNG:</strong> Best for presentations, web use, and
                when transparency is needed
              </li>
              <li>
                • <strong>SVG:</strong> Ideal for web development, print
                materials, and scalable graphics
              </li>
            </ul>
            <p className="text-xs text-muted-foreground mt-2">
              SVG maintains crisp quality at any size, while PNG provides
              excellent compatibility across all platforms.
            </p>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "export-process",
      title: "Export Process",
      description: "Step-by-step chart export process from Chart Builder",
      icon: Settings,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="How to Export Charts"
            icon={Settings}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              After the chart is created on the result page, you can directly
              use the available copy or download options for PNG and SVG
              formats.
            </p>
          </HelpCard>

          <HelpStep
            number={1}
            title="Create Chart"
            description="Create chart on the result page:"
          >
            <ul className="text-sm space-y-1 ml-4">
              <li>• Complete variable mapping in Chart Builder</li>
              <li>• Apply desired customizations</li>
              <li>• Generate chart to view results on the result page</li>
              <li>• Chart will appear with available export options</li>
            </ul>
          </HelpStep>

          <HelpStep
            number={2}
            title="Access Export Options"
            description="Export options are available directly on the result page:"
          >
            <ul className="text-sm space-y-1 ml-4">
              <li>
                • After chart is generated, copy/download options are
                immediately available
              </li>
              <li>• Choose the desired format (PNG or SVG)</li>
              <li>• No need to access a separate export menu</li>
            </ul>
          </HelpStep>

          <HelpStep
            number={3}
            title="Choose Export Method"
            description="Choose the appropriate export method:"
          >
            <ul className="text-sm space-y-1 ml-4">
              <li>
                • <strong>Download:</strong> Save file to device for permanent
                storage
              </li>
              <li>
                • <strong>Copy to Clipboard:</strong> Copy chart to paste
                directly into other applications
              </li>
              <li>• Both options are available for PNG and SVG formats</li>
            </ul>
          </HelpStep>

          <HelpStep
            number={4}
            title="Complete Export"
            description="Complete the export process:"
          >
            <ul className="text-sm space-y-1 ml-4">
              <li>
                • <strong>Download:</strong> Click "Download" and choose storage
                location
              </li>
              <li>
                • <strong>Copy:</strong> Click "Copy" and paste to target
                application
              </li>
              <li>• Chart is ready to use in the selected format</li>
            </ul>
          </HelpStep>
        </div>
      ),
    },
    {
      id: "sharing-options",
      title: "Sharing & Collaboration",
      description: "Share charts with team and stakeholders",
      icon: Share,
      content: (
        <div className="space-y-4">
          <HelpCard title="Sharing Methods" icon={Share} variant="feature">
            <p className="text-sm text-muted-foreground">
              Various ways to share charts with colleagues, clients, or broader
              publications.
            </p>
          </HelpCard>

          <div className="grid gap-4 md:grid-cols-2">
            <HelpCard title="Direct Sharing" variant="step">
              <ul className="text-sm space-y-1">
                <li>• Email attachment (PNG, SVG)</li>
                <li>• Cloud storage links (Google Drive, Dropbox)</li>
                <li>• Instant messaging (Slack, Teams)</li>
                <li>• Social media posting</li>
              </ul>
            </HelpCard>

            <HelpCard title="Copy & Paste" variant="step">
              <ul className="text-sm space-y-1">
                <li>• Direct clipboard copy for quick sharing</li>
                <li>• Paste into documents and presentations</li>
                <li>• Works with both PNG and SVG formats</li>
                <li>• Maintains quality when pasting</li>
              </ul>
            </HelpCard>
          </div>

          <HelpStep
            number={1}
            title="Preparing for Sharing"
            description="Checklist before sharing:"
          >
            <ul className="text-sm space-y-1 ml-4">
              <li>• Verify data accuracy and chart correctness</li>
              <li>• Add appropriate titles and labels</li>
              <li>• Check color accessibility (colorblind-friendly)</li>
              <li>• Test readability at target size</li>
              <li>• Include data source information if needed</li>
            </ul>
          </HelpStep>

          <HelpStep
            number={2}
            title="Format Selection for Sharing"
            description="Choose format based on sharing method:"
          >
            <div className="ml-4 space-y-2">
              <p className="text-sm">
                <strong>Email:</strong> PNG for compatibility, SVG for smaller
                file size
              </p>
              <p className="text-sm">
                <strong>Presentations:</strong> PNG for universal support, SVG
                for scalability
              </p>
              <p className="text-sm">
                <strong>Web:</strong> SVG for best performance and quality
              </p>
              <p className="text-sm">
                <strong>Print:</strong> SVG for crisp quality, PNG for high
                resolution
              </p>
            </div>
          </HelpStep>

          <HelpAlert variant="info" title="Collaboration Best Practices">
            <ul className="text-sm mt-2 space-y-1">
              <li>• Use consistent export format across team (PNG or SVG)</li>
              <li>
                • Provide context and interpretation notes with shared charts
              </li>
              <li>
                • Use consistent styling and dimensions for professional
                appearance
              </li>
              <li>
                • Test chart readability on different devices and screen sizes
              </li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
    {
      id: "troubleshooting",
      title: "Export Troubleshooting",
      description: "Solving common issues in the export process",
      icon: Settings,
      content: (
        <div className="space-y-4">
          <HelpCard
            title="Common Export Issues"
            icon={Settings}
            variant="feature"
          >
            <p className="text-sm text-muted-foreground">
              Solutions for common issues that occur in the chart export
              process.
            </p>
          </HelpCard>

          <div className="space-y-4">
            <HelpCard title="Export Fails or Not Responding" variant="step">
              <div className="text-sm space-y-1">
                <p>
                  <strong>Possible Causes:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Chart not fully rendered yet</li>
                  <li>• Browser memory limitations</li>
                  <li>• Very large dataset or complex chart</li>
                </ul>
                <p className="mt-2">
                  <strong>Solutions:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Wait for chart rendering to complete</li>
                  <li>• Reduce chart complexity or data size</li>
                  <li>• Try different export format</li>
                  <li>• Refresh browser and try again</li>
                </ul>
              </div>
            </HelpCard>

            <HelpCard title="Poor Quality or Blurry Export" variant="step">
              <div className="text-sm space-y-1">
                <p>
                  <strong>Possible Causes:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Low resolution settings</li>
                  <li>• Wrong format choice</li>
                  <li>• Browser scaling issues</li>
                </ul>
                <p className="mt-2">
                  <strong>Solutions:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Use SVG format for crisp, scalable quality</li>
                  <li>• Check browser zoom level (should be 100%)</li>
                  <li>• Ensure chart is fully rendered before export</li>
                  <li>• Try refreshing the page and regenerating the chart</li>
                </ul>
              </div>
            </HelpCard>

            <HelpCard title="File Size Too Large" variant="step">
              <div className="text-sm space-y-1">
                <p>
                  <strong>Possible Causes:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Very high resolution settings</li>
                  <li>• Complex chart with many data points</li>
                  <li>• Uncompressed format choice</li>
                </ul>
                <p className="mt-2">
                  <strong>Solutions:</strong>
                </p>
                <ul className="ml-4 space-y-1">
                  <li>• Use SVG format for smaller file sizes</li>
                  <li>• Simplify chart design or reduce data points</li>
                  <li>• Reduce chart dimensions if using PNG</li>
                  <li>
                    • Consider breaking complex charts into multiple simpler
                    ones
                  </li>
                </ul>
              </div>
            </HelpCard>
          </div>

          <HelpAlert variant="success" title="Prevention Tips">
            <ul className="text-sm mt-2 space-y-1">
              <li>• Test export with small charts first</li>
              <li>• Keep browser updated for best compatibility</li>
              <li>• Clear browser cache if experiencing issues</li>
              <li>• Have backup export options ready</li>
            </ul>
          </HelpAlert>
        </div>
      ),
    },
  ];

  const tips = [
    {
      type: "tip" as const,
      title: "Format Selection",
      content:
        "Choose PNG for universal compatibility and raster needs, SVG for scalability and smaller file sizes.",
    },
    {
      type: "info" as const,
      title: "Quality Optimization",
      content:
        "SVG maintains perfect quality at any size, while PNG provides excellent compatibility across all platforms.",
    },
    {
      type: "success" as const,
      title: "Export Best Practices",
      content:
        "Always preview exported charts before sharing. Use copy-to-clipboard for quick sharing, download for file storage.",
    },
  ];

  const relatedTopics = [
    {
      title: "Chart Configuration",
      href: "/help/chart-guide/chart-configuration",
    },
    { title: "Chart Types Guide", href: "/help/chart-guide/chart-types" },
    { title: "Variable Mapping", href: "/help/chart-guide/variable-mapping" },
    { title: "Chart Formulas", href: "/help/chart-guide/chart-formulas" },
  ];

  return (
    <HelpGuideTemplate
      title="Chart Export Guide"
      description="Complete guide for chart export and sharing: formats, quality settings, and troubleshooting"
      category="Visualization"
      lastUpdated="2024-01-15"
      sections={sections}
      tips={tips}
      relatedTopics={relatedTopics}
    />
  );
};
