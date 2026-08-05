import { CloudSun } from "lucide-react"
import { CitySearch } from "@/components/city-search"
import { UnitToggle } from "@/components/unit-toggle"
import type { City, TemperatureUnit } from "@/types/weather"

interface AppHeaderProps {
  city: City
  onCityChange: (city: City) => void
  unit: TemperatureUnit
  onUnitChange: (unit: TemperatureUnit) => void
}

export function AppHeader({ city, onCityChange, unit, onUnitChange }: AppHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-border bg-card px-4 py-3 sm:px-6">
      <div className="flex items-center gap-2">
        <span className="flex size-9 items-center justify-center rounded-none bg-bauhaus-blue">
          <CloudSun className="size-5 text-primary-foreground" />
        </span>
        <h1 className="text-xl font-black tracking-tight uppercase">Weather</h1>
      </div>
      <div className="flex items-center gap-2">
        <CitySearch city={city} onSelect={onCityChange} />
        <UnitToggle unit={unit} onChange={onUnitChange} />
      </div>
    </header>
  )
}
