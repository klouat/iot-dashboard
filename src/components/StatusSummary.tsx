'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { HourlyData, AverageData } from '@/types/sensor';

interface StatusSummaryProps {
  data: HourlyData[];
  averageData: AverageData;
  selectedDate: Date;
}

export default function StatusSummary({ data, averageData, selectedDate }: StatusSummaryProps) {
  const isToday = selectedDate.toDateString() === new Date().toDateString();
  const daysAgo = Math.floor((new Date().getTime() - selectedDate.getTime()) / (1000 * 60 * 60 * 24));
  
  // Handle empty data case
  if (!data || data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">
            {isToday ? "Today's" : "Selected Day's"} Status Summary
          </h3>
          {!isToday && (
            <span className="text-sm text-gray-500">
              {daysAgo === 1 ? "Yesterday" : `${daysAgo} days ago`}
            </span>
          )}
        </div>
        <div className="text-center py-8">
          <p className="text-gray-500 text-lg">No sensor data available</p>
          <p className="text-gray-400 text-sm mt-2">Data will appear here when sensors are connected</p>
        </div>
      </div>
    );
  }
  
  // Find min and max values for each metric
  const minTemp = Math.min(...data.map(d => d.temperature));
  const maxTemp = Math.max(...data.map(d => d.temperature));
  const minHumidity = Math.min(...data.map(d => d.humidity));
  const maxHumidity = Math.max(...data.map(d => d.humidity));
  const minLight = Math.min(...data.map(d => d.lightIntensity));
  const maxLight = Math.max(...data.map(d => d.lightIntensity));
  
  // Determine status based on values
  const getTemperatureStatus = () => {
    if (averageData.temperature < 18) return { status: 'Cold', color: 'text-blue-600', icon: TrendingDown };
    if (averageData.temperature > 26) return { status: 'Hot', color: 'text-red-600', icon: TrendingUp };
    return { status: 'Normal', color: 'text-green-600', icon: Minus };
  };
  
  const getHumidityStatus = () => {
    if (averageData.humidity < 40) return { status: 'Dry', color: 'text-orange-600', icon: TrendingDown };
    if (averageData.humidity > 70) return { status: 'Humid', color: 'text-blue-600', icon: TrendingUp };
    return { status: 'Comfortable', color: 'text-green-600', icon: Minus };
  };
  
  const getLightStatus = () => {
    if (averageData.terang) return { status: 'Bright', color: 'text-yellow-600', icon: TrendingUp };
    return { status: 'Dark', color: 'text-gray-600', icon: TrendingDown };
  };
  
  const tempStatus = getTemperatureStatus();
  const humidityStatus = getHumidityStatus();
  const lightStatus = getLightStatus();
  const TempIcon = tempStatus.icon;
  const HumidityIcon = humidityStatus.icon;
  const LightIcon = lightStatus.icon;
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">
          {isToday ? "Today's" : "Selected Day's"} Status Summary
        </h3>
        {!isToday && (
          <span className="text-sm text-gray-500">
            {daysAgo === 1 ? "Yesterday" : `${daysAgo} days ago`}
          </span>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Temperature Status */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <TempIcon className={`h-5 w-5 ${tempStatus.color}`} />
            <h4 className="font-medium text-gray-700">Temperature</h4>
          </div>
          <p className={`text-sm font-medium ${tempStatus.color}`}>{tempStatus.status}</p>
          <div className="text-xs text-gray-500 space-y-1">
            <p>Average: {averageData.temperature}°C</p>
            <p>Range: {minTemp}°C - {maxTemp}°C</p>
          </div>
        </div>
        
        {/* Humidity Status */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <HumidityIcon className={`h-5 w-5 ${humidityStatus.color}`} />
            <h4 className="font-medium text-gray-700">Humidity</h4>
          </div>
          <p className={`text-sm font-medium ${humidityStatus.color}`}>{humidityStatus.status}</p>
          <div className="text-xs text-gray-500 space-y-1">
            <p>Average: {averageData.humidity}%</p>
            <p>Range: {minHumidity}% - {maxHumidity}%</p>
          </div>
        </div>
        
        {/* Light Status */}
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <LightIcon className={`h-5 w-5 ${lightStatus.color}`} />
            <h4 className="font-medium text-gray-700">Light Status</h4>
          </div>
          <p className={`text-sm font-medium ${lightStatus.color}`}>{lightStatus.status}</p>
          <div className="text-xs text-gray-500 space-y-1">
            <p>Status: {averageData.terang ? 'Bright' : 'Dark'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}