'use client';

import { Thermometer, Droplets, Sun, Clock } from 'lucide-react';
import { CurrentData, AverageData } from '@/types/sensor';

interface DataCardsProps {
  currentData: CurrentData | null;
  averageData: AverageData;
}

export default function DataCards({ currentData, averageData }: DataCardsProps) {
  if (!currentData) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">No Data Available</h3>
          </div>
          <p className="text-gray-500">Sensor data is currently unavailable.</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {/* Temperature Card */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Temperature</h3>
            <Thermometer className="h-6 w-6 text-red-500" />
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-500">Current</p>
              <p className="text-2xl font-bold text-gray-900">{currentData.temperature}°C</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Average Today</p>
              <p className="text-xl font-semibold text-gray-700">{averageData.temperature}°C</p>
            </div>
          </div>
        </div>

        {/* Humidity Card */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Humidity</h3>
            <Droplets className="h-6 w-6 text-blue-500" />
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-500">Current</p>
              <p className="text-2xl font-bold text-gray-900">{currentData.humidity}%</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Average Today</p>
              <p className="text-xl font-semibold text-gray-700">{averageData.humidity}%</p>
            </div>
          </div>
        </div>

        {/* Light Status Card */}
        <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Light Status</h3>
            <Sun className="h-6 w-6 text-yellow-500" />
          </div>
          <div className="space-y-2">
            <div>
              <p className="text-sm text-gray-500">Current</p>
              <p className="text-2xl font-bold text-gray-900">
                {currentData.terang ? 'Bright' : 'Dark'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Average Today</p>
              <p className="text-xl font-semibold text-gray-700">
                {averageData.terang ? 'Bright' : 'Dark'}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Timestamp Card */}
      <div className="col-span-1 md:col-span-3 mt-4">
        <div className="bg-white rounded-lg shadow-md p-4 border border-gray-200">
          <div className="flex items-center justify-center">
            <Clock className="h-5 w-5 text-gray-500 mr-2" />
            <p className="text-sm text-gray-600">
              Last updated: <span className="font-medium text-gray-800">{currentData.timestamp}</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}