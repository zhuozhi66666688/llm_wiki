import { describe, expect, it } from "vitest"
import { resolveWikiReaderLinkAction } from "./wiki-reader-links"
import type { FileNode } from "@/types/wiki"

const WIKI_ROOT = "/tmp/project/wiki"

describe("resolveWikiReaderLinkAction", () => {
  it("routes wiki hash links to an existing page path", () => {
    const tree: FileNode[] = [
      {
        name: "wiki",
        path: WIKI_ROOT,
        is_dir: true,
        children: [
          {
            name: "entities",
            path: `${WIKI_ROOT}/entities`,
            is_dir: true,
            children: [
              {
                name: "transformer.md",
                path: `${WIKI_ROOT}/entities/transformer.md`,
                is_dir: false,
              },
            ],
          },
        ],
      },
    ]

    expect(
      resolveWikiReaderLinkAction({
        href: "#transformer",
        fileTree: tree,
        wikiRoot: WIKI_ROOT,
      }),
    ).toEqual({
      kind: "wiki",
      path: `${WIKI_ROOT}/entities/transformer.md`,
    })
  })

  it("treats non-hash links as external URLs", () => {
    expect(
      resolveWikiReaderLinkAction({
        href: "https://example.com/article",
        fileTree: [],
        wikiRoot: WIKI_ROOT,
      }),
    ).toEqual({
      kind: "external",
      href: "https://example.com/article",
    })
  })

  it("ignores unresolved wiki links when the page is missing", () => {
    expect(
      resolveWikiReaderLinkAction({
        href: "#missing-page",
        fileTree: [],
        wikiRoot: WIKI_ROOT,
      }),
    ).toEqual({ kind: "ignore" })
  })
})
