export interface AqiLevel {
  label: string
  className: string
}

// European AQI scale: https://open-meteo.com/en/docs/air-quality-api
export function getAqiLevel(europeanAqi: number): AqiLevel {
  if (europeanAqi <= 20)
    return { label: "좋음", className: "bg-bauhaus-blue text-primary-foreground" }
  if (europeanAqi <= 40)
    return { label: "양호", className: "bg-emerald-500 text-white" }
  if (europeanAqi <= 60)
    return { label: "보통", className: "bg-bauhaus-yellow text-secondary-foreground" }
  if (europeanAqi <= 80)
    return { label: "나쁨", className: "bg-orange-500 text-white" }
  if (europeanAqi <= 100)
    return { label: "매우 나쁨", className: "bg-bauhaus-red text-accent-foreground" }
  return { label: "위험", className: "bg-purple-700 text-white" }
}
