import * as d3 from "d3";
import * as echarts from "echarts";
import "echarts-gl";

// --- ECharts 3D Bar Chart ---
/**
 * Membuat 3D Bar Chart menggunakan Apache ECharts (echarts + echarts-gl)
 * @param data Array<{ x: string|number, y: number, z: string|number }>
 * @param width Lebar chart (px)
 * @param height Tinggi chart (px)
 * @param useAxis Boolean untuk menampilkan/menyembunyikan axis
 * @param titleOptions Konfigurasi judul chart
 * @param axisLabels Label untuk sumbu x, y, dan z
 * @param axisScaleOptions Konfigurasi skala sumbu
 * @param chartColors Array warna untuk chart
 * @returns HTMLDivElement yang sudah terisi chart
 */
export function createECharts3DBarChart(
  data: Array<{ x: string | number; y: string | number; z: string | number }>,
  width: number = 600,
  height: number = 400,
  useAxis: boolean = true,
  titleOptions?: any,
  axisLabels?: { x?: string; y?: string; z?: string },
  axisScaleOptions?: any,
  chartColors?: string[]
): HTMLDivElement {
  const container = document.createElement("div");
  container.style.width = width + "px";
  container.style.height = height + "px";

  const xIsString = data.some((d) => typeof d.x === "string");
  const yIsString = data.some((d) => typeof d.y === "string");
  const zIsString = data.some((d) => typeof d.z === "string");

  const xCategories = xIsString
    ? Array.from(new Set(data.map((d) => d.x)))
    : undefined;
  const yCategories = yIsString
    ? Array.from(new Set(data.map((d) => d.y)))
    : undefined;
  const zCategories = zIsString
    ? Array.from(new Set(data.map((d) => d.z)))
    : undefined;

  const toIndex = (value: string | number, categories?: (string | number)[]) =>
    categories ? categories.indexOf(value) : value;

  const seriesData = data
    .map((d) => {
      const x = toIndex(d.x, xCategories);
      const y = toIndex(d.y, yCategories);
      const z = toIndex(d.z, zCategories);
      if ([x, y, z].some((v) => v === -1)) return null;
      return [x, y, z, d.x, d.y, d.z];
    })
    .filter((d): d is [number, number, number, any, any, any] => d !== null);

  if (seriesData.length === 0) {
    container.innerHTML = `<div style="color:red;padding:1em">No valid data for 3D Bar Chart</div>`;
    return container;
  }

  const option = {
    title: {
      text: titleOptions?.title || "",
      subtext: titleOptions?.subtitle || "",
      left: "center",
      top: 10,
      textStyle: {
        color: titleOptions?.titleColor || "#333",
        fontSize: titleOptions?.titleFontSize || 18,
      },
      subtextStyle: {
        color: titleOptions?.subtitleColor || "#666",
        fontSize: titleOptions?.subtitleFontSize || 14,
      },
    },
    tooltip: {
      formatter: (params: any) => {
        const [xIdx, yIdx, zIdx, xRaw, yRaw, zRaw] = params.value;
        return `X: ${xRaw}<br/>Y: ${yRaw}<br/>Z: ${zRaw}`;
      },
    },
    visualMap: {
      min: Math.min(...seriesData.map((d) => d[2])),
      max: Math.max(...seriesData.map((d) => d[2])),
      inRange: { color: chartColors || ["#87aa66", "#eba438", "#d94d4c"] },
    },

    xAxis3D: {
      type: xIsString ? "category" : "value",
      data: xCategories,
      name: axisLabels?.x || "X",
      nameGap: 20,
      show: useAxis,
    },
    yAxis3D: {
      type: yIsString ? "category" : "value",
      data: yCategories,
      name: axisLabels?.y || "Y",
      nameGap: 20,
      show: useAxis,
    },
    zAxis3D: {
      type: zIsString ? "category" : "value",
      data: zCategories,
      name: axisLabels?.z || "Z",
      nameGap: 20,
      show: useAxis,
    },
    grid3D: {
      boxWidth: 100,
      boxDepth: 80,
      viewControl: { projection: "perspective" },
      light: {
        main: { intensity: 1.2, shadow: true },
        ambient: { intensity: 0.3 },
      },
    },
    series: [
      {
        type: "bar3D",
        data: seriesData,
        shading: "color",
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 16 },
          itemStyle: { opacity: 1 },
        },
      },
    ],
  };

  const chart = echarts.init(container);
  chart.setOption(option);

  (container as any).cleanup = () => chart.dispose();
  return container;
}

