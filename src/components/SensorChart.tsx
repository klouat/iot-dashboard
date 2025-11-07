'use client';

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { HourlyData } from '@/types/sensor';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface SensorChartProps {
  data: HourlyData[];
}

export default function SensorChart({ data }: SensorChartProps) {
  // Handle empty data case
  if (!data || data.length === 0) {
    return (
      <div className="w-full h-[400px] md:h-[460px] flex items-center justify-center bg-white rounded-lg shadow-md p-6">
        <div className="text-center">
          <p className="text-gray-500 text-lg">No sensor data available</p>
          <p className="text-gray-400 text-sm mt-2">Data will appear here when sensors are connected</p>
        </div>
      </div>
    );
  }

  const chartData = {
    labels: data.map((item) => item.time),
    datasets: [
      {
        label: 'Temperature (°C)',
        data: data.map((item) => item.temperature),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
        yAxisID: 'y',
        tension: 0.3,
        pointRadius: 3,
      },
      {
        label: 'Humidity (%)',
        data: data.map((item) => item.humidity),
        borderColor: 'rgb(54, 162, 235)',
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
        yAxisID: 'y1',
        tension: 0.3,
        pointRadius: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    // KUNCI: biar kanvas mengisi penuh container
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: { position: 'top' as const },
      title: {
        display: true,
        text:
          data.length > 0
            ? `IoT Sensor Data - ${data[0].date}`
            : 'IoT Sensor Data',
        font: { size: 16 },
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        title: { display: true, text: 'Temperature (°C)' },
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        title: { display: true, text: 'Humidity (%)' },
        grid: { drawOnChartArea: false },
      },
      x: {
        ticks: {
          maxRotation: 0,
          autoSkip: true,
        },
      },
    },
  };

  return (
    // KUNCI: container tinggi tetap & lebar penuh
    <div className="w-full relative h-[400px] md:h-[460px]">
      <Line options={options} data={chartData} />
    </div>
  );
}
