import { getWeatherCodeInfo } from "@/lib/weather-code"
import { cn } from "@/lib/utils"

interface WeatherIconProps {
  code: number
  isDay?: boolean
  className?: string
}

export function WeatherIcon({ code, isDay = true, className }: WeatherIconProps) {
  const { icon: Icon, label } = getWeatherCodeInfo(code, isDay)
  return <Icon aria-label={label} className={cn("shrink-0", className)} />
}

export function weatherLabel(code: number, isDay = true): string {
  return getWeatherCodeInfo(code, isDay).label
}
