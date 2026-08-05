import { useCallback, useEffect, useState } from "react"
import { fetchWeather } from "@/lib/open-meteo"
import type { City, TemperatureUnit, WeatherData } from "@/types/weather"

const DEFAULT_CITY: City = {
  name: "서울",
  country: "대한민국",
  latitude: 37.5665,
  longitude: 126.978,
}

const CITY_STORAGE_KEY = "weather-app:city"
const UNIT_STORAGE_KEY = "weather-app:unit"

function loadStoredCity(): City | null {
  try {
    const raw = localStorage.getItem(CITY_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as City) : null
  } catch {
    return null
  }
}

function loadStoredUnit(): TemperatureUnit {
  const raw = localStorage.getItem(UNIT_STORAGE_KEY)
  return raw === "fahrenheit" ? "fahrenheit" : "celsius"
}

export function useWeather() {
  const [city, setCityState] = useState<City>(() => loadStoredCity() ?? DEFAULT_CITY)
  const [unit, setUnitState] = useState<TemperatureUnit>(loadStoredUnit)
  const [weather, setWeather] = useState<WeatherData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [locating, setLocating] = useState(false)

  // On first mount only, try to use the browser's geolocation when no city
  // has been saved yet, otherwise keep the stored/default city as-is.
  useEffect(() => {
    if (loadStoredCity() || !navigator.geolocation) return

    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCityState({
          name: "현재 위치",
          country: "",
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        })
        setLocating(false)
      },
      () => setLocating(false),
      { timeout: 8000 }
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    fetchWeather(city)
      .then((data) => {
        if (!cancelled) setWeather(data)
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [city])

  const setCity = useCallback((next: City) => {
    setCityState(next)
    localStorage.setItem(CITY_STORAGE_KEY, JSON.stringify(next))
  }, [])

  const setUnit = useCallback((next: TemperatureUnit) => {
    setUnitState(next)
    localStorage.setItem(UNIT_STORAGE_KEY, next)
  }, [])

  return { city, setCity, unit, setUnit, weather, loading, error, locating }
}