// --- ECharts 3D Scatter Plot ---
/**
 * Membuat 3D Scatter Plot menggunakan Apache ECharts (echarts + echarts-gl)
 * @param data Array<{ x: string|number, y: string|number, z: number }>
 * @param width Lebar chart (px)
 * @param height Tinggi chart (px)
 * @param useAxis Boolean untuk menampilkan/menyembunyikan axis
 * @param titleOptions Konfigurasi judul chart
 * @param axisLabels Label untuk sumbu x, y, dan z
 * @param axisScaleOptions Konfigurasi skala sumbu
 * @param chartColors Array warna untuk chart
 * @returns HTMLDivElement yang sudah terisi chart
 */
export function createECharts3DScatterPlot(
  data: Array<{ x: string | number; y: string | number; z: number | string }>,
  width: number = 600,
  height: number = 400,
  useAxis: boolean = true,
  titleOptions?: {
    title?: string;
    subtitle?: string;
    titleColor?: string;
    subtitleColor?: string;
    titleFontSize?: number;
    subtitleFontSize?: number;
  },
  axisLabels?: { x?: string; y?: string; z?: string },
  axisScaleOptions?: any,
  chartColors?: string[]
): HTMLDivElement {
  const container = document.createElement("div");
  container.style.width = width + "px";
  container.style.height = height + "px";

  const xIsString = data.some((d) => typeof d.x === "string");
  const yIsString = data.some((d) => typeof d.y === "string");
  const zIsString = data.some((d) => typeof d.z === "string");

  const xCategories = xIsString
    ? Array.from(new Set(data.map((d) => d.x)))
    : undefined;
  const yCategories = yIsString
    ? Array.from(new Set(data.map((d) => d.y)))
    : undefined;
  const zCategories = zIsString
    ? Array.from(new Set(data.map((d) => d.z)))
    : undefined;

  const seriesData = data
    .map((d) => {
      let zValue: number;

      if (typeof d.z === "number") {
        zValue = d.z;
      } else if (zIsString && zCategories) {
        const idx = zCategories.indexOf(d.z);
        if (idx === -1) return null;
        zValue = idx;
      } else {
        const parsed = parseFloat(d.z as string);
        if (isNaN(parsed)) return null;
        zValue = parsed;
      }

      const xIdx = xIsString && xCategories ? xCategories.indexOf(d.x) : d.x;
      const yIdx = yIsString && yCategories ? yCategories.indexOf(d.y) : d.y;

      if ((xIsString && xIdx === -1) || (yIsString && yIdx === -1)) {
        return null;
      }

      return [xIdx, yIdx, zValue, d.x, d.y, d.z]; // 3 terakhir untuk tooltip
    })
    .filter(
      (
        item
      ): item is [number | string, number | string, number, any, any, any] =>
        item !== null
    );

  if (seriesData.length === 0) {
    container.innerHTML =
      '<div style="color:red;padding:1em">No valid data for 3D Scatter Plot (X/Y/Z must be string or number)</div>';
    return container;
  }

  const colorRange = chartColors || ["#87aa66", "#eba438", "#d94d4c"];
  const visualMapMax = Math.max(...seriesData.map((d) => d[2]));

  const option = {
    title: {
      text: titleOptions?.title || "",
      subtext: titleOptions?.subtitle || "",
      left: "center",
      top: 10,
      textStyle: {
        color: titleOptions?.titleColor || "#333",
        fontSize: titleOptions?.titleFontSize || 18,
        fontWeight: "bold",
      },
      subtextStyle: {
        color: titleOptions?.subtitleColor || "#666",
        fontSize: titleOptions?.subtitleFontSize || 14,
      },
    },
    tooltip: {
      formatter: (params: any) => {
        const [xIdx, yIdx, z, xRaw, yRaw, zRaw] = params.value;
        return `X: ${xRaw ?? xIdx}<br/>Y: ${yRaw ?? yIdx}<br/>Z: ${zRaw ?? z}`;
      },
    },
    visualMap: {
      max: visualMapMax,
      inRange: { color: colorRange },
    },
    xAxis3D: {
      type: xIsString ? "category" : "value",
      data: xCategories,
      name: axisLabels?.x || "X",
      nameGap: 20,
      show: useAxis,
    },
    yAxis3D: {
      type: yIsString ? "category" : "value",
      data: yCategories,
      name: axisLabels?.y || "Y",
      nameGap: 20,
      show: useAxis,
    },
    zAxis3D: {
      type: zIsString ? "category" : "value",
      data: zCategories,
      name: axisLabels?.z || "Z",
      nameGap: 20,
      show: useAxis,
    },
    grid3D: {
      boxWidth: 100,
      boxDepth: 80,
      viewControl: {
        projection: "perspective",
      },
      light: {
        main: { intensity: 1.2, shadow: true },
        ambient: { intensity: 0.3 },
      },
    },
    series: [
      {
        type: "scatter3D",
        data: seriesData,
        symbolSize: 8,
        itemStyle: { opacity: 0.8 },
        emphasis: {
          itemStyle: {
            opacity: 1,
            symbolSize: 12,
          },
        },
      },
    ],
  };

  const chart = echarts.init(container);
  chart.setOption(option);

  (container as any).cleanup = () => chart.dispose();
  return container;
}

