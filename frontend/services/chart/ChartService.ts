import { DataProcessingService } from "./DataProcessingService";
import { d3ColorScales } from "@/components/Modals/Graphs/ChartBuilder/ChartUtilities/defaultStyles/defaultColors";

// Default chart configurations
const DEFAULT_CONFIG = {
  width: 800,
  height: 600,
  useaxis: true,
  titleOptions: {
    titleColor: "hsl(var(--foreground))",
    subtitleColor: "hsl(var(--muted-foreground))",
    titleFontSize: 16,
    subtitleFontSize: 12,
  },
  axisOptions: {
    x: {
      min: "",
      max: "",
      majorIncrement: "",
      origin: "",
    },
    y: {
      min: "",
      max: "",
      majorIncrement: "",
      origin: "",
    },
    y1: {
      min: "",
      max: "",
      majorIncrement: "",
      origin: "",
    },
    y2: {
      min: "",
      max: "",
      majorIncrement: "",
      origin: "",
    },
  },
};

// Helper function to detect dual axis charts
function isDualAxisChart(chartType: string): boolean {
  const dualAxisCharts = [
    "Vertical Bar & Line Chart",
    "Dual Axes Scatter Plot",
  ];
  return dualAxisCharts.includes(chartType);
}

/**
 * Generate axisInfo using DataProcessingService logic
 * Now uses smart variable name mapping instead of generic fallbacks
 * @param chartType - Type of chart to determine axis structure
 * @param chartVariables - Variables mapping from user selection
 * @param customAxisInfo - Custom axis info override (optional)
 * @returns Generated axis info with actual variable names
 */
function generateAxisInfo(
  chartType: string,
  chartVariables: any,
  customAxisInfo?: any
): Record<string, string> {
  if (customAxisInfo) return customAxisInfo;
  return DataProcessingService.generateAxisInfo(chartType, chartVariables);
}

// Function untuk generate chart colors berdasarkan chartType
/**
 * Generate final axis labels based on chart type (single vs dual axis)
 * @param chartType - Type of chart to determine axis structure
 * @param axisLabels - Raw axis labels input from user
 * @returns Formatted axis labels with appropriate structure for chart type
 */
function generateFinalAxisLabels(
  chartType: string,
  axisLabels: {
    x?: string;
    y?: string;
    y1?: string;
    y2?: string;
    z?: string;
  } = {}
): { x: string; y?: string; y1?: string; y2?: string; z?: string } {
  const isDualAxis = isDualAxisChart(chartType);
  const is3DChart = chartType.includes("3D");

  if (chartType === "Q-Q Plot") {
    return {
      x: axisLabels.x || "Theoretical Quantiles",
      y: axisLabels.y || "Sample Quantiles",
    };
  }

  if (chartType === "P-P Plot") {
    return {
      x: axisLabels.x || "Observed Cum Prop",
      y: axisLabels.y || "Expected Cum Prop",
    };
  }

  if (isDualAxis) {
    // For dual axis charts, use y1 and y2
    return {
      x: axisLabels.x || "X-axis",
      y1: axisLabels.y1 || axisLabels.y || "Y1-axis",
      y2: axisLabels.y2 || "Y2-axis",
    };
  } else if (is3DChart) {
    // For 3D charts, use x, y, z
    return {
      x: axisLabels.x || "X-axis",
      y: axisLabels.y || "Y-axis",
      z: axisLabels.z || "Z-axis",
    };
  } else {
    // For single axis charts, use y
    return {
      x: axisLabels.x || "X-axis",
      y: axisLabels.y || "Y-axis",
    };
  }
}

