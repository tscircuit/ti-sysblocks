import { expect, test } from "bun:test"
import { generatedDiagrams } from "../lib"
import { decodeHtmlEntities } from "../lib/decode-html-entities"

test("decodeHtmlEntities decodes named and numeric entities across all generated TI diagrams", () => {
  expect(
    decodeHtmlEntities(
      "10-m&Omega; USB Type-C&trade; SIMPLE SWITCHER&reg; 4&times;4&nbsp;mm &#177;5%",
    ),
  ).toBe("10-mΩ USB Type-C™ SIMPLE SWITCHER® 4×4 mm ±5%")

  const rawEntityPattern = /&(?:#\d+|#x[0-9a-fA-F]+|[a-zA-Z0-9]+);/
  for (const diagram of Object.values(generatedDiagrams)) {
    expect(rawEntityPattern.test(diagram.title)).toBe(false)
    for (const block of Object.values(diagram.blocks)) {
      expect(rawEntityPattern.test(block.title)).toBe(false)
      expect(rawEntityPattern.test(block.description)).toBe(false)
      for (const group of block.groups) {
        expect(rawEntityPattern.test(group.title)).toBe(false)
        for (const section of group.sections) {
          expect(rawEntityPattern.test(section.title)).toBe(false)
          for (const product of section.products) {
            expect(rawEntityPattern.test(product.description)).toBe(false)
          }
        }
      }
      for (const refDesign of block.references ?? []) {
        expect(rawEntityPattern.test(refDesign.name)).toBe(false)
        expect(rawEntityPattern.test(refDesign.description)).toBe(false)
      }
    }
  }
})