export function createEChartsStacked3DBarChart(
  data: Array<{
    x: string | number;
    y: string | number;
    z: string | number;
    group: string | number;
  }>,
  width: number = 600,
  height: number = 400,
  useAxis: boolean = true,
  titleOptions?: any,
  axisLabels?: { x?: string; y?: string; z?: string },
  axisScaleOptions?: any,
  chartColors?: string[]
): HTMLDivElement {
  const container = document.createElement("div");
  container.style.width = width + "px";
  container.style.height = height + "px";

  const xCategories = Array.from(new Set(data.map((d) => d.x)));
  const yCategories = Array.from(new Set(data.map((d) => d.y)));
  const groupCategories = Array.from(new Set(data.map((d) => d.group)));

  const maxZOriginal = Math.max(...data.map((d) => Number(d.z) || 0));

  // Base heights untuk stacking (nilai asli)
  const baseHeights = new Map<string, number>();

  const series = groupCategories.map((group, idx) => {
    const groupData = data.filter((d) => d.group === group);
    const seriesData: any[] = [];

    for (let xi = 0; xi < xCategories.length; xi++) {
      for (let yi = 0; yi < yCategories.length; yi++) {
        const xVal = xCategories[xi];
        const yVal = yCategories[yi];
        const key = `${xVal}|${yVal}`;

        const found = groupData.find((d) => d.x === xVal && d.y === yVal);
        const rawZ = found ? Number(found.z) || 0 : 0;
        const baseHeight = baseHeights.get(key) || 0;

        // update base height untuk koordinat ini
        baseHeights.set(key, baseHeight + rawZ);

        seriesData.push({
          value: [xVal, yVal, rawZ, baseHeight],
          itemStyle: {
            opacity: rawZ > 0 ? 0.8 : 0,
          },
        });
      }
    }

    return {
      name: group,
      type: "bar3D",
      stack: "stack",
      shading: "lambert",
      label: { show: false },
      data: seriesData,
      emphasis: { label: { show: false } },
      itemStyle: {
        color: chartColors ? chartColors[idx % chartColors.length] : undefined,
      },
    };
  });

  const stackingTotals: number[] = [];

  xCategories.forEach((xVal) => {
    yCategories.forEach((yVal) => {
      const total = data
        .filter((d) => d.x === xVal && d.y === yVal)
        .reduce((sum, d) => sum + (Number(d.z) || 0), 0);
      stackingTotals.push(total);
    });
  });

  const maxZStacked = Math.max(...stackingTotals);

  const option = {
    title: titleOptions
      ? {
          text: titleOptions.title || "Stacked 3D Bar Chart",
          subtext: titleOptions.subtitle || "Sample Data",
          left: "center",
          textStyle: {
            fontSize: titleOptions.titleFontSize || 16,
            color: titleOptions.titleColor || "#333",
          },
          subtextStyle: {
            fontSize: titleOptions.subtitleFontSize || 12,
            color: titleOptions.subtitleColor || "#666",
          },
        }
      : undefined,
    tooltip: {
      show: true,
      formatter: (params: any) => {
        const [xVal, yVal, zValue] = params.value;
        return `Group: ${params.seriesName}<br/>
                X: ${xVal}<br/>
                Y: ${yVal}<br/>
                Z: ${zValue}`;
      },
    },
    legend: {
      top: "top",
      right: "right",
      orient: "vertical",
      data: groupCategories,
    },
    xAxis3D: {
      type: "value",
      name: axisLabels?.x || "X",
      nameGap: 20,
      show: useAxis,
      min: Math.min(...xCategories.map((v) => Number(v))),
      max: Math.max(...xCategories.map((v) => Number(v))),
    },
    yAxis3D: {
      type: "value",
      name: axisLabels?.y || "Y",
      nameGap: 20,
      show: useAxis,
      min: Math.min(...yCategories.map((v) => Number(v))),
      max: Math.max(...yCategories.map((v) => Number(v))),
    },
    zAxis3D: {
      type: "value",
      name: axisLabels?.z || "Z",
      nameGap: 20,
      show: useAxis,
      min: 0,
      max: maxZStacked,
    },
    grid3D: {
      viewControl: {},
      light: {
        main: { shadow: true, quality: "ultra", intensity: 1.5 },
      },
    },
    series,
  };

  try {
    const chart = echarts.init(container);
    chart.setOption(option);

    const resizeObserver = new ResizeObserver(() => {
      chart.resize();
    });
    resizeObserver.observe(container);

    (container as any).cleanup = () => {
      resizeObserver.disconnect();
      chart.dispose();
    };

    return container;
  } catch (error: any) {
    console.error("❌ Error creating ECharts Stacked 3D Bar Chart:", error);

    const fallback = document.createElement("div");
    fallback.style.width = `${width}px`;
    fallback.style.height = `${height}px`;
    fallback.style.display = "flex";
    fallback.style.alignItems = "center";
    fallback.style.justifyContent = "center";
    fallback.style.backgroundColor = "#f0f0f0";
    fallback.style.border = "1px solid #ccc";
    fallback.innerHTML = `
      <div style="text-align: center; color: #666;">
        <div>Error creating 3D chart</div>
        <div style="font-size: 12px; margin-top: 5px;">${error.message}</div>
      </div>
    `;

    return fallback;
  }
}

