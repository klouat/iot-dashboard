'use client';

import { useState, useEffect } from 'react';
import SensorChart from '@/components/SensorChart';
import DataCards from '@/components/DataCards';
import DatePicker from '@/components/DatePicker';
import StatusSummary from '@/components/StatusSummary';
import { fetchDataForDate, fetchCurrentData, calculateAverage } from '@/data/supabaseData';
import { HourlyData, CurrentData, AverageData } from '@/types/sensor';

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [todayData, setTodayData] = useState<HourlyData[]>([]);
  const [currentData, setCurrentData] = useState<CurrentData | null>(null);
  const [averageData, setAverageData] = useState<AverageData>({
    temperature: 0,
    humidity: 0,
    lightIntensity: 0,
    terang: false
  });
  const [historicalData, setHistoricalData] = useState<HourlyData[]>([]);

  const isToday = selectedDate.toDateString() === new Date().toDateString();

  useEffect(() => {
    // Function to fetch data
    const fetchData = async () => {
      try {
        // Fetch today's data
        const todayDataResult = await fetchDataForDate(new Date());
        setTodayData(todayDataResult);
        
        // Fetch current data
        const currentDataResult = await fetchCurrentData();
        setCurrentData(currentDataResult);
        
        // Calculate average for today
        const averageDataResult = calculateAverage(todayDataResult);
        setAverageData(averageDataResult);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    // Initial fetch
    fetchData();

    // Set up interval to refresh data every 30 seconds
    const interval = setInterval(fetchData, 30000);

    return () => clearInterval(interval);
  }, [isToday]);

  useEffect(() => {
    // Function to fetch historical data
    const fetchHistoricalData = async () => {
      try {
        if (isToday) {
          setHistoricalData(todayData);
          setAverageData(calculateAverage(todayData));
        } else {
          const dataForDate = await fetchDataForDate(selectedDate);
          setHistoricalData(dataForDate);
          setAverageData(calculateAverage(dataForDate));
        }
      } catch (error) {
        console.error('Error fetching historical data:', error);
        setHistoricalData([]);
        setAverageData({
          temperature: 0,
          humidity: 0,
          lightIntensity: 0,
          terang: false
        });
      }
    };

    fetchHistoricalData();
  }, [selectedDate, todayData, isToday]);

  const handleDateChange = (date: Date) => {
    setSelectedDate(date);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">IoT Dashboard</h1>
          <p className="mt-2 text-gray-600">Monitor temperature, humidity, and light intensity</p>
        </header>

        <main>
          {/* Date Picker */}
          <DatePicker selectedDate={selectedDate} onDateChange={handleDateChange} />
          
          {/* Status Summary */}
          <StatusSummary 
            data={historicalData} 
            averageData={averageData} 
            selectedDate={selectedDate} 
          />

          {/* Chart Section */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <SensorChart data={historicalData} />
          </div>

          {/* Data Cards Section - Only show for today */}
          {isToday && currentData && <DataCards currentData={currentData} averageData={averageData} />}
        </main>
      </div>
    </div>
  );
}
