import assert from "node:assert/strict"
import { test } from "node:test"
import { convert, getCategory, getConversionInfo, getUnit } from "./conversion-data"

function units(categorySlug: string, fromId: string, toId: string) {
  const category = getCategory(categorySlug)
  assert.ok(category, `missing category ${categorySlug}`)
  const from = getUnit(category, fromId)
  const to = getUnit(category, toId)
  assert.ok(from, `missing unit ${fromId}`)
  assert.ok(to, `missing unit ${toId}`)
  return { from, to }
}

test("1 inch is exactly 2.54 centimeters", () => {
  const { from, to } = units("length", "inch", "centimeter")
  assert.equal(convert(1, from, to), 2.54)
})

test("2.54 centimeters converts to 1 inch within float error", () => {
  const { from, to } = units("length", "centimeter", "inch")
  assert.ok(Math.abs(convert(2.54, from, to) - 1) < 1e-12)
})

test("1 foot is exactly 0.3048 meters", () => {
  const { from, to } = units("length", "foot", "meter")
  assert.equal(convert(1, from, to), 0.3048)
})

test("1 mile is exactly 1609.344 meters", () => {
  const { from, to } = units("length", "mile", "meter")
  assert.equal(convert(1, from, to), 1609.344)
})

test("1 pound is exactly 0.45359237 kilograms", () => {
  const { from, to } = units("weight", "pound", "kilogram")
  assert.equal(convert(1, from, to), 0.45359237)
})

test("1 kilogram to pounds uses the exact avoirdupois pound", () => {
  const { from, to } = units("weight", "kilogram", "pound")
  assert.equal(convert(1, from, to), 1 / 0.45359237)
})

test("0 celsius is 32 fahrenheit and 273.15 kelvin", () => {
  const c = units("temperature", "celsius", "fahrenheit")
  const k = units("temperature", "celsius", "kelvin")
  assert.equal(convert(0, c.from, c.to), 32)
  assert.equal(convert(0, k.from, k.to), 273.15)
})

test("100 celsius is 212 fahrenheit", () => {
  const { from, to } = units("temperature", "celsius", "fahrenheit")
  assert.equal(convert(100, from, to), 212)
})

test("1 US gallon is exactly 3.785411784 liters", () => {
  const { from, to } = units("volume", "gallon", "liter")
  assert.equal(convert(1, from, to), 3.785411784)
})

test("12 months equal 1 year", () => {
  const { from, to } = units("time", "month", "year")
  assert.equal(convert(12, from, to), 1)
})

test("1 atmosphere is 101325 pascals", () => {
  const { from, to } = units("pressure", "atmosphere", "pascal")
  assert.equal(convert(1, from, to), 101325)
})

test("cm to inch formula uses exact 2.54", () => {
  const { from, to } = units("length", "centimeter", "inch")
  const info = getConversionInfo(from, to)
  assert.ok(info)
  assert.match(info.formula, /2\.54/)
})

test("every category pair has a formula", () => {
  const length = getCategory("length")
  assert.ok(length)
  for (const from of length.units) {
    for (const to of length.units) {
      if (from.id === to.id) continue
      const info = getConversionInfo(from, to)
      assert.ok(info?.formula, `${from.id} to ${to.id}`)
    }
  }
})