export function createEChartsGrouped3DScatterPlot(
  data: Array<{
    x: number;
    y: number;
    z: number;
    group: string;
  }>,
  width: number = 600,
  height: number = 400,
  useAxis: boolean = true,
  titleOptions?: {
    title?: string;
    subtitle?: string;
    titleColor?: string;
    subtitleColor?: string;
    titleFontSize?: number;
    subtitleFontSize?: number;
  },
  axisLabels?: { x?: string; y?: string; z?: string },
  axisScaleOptions?: any,
  chartColors?: string[]
): HTMLDivElement {
  // Create container
  const container = document.createElement("div");
  container.style.width = `${width}px`;
  container.style.height = `${height}px`;

  // Get unique groups
  const groups = Array.from(new Set(data.map((d) => d.group)));

  // Default colors for groups
  const defaultColors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#96CEB4",
    "#FFEAA7",
    "#DDA0DD",
    "#98D8C8",
    "#F7DC6F",
    "#BB8FCE",
    "#85C1E9",
  ];

  const colors =
    chartColors && chartColors.length > 0 ? chartColors : defaultColors;

  // Prepare series data for each group
  const series = groups.map((group, index) => {
    const groupData = data
      .filter((d) => d.group === group)
      .map((d) => [d.x, d.y, d.z]);

    return {
      name: group,
      type: "scatter3D",
      data: groupData,
      symbolSize: 8,
      itemStyle: {
        color: colors[index % colors.length],
        opacity: 0.8,
      },
      emphasis: {
        itemStyle: {
          opacity: 1,
        },
      },
    };
  });

  // Calculate axis ranges if not provided
  const xValues = data.map((d) => d.x);
  const yValues = data.map((d) => d.y);
  const zValues = data.map((d) => d.z);

  const xRange = {
    min: axisScaleOptions?.x?.min
      ? parseFloat(axisScaleOptions.x.min)
      : Math.min(...xValues),
    max: axisScaleOptions?.x?.max
      ? parseFloat(axisScaleOptions.x.max)
      : Math.max(...xValues),
  };
  const yRange = {
    min: axisScaleOptions?.y?.min
      ? parseFloat(axisScaleOptions.y.min)
      : Math.min(...yValues),
    max: axisScaleOptions?.y?.max
      ? parseFloat(axisScaleOptions.y.max)
      : Math.max(...yValues),
  };
  const zRange = {
    min: axisScaleOptions?.z?.min
      ? parseFloat(axisScaleOptions.z.min)
      : Math.min(...zValues),
    max: axisScaleOptions?.z?.max
      ? parseFloat(axisScaleOptions.z.max)
      : Math.max(...zValues),
  };

  // Create chart options
  const option = {
    title: titleOptions
      ? {
          text: titleOptions.title || "Grouped 3D Scatter Plot",
          subtext: titleOptions.subtitle || "ECharts 3D Scatter Plot",
          left: "center",
          textStyle: {
            fontSize: titleOptions.titleFontSize || 16,
            color: titleOptions.titleColor || "#333",
          },
          subtextStyle: {
            fontSize: titleOptions.subtitleFontSize || 12,
            color: titleOptions.subtitleColor || "#666",
          },
        }
      : undefined,
    tooltip: {
      show: true,
      formatter: (params: any) => {
        return `Group: ${params.seriesName}<br/>
                X: ${params.data[0]}<br/>
                Y: ${params.data[1]}<br/>
                Z: ${params.data[2]}`;
      },
    },
    legend: {
      top: "top",
      right: "right",
      orient: "vertical",
      data: groups,
    },

    grid3D: {
      boxWidth: 100,
      boxHeight: 100,
      boxDepth: 100,
      viewControl: {
        projection: "perspective",
        autoRotate: false,
        distance: 200,
        alpha: 20,
        beta: 40,
      },
      light: {
        main: {
          intensity: 1.2,
          shadow: true,
        },
        ambient: {
          intensity: 0.3,
        },
      },
    },

    xAxis3D: useAxis
      ? {
          name: axisLabels?.x || "X Axis",
          type: "value",
          min: xRange.min,
          max: xRange.max,
          nameTextStyle: {
            fontSize: 12,
            color: "#333",
          },
        }
      : undefined,

    yAxis3D: useAxis
      ? {
          name: axisLabels?.y || "Y Axis",
          type: "value",
          min: yRange.min,
          max: yRange.max,
          nameTextStyle: {
            fontSize: 12,
            color: "#333",
          },
        }
      : undefined,

    zAxis3D: useAxis
      ? {
          name: axisLabels?.z || "Z Axis",
          type: "value",
          min: zRange.min,
          max: zRange.max,
          nameTextStyle: {
            fontSize: 12,
            color: "#333",
          },
        }
      : undefined,

    series: series,
  };

  try {
    // Initialize chart
    const chart = echarts.init(container);
    chart.setOption(option);

    // Handle resize
    const resizeObserver = new ResizeObserver((entries) => {
      chart.resize();
    });
    resizeObserver.observe(container);

    // Store cleanup function
    (container as any).cleanup = () => {
      resizeObserver.disconnect();
      chart.dispose();
    };

    return container;
  } catch (error: any) {
    console.error("❌ Error creating ECharts Grouped 3D Scatter Plot:", error);

    // Create fallback element
    const fallback = document.createElement("div");
    fallback.style.width = `${width}px`;
    fallback.style.height = `${height}px`;
    fallback.style.display = "flex";
    fallback.style.alignItems = "center";
    fallback.style.justifyContent = "center";
    fallback.style.backgroundColor = "#f0f0f0";
    fallback.style.border = "1px solid #ccc";
    fallback.innerHTML = `
      <div style="text-align: center; color: #666;">
        <div>Error creating 3D chart</div>
        <div style="font-size: 12px; margin-top: 5px;">${error.message}</div>
      </div>
    `;

    return fallback;
  }
}

