import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import type { TemperatureUnit } from "@/types/weather"

interface UnitToggleProps {
  unit: TemperatureUnit
  onChange: (unit: TemperatureUnit) => void
}

export function UnitToggle({ unit, onChange }: UnitToggleProps) {
  return (
    <ToggleGroup
      type="single"
      value={unit}
      onValueChange={(value) => {
        if (value) onChange(value as TemperatureUnit)
      }}
      spacing={0}
      className="rounded-none border-2 border-border"
    >
      <ToggleGroupItem
        value="celsius"
        className="h-10 w-12 rounded-none font-bold data-[state=on]:bg-bauhaus-blue data-[state=on]:text-primary-foreground"
      >
        °C
      </ToggleGroupItem>
      <ToggleGroupItem
        value="fahrenheit"
        className="h-10 w-12 rounded-none border-l-2! border-border font-bold data-[state=on]:bg-bauhaus-blue data-[state=on]:text-primary-foreground"
      >
        °F
      </ToggleGroupItem>
    </ToggleGroup>
  )
}
