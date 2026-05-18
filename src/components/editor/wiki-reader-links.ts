import type { FileNode } from "@/types/wiki"
import { resolveRelatedSlug } from "@/lib/wiki-page-resolver"

export type WikiReaderLinkAction =
  | { kind: "ignore" }
  | { kind: "wiki"; path: string }
  | { kind: "external"; href: string }

interface ResolveWikiReaderLinkActionArgs {
  href: string
  fileTree: FileNode[]
  wikiRoot: string | null
}

/**
 * Centralize wiki-reader link routing so we can test it without a DOM.
 * `#slug` stays inside the app and resolves against the wiki tree;
 * everything else with a non-empty href is treated as an external URL
 * that should open in the system browser.
 */
export function resolveWikiReaderLinkAction({
  href,
  fileTree,
  wikiRoot,
}: ResolveWikiReaderLinkActionArgs): WikiReaderLinkAction {
  if (!href) return { kind: "ignore" }

  if (!href.startsWith("#")) {
    return { kind: "external", href }
  }

  if (!wikiRoot) return { kind: "ignore" }
  const slug = (() => {
    try {
      return decodeURIComponent(href.slice(1))
    } catch {
      return href.slice(1)
    }
  })()
  const path = resolveRelatedSlug(fileTree, slug, wikiRoot)
  return path ? { kind: "wiki", path } : { kind: "ignore" }
}
