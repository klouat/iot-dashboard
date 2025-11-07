import { HourlyData, CurrentData, AverageData } from '@/types/sensor';

// Fetch data for a specific date from Supabase
export const fetchDataForDate = async (date: Date): Promise<HourlyData[]> => {
  try {
    const dateString = date.toISOString().split('T')[0]; // Format as YYYY-MM-DD
    const response = await fetch(`/api/sensor-data/history?date=${dateString}`);
    
    if (!response.ok) {
      console.error('Failed to fetch data:', response.statusText);
      return [];
    }
    
    const result = await response.json();
    return result.data || [];
  } catch (error) {
    console.error('Error fetching data:', error);
    return [];
  }
};

// Fetch current sensor data from Supabase
export const fetchCurrentData = async (): Promise<CurrentData | null> => {
  try {
    const response = await fetch('/api/sensor-data');
    
    if (!response.ok) {
      if (response.status === 404) {
        return null; // No data found
      }
      console.error('Failed to fetch current data:', response.statusText);
      return null;
    }
    
    const result = await response.json();
    const item = result.data;
    
    if (!item) return null;
    
    const createdDate = new Date(item.created_at);
    
    return {
      temperature: item.temperature,
      humidity: item.humidity,
      lightIntensity: item.terang ? 800 : 50, // Convert boolean to lux value for chart compatibility
      terang: item.terang,
      timestamp: createdDate.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    };
  } catch (error) {
    console.error('Error fetching current data:', error);
    return null;
  }
};

// Calculate average values from data
export const calculateAverage = (data: HourlyData[]): AverageData => {
  if (data.length === 0) {
    return {
      temperature: 0,
      humidity: 0,
      lightIntensity: 0,
      terang: false
    };
  }
  
  const sum = data.reduce(
    (acc, curr) => ({
      temperature: acc.temperature + curr.temperature,
      humidity: acc.humidity + curr.humidity,
      lightIntensity: acc.lightIntensity + curr.lightIntensity,
      terang: acc.terang + (curr.terang ? 1 : 0) // Count true values
    }),
    { temperature: 0, humidity: 0, lightIntensity: 0, terang: 0 }
  );
  
  return {
    temperature: Math.round((sum.temperature / data.length) * 10) / 10,
    humidity: Math.round(sum.humidity / data.length),
    lightIntensity: Math.round(sum.lightIntensity / data.length),
    terang: sum.terang > data.length / 2 // Return true if more than half the readings are true
  };
};