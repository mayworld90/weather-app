import type {
  AirQuality,
  City,
  GeocodingResult,
  WeatherData,
} from "@/types/weather"

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search"
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast"
const AIR_QUALITY_URL = "https://air-quality-api.open-meteo.com/v1/air-quality"

export async function searchCities(query: string): Promise<City[]> {
  if (!query.trim()) return []

  const url = new URL(GEOCODING_URL)
  url.searchParams.set("name", query)
  url.searchParams.set("count", "8")
  url.searchParams.set("language", "ko")
  url.searchParams.set("format", "json")

  const res = await fetch(url)
  if (!res.ok) throw new Error("도시 검색에 실패했습니다.")
  const data = await res.json()
  const results: GeocodingResult[] = data.results ?? []

  return results.map((r) => ({
    name: r.name,
    country: r.country,
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
  }))
}

export async function fetchWeather(city: City): Promise<WeatherData> {
  const forecastUrl = new URL(FORECAST_URL)
  forecastUrl.searchParams.set("latitude", String(city.latitude))
  forecastUrl.searchParams.set("longitude", String(city.longitude))
  forecastUrl.searchParams.set(
    "current",
    "temperature_2m,apparent_temperature,relative_humidity_2m,precipitation_probability,weather_code,wind_speed_10m,is_day"
  )
  forecastUrl.searchParams.set(
    "hourly",
    "temperature_2m,precipitation_probability,weather_code"
  )
  forecastUrl.searchParams.set(
    "daily",
    "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset"
  )
  forecastUrl.searchParams.set("timezone", "auto")
  forecastUrl.searchParams.set("forecast_days", "7")

  const airQualityUrl = new URL(AIR_QUALITY_URL)
  airQualityUrl.searchParams.set("latitude", String(city.latitude))
  airQualityUrl.searchParams.set("longitude", String(city.longitude))
  airQualityUrl.searchParams.set("current", "pm10,pm2_5,european_aqi")
  airQualityUrl.searchParams.set("timezone", "auto")

  const [forecastRes, airQualityRes] = await Promise.all([
    fetch(forecastUrl),
    fetch(airQualityUrl).catch(() => null),
  ])

  if (!forecastRes.ok) throw new Error("날씨 정보를 가져오지 못했습니다.")
  const forecast = await forecastRes.json()

  let airQuality: AirQuality | null = null
  if (airQualityRes?.ok) {
    const aq = await airQualityRes.json()
    if (aq.current) {
      airQuality = {
        pm2_5: aq.current.pm2_5,
        pm10: aq.current.pm10,
        europeanAqi: aq.current.european_aqi,
      }
    }
  }

  const nowIndex = findCurrentHourIndex(forecast.hourly.time, forecast.current.time)

  return {
    current: {
      temperature: forecast.current.temperature_2m,
      apparentTemperature: forecast.current.apparent_temperature,
      humidity: forecast.current.relative_humidity_2m,
      precipitationProbability: forecast.current.precipitation_probability,
      weatherCode: forecast.current.weather_code,
      windSpeed: forecast.current.wind_speed_10m,
      isDay: forecast.current.is_day === 1,
    },
    hourly: forecast.hourly.time
      .slice(nowIndex, nowIndex + 24)
      .map((time: string, i: number) => ({
        time,
        temperature: forecast.hourly.temperature_2m[nowIndex + i],
        precipitationProbability:
          forecast.hourly.precipitation_probability[nowIndex + i],
        weatherCode: forecast.hourly.weather_code[nowIndex + i],
      })),
    daily: forecast.daily.time.map((date: string, i: number) => ({
      date,
      weatherCode: forecast.daily.weather_code[i],
      temperatureMax: forecast.daily.temperature_2m_max[i],
      temperatureMin: forecast.daily.temperature_2m_min[i],
      precipitationProbability: forecast.daily.precipitation_probability_max[i],
      sunrise: forecast.daily.sunrise[i],
      sunset: forecast.daily.sunset[i],
    })),
    airQuality,
  }
}

function findCurrentHourIndex(hourlyTimes: string[], currentTime: string): number {
  const currentHour = currentTime.slice(0, 13)
  const index = hourlyTimes.findIndex((t) => t.slice(0, 13) >= currentHour)
  return index === -1 ? 0 : index
}
