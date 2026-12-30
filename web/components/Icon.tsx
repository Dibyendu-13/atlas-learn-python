const paths = {
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM20 20l-4.9-4.9",
  sun: "M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z",
  tick: "M5 12.5l4.5 4.5L19 7.5",
  play: "M8 5.5v13l10.5-6.5z",
  watch: "M4 6h16v12H4zM10.5 9.5v5l4-2.5z",
  learn: "M12 7c-2-1.6-4.700-2-8-2v13c3.300 0 6 .4 8 2 2-1.600 4.700-2 8-2V5c-3.300 0-6 .4-8 2ZM12 7v13",
  slides: "M4 5h16v11H4zM12 16v4M8.500 20h7",
  practice: "M8.500 7L4 12l4.500 5M15.500 7L20 12l-4.500 5",
  quiz: "M5 7l1.500 1.500L9 6M5 16l1.500 1.500L9 15M12.500 7.500H20M12.500 16.500H20",
};
export type IconName = keyof typeof paths;
export default function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
