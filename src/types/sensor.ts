export interface SensorData {
  temperature: number;
  humidity: number;
  terang: boolean; // "terang" means bright/light in Indonesian
  timestamp: Date;
}

export interface HourlyData {
  time: string;
  date: string;
  temperature: number;
  humidity: number;
  lightIntensity: number; // Keep for backward compatibility with chart
  terang: boolean; // New field from ESP32
}

export interface CurrentData {
  temperature: number;
  humidity: number;
  lightIntensity: number; // Keep for backward compatibility with chart
  terang: boolean; // New field from ESP32
  timestamp: string;
}

export interface AverageData {
  temperature: number;
  humidity: number;
  lightIntensity: number; // Keep for backward compatibility with chart
  terang: boolean; // New field from ESP32
}

// ESP32 API request interface
export interface ESP32DataRequest {
  temperature: number;
  humidity: number;
  terang: boolean;
}