export function createEChartsClustered3DBarChart(
  data: Array<{
    x: string | number;
    y: string | number;
    z: number;
    group: string;
  }>,
  width: number = 600,
  height: number = 400,
  useAxis: boolean = true,
  titleOptions?: {
    title?: string;
    subtitle?: string;
    titleColor?: string;
    subtitleColor?: string;
    titleFontSize?: number;
    subtitleFontSize?: number;
  },
  axisLabels?: { x?: string; y?: string; z?: string },
  chartColors?: string[]
): HTMLDivElement {
  const container = document.createElement("div");
  container.style.width = `${width}px`;
  container.style.height = `${height}px`;

  // Deteksi apakah X/Y numerik atau kategori
  const isXNumeric = data.every((d) => typeof d.x === "number");
  const isYNumeric = data.every((d) => typeof d.y === "number");

  const xCategories = isXNumeric
    ? []
    : Array.from(new Set(data.map((d) => String(d.x))));
  const yCategories = isYNumeric
    ? []
    : Array.from(new Set(data.map((d) => String(d.y))));
  const groups = Array.from(new Set(data.map((d) => d.group)));

  // Default colors
  const defaultColors = [
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#96CEB4",
    "#FFEAA7",
    "#DDA0DD",
    "#98D8C8",
    "#F7DC6F",
    "#BB8FCE",
    "#85C1E9",
  ];
  const colors = chartColors?.length ? chartColors : defaultColors;

  const offset = 0.25; // jarak antar-group kecil

  // Series per group
  const totalGroups = groups.length;
  const half = (totalGroups - 1) / 2;
  const offsetStep = 0.25; // jarak antar bar dalam satu group

  const series = groups.map((group, idx) => {
    const groupData = data
      .filter((d) => d.group === group)
      .map((d) => {
        // offset simetris: tengah di 0
        const centeredOffset = (idx - half) * offsetStep;

        const plotX = isXNumeric
          ? (d.x as number) + centeredOffset
          : xCategories.indexOf(String(d.x)) + centeredOffset;

        const plotY = isYNumeric
          ? (d.y as number) + centeredOffset
          : yCategories.indexOf(String(d.y)) + centeredOffset;

        return {
          value: [plotX, plotY, d.z],
          originalX: d.x,
          originalY: d.y,
          originalZ: d.z,
        };
      });

    return {
      name: group,
      type: "bar3D",
      data: groupData,
      shading: "lambert",
      barSize: isXNumeric || isYNumeric ? 6 : 8,
      itemStyle: { color: colors[idx % colors.length], opacity: 0.9 },
    };
  });

  const option = {
    title: titleOptions
      ? {
          text: titleOptions.title || "Clustered 3D Bar Chart",
          subtext: titleOptions.subtitle || "",
          left: "center",
          textStyle: {
            fontSize: titleOptions.titleFontSize || 16,
            color: titleOptions.titleColor || "#333",
          },
          subtextStyle: {
            fontSize: titleOptions.subtitleFontSize || 12,
            color: titleOptions.subtitleColor || "#666",
          },
        }
      : undefined,
    tooltip: {
      show: true,
      formatter: (params: any) => {
        const data = params.data;
        return `Group: ${params.seriesName}<br/>
                X: ${data.originalX}<br/>
                Y: ${data.originalY}<br/>
                Z: ${data.originalZ}`;
      },
    },
    legend: {
      top: "top",
      right: "right",
      orient: "vertical",
      data: groups,
    },
    grid3D: {
      boxWidth: 100,
      boxHeight: 100,
      boxDepth: 100,
      viewControl: {
        projection: "perspective",
        distance: 200,
        alpha: 20,
        beta: 40,
      },
      light: {
        main: { intensity: 1.2, shadow: true },
        ambient: { intensity: 0.3 },
      },
    },
    xAxis3D: {
      type: isXNumeric ? "value" : "category",
      name: axisLabels?.x || "X Axis",
      data: isXNumeric ? undefined : xCategories,
      show: useAxis,
    },
    yAxis3D: {
      type: isYNumeric ? "value" : "category",
      name: axisLabels?.y || "Y Axis",
      data: isYNumeric ? undefined : yCategories,
      show: useAxis,
    },
    zAxis3D: {
      type: "value",
      name: axisLabels?.z || "Z Axis",
      show: useAxis,
    },
    series,
  };

  const chart = echarts.init(container);
  chart.setOption(option);

  // Resize observer
  const resizeObserver = new ResizeObserver(() => chart.resize());
  resizeObserver.observe(container);
  (container as any).cleanup = () => {
    resizeObserver.disconnect();
    chart.dispose();
  };

  return container;
}

