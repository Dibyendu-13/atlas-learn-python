const paths = {
  search: "M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM20 20l-4.9-4.9",
  sun: "M12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9ZM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z",
  tick: "M5 12.5l4.5 4.5L19 7.5",
  back: "M19 12H5M11 5.5L4.5 12l6.5 6.5",
  earlier: "M14.5 5.5L8 12l6.5 6.5",
  later: "M9.5 5.5L16 12l-6.5 6.5",
  play: "M8 5.5v13l10.5-6.5z",
  watch: "M4 6h16v12H4zM10.5 9.5v5l4-2.5z",
  learn: "M12 7c-2-1.6-4.7-2-8-2v13c3.3 0 6 .4 8 2 2-1.6 4.7-2 8-2V5c-3.3 0-6 .4-8 2ZM12 7v13",
  slides: "M4 5h16v11H4zM12 16v4M8.5 20h7",
  practice: "M8.5 7L4 12l4.5 5M15.5 7L20 12l-4.5 5",
  quiz: "M5 7l1.5 1.5L9 6M5 16l1.5 1.5L9 15M12.5 7.5H20M12.5 16.5H20",
};
export type IconName = keyof typeof paths;
export default function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
