import type { ChartJSON } from "./ChartService";

export interface ChartRenderOptions {
  width?: number;
  height?: number;
  backgroundColor?: string;
  timeout?: number;
}

export class ChartRenderService {
  private static defaultOptions: ChartRenderOptions = {
    width: 800,
    height: 600,
    backgroundColor: "#ffffff",
    timeout: 5000,
  };

  /**
   * Render chart dari ChartJSON ke HTML element
   */
  static async renderChartToElement(
    chartData: ChartJSON,
    options: ChartRenderOptions = {}
  ): Promise<HTMLElement | null> {
    const opts = { ...this.defaultOptions, ...options };

    try {
      // Create temporary container
      const container = document.createElement("div");
      container.style.position = "absolute";
      container.style.left = "-9999px";
      container.style.top = "-9999px";
      container.style.width = `${opts.width}px`;
      container.style.height = `${opts.height}px`;
      container.style.backgroundColor = opts.backgroundColor!;
      document.body.appendChild(container);

      // Import chart utilities dynamically
      const { chartUtils } = await import(
        "@/components/Modals/Graphs/ChartBuilder/ChartUtilities/chartTypes/chartUtils"
      );

      const chart = chartData.charts[0];
      if (!chart) {
        throw new Error("No chart data found");
      }

      const { chartType, chartData: data, chartConfig, chartMetadata } = chart;

      let chartNode: HTMLElement | null = null;

      // Create chart based on type
      chartNode = await this.createChartByType(
        chartType,
        data,
        chartConfig,
        chartMetadata,
        chartUtils
      );

      if (chartNode) {
        container.appendChild(chartNode);

        // Wait for chart to render
        await new Promise((resolve) => setTimeout(resolve, 1000));

        return container;
      }

      return null;
    } catch (error) {
      console.error("Error rendering chart:", error);
      return null;
    }
  }

