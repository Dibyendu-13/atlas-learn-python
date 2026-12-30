import type { Metadata } from "next";
import Back from "@/components/Back";
import ProgressPage from "@/components/ProgressPage";
import { linksFor, phases } from "@/lib/content";

export const metadata: Metadata = {
  title: "Your progress",
  description: "See what you have finished, save a copy of your progress and read your notes.",
};

export default function Page() {
  const sections = phases.flatMap((phase) => phase.sections).map(linksFor);
  return (
    <div className="page">
      <Back href="/course/">Course</Back>
      <h1>Your progress</h1>
      <ProgressPage sections={sections.filter((x) => x.lessons.some((y) => y.ready))} />
    </div>
  );
}
