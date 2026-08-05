import { AirQualityCard } from "@/components/air-quality-card"
import { AppHeader } from "@/components/app-header"
import { CurrentWeatherCard } from "@/components/current-weather-card"
import { DailyForecast } from "@/components/daily-forecast"
import { HourlyForecast } from "@/components/hourly-forecast"
import { Skeleton } from "@/components/ui/skeleton"
import { useWeather } from "@/hooks/use-weather"

function App() {
  const { city, setCity, unit, setUnit, weather, loading, error } = useWeather()

  return (
    <div className="min-h-svh bg-background">
      <AppHeader city={city} onCityChange={setCity} unit={unit} onUnitChange={setUnit} />

      <main className="mx-auto flex max-w-5xl flex-col gap-3 p-3 sm:gap-4 sm:p-6">
        {error && (
          <div className="border-2 border-bauhaus-red bg-bauhaus-red/10 p-4 text-sm font-bold text-bauhaus-red">
            {error}
          </div>
        )}

        {loading && !weather && <LoadingLayout />}

        {weather && (
          <>
            <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <CurrentWeatherCard
                  city={city}
                  current={weather.current}
                  today={weather.daily[0]}
                  unit={unit}
                />
              </div>
              <AirQualityCard airQuality={weather.airQuality} />
            </div>

            <HourlyForecast hourly={weather.hourly} unit={unit} />
            <DailyForecast daily={weather.daily} unit={unit} />
          </>
        )}
      </main>
    </div>
  )
}

function LoadingLayout() {
  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-3">
        <Skeleton className="h-56 rounded-none lg:col-span-2" />
        <Skeleton className="h-56 rounded-none" />
      </div>
      <Skeleton className="h-40 rounded-none" />
      <Skeleton className="h-40 rounded-none" />
    </div>
  )
}

export default App
