import type { CollectionEntry } from "astro:content";
import { SITE } from "@/config";

const postFilter = ({ data }: CollectionEntry<"blog">) => {
  const isPublishTimePassed =
    Date.now() >
    new Date(data.pubDatetime).getTime() - SITE.scheduledPostMargin;
  const published = !data.draft && (import.meta.env.DEV || isPublishTimePassed);
  const malagaDraftOnThisMachine =
    import.meta.env.DEV && data.draft === true && data.series === "malaga-ai";
  return published || malagaDraftOnThisMachine;
};

export default postFilter;
