import { useEffect } from "react";

/** Sets document title and meta description per page (text only — no HTML injection). */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title.startsWith("Nexra") ? title : `Nexra | ${title}`;
    if (description) {
      let tag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!tag) {
        tag = document.createElement("meta");
        tag.name = "description";
        document.head.appendChild(tag);
      }
      tag.content = description;
    }
  }, [title, description]);
}