  /**
   * Render chart ke Canvas untuk konversi ke image
   */
  static async renderChartToCanvas(
    chartData: ChartJSON,
    options: ChartRenderOptions = {}
  ): Promise<HTMLCanvasElement | null> {
    const container = await this.renderChartToElement(chartData, options);

    if (!container) {
      return null;
    }

    try {
      // Check if this is a 3D chart
      const chart = chartData.charts[0];
      const is3DChart =
        chart?.chartType?.includes("3D") || chart?.chartType?.includes("3d");

      if (is3DChart) {
        const canvasElement = container.querySelector("canvas");
        if (!canvasElement) throw new Error("No canvas found in 3D chart");

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        if (!ctx) throw new Error("Canvas 2D context not available");

        // Berikan padding yang cukup untuk judul dan subjudul
        const paddingTop = 60; // Tambah ruang untuk judul/subjudul
        const paddingRight = 20;
        const paddingLeft = 20;
        const paddingBottom = 20;

        canvas.width =
          (options.width || this.defaultOptions.width!) +
          paddingLeft +
          paddingRight;
        canvas.height =
          (options.height || this.defaultOptions.height!) +
          paddingTop +
          paddingBottom;

        // Background
        ctx.fillStyle =
          options.backgroundColor || this.defaultOptions.backgroundColor!;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Gambar chart 3D dengan offset yang tepat
        ctx.drawImage(canvasElement, paddingLeft, paddingTop);

        // Tambah color bar jika ada
        const canvases = container.querySelectorAll("canvas");
        if (canvases.length > 1) {
          const colorBarCanvas = Array.from(canvases).find(
            (c: any) => c !== canvasElement
          );
          if (colorBarCanvas) {
            ctx.drawImage(
              colorBarCanvas,
              24,
              canvas.height - colorBarCanvas.height - 24 - paddingBottom
            );
          }
        }

        document.body.removeChild(container);
        return canvas;
      } else {
        // Handle 2D charts (SVG-based) - existing logic
        const svgElement = container.querySelector("svg");
        if (!svgElement) {
          // Clean up and return null if no SVG found
          document.body.removeChild(container);
          return null;
        }

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        if (!ctx) {
          document.body.removeChild(container);
          return null;
        }

        // Set canvas size
        const rect = svgElement.getBoundingClientRect();
        canvas.width =
          rect.width || options.width || this.defaultOptions.width!;
        canvas.height =
          rect.height || options.height || this.defaultOptions.height!;

        // Convert SVG to canvas
        const svgData = new XMLSerializer().serializeToString(svgElement);
        const img = new Image();

        await new Promise<void>((resolve, reject) => {
          img.onload = () => {
            ctx.fillStyle =
              options.backgroundColor || this.defaultOptions.backgroundColor!;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0);
            resolve();
          };

          img.onerror = reject;
          img.src =
            "data:image/svg+xml;base64," +
            btoa(unescape(encodeURIComponent(svgData)));
        });

        // Clean up
        document.body.removeChild(container);

        return canvas;
      }
    } catch (error) {
      console.error("Error converting chart to canvas:", error);
      // Clean up on error
      if (container && container.parentNode) {
        document.body.removeChild(container);
      }
      return null;
    }
  }

  /**
   * Render chart ke base64 image string
   */
  static async renderChartToBase64(
    chartData: ChartJSON,
    format: "png" | "jpeg" = "png",
    quality: number = 0.9,
    options: ChartRenderOptions = {}
  ): Promise<string | null> {
    const canvas = await this.renderChartToCanvas(chartData, options);

    if (!canvas) {
      return null;
    }

    try {
      return canvas.toDataURL(`image/${format}`, quality);
    } catch (error) {
      console.error("Error converting canvas to base64:", error);
      return null;
    }
  }

  /**
   * Create chart berdasarkan type - Updated to match GeneralChartContainer
   */
  private static async createChartByType(
    chartType: string,
    data: any[],
    chartConfig: any,
    chartMetadata: any,
    chartUtils: any
  ): Promise<HTMLElement | null> {
    const {
      width = 800,
      height = 600,
      useAxis = true,
      axisLabels = {},
      axisScaleOptions = {},
      chartColor = ["#1f77b4"],
      showNormalCurve = false,
      fitFunctions = [],
    } = chartConfig;

    // Create metadata object to match GeneralChartContainer format
    const metadataObject = {
      title: chartMetadata?.title || "",
      subtitle: chartMetadata?.subtitle || "",
      titleFontSize: chartMetadata?.titleFontSize || 16,
      subtitleFontSize: chartMetadata?.subtitleFontSize || 12,
    };

    switch (chartType) {
      case "Vertical Bar Chart":
        return chartUtils.createVerticalBarChart2(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Horizontal Bar Chart":
        return chartUtils.createHorizontalBarChart(
          data,
          width,
          height,
          useAxis,
          chartColor?.[0] || "hsl(var(--primary))",
          0.007,
          metadataObject,
          axisLabels,
          axisScaleOptions
        );

      case "Pie Chart":
        return chartUtils.createPieChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          chartColor
        );

      case "Line Chart":
        return chartUtils.createLineChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Scatter Plot":
        return chartUtils.createScatterPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Scatter Plot With Fit Line":
        return chartUtils.createScatterPlotWithFitLine(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Scatter Plot With Multiple Fit Line":
        return chartUtils.createScatterPlotWithMultipleFitLine(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor,
          fitFunctions
        );

      case "Histogram":
        return chartUtils.createHistogram(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor,
          showNormalCurve
        );

      case "Boxplot":
        return chartUtils.createBoxplot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Area Chart":
        return chartUtils.createAreaChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Vertical Stacked Bar Chart":
        return chartUtils.createVerticalStackedBarChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Horizontal Stacked Bar Chart":
        return chartUtils.createHorizontalStackedBarChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Clustered Bar Chart":
        return chartUtils.createClusteredBarChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Multiple Line Chart":
        return chartUtils.createMultipleLineChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Error Bar Chart":
        return chartUtils.createErrorBarChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Stacked Area Chart":
        return chartUtils.createStackedAreaChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Dot Plot":
        return chartUtils.createDotPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Violin Plot":
        return chartUtils.createViolinPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Density Chart":
        return chartUtils.createDensityChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Q-Q Plot":
        return chartUtils.createNormalQQPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "P-P Plot":
        return chartUtils.createPPPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Stem And Leaf Plot":
        return chartUtils.createStemAndLeafPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      // Additional chart types from GeneralChartContainer
      case "Grouped Scatter Plot":
        return chartUtils.createGroupedScatterPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Frequency Polygon":
        return chartUtils.createFrequencyPolygon(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Population Pyramid":
        return chartUtils.createPopulationPyramid(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Clustered Error Bar Chart":
        return chartUtils.createClusteredErrorBarChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Stacked Histogram":
        return chartUtils.createStackedHistogram(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          chartColor
        );

      case "Scatter Plot Matrix":
        return chartUtils.createScatterPlotMatrix(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          chartColor
        );

      case "Clustered Boxplot":
        return chartUtils.createClusteredBoxplot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "1-D Boxplot":
        return chartUtils.create1DBoxplot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Simple Range Bar":
        return chartUtils.createSimpleRangeBar(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Clustered Range Bar":
        return chartUtils.createClusteredRangeBar(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      // Tambahkan setelah case "High-Low-Close Chart":

      case "Difference Area":
        return chartUtils.createDifferenceArea(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Drop Line Chart":
        return chartUtils.createDropLineChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Summary Point Plot":
        return chartUtils.createSummaryPointPlot(
          data,
          width,
          height,
          useAxis,
          (chartConfig?.statistic as
            | "mean"
            | "median"
            | "mode"
            | "min"
            | "max") || "mean",
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Vertical Bar & Line Chart":
        return chartUtils.createBarAndLineChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Vertical Bar & Line Chart2":
        return chartUtils.createBarAndLineChart2(data, width, height, useAxis);

      case "Dual Axes Scatter Plot":
        return chartUtils.createDualAxesScatterPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      // 3D Chart Types
      case "3D Bar Chart":
        return chartUtils.createECharts3DBarChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "3D Scatter Plot":
        return chartUtils.createECharts3DScatterPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Stacked 3D Bar Chart":
        return chartUtils.createEChartsStacked3DBarChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Clustered 3D Bar Chart":
        return chartUtils.createEChartsClustered3DBarChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          chartColor
        );

      case "Grouped 3D Scatter Plot":
        return chartUtils.createEChartsGrouped3DScatterPlot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "1-D Boxplot":
        return chartUtils.create1DBoxplot(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Simple Range Bar":
        return chartUtils.createSimpleRangeBar(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "Clustered Range Bar":
        return chartUtils.createClusteredRangeBar(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      case "High-Low-Close Chart":
        return chartUtils.createHighLowCloseChart(
          data,
          width,
          height,
          useAxis,
          metadataObject,
          axisLabels,
          axisScaleOptions,
          chartColor
        );

      // Add more chart types as needed
      default:
        console.warn(`Chart type ${chartType} not supported for rendering`);
        return null;
    }
  }

  /**
   * Utility untuk cleanup temporary elements
   */
  static cleanup(): void {
    // Remove any leftover temporary containers
    const tempContainers = document.querySelectorAll(
      'div[style*="position: absolute"][style*="left: -9999px"]'
    );
    tempContainers.forEach((container) => {
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
    });
  }
}
