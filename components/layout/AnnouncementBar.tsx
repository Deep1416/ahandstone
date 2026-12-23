import { Spark } from "@/components/ui/icons";
import { site } from "@/data/site";

export const AnnouncementBar = () => (
  <aside aria-label="Announcement" className="flex min-h-9 items-center justify-center gap-2 bg-teal px-4 py-1.5 text-center text-sm text-cream sm:min-h-11 sm:text-base">
    {site.announcement}
    <Spark className="size-3.5 shrink-0" />
  </aside>
);