/**
 * Creates a simplified 2D representation for 3D charts when used in small preview sizes
 * This function provides better visual representation for chart selection previews
 */
export function createSimplified2DRepresentation(
  chartType: string,
  width: number,
  height: number,
  useAxis: boolean = false
): HTMLDivElement {
  const container = document.createElement("div");
  container.style.width = width + "px";
  container.style.height = height + "px";
  container.style.display = "flex";
  container.style.alignItems = "center";
  container.style.justifyContent = "center";
  container.style.backgroundColor = "white";
  container.style.borderRadius = "4px";
  container.style.overflow = "hidden";

  // Create SVG for 2D representation
  const svg = d3
    .select(container)
    .append("svg")
    .attr("width", width)
    .attr("height", height)
    .style("background", "white");

  const margin = { top: 5, right: 5, bottom: 5, left: 5 };
  const chartWidth = width - margin.left - margin.right;
  const chartHeight = height - margin.top - margin.bottom;

  // Create chart group
  const g = svg
    .append("g")
    .attr("transform", `translate(${margin.left}, ${margin.top})`);

  // Different representations based on chart type
  if (chartType.includes("Bar")) {
    if (chartType.includes("Clustered")) {
      // Create simplified clustered bar chart representation
      const categories = ["A", "B", "C"];
      const groups = ["X", "Y"];
      const data = [
        { category: "A", group: "X", value: 30 },
        { category: "A", group: "Y", value: 20 },
        { category: "B", group: "X", value: 45 },
        { category: "B", group: "Y", value: 35 },
        { category: "C", group: "X", value: 60 },
        { category: "C", group: "Y", value: 50 },
      ];

      const xScale = d3
        .scaleBand()
        .domain(categories)
        .range([0, chartWidth])
        .padding(0.2);

      const yScale = d3
        .scaleLinear()
        .domain([0, d3.max(data, (d) => d.value) || 100])
        .range([chartHeight, 0]);

      const groupScale = d3
        .scaleBand()
        .domain(groups)
        .range([0, xScale.bandwidth()])
        .padding(0.1);

      // Create clustered bars
      g.selectAll(".category")
        .data(categories)
        .enter()
        .append("g")
        .attr("class", "category")
        .attr("transform", (d) => `translate(${xScale(d)}, 0)`)
        .selectAll("rect")
        .data((d) =>
          groups.map((group) => ({
            category: d,
            group,
            value:
              data.find((item) => item.category === d && item.group === group)
                ?.value || 0,
          }))
        )
        .enter()
        .append("rect")
        .attr("x", (d) => groupScale(d.group) || 0)
        .attr("y", (d) => yScale(d.value))
        .attr("width", groupScale.bandwidth())
        .attr("height", (d) => chartHeight - yScale(d.value))
        .attr("fill", (d, i) => d3.schemeCategory10[i % 10])
        .attr("opacity", 0.8);
    } else if (chartType.includes("Stacked")) {
      // Create simplified stacked bar chart representation
      const categories = ["A", "B", "C"];
      const groups = ["X", "Y", "Z"];
      const data = [
        { category: "A", group: "X", value: 20 },
        { category: "A", group: "Y", value: 15 },
        { category: "A", group: "Z", value: 10 },
        { category: "B", group: "X", value: 25 },
        { category: "B", group: "Y", value: 20 },
        { category: "B", group: "Z", value: 15 },
        { category: "C", group: "X", value: 30 },
        { category: "C", group: "Y", value: 25 },
        { category: "C", group: "Z", value: 20 },
      ];

      const xScale = d3
        .scaleBand()
        .domain(categories)
        .range([0, chartWidth])
        .padding(0.2);

      const yScale = d3
        .scaleLinear()
        .domain([
          0,
          d3.max(
            categories.map((cat) =>
              data
                .filter((d) => d.category === cat)
                .reduce((sum, d) => sum + d.value, 0)
            )
          ) || 100,
        ])
        .range([chartHeight, 0]);

      // Create stacked bars
      categories.forEach((category, catIndex) => {
        let yOffset = 0;
        groups.forEach((group, groupIndex) => {
          const value =
            data.find((d) => d.category === category && d.group === group)
              ?.value || 0;
          if (value > 0) {
            g.append("rect")
              .attr("x", xScale(category) || 0)
              .attr("y", yScale(yOffset + value))
              .attr("width", xScale.bandwidth())
              .attr("height", chartHeight - yScale(value))
              .attr("fill", d3.schemeCategory10[groupIndex % 10])
              .attr("opacity", 0.8);
            yOffset += value;
          }
        });
      });
    } else {
      // Create simplified regular bar chart representation
      const data = [30, 60, 45, 80, 35];
      const barWidth = (chartWidth / data.length) * 0.8;
      const barSpacing = (chartWidth / data.length) * 0.2;

      const yScale = d3
        .scaleLinear()
        .domain([0, d3.max(data) || 100])
        .range([chartHeight, 0]);

      g.selectAll("rect")
        .data(data)
        .enter()
        .append("rect")
        .attr("x", (d, i) => i * (barWidth + barSpacing))
        .attr("y", (d) => yScale(d))
        .attr("width", barWidth)
        .attr("height", (d) => chartHeight - yScale(d))
        .attr("fill", (d, i) => d3.schemeCategory10[i % 10])
        .attr("opacity", 0.8);
    }

    // Add 3D effect with gradient for all bar types
    g.selectAll("rect").each(function () {
      const rect = d3.select(this);
      const fill = rect.attr("fill");

      // Create gradient for 3D effect
      const gradient = svg
        .append("defs")
        .append("linearGradient")
        .attr("id", `grad-${Math.random().toString(36).substr(2, 9)}`);

      gradient
        .append("stop")
        .attr("offset", "0%")
        .attr("stop-color", d3.color(fill)?.brighter(0.3)?.toString() || fill);

      gradient
        .append("stop")
        .attr("offset", "100%")
        .attr("stop-color", d3.color(fill)?.darker(0.3)?.toString() || fill);

      rect.attr("fill", `url(#${gradient.attr("id")})`);
    });
  } else if (chartType.includes("Scatter")) {
    if (chartType.includes("Grouped")) {
      // Create simplified grouped scatter plot representation
      const groups = ["A", "B", "C"];
      const data = [
        { x: 20, y: 30, group: "A" },
        { x: 40, y: 60, group: "A" },
        { x: 60, y: 40, group: "B" },
        { x: 80, y: 70, group: "B" },
        { x: 30, y: 50, group: "C" },
        { x: 70, y: 20, group: "C" },
        { x: 25, y: 45, group: "A" },
        { x: 55, y: 35, group: "B" },
        { x: 65, y: 55, group: "C" },
      ];

      const xScale = d3.scaleLinear().domain([0, 100]).range([0, chartWidth]);
      const yScale = d3.scaleLinear().domain([0, 100]).range([chartHeight, 0]);

      // Create scatter points with different colors for each group
      g.selectAll("circle")
        .data(data)
        .enter()
        .append("circle")
        .attr("cx", (d) => xScale(d.x))
        .attr("cy", (d) => yScale(d.y))
        .attr("r", 3)
        .attr("fill", (d) => {
          const groupIndex = groups.indexOf(d.group);
          return d3.schemeCategory10[groupIndex % 10];
        })
        .attr("opacity", 0.7);

      // Add legend-like indicators
      groups.forEach((group, index) => {
        const legendX = chartWidth - 20;
        const legendY = 10 + index * 8;

        g.append("circle")
          .attr("cx", legendX)
          .attr("cy", legendY)
          .attr("r", 2)
          .attr("fill", d3.schemeCategory10[index % 10])
          .attr("opacity", 0.8);
      });
    } else {
      // Create simplified regular scatter plot representation
      const data = [
        { x: 20, y: 30 },
        { x: 40, y: 60 },
        { x: 60, y: 40 },
        { x: 80, y: 70 },
        { x: 30, y: 50 },
        { x: 70, y: 20 },
        { x: 25, y: 45 },
        { x: 55, y: 35 },
        { x: 65, y: 55 },
      ];

      const xScale = d3.scaleLinear().domain([0, 100]).range([0, chartWidth]);
      const yScale = d3.scaleLinear().domain([0, 100]).range([chartHeight, 0]);

      g.selectAll("circle")
        .data(data)
        .enter()
        .append("circle")
        .attr("cx", (d) => xScale(d.x))
        .attr("cy", (d) => yScale(d.y))
        .attr("r", 3)
        .attr("fill", (d, i) => d3.schemeCategory10[i % 10])
        .attr("opacity", 0.7);
    }
  } else if (chartType.includes("Line")) {
    // Create simplified line chart representation
    const data = [30, 60, 45, 80, 35, 70, 50];

    const xScale = d3
      .scaleLinear()
      .domain([0, data.length - 1])
      .range([0, chartWidth]);

    const yScale = d3
      .scaleLinear()
      .domain([0, d3.max(data) || 100])
      .range([chartHeight, 0]);

    const line = d3
      .line<number>()
      .x((d, i) => xScale(i))
      .y((d) => yScale(d))
      .curve(d3.curveMonotoneX);

    g.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", "#1f77b4")
      .attr("stroke-width", 2)
      .attr("d", line);
  } else {
    // Default representation - simple geometric shapes
    const centerX = chartWidth / 2;
    const centerY = chartHeight / 2;
    const size = Math.min(chartWidth, chartHeight) * 0.3;

    // Create a 3D-like cube representation
    const cube = g
      .append("g")
      .attr("transform", `translate(${centerX}, ${centerY})`);

    // Front face
    cube
      .append("rect")
      .attr("x", -size / 2)
      .attr("y", -size / 2)
      .attr("width", size)
      .attr("height", size)
      .attr("fill", "#1f77b4")
      .attr("opacity", 0.8);

    // Top face (for 3D effect)
    cube
      .append("polygon")
      .attr(
        "points",
        `${-size / 2},${-size / 2} ${size / 2},${-size / 2} ${
          size / 2 + size * 0.3
        },${-size / 2 - size * 0.3} ${-size / 2 + size * 0.3},${
          -size / 2 - size * 0.3
        }`
      )
      .attr("fill", "#1f77b4")
      .attr("opacity", 0.6);

    // Right face (for 3D effect)
    cube
      .append("polygon")
      .attr(
        "points",
        `${size / 2},${-size / 2} ${size / 2},${size / 2} ${
          size / 2 + size * 0.3
        },${size / 2 - size * 0.3} ${size / 2 + size * 0.3},${
          -size / 2 - size * 0.3
        }`
      )
      .attr("fill", "#1f77b4")
      .attr("opacity", 0.4);
  }

  // Add subtle grid lines for better visual context
  if (useAxis && width > 60 && height > 60) {
    const gridSize = 20;

    // Vertical grid lines
    for (let i = 0; i <= chartWidth; i += gridSize) {
      g.append("line")
        .attr("x1", i)
        .attr("y1", 0)
        .attr("x2", i)
        .attr("y2", chartHeight)
        .attr("stroke", "#f0f0f0")
        .attr("stroke-width", 0.5);
    }

    // Horizontal grid lines
    for (let i = 0; i <= chartHeight; i += gridSize) {
      g.append("line")
        .attr("x1", 0)
        .attr("y1", i)
        .attr("x2", chartWidth)
        .attr("y2", i)
        .attr("stroke", "#f0f0f0")
        .attr("stroke-width", 0.5);
    }
  }

  return container;
}
