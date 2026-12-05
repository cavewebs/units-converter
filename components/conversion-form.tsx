"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ArrowRightLeft } from "lucide-react"
import { convert, type Category } from "@/lib/conversion-data"
import { formatNumber, numberToWords } from "@/lib/number-utils"
import { Card, CardContent } from "@/components/ui/card"

function computeResult(category: Category, fromId: string, toId: string, inputValue: string) {
  const numValue = Number.parseFloat(inputValue)
  if (Number.isNaN(numValue)) {
    return { result: "", writtenResult: "" }
  }
  const fromUnitObj = category.units.find((u) => u.id === fromId)
  const toUnitObj = category.units.find((u) => u.id === toId)
  if (!fromUnitObj || !toUnitObj) {
    return { result: "", writtenResult: "" }
  }
  const convertedValue = convert(numValue, fromUnitObj, toUnitObj)
  return {
    result: formatNumber(convertedValue),
    writtenResult: numberToWords(convertedValue),
  }
}

function getUnitName(category: Category, unitId: string) {
  const unit = category.units.find((u) => u.id === unitId)
  return unit ? unit.symbol || unit.name : unitId
}

export default function ConversionForm({
  category,
  initialFromUnit,
  initialToUnit,
}: {
  category: Category
  initialFromUnit?: string
  initialToUnit?: string
}) {
  const router = useRouter()
  const pathname = usePathname()

  const [fromUnit, setFromUnit] = useState(initialFromUnit || category.units[0].id)
  const [toUnit, setToUnit] = useState(initialToUnit || category.units[1]?.id || category.units[0].id)
  const [inputValue, setInputValue] = useState("1")
  const initial = computeResult(category, initialFromUnit || category.units[0].id, initialToUnit || category.units[1]?.id || category.units[0].id, "1")
  const [result, setResult] = useState(initial.result)
  const [writtenResult, setWrittenResult] = useState(initial.writtenResult)

  useEffect(() => {
    if (pathname?.includes(`/${category.slug}/`)) {
      const newPath = `/convert/${category.slug}/${fromUnit}-to-${toUnit}`
      if (pathname !== newPath) {
        router.push(newPath)
      }
    }
  }, [fromUnit, toUnit, category.slug, pathname, router])

  useEffect(() => {
    const next = computeResult(category, fromUnit, toUnit, inputValue)
    setResult(next.result)
    setWrittenResult(next.writtenResult)
  }, [inputValue, fromUnit, toUnit, category])

  const handleSwap = () => {
    setFromUnit(toUnit)
    setToUnit(fromUnit)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-4 items-center">
        <div className="space-y-2">
          <label htmlFor="from-value" className="block text-sm font-medium text-muted-foreground">
            From
          </label>
          <div className="space-y-2">
            <Input
              id="from-value"
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full"
            />
            <Select value={fromUnit} onValueChange={setFromUnit}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select unit" />
              </SelectTrigger>
              <SelectContent>
                {category.units.map((unit) => (
                  <SelectItem key={unit.id} value={unit.id}>
                    {unit.name} {unit.symbol ? `(${unit.symbol})` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <Button variant="outline" size="icon" className="h-10 w-10 rounded-full mt-6" onClick={handleSwap}>
          <ArrowRightLeft className="h-4 w-4" />
          <span className="sr-only">Swap units</span>
        </Button>

        <div className="space-y-2">
          <label htmlFor="to-value" className="block text-sm font-medium text-muted-foreground">
            To
          </label>
          <div className="space-y-2">
            <Input id="to-value" type="text" value={result} readOnly className="w-full bg-muted" />
            <Select value={toUnit} onValueChange={setToUnit}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select unit" />
              </SelectTrigger>
              <SelectContent>
                {category.units.map((unit) => (
                  <SelectItem key={unit.id} value={unit.id}>
                    {unit.name} {unit.symbol ? `(${unit.symbol})` : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="text-center space-y-2">
            <p className="text-lg text-muted-foreground">
              <span className="font-medium text-foreground">{inputValue}</span> {getUnitName(category, fromUnit)} =
            </p>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-primary break-words">
                {result} {getUnitName(category, toUnit)}
              </p>
              {writtenResult && (
                <p className="text-sm text-muted-foreground capitalize break-words px-4">
                  {writtenResult} {getUnitName(category, toUnit).toLowerCase()}
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
