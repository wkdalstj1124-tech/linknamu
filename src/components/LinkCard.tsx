import SocialIcon from "@/components/SocialIcon";
import type { LinkItem } from "@/data/profile";

type Props = Pick<LinkItem, "id" | "label" | "url">;

export default function LinkCard({ id, label, url }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-4 text-center font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
    >
      <SocialIcon id={id} />
      {label}
    </a>
  );
}
