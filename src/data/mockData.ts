import { HourlyData, CurrentData, AverageData } from '@/types/sensor';

// Generate empty data for a specific date
export const generateDataForDate = (date: Date): HourlyData[] => {
  // Return empty array instead of generated data
  return [];
};

// Generate empty sensor data for today
export const generateTodayData = (): HourlyData[] => {
  // Return empty array instead of generated data
  return [];
};

// Generate empty current sensor data
export const generateCurrentData = (): CurrentData | null => {
  // Return null instead of generated data
  return null;
};

// Calculate average values from today's data
export const calculateAverage = (data: HourlyData[]): AverageData => {
  // Return zero values for empty data
  return {
    temperature: 0,
    humidity: 0,
    lightIntensity: 0,
    terang: false
  };
};