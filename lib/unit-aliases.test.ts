import assert from "node:assert/strict"
import { test } from "node:test"
import { resolveCanonicalPath, resolveConversion } from "./unit-aliases"

test("short /cm-to-inches canonicalizes to centimeter-to-inch", () => {
  assert.equal(resolveCanonicalPath("/cm-to-inches"), "/convert/length/centimeter-to-inch")
})

test("alias inside a category path redirects", () => {
  assert.equal(
    resolveCanonicalPath("/convert/length/cm-to-inches"),
    "/convert/length/centimeter-to-inch",
  )
})

test("canonical conversion path is left alone", () => {
  assert.equal(resolveCanonicalPath("/convert/length/centimeter-to-inch"), null)
})

test("digital-storage category alias redirects", () => {
  assert.equal(resolveCanonicalPath("/convert/digital-storage"), "/convert/digital")
})

test("convert/cm-to-inches without category still resolves", () => {
  assert.equal(resolveCanonicalPath("/convert/cm-to-inches"), "/convert/length/centimeter-to-inch")
})

test("kg to lbs", () => {
  const resolved = resolveConversion(undefined, "kg-to-lbs")
  assert.ok(resolved)
  assert.equal(resolved.category.slug, "weight")
  assert.equal(resolved.from.id, "kilogram")
  assert.equal(resolved.to.id, "pound")
})

test("celsius to fahrenheit short path", () => {
  assert.equal(
    resolveCanonicalPath("/celsius-to-fahrenheit"),
    "/convert/temperature/celsius-to-fahrenheit",
  )
})

test("unknown conversion is not rewritten", () => {
  assert.equal(resolveCanonicalPath("/convert/length/foo-to-bar"), null)
})
