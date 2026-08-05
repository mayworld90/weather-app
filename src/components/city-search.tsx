import { useEffect, useState } from "react"
import { MapPin, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { searchCities } from "@/lib/open-meteo"
import type { City } from "@/types/weather"

interface CitySearchProps {
  city: City
  onSelect: (city: City) => void
}

export function CitySearch({ city, onSelect }: CitySearchProps) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<City[]>([])
  const [searching, setSearching] = useState(false)

  useEffect(() => {
    if (!open) return
    const trimmed = query.trim()
    if (!trimmed) {
      setResults([])
      return
    }

    setSearching(true)
    const timeout = setTimeout(() => {
      searchCities(trimmed)
        .then(setResults)
        .catch(() => setResults([]))
        .finally(() => setSearching(false))
    }, 300)

    return () => clearTimeout(timeout)
  }, [query, open])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="h-10 gap-2 rounded-none border-2 border-border bg-card px-3 font-bold uppercase"
        >
          <MapPin className="size-4 text-bauhaus-red" />
          {city.name}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-72 rounded-none border-2 border-border p-0"
      >
        <Command shouldFilter={false} className="rounded-none!">
          <CommandInput
            placeholder="도시 이름 검색..."
            value={query}
            onValueChange={setQuery}
          />
          <CommandList>
            {!searching && query.trim() && results.length === 0 && (
              <CommandEmpty>검색 결과가 없습니다.</CommandEmpty>
            )}
            <CommandGroup>
              {results.map((result) => (
                <CommandItem
                  key={`${result.latitude}-${result.longitude}`}
                  value={`${result.name}-${result.latitude}-${result.longitude}`}
                  onSelect={() => {
                    onSelect(result)
                    setOpen(false)
                    setQuery("")
                  }}
                >
                  <Search className="size-4 opacity-50" />
                  <span>{result.name}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {[result.admin1, result.country].filter(Boolean).join(", ")}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