function generateChartColors(
  chartType: string,
  chartVariables: any,
  chartData?: any[],
  customColors?: string[]
): string[] {
  if (customColors) return customColors;

  // Combine multiple categorical schemes for more color options
  const getExtendedColors = () => {
    const colors = [];
    // Add Category10
    colors.push(...d3ColorScales.categorical[0].colors);
    // Add Observable10
    colors.push(...d3ColorScales.categorical[1].colors);
    // Add Accent
    colors.push(...d3ColorScales.categorical[2].colors);
    // Add Dark2
    colors.push(...d3ColorScales.categorical[3].colors);
    // Add Paired
    colors.push(...d3ColorScales.categorical[4].colors);
    // Add Pastel1
    colors.push(...d3ColorScales.categorical[5].colors);
    // Add Pastel2
    colors.push(...d3ColorScales.categorical[6].colors);
    // Add Set1
    colors.push(...d3ColorScales.categorical[7].colors);
    // Add Set2
    colors.push(...d3ColorScales.categorical[8].colors);
    // Add Set3
    colors.push(...d3ColorScales.categorical[9].colors);
    // Add Tableau10
    colors.push(...d3ColorScales.categorical[10].colors);

    return colors;
  };

  const defaultColors = getExtendedColors();

  switch (chartType) {
    // Single color charts
    case "Vertical Bar Chart":
    case "Horizontal Bar Chart":
    case "Line Chart":
    case "Area Chart":
    case "Scatter Plot":
    case "Scatter Plot With Fit Line":
    case "Scatter Plot With Multiple Fit Line":
    case "Histogram":
    case "Error Bar Chart":
    case "Dot Plot":
    case "Frequency Polygon":
    case "Summary Point Plot":
    case "Violin Plot":
    case "Density Chart":
    case "Stem And Leaf Plot":
    case "Q-Q Plot":
    case "P-P Plot":
      return [defaultColors[0]];

    // Boxplot - dynamic colors based on categories
    case "Boxplot":
      if (Array.isArray(chartData)) {
        const uniqueCategories = Array.from(
          new Set(chartData.map((d: any) => d.category))
        );
        const filteredCategories = uniqueCategories.filter(
          (v) => v !== undefined && v !== null && v !== ""
        );
        return defaultColors.slice(0, filteredCategories.length);
      }
      return defaultColors.slice(0, 1);

    // Multi-color charts (berdasarkan jumlah subcategory)
    case "Vertical Stacked Bar Chart":
    case "Horizontal Stacked Bar Chart":
    case "Clustered Bar Chart":
    case "Multiple Line Chart":
    case "Stacked Area Chart":
      const subcategoryCount = chartVariables.y?.length || 1;
      return defaultColors.slice(0, subcategoryCount);

    // Special cases
    case "Population Pyramid":
      return ["#4682B4", "#e74c3c"];

    case "3D Bar Chart":
    case "3D Scatter Plot":
    case "Clustered 3D Bar Chart":
    case "Stacked 3D Bar Chart":
      return [defaultColors[0]];

    case "Grouped Scatter Plot":
    case "Drop Line Chart":
    case "Pie Chart":
      if (Array.isArray(chartData)) {
        const uniqueCategories = Array.from(
          new Set(chartData.map((d: any) => d.category))
        );
        const filteredCategories = uniqueCategories.filter(
          (v) => v !== undefined && v !== null && v !== ""
        );
        return defaultColors.slice(0, filteredCategories.length);
      }
      return defaultColors.slice(0, 1);

    case "Grouped 3D Scatter Plot":
      if (Array.isArray(chartData)) {
        const uniqueGroups = Array.from(
          new Set(chartData.map((d: any) => d.group))
        );
        const filteredGroups = uniqueGroups.filter(
          (v) => v !== undefined && v !== null && v !== ""
        );
        return defaultColors.slice(0, filteredGroups.length);
      }
      const echartGroupCount = chartVariables.groupBy?.length || 1;
      return defaultColors.slice(0, echartGroupCount);

    // Range charts - single color
    case "Simple Range Bar":
    case "Clustered Range Bar":
    case "High-Low-Close Chart":
    case "Difference Area":
      return [defaultColors[0]];

    // Dual axes - bisa 2 colors
    case "Vertical Bar & Line Chart":
    case "Dual Axes Scatter Plot":
      return [defaultColors[0], defaultColors[1]];

    // Matrix - multiple colors
    case "Scatter Plot Matrix":
      const variableCount = chartVariables.x?.length || 1;
      return defaultColors.slice(0, variableCount);

    // Clustered charts - berdasarkan jumlah subcategory
    case "Clustered Error Bar Chart":
    case "Clustered Boxplot":
      const clusteredCount = chartVariables.groupBy?.length || 1;
      return defaultColors.slice(0, clusteredCount);

    // Stacked histogram - berdasarkan jumlah group
    case "Stacked Histogram":
      const stackedHistCount = chartVariables.groupBy?.length || 1;
      return defaultColors.slice(0, stackedHistCount);

    // 1D Boxplot - single color
    case "1-D Boxplot":
      return [defaultColors[0]];

    default:
      return [defaultColors[0]];
  }
}

