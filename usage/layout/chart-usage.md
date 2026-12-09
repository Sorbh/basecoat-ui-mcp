<!-- Source: https://basecoatui.com/components/chart.md (Basecoat 1.4.5, MIT License) -->

# Chart

Use Chart.js with Basecoat defaults for themed colors, tooltips, and legends.

> **Required dependency: Chart.js**
> Load [Chart.js](https://www.chartjs.org/) on pages that render charts. Basecoat’s Chart API is in beta and may change.

```html
<canvas id="chart-example-overview" aria-label="Visitors by device" role="img"></canvas>
<script type="module">
  basecoat.chart("#chart-example-overview", {
    "type": "line",
    "labelKey": "date",
    "legend": true,
    "data": [
      {
        "date": "Apr 1",
        "desktop": 222,
        "mobile": 150
      },
      {
        "date": "Apr 5",
        "desktop": 373,
        "mobile": 290
      },
      {
        "date": "Apr 9",
        "desktop": 59,
        "mobile": 110
      },
      {
        "date": "Apr 13",
        "desktop": 342,
        "mobile": 380
      },
      {
        "date": "Apr 17",
        "desktop": 446,
        "mobile": 360
      },
      {
        "date": "Apr 21",
        "desktop": 137,
        "mobile": 200
      },
      {
        "date": "Apr 25",
        "desktop": 215,
        "mobile": 250
      },
      {
        "date": "Apr 29",
        "desktop": 315,
        "mobile": 240
      },
      {
        "date": "May 3",
        "desktop": 247,
        "mobile": 190
      },
      {
        "date": "May 7",
        "desktop": 388,
        "mobile": 300
      },
      {
        "date": "May 11",
        "desktop": 335,
        "mobile": 270
      },
      {
        "date": "May 15",
        "desktop": 473,
        "mobile": 380
      },
      {
        "date": "May 19",
        "desktop": 235,
        "mobile": 180
      },
      {
        "date": "May 23",
        "desktop": 252,
        "mobile": 290
      },
      {
        "date": "May 27",
        "desktop": 420,
        "mobile": 460
      },
      {
        "date": "May 31",
        "desktop": 178,
        "mobile": 230
      },
      {
        "date": "Jun 4",
        "desktop": 439,
        "mobile": 380
      },
      {
        "date": "Jun 8",
        "desktop": 385,
        "mobile": 320
      },
      {
        "date": "Jun 12",
        "desktop": 492,
        "mobile": 420
      },
      {
        "date": "Jun 16",
        "desktop": 371,
        "mobile": 310
      },
      {
        "date": "Jun 20",
        "desktop": 408,
        "mobile": 450
      },
      {
        "date": "Jun 24",
        "desktop": 132,
        "mobile": 180
      },
      {
        "date": "Jun 28",
        "desktop": 149,
        "mobile": 200
      }
    ],
    "series": {
      "desktop": {
        "label": "Desktop",
        "color": "var(--chart-2)",
        "surface": "gradient",
        "dataset": {
          "borderWidth": 1.5,
          "fill": true,
          "tension": 0.35,
          "pointRadius": 0
        }
      },
      "mobile": {
        "label": "Mobile",
        "color": "var(--chart-1)",
        "surface": "gradient",
        "dataset": {
          "borderWidth": 1.5,
          "fill": true,
          "tension": 0.35,
          "pointRadius": 0
        }
      }
    },
    "options": {
      "interaction": {
        "mode": "index",
        "intersect": false
      },
      "scales": {
        "x": {
          "grid": {
            "display": false
          },
          "ticks": {
            "maxTicksLimit": 6
          }
        },
        "y": {
          "beginAtZero": true,
          "stacked": true,
          "ticks": {
            "display": false
          }
        }
      }
    }
  });
</script>
```

## Usage

  1. **Load the styles**

   Serve the compiled Basecoat stylesheet from your assets directory, or use the [CDN installation](https://basecoatui.com/installation#cdn).

```html
<link rel="stylesheet" href="/assets/basecoat.cdn.min.css" />
```

   For a custom Tailwind build, import `basecoat-css/base/base.css`, `basecoat-css/components/chart.css`, and your style pack.
  2. **Load Chart.js and the Basecoat Chart script**

   Add the browser build of Chart.js, then load Basecoat’s runtime and Chart script in order. The Chart script is distributed separately from `all.js`. You can also serve Chart.js locally.

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.6.1/dist/chart.umd.min.js" defer></script>
<script src="/assets/js/basecoat.min.js" defer></script>
<script src="/assets/js/chart.min.js" defer></script>
```
  3. **Add the chart canvas**

```html
<canvas id="visitors-chart" role="img" aria-label="Monthly visitors"></canvas>
```
  4. **Draw the chart**

   Give the canvas an accessible name and provide a text summary or data table for readers who cannot use the plot.

   Pass the canvas selector, data, and series to Basecoat after the scripts have loaded.

```html
<script type="module">
  window.basecoat.chart("#visitors-chart", {
    type: "bar",
    labelKey: "month",
    data: [
      { month: "Jan", desktop: 186, mobile: 80 },
      { month: "Feb", desktop: 305, mobile: 200 },
      { month: "Mar", desktop: 237, mobile: 120 },
      { month: "Apr", desktop: 73, mobile: 190 },
      { month: "May", desktop: 209, mobile: 130 },
      { month: "Jun", desktop: 214, mobile: 140 },
    ],
    series: {
      desktop: { label: "Desktop", color: "var(--chart-1)" },
      mobile: { label: "Mobile", color: "var(--chart-2)" },
    },
  })
</script>
```

`basecoat.chart()` targets the `<canvas>` directly and creates Basecoat's internal `.chart` container for Chart.js sizing. You do not need to add a wrapper or class in your HTML.

Charts default to `aspect-video`. Use a height, `min-h-*`, or `aspect-*` utility on a parent element when you need a different measuring box.

### Legend

Set `legend: true` to generate a Basecoat-styled legend after the canvas.

The generated legend is display-only by default, matching shadcn/ui. Use a Chart.js plugin or custom legend markup if you need click-to-toggle behavior.

```js
window.basecoat.chart("#visitors-chart", {
  type: "bar",
  labelKey: "month",
  data,
  series,
  legend: true,
})
```

### Series

`series` maps object keys from each data row to labels, colors, and optional Chart.js dataset settings.

```js
window.basecoat.chart("#revenue-chart", {
  type: "line",
  labelKey: "month",
  data,
  series: {
    recurring: {
      label: "Recurring",
      color: "var(--chart-1)",
      surface: "gradient",
      dataset: {
        fill: true,
        tension: 0.35,
      },
    },
    new: {
      label: "New",
      color: "var(--chart-2)",
      dataset: {
        borderDash: [4, 4],
      },
    },
  },
})
```

### Escape Hatches

Pass raw Chart.js options and plugins through `options` and `plugins`.

```js
const chart = window.basecoat.chart("#visitors-chart", {
  type: "bar",
  labelKey: "month",
  data,
  series,
  options: {
    indexAxis: "x",
    scales: {
      y: {
        beginAtZero: true,
      },
    },
    plugins: {
      tooltip: {
        mode: "index",
      },
    },
  },
  plugins: [myChartJsPlugin],
})
```

Pass complete Chart.js data through `chartData` when the simplified `data` plus `series` mapper is not enough.

```js
window.basecoat.chart("#custom-chart", {
  type: "scatter",
  chartData: {
    datasets: [
      {
        label: "Samples",
        data: [{ x: 1, y: 2 }, { x: 2, y: 5 }],
      },
    ],
  },
  options: {
    scales: {
      x: { type: "linear" },
    },
  },
})
```

`basecoat.chart()` returns the Chart.js instance for single targets and an array of instances for multi-target selectors.

### JavaScript API

| Option | Default | Description |
| --- | --- | --- |
| `type` | `"bar"` | Chart.js chart type. |
| `labelKey` | `"label"` | Row key used for labels. |
| `data` | `[]` | Array of row objects, or raw Chart.js data with `datasets`. |
| `series` | `{}` | Series config mapped from row keys. |
| `legend` | `false` | Generates a Basecoat legend after the canvas. |
| `tooltip` | `true` | Uses the Basecoat external tooltip. |
| `options` | `{}` | Raw Chart.js options. |
| `plugins` | `[]` | Raw Chart.js plugins. |
| `chartData` | `undefined` | Complete Chart.js data object. Overrides the data mapper. |

#### Series options

| Option | Description |
| --- | --- |
| `label` | Display label for legends and tooltips. |
| `color` | Base color for the series stroke, fill, legend marker, and tooltip marker. |
| `surface` | Derives a fill from `color`. Use `true` for a translucent fill, `"gradient"` for an upstream-style vertical fade, or `{ from, to }` for custom opacity stops. |
| `dataset` | Raw Chart.js dataset options. |

## Examples

### Bar chart - multiple

```html
<canvas id="chart-example-visitors" aria-label="Monthly visitors by device" role="img"></canvas>
<script type="module">
  basecoat.chart("#chart-example-visitors", {
    "type": "bar",
    "labelKey": "month",
    "legend": true,
    "data": [
      {
        "month": "Jan",
        "desktop": 186,
        "mobile": 80
      },
      {
        "month": "Feb",
        "desktop": 305,
        "mobile": 200
      },
      {
        "month": "Mar",
        "desktop": 237,
        "mobile": 120
      },
      {
        "month": "Apr",
        "desktop": 73,
        "mobile": 190
      },
      {
        "month": "May",
        "desktop": 209,
        "mobile": 130
      },
      {
        "month": "Jun",
        "desktop": 214,
        "mobile": 140
      }
    ],
    "series": {
      "desktop": {
        "label": "Desktop",
        "color": "var(--chart-1)"
      },
      "mobile": {
        "label": "Mobile",
        "color": "var(--chart-2)"
      }
    },
    "options": {
      "scales": {
        "y": {
          "beginAtZero": true
        },
        "x": {
          "grid": {
            "display": false
          }
        }
      }
    }
  });
</script>
```

### Line chart - linear

```html
<canvas id="chart-example-line" aria-label="Revenue line chart" role="img"></canvas>
<script type="module">
  basecoat.chart("#chart-example-line", {
    "type": "line",
    "labelKey": "month",
    "data": [
      {
        "month": "Jan",
        "revenue": 42
      },
      {
        "month": "Feb",
        "revenue": 68
      },
      {
        "month": "Mar",
        "revenue": 61
      },
      {
        "month": "Apr",
        "revenue": 90
      },
      {
        "month": "May",
        "revenue": 112
      },
      {
        "month": "Jun",
        "revenue": 128
      }
    ],
    "series": {
      "revenue": {
        "label": "Revenue",
        "color": "var(--chart-1)",
        "dataset": {
          "borderWidth": 1.5,
          "tension": 0,
          "pointRadius": 0,
          "pointHoverRadius": 4
        }
      }
    },
    "options": {
      "scales": {
        "y": {
          "beginAtZero": true
        },
        "x": {
          "grid": {
            "display": false
          }
        }
      }
    }
  });
</script>
```

### Line chart - step

```html
<canvas id="chart-example-step" aria-label="Support queue step chart" role="img"></canvas>
<script type="module">
  basecoat.chart("#chart-example-step", {
    "type": "line",
    "labelKey": "day",
    "data": [
      {
        "day": "Mon",
        "queued": 12
      },
      {
        "day": "Tue",
        "queued": 18
      },
      {
        "day": "Wed",
        "queued": 9
      },
      {
        "day": "Thu",
        "queued": 24
      },
      {
        "day": "Fri",
        "queued": 16
      },
      {
        "day": "Sat",
        "queued": 14
      }
    ],
    "series": {
      "queued": {
        "label": "Queued",
        "color": "var(--chart-1)",
        "dataset": {
          "borderWidth": 1.5,
          "stepped": true,
          "pointRadius": 0,
          "pointHoverRadius": 4
        }
      }
    },
    "options": {
      "scales": {
        "y": {
          "beginAtZero": true
        },
        "x": {
          "grid": {
            "display": false
          }
        }
      }
    }
  });
</script>
```

### Bar chart - stacked

```html
<canvas id="chart-example-stacked" aria-label="Stacked pipeline bar chart" role="img"></canvas>
<script type="module">
  basecoat.chart("#chart-example-stacked", {
    "type": "bar",
    "labelKey": "quarter",
    "legend": true,
    "data": [
      {
        "quarter": "Q1",
        "won": 32,
        "open": 44,
        "lost": 12
      },
      {
        "quarter": "Q2",
        "won": 48,
        "open": 38,
        "lost": 18
      },
      {
        "quarter": "Q3",
        "won": 52,
        "open": 46,
        "lost": 16
      },
      {
        "quarter": "Q4",
        "won": 61,
        "open": 40,
        "lost": 14
      }
    ],
    "series": {
      "won": {
        "label": "Won",
        "color": "var(--chart-1)"
      },
      "open": {
        "label": "Open",
        "color": "var(--chart-2)"
      },
      "lost": {
        "label": "Lost",
        "color": "var(--chart-3)"
      }
    },
    "options": {
      "scales": {
        "x": {
          "stacked": true,
          "grid": {
            "display": false
          }
        },
        "y": {
          "stacked": true,
          "beginAtZero": true,
          "ticks": {
            "display": false
          }
        }
      }
    }
  });
</script>
```

### Pie chart - donut

```html
<canvas id="chart-example-donut" aria-label="Traffic source donut chart" role="img"></canvas>
<script type="module">
  basecoat.chart("#chart-example-donut", {
    "type": "doughnut",
    "labelKey": "source",
    "legend": true,
    "data": [
      {
        "source": "Search",
        "visitors": 275,
        "color": "var(--chart-1)"
      },
      {
        "source": "Direct",
        "visitors": 200,
        "color": "var(--chart-2)"
      },
      {
        "source": "Social",
        "visitors": 187,
        "color": "var(--chart-3)"
      },
      {
        "source": "Referral",
        "visitors": 173,
        "color": "var(--chart-4)"
      },
      {
        "source": "Email",
        "visitors": 90,
        "color": "var(--chart-5)"
      }
    ],
    "series": {
      "visitors": {
        "label": "Visitors"
      }
    },
    "options": {
      "cutout": "62%"
    }
  });
</script>
```

### Radar chart

```html
<canvas id="chart-example-radar" aria-label="Channel performance radar chart" role="img"></canvas>
<script type="module">
  basecoat.chart("#chart-example-radar", {
    "type": "radar",
    "labelKey": "channel",
    "legend": true,
    "data": [
      {
        "channel": "Acquisition",
        "current": 82,
        "previous": 64
      },
      {
        "channel": "Activation",
        "current": 72,
        "previous": 70
      },
      {
        "channel": "Retention",
        "current": 66,
        "previous": 58
      },
      {
        "channel": "Revenue",
        "current": 88,
        "previous": 75
      },
      {
        "channel": "Referral",
        "current": 61,
        "previous": 52
      }
    ],
    "series": {
      "current": {
        "label": "Current",
        "color": "var(--chart-1)",
        "surface": {
          "from": 0.22
        },
        "dataset": {
          "borderWidth": 1.5,
          "pointRadius": 0,
          "pointHoverRadius": 4
        }
      },
      "previous": {
        "label": "Previous",
        "color": "var(--chart-2)",
        "surface": {
          "from": 0.18
        },
        "dataset": {
          "borderWidth": 1.5,
          "pointRadius": 0,
          "pointHoverRadius": 4
        }
      }
    },
    "options": {
      "scales": {
        "r": {
          "beginAtZero": true,
          "grid": {
            "color": "color-mix(in oklab, var(--border) 60%, transparent)"
          },
          "angleLines": {
            "color": "color-mix(in oklab, var(--border) 60%, transparent)"
          },
          "pointLabels": {
            "color": "var(--muted-foreground)"
          },
          "ticks": {
            "display": false
          }
        }
      }
    }
  });
</script>
```
