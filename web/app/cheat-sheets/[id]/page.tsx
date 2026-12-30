import type { Metadata } from "next";
import Back from "@/components/Back";
import { PrintButton } from "@/components/ProgressPage";
import Segments from "@/components/Segments";
import { sectionOf, sheetFor, sheetPages } from "@/lib/content";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => sheetPages.map(({ id }) => ({ id: id.toLowerCase() }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title } = sectionOf((await params).id);
  return { title: `${title}: cheat sheet`, description: `One page of reminders for ${title}.` };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return (
    <div className="page sheet">
      <Back href={`/course/#${id}`}>All lessons</Back>
      <h1>{sectionOf(id).title}: cheat sheet</h1>
      <p className="actions">
        <PrintButton />
      </p>
      <Segments items={sheetFor(id)} still />
    </div>
  );
}