// Interface untuk input data - CLEAN GROUPED STRUCTURE
interface ChartInput {
  // Required
  chartType: string;
  chartData: any[];

  // Optional - grouped like output JSON
  chartVariables?: {
    x?: string[];
    y?: string[];
    z?: string[];
    groupBy?: string[];
    low?: string[];
    high?: string[];
    close?: string[];
    y2?: string[];
  };

  chartMetadata?: {
    title?: string;
    subtitle?: string;
    description?: string;
    notes?: string;
    titleFontSize?: number;
    subtitleFontSize?: number;
    axisInfo?: any; // Flexible axisInfo
  };

  chartConfig?: {
    width?: number;
    height?: number;
    chartColor?: string[];
    useAxis?: boolean;
    useLegend?: boolean;
    statistic?: "mean" | "median" | "mode" | "min" | "max";
    showNormalCurve?: boolean;
    fitFunctions?: Array<{
      fn: string;
      equation?: string;
      color?: string;
      parameters?: Record<string, number>;
    }>;
    axisLabels?: {
      x?: string;
      y?: string;
      y1?: string;
      y2?: string;
      z?: string;
    };
    axisScaleOptions?: {
      x?: {
        min?: string;
        max?: string;
        majorIncrement?: string;
        origin?: string;
      };
      y?: {
        min?: string;
        max?: string;
        majorIncrement?: string;
        origin?: string;
      };
      y1?: {
        min?: string;
        max?: string;
        majorIncrement?: string;
        origin?: string;
      };
      y2?: {
        min?: string;
        max?: string;
        majorIncrement?: string;
        origin?: string;
      };
      z?: {
        min?: string;
        max?: string;
        majorIncrement?: string;
        origin?: string;
      };
    };
  };
}

// Interface untuk chart JSON output
export interface ChartJSON {
  charts: Array<{
    chartType: string;
    chartMetadata: {
      axisInfo: any;
      description: string;
      notes?: string;
      title?: string;
      subtitle?: string;
      titleFontSize?: number;
      subtitleFontSize?: number;
    };
    chartData: any[];
    chartConfig: {
      width: number;
      height: number;
      chartColor?: string[];
      useAxis?: boolean;
      useLegend?: boolean;
      statistic?: "mean" | "median" | "mode" | "min" | "max";
      showNormalCurve?: boolean;
      fitFunctions?: Array<{
        fn: string;
        equation?: string;
        color?: string;
        parameters?: Record<string, number>;
      }>;
      axisLabels: {
        x: string;
        y?: string;
        y1?: string;
        y2?: string;
        z?: string;
      };
      axisScaleOptions?: any;
    };
  }>;
}

