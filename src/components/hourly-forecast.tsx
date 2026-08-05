import { Droplet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"
import { WeatherIcon } from "@/components/weather-icon"
import { formatTemperature } from "@/lib/temperature"
import type { HourlyForecastPoint, TemperatureUnit } from "@/types/weather"

interface HourlyForecastProps {
  hourly: HourlyForecastPoint[]
  unit: TemperatureUnit
}

export function HourlyForecast({ hourly, unit }: HourlyForecastProps) {
  return (
    <Card className="rounded-none border-2 border-border">
      <CardHeader>
        <CardTitle className="text-sm font-bold tracking-wide uppercase">
          24시간 예보
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="w-full pb-3">
          <div className="flex gap-2">
            {hourly.map((point, i) => (
              <div
                key={point.time}
                className="flex w-20 shrink-0 flex-col items-center gap-2 border-2 border-border p-3"
              >
                <span className="text-xs font-bold text-muted-foreground">
                  {i === 0 ? "지금" : formatHour(point.time)}
                </span>
                <WeatherIcon code={point.weatherCode} className="size-7 text-bauhaus-blue" />
                <span className="flex items-center gap-0.5 text-xs font-bold text-bauhaus-blue">
                  <Droplet className="size-3" />
                  {Math.round(point.precipitationProbability)}%
                </span>
                <span className="text-sm font-black tabular-nums">
                  {formatTemperature(point.temperature, unit)}
                </span>
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </CardContent>
    </Card>
  )
}

function formatHour(isoTime: string): string {
  const hour = Number(isoTime.slice(11, 13))
  return `${hour}시`
}
