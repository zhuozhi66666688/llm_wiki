import { describe, expect, it } from "vitest"
import { isExternalHttpUrl } from "./external-link"

describe("isExternalHttpUrl", () => {
  it("matches http and https links only", () => {
    expect(isExternalHttpUrl("https://example.com")).toBe(true)
    expect(isExternalHttpUrl("http://example.com")).toBe(true)
  })

  it("does not treat internal or custom links as external browser targets", () => {
    expect(isExternalHttpUrl("#transformer")).toBe(false)
    expect(isExternalHttpUrl("wikilink:Transformer")).toBe(false)
    expect(isExternalHttpUrl("mailto:test@example.com")).toBe(false)
    expect(isExternalHttpUrl("file:///tmp/a.md")).toBe(false)
    expect(isExternalHttpUrl("/wiki/entities/foo.md")).toBe(false)
    expect(isExternalHttpUrl("")).toBe(false)
  })
})
