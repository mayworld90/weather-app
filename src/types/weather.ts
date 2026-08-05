export type TemperatureUnit = "celsius" | "fahrenheit"

export interface GeocodingResult {
  id: number
  name: string
  latitude: number
  longitude: number
  country: string
  admin1?: string
}

export interface CurrentWeather {
  temperature: number
  apparentTemperature: number
  humidity: number
  precipitationProbability: number
  weatherCode: number
  windSpeed: number
  isDay: boolean
}

export interface HourlyForecastPoint {
  time: string
  temperature: number
  precipitationProbability: number
  weatherCode: number
}

export interface DailyForecastPoint {
  date: string
  weatherCode: number
  temperatureMax: number
  temperatureMin: number
  precipitationProbability: number
  sunrise: string
  sunset: string
}

export interface AirQuality {
  pm2_5: number
  pm10: number
  europeanAqi: number
}

export interface WeatherData {
  current: CurrentWeather
  hourly: HourlyForecastPoint[]
  daily: DailyForecastPoint[]
  airQuality: AirQuality | null
}

export interface City {
  name: string
  country: string
  admin1?: string
  latitude: number
  longitude: number
}
