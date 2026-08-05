import { Droplet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { WeatherIcon } from "@/components/weather-icon"
import { formatTemperature } from "@/lib/temperature"
import type { DailyForecastPoint, TemperatureUnit } from "@/types/weather"

interface DailyForecastProps {
  daily: DailyForecastPoint[]
  unit: TemperatureUnit
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"]

export function DailyForecast({ daily, unit }: DailyForecastProps) {
  return (
    <Card className="rounded-none border-2 border-border">
      <CardHeader>
        <CardTitle className="text-sm font-bold tracking-wide uppercase">
          7일 예보
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
          {daily.map((day, i) => (
            <div
              key={day.date}
              className="flex flex-col items-center gap-2 border-2 border-border p-3 odd:bg-bauhaus-yellow/15 even:bg-bauhaus-blue/10"
            >
              <span className="text-xs font-black uppercase">
                {i === 0 ? "오늘" : WEEKDAYS[new Date(day.date).getDay()]}
              </span>
              <WeatherIcon code={day.weatherCode} className="size-7 text-bauhaus-blue" />
              <span className="flex items-center gap-0.5 text-xs font-bold text-bauhaus-blue">
                <Droplet className="size-3" />
                {Math.round(day.precipitationProbability)}%
              </span>
              <span className="text-sm font-black tabular-nums">
                {formatTemperature(day.temperatureMax, unit)}
                <span className="ml-1 font-medium text-muted-foreground">
                  {formatTemperature(day.temperatureMin, unit)}
                </span>
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
