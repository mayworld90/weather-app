import type { ReactNode } from "react"
import { Droplets, Thermometer, Wind } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { WeatherIcon, weatherLabel } from "@/components/weather-icon"
import { formatTemperature, unitLabel } from "@/lib/temperature"
import type { City, CurrentWeather, DailyForecastPoint, TemperatureUnit } from "@/types/weather"

interface CurrentWeatherCardProps {
  city: City
  current: CurrentWeather
  today: DailyForecastPoint | undefined
  unit: TemperatureUnit
}

export function CurrentWeatherCard({ city, current, today, unit }: CurrentWeatherCardProps) {
  return (
    <Card className="relative overflow-hidden rounded-none border-2 border-border bg-bauhaus-blue text-primary-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-10 size-40 rounded-full bg-bauhaus-yellow/25"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-16 left-1/3 size-48 rotate-45 bg-bauhaus-red/20"
      />
      <CardContent className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold tracking-widest uppercase opacity-80">
            {[city.admin1, city.country].filter(Boolean).join(", ") || "현재 위치"}
          </p>
          <h2 className="mt-1 text-2xl font-black">{city.name}</h2>
          <div className="mt-4 flex items-end gap-3">
            <span className="text-7xl font-black tabular-nums">
              {formatTemperature(current.temperature, unit)}
            </span>
            <span className="mb-2 text-lg font-bold">{unitLabel(unit)}</span>
          </div>
          <p className="mt-1 text-lg font-bold">
            {weatherLabel(current.weatherCode, current.isDay)}
            {today && (
              <span className="ml-2 font-medium opacity-80">
                최고 {formatTemperature(today.temperatureMax, unit)} / 최저{" "}
                {formatTemperature(today.temperatureMin, unit)}
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <WeatherIcon
            code={current.weatherCode}
            isDay={current.isDay}
            className="size-24 shrink-0 drop-shadow-sm"
          />
        </div>
      </CardContent>

      <CardContent className="relative grid grid-cols-3 gap-3 border-t-2 border-primary-foreground/20 pt-4">
        <Stat
          icon={<Thermometer className="size-4" />}
          label="체감"
          value={formatTemperature(current.apparentTemperature, unit)}
        />
        <Stat
          icon={<Droplets className="size-4" />}
          label="습도"
          value={`${Math.round(current.humidity)}%`}
        />
        <Stat
          icon={<Wind className="size-4" />}
          label="풍속"
          value={`${Math.round(current.windSpeed)}km/h`}
        />
      </CardContent>
    </Card>
  )
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <div className="flex items-center gap-1 text-xs font-bold tracking-wide uppercase opacity-80">
        {icon}
        {label}
      </div>
      <span className="text-lg font-black tabular-nums">{value}</span>
    </div>
  )
}
