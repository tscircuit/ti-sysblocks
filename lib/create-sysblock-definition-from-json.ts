import { decodeHtmlEntities } from "./decode-html-entities"
import { defineSysBlockDiagram } from "./define-sysblock-diagram"
import type {
  SysBlockDefinition,
  SysBlockProductGroup,
  SysBlockReferenceDesign,
} from "./types"

export interface SysBlockJsonProduct {
  part: string
  description: string
  links?: {
    datasheet?: string
    html?: string
    schematic?: string
  }
}

export interface SysBlockJsonNode {
  id: string
  details: {
    title: string
    description: string
    productGroups: Array<{
      category: string
      sections: Array<{
        title: string
        products: SysBlockJsonProduct[]
      }>
    }>
    referenceDesigns?: SysBlockReferenceDesign[]
  }
}

export interface SysBlockDiagramJson {
  title: string
  sourceUrl?: string
  defaultSelected: string
  nodes: SysBlockJsonNode[]
}

/** Combines trusted SVG markup with its matching JSON content definition. */
export function createSysBlockDefinitionFromJson(
  id: string,
  svg: string,
  source: SysBlockDiagramJson,
): SysBlockDefinition {
  return defineSysBlockDiagram({
    id,
    title: decodeHtmlEntities(source.title),
    sourceUrl: source.sourceUrl,
    svg,
    defaultSelected: source.defaultSelected,
    blocks: Object.fromEntries(
      source.nodes.map((node) => [
        node.id,
        {
          title: decodeHtmlEntities(node.details.title),
          description: decodeHtmlEntities(node.details.description),
          groups: node.details.productGroups.map(
            (group): SysBlockProductGroup => ({
              title: decodeHtmlEntities(group.category),
              sections: group.sections.map((section) => ({
                title: decodeHtmlEntities(section.title),
                products: section.products.map((product) => ({
                  ...product,
                  description: decodeHtmlEntities(product.description),
                })),
              })),
            }),
          ),
          references: (node.details.referenceDesigns ?? []).map(
            (refDesign) => ({
              ...refDesign,
              name: decodeHtmlEntities(refDesign.name),
              description: decodeHtmlEntities(refDesign.description),
            }),
          ),
        },
      ]),
    ),
  })
}
