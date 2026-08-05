import {
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  CloudSun,
  Cloudy,
  Moon,
  Sun,
  type LucideIcon,
} from "lucide-react"

export interface WeatherCodeInfo {
  label: string
  icon: LucideIcon
}

export function getWeatherCodeInfo(code: number, isDay = true): WeatherCodeInfo {
  switch (code) {
    case 0:
      return isDay ? { label: "맑음", icon: Sun } : { label: "맑음", icon: Moon }
    case 1:
    case 2:
      return { label: "구름 조금", icon: CloudSun }
    case 3:
      return { label: "흐림", icon: Cloudy }
    case 45:
    case 48:
      return { label: "안개", icon: CloudFog }
    case 51:
    case 53:
    case 55:
    case 56:
    case 57:
      return { label: "이슬비", icon: CloudDrizzle }
    case 61:
    case 63:
    case 65:
    case 66:
    case 67:
      return { label: "비", icon: CloudRain }
    case 71:
    case 73:
    case 75:
    case 77:
      return { label: "눈", icon: CloudSnow }
    case 80:
    case 81:
    case 82:
      return { label: "소나기", icon: CloudRainWind }
    case 85:
    case 86:
      return { label: "눈 소나기", icon: CloudSnow }
    case 95:
    case 96:
    case 99:
      return { label: "뇌우", icon: CloudLightning }
    default:
      return { label: "알 수 없음", icon: Cloudy }
  }
}
