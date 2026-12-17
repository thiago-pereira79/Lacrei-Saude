export type IconName =
  | "heart"
  | "shield"
  | "conversation"
  | "search"
  | "pin"
  | "video"
  | "check"
  | "arrow";

export function Icon({
  name,
  size = 24,
}: {
  name: IconName;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "heart":
      return <svg {...common}><path d="M20.8 8.7c0 4.1-7 9-8.4 10-.2.2-.6.2-.8 0-1.4-1-8.4-5.9-8.4-10a4.7 4.7 0 0 1 8.8-2.3 4.7 4.7 0 0 1 8.8 2.3Z" /></svg>;
    case "shield":
      return <svg {...common}><path d="M12 3 20 6v5.4c0 4.8-3.3 8.2-8 9.6-4.7-1.4-8-4.8-8-9.6V6l8-3Z" /><path d="m8.5 12 2.3 2.3 4.8-5" /></svg>;
    case "conversation":
      return <svg {...common}><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5 8 8 0 0 1-3.3-.7L4 20l1.6-4.5a7.5 7.5 0 1 1 14.4-4Z" /><path d="M8.5 11.5h.01M12.5 11.5h.01M16.5 11.5h.01" /></svg>;
    case "search":
      return <svg {...common}><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></svg>;
    case "pin":
      return <svg {...common}><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>;
    case "video":
      return <svg {...common}><rect x="3" y="5" width="13" height="14" rx="2" /><path d="m16 10 5-3v10l-5-3" /></svg>;
    case "check":
      return <svg {...common}><path d="m5 12.5 4.2 4.2L19 7" /></svg>;
    case "arrow":
      return <svg {...common}><path d="M4 12h15M13 6l6 6-6 6" /></svg>;
  }
}
