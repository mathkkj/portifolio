import { useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";
import type { ProjectStats } from "@portifolio/shared";

interface Props {
  stats: ProjectStats | null;
  active: boolean;
}

export default function ProjectChart({ stats, active }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || !stats?.chart || !canvasRef.current) return;
    const chart = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels: stats.chart.labels,
        datasets: [
          {
            label: "Commits",
            data: stats.chart.values,
            backgroundColor: "#a6e8ba",
            hoverBackgroundColor: "#b9a5ff",
            borderRadius: 5,
            borderSkipped: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: "#a6b5aa" }, border: { display: false } },
          y: {
            beginAtZero: true,
            ticks: { precision: 0, color: "#a6b5aa" },
            grid: { color: "rgba(166, 181, 170, 0.12)" },
            border: { display: false },
          },
        },
      },
    });
    return () => chart.destroy();
  }, [stats, active]);

  return <canvas ref={canvasRef} role="img" aria-label="Gráfico de atividade dos commits" />;
}