export class ChartService {
  /**
   * Helper function untuk membuat fit functions yang umum digunakan
   */
  static async createFitFunctions(data: { x: number; y: number }[]) {
    try {
      // Prepare data for the worker
      const X = data.map((d) => d.x);
      const Y = data.map((d) => d.y);
      const models = [
        "Linear",
        "Logarithmic",
        "Inverse",
        "Quadratic",
        "Cubic",
        "Compound",
        "Power",
        "S",
        "Growth",
        "Exponential",
      ];

      // Create and use the curve estimation worker (raw version for full precision)
      const worker = new Worker(
        "/workers/CurveEstimation/curve_estimation_raw.js"
      );

      const workerResult = await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => {
          worker.terminate();
          reject(new Error("Worker timeout"));
        }, 5000);

        worker.onmessage = (event) => {
          clearTimeout(timeout);
          worker.terminate();

          if (event.data.action === "regressionResults") {
            resolve(event.data.data);
          } else if (event.data.action === "error") {
            reject(new Error(event.data.data.message));
          }
        };

        worker.onerror = (error) => {
          clearTimeout(timeout);
          worker.terminate();
          reject(error);
        };

        // Send data to worker
        worker.postMessage({
          action: "runRegression",
          data: {
            models,
            X,
            Y,
            dependentName: "Y",
            independentNames: ["X"],
          },
        });
      });

      // Extract parameters from worker results (raw version returns numbers directly)
      const results = (workerResult as any).result.tables[0].rows;
      const fitFunctions = [];

      for (const row of results) {
        const modelName = row.rowHeader[0];
        // Raw worker returns numbers directly, no need to parseFloat
        const constant =
          typeof row.Constant === "number"
            ? row.Constant
            : parseFloat(row.Constant) || 0;
        const b1 =
          typeof row.b1 === "number" ? row.b1 : parseFloat(row.b1) || 0;
        const b2 =
          typeof row.b2 === "number" ? row.b2 : parseFloat(row.b2) || 0;

        switch (modelName) {
          case "Linear":
            if (row["R Square"] !== "") {
              fitFunctions.push({
                fn: "x => parameters.a + parameters.b * x",
                equation: "Linear",
                color: "#ff6b6b",
                parameters: { a: constant, b: b1 },
              });
            }
            break;

          case "Logarithmic":
            if (row["R Square"] !== "") {
              fitFunctions.push({
                fn: "x => parameters.a + parameters.b * Math.log(x)",
                equation: "Log",
                color: "#6a4c93",
                parameters: { a: constant, b: b1 },
              });
            }
            break;

          case "Inverse":
            if (row["R Square"] !== "") {
              fitFunctions.push({
                fn: "x => parameters.a + parameters.b / x",
                equation: "Inverse",
                color: "#2d6a4f",
                parameters: { a: constant, b: b1 },
              });
            }
            break;

          case "Quadratic":
            if (row["R Square"] !== "") {
              const params: Record<string, number> = { a: constant, b: b1 };
              if (!isNaN(b2) && isFinite(b2)) {
                params.c = b2;
              }
              fitFunctions.push({
                fn: "x => parameters.a + parameters.b * x + parameters.c * x * x",
                equation: "Quadratic",
                color: "#f77f00",
                parameters: params,
              });
            }
            break;

          case "Cubic":
            if (row["R Square"] !== "") {
              const b3 =
                typeof row.b3 === "number" ? row.b3 : parseFloat(row.b3) || 0;
              const params: Record<string, number> = { a: constant, b: b1 };
              if (!isNaN(b2) && isFinite(b2)) {
                params.c = b2;
              }
              if (!isNaN(b3) && isFinite(b3)) {
                params.d = b3;
              }
              fitFunctions.push({
                fn: "x => parameters.a + parameters.b * x + parameters.c * x * x + parameters.d * x * x * x",
                equation: "Cubic",
                color: "#d62728",
                parameters: params,
              });
            }
            break;

          case "Power":
            if (row["R Square"] !== "") {
              fitFunctions.push({
                fn: "x => parameters.a * Math.pow(x, parameters.b)",
                equation: "Power",
                color: "#577590",
                parameters: { a: constant, b: b1 },
              });
            }
            break;

          case "S":
            if (row["R Square"] !== "") {
              fitFunctions.push({
                fn: "x => Math.exp(parameters.a + parameters.b / x)",
                equation: "S",
                color: "#9467bd",
                parameters: { a: constant, b: b1 },
              });
            }
            break;

          case "Growth":
            if (row["R Square"] !== "") {
              fitFunctions.push({
                fn: "x => Math.exp(parameters.a + parameters.b * x)",
                equation: "Growth",
                color: "#8c564b",
                parameters: { a: constant, b: b1 },
              });
            }
            break;

          case "Exponential":
            if (row["R Square"] !== "") {
              fitFunctions.push({
                fn: "x => parameters.a * Math.exp(parameters.b * x)",
                equation: "Exp",
                color: "#90be6d",
                parameters: { a: constant, b: b1 },
              });
            }
            break;

          case "Compound":
            if (row["R Square"] !== "") {
              fitFunctions.push({
                fn: "x => parameters.a * Math.pow(parameters.b, x)",
                equation: "Compound",
                color: "#f94144",
                parameters: { a: constant, b: b1 },
              });
            }
            break;
        }
      }

      return fitFunctions;
    } catch (error) {
      console.warn(
        "Failed to use curve estimation worker, falling back to simple calculations:",
        error
      );

      // Fallback to original simple calculations
      const getLinearFit = (data: { x: number; y: number }[]) => {
        const n = data.length;
        const sumX = data.reduce((sum, d) => sum + d.x, 0);
        const sumY = data.reduce((sum, d) => sum + d.y, 0);
        const sumXY = data.reduce((sum, d) => sum + d.x * d.y, 0);
        const sumX2 = data.reduce((sum, d) => sum + d.x * d.x, 0);

        const m = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        const b = (sumY - m * sumX) / n;

        return { a: b, b: m };
      };

      const getExponentialFit = (data: { x: number; y: number }[]) => {
        const filtered = data.filter((d) => d.y > 0);
        const n = filtered.length;
        const sumX = filtered.reduce((sum, d) => sum + d.x, 0);
        const sumLogY = filtered.reduce((sum, d) => sum + Math.log(d.y), 0);
        const sumXLogY = filtered.reduce(
          (sum, d) => sum + d.x * Math.log(d.y),
          0
        );
        const sumX2 = filtered.reduce((sum, d) => sum + d.x * d.x, 0);

        const b = (n * sumXLogY - sumX * sumLogY) / (n * sumX2 - sumX * sumX);
        const logA = (sumLogY - b * sumX) / n;
        const a = Math.exp(logA);

        return { a, b };
      };

      const linear = getLinearFit(data);
      const exponential = getExponentialFit(data);

      return [
        {
          fn: "x => parameters.a + parameters.b * x",
          equation: "Linear",
          color: "#ff6b6b",
          parameters: { a: linear.a, b: linear.b },
        },
        {
          fn: "x => parameters.a * Math.exp(parameters.b * x)",
          equation: "Exp",
          color: "#90be6d",
          parameters: { a: exponential.a, b: exponential.b },
        },
      ];
    }
  }

  /**
   * Membuat chart JSON dengan struktur parameter yang clean dan grouped
   * Parameter mengikuti struktur output: chartType, chartData, chartMetadata, chartConfig
   */
  static createChartJSON(input: ChartInput): ChartJSON {
    const {
      chartType,
      chartData,
      chartVariables = {},
      chartMetadata = {},
      chartConfig = {},
    } = input;

    // Validate data
    if (!chartData || !Array.isArray(chartData) || chartData.length === 0) {
      throw new Error(
        "chartData is required and must be a non-empty array. Check the document for the correct format."
      );
    }

    // Destructure with defaults - Metadata
    const {
      title,
      subtitle,
      description,
      notes,
      titleFontSize = DEFAULT_CONFIG.titleOptions.titleFontSize,
      subtitleFontSize = DEFAULT_CONFIG.titleOptions.subtitleFontSize,
      axisInfo,
    } = chartMetadata;

    // Destructure with defaults - Config
    const {
      width = DEFAULT_CONFIG.width,
      height = DEFAULT_CONFIG.height,
      chartColor,
      useAxis = DEFAULT_CONFIG.useaxis,
      useLegend = true,
      statistic,
      showNormalCurve,
      fitFunctions,
      axisLabels = {},
      axisScaleOptions = DEFAULT_CONFIG.axisOptions,
    } = chartConfig;

    // Generate labels otomatis dengan fallback
    const autoTitle = title || `${chartType}`;
    const autoSubtitle = subtitle;
    const autoDescription = description || ``;

    // Generate axis labels based on chart type
    const finalAxisLabels = generateFinalAxisLabels(chartType, axisLabels);

    // Generate dynamic axisInfo berdasarkan chartType
    const finalAxisInfo = generateAxisInfo(chartType, chartVariables, axisInfo);

    // Generate dynamic chart colors berdasarkan chartType
    const finalChartColors = generateChartColors(
      chartType,
      chartVariables,
      chartData,
      chartColor
    );

    // Hanya masukkan fitFunctions jika chart type adalah "Scatter Plot With Multiple Fit Line"
    const baseChartConfig: any = {
      width,
      height,
      chartColor: finalChartColors,
      useAxis: useAxis,
      useLegend: useLegend,
      statistic: statistic,
      axisLabels: finalAxisLabels,
      axisScaleOptions: axisScaleOptions,
    };

    // Hanya tambahkan fitFunctions untuk chart yang membutuhkannya
    if (chartType === "Scatter Plot With Multiple Fit Line" && fitFunctions) {
      baseChartConfig.fitFunctions = fitFunctions;
    }

    // Hanya tambahkan showNormalCurve untuk chart type Histogram
    if (chartType === "Histogram" && showNormalCurve !== undefined) {
      baseChartConfig.showNormalCurve = showNormalCurve;
    }

    const chartJSON: ChartJSON = {
      charts: [
        {
          chartType: chartType,
          chartMetadata: {
            axisInfo: finalAxisInfo,
            description: autoDescription,
            notes: notes,
            title: autoTitle,
            subtitle: autoSubtitle,
            titleFontSize: titleFontSize,
            subtitleFontSize: subtitleFontSize,
          },
          chartData: chartData,
          chartConfig: baseChartConfig,
        },
      ],
    };

    return chartJSON;
  }

  /**
   * Utility: Membuat Scatter Plot With Multiple Fit Line dengan fit functions otomatis
   * @param data - Array of {x: number, y: number} objects
   * @param metadata - Optional metadata for the chart
   * @returns ChartJSON ready for rendering
   */
  static async createScatterPlotWithMultipleFitLine(
    data: { x: number; y: number }[],
    metadata?: {
      title?: string;
      subtitle?: string;
      description?: string;
      axisLabels?: {
        x?: string;
        y?: string;
      };
    }
  ): Promise<ChartJSON> {
    // Generate fit functions automatically
    const fitFunctions = await this.createFitFunctions(data);

    return this.createChartJSON({
      chartType: "Scatter Plot With Multiple Fit Line",
      chartData: data,
      chartMetadata: {
        title: metadata?.title || "Scatter Plot With Multiple Fit Lines",
        subtitle: metadata?.subtitle,
        description:
          metadata?.description ||
          "Scatter plot with automatically calculated fit lines",
      },
      chartConfig: {
        fitFunctions: fitFunctions,
        axisLabels: {
          x: metadata?.axisLabels?.x || "X-axis",
          y: metadata?.axisLabels?.y || "Y-axis",
        },
      },
    });
  }

  /**
   * Create multiple charts with the same input but different chart types
   */
  static createMultipleCharts(input: ChartInput, chartTypes: string[]): ChartJSON[] {
    if (!Array.isArray(chartTypes) || chartTypes.length === 0) {
      return [];
    }
    return chartTypes.map((type) =>
      this.createChartJSON({
        ...input,
        chartType: type,
      })
    );
  }
}

// Export default instance
const chartService = new ChartService();
export default chartService;
