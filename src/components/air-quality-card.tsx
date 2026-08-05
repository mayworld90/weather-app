import { Wind } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { getAqiLevel } from "@/lib/air-quality"
import type { AirQuality } from "@/types/weather"

interface AirQualityCardProps {
  airQuality: AirQuality | null
}

export function AirQualityCard({ airQuality }: AirQualityCardProps) {
  if (!airQuality) {
    return (
      <Card className="flex h-full items-center justify-center rounded-none border-2 border-border">
        <p className="text-sm text-muted-foreground">미세먼지 정보 없음</p>
      </Card>
    )
  }

  const level = getAqiLevel(airQuality.europeanAqi)

  return (
    <Card className="h-full rounded-none border-2 border-border">
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 text-sm font-bold tracking-wide uppercase">
          <Wind className="size-4 text-bauhaus-blue" />
          미세먼지
        </CardTitle>
        <Badge className={`rounded-none border-2 border-border font-bold ${level.className}`}>
          {level.label}
        </Badge>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        <AirQualityStat label="PM2.5" value={airQuality.pm2_5} />
        <AirQualityStat label="PM10" value={airQuality.pm10} />
      </CardContent>
    </Card>
  )
}

function AirQualityStat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border-2 border-border p-3 text-center">
      <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className="mt-1 text-2xl font-black tabular-nums">{Math.round(value)}</p>
      <p className="text-[10px] text-muted-foreground">µg/m³</p>
    </div>
  )
}
