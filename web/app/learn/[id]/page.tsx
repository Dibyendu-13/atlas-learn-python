import type { Metadata } from "next";
import Link from "next/link";
import CodeBlock from "@/components/CodeBlock";
import { Outline, Tabs } from "@/components/Lesson";
import Practice from "@/components/Practice";
import Quiz from "@/components/Quiz";
import Segments from "@/components/Segments";
import Slides from "@/components/Slides";
import { assessmentFor, lessonFor, linksFor, pages, sectionOf } from "@/lib/content";
import YouTube from "@/components/YouTube";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => pages.map((id) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const section = sectionOf(id);
  const lecture = section.lectures.find((x) => x.id === id.toUpperCase());
  return lecture
    ? { title: lecture.title, description: `${lecture.outcome}. A lesson in ${section.title}.` }
    : { title: `${section.title}: assessment`, description: `Test yourself on ${section.title}.` };
}

function Onward({ page }: { page: string }) {
  const next = pages[pages.indexOf(page) + 1];
  if (!next) return <Link className="button primary" href="/course/">Back to the course</Link>;
  const lecture = sectionOf(next).lectures.find((x) => x.id === next.toUpperCase());
  return (
    <Link className="button primary" href={`/learn/${next}/`}>
      Next: {lecture?.title ?? "section assessment"}
    </Link>
  );
}

export default async function Page({ params }: Props) {
  const { id: page } = await params;
  if (page.endsWith("-quiz")) return <Assessment page={page} />;
  const { lecture, section, lesson, video, demo, slides, task, questions } = lessonFor(page);
  const watch = video && {
    key: "watch",
    label: "Watch",
    content: (
      <div className="watch">
        {video.youtube ? (
          <YouTube id={video.youtube} poster={video.poster} title={lecture.title} />
        ) : (
          <video controls preload="metadata" playsInline poster={video.poster} src={video.src}>
            <track kind="captions" src={video.captions} srcLang="en" label="English" />
          </video>
        )}
        <p className="actions">
          <a className="button primary" href="#learn">Read the lesson</a>
          <a className="button" href="#practice">Practice this</a>
        </p>
        <details>
          <summary>Transcript</summary>
          <p>{video.transcript}</p>
        </details>
      </div>
    ),
  };
  const tabs = [
    ...(watch ? [watch] : []),
    {
      key: "learn",
      label: watch ? "Read" : "Learn",
      content: (
        <article className="lesson">
          <Segments items={lesson} />
          {demo && (
            <>
              <h2 className="prose">The complete demonstration</h2>
              <CodeBlock {...demo} />
            </>
          )}
          <p className="actions">
            <a className="button primary" href="#practice">
              Practice this
            </a>
          </p>
        </article>
      ),
    },
    { key: "slides", label: "Slides", content: <Slides slides={slides} title={lecture.title} /> },
    { key: "practice", label: "Practice", content: <Practice task={task} /> },
    {
      key: "quiz",
      label: "Quiz",
      content: (
        <Quiz id={lecture.id} questions={questions}>
          <Onward page={page} />
        </Quiz>
      ),
    },
  ];
  return (
    <div className="learn">
      <Outline section={linksFor(section)} here={lecture.id} />
      <div className="body">
        <h1>{lecture.title}</h1>
        <Tabs id={lecture.id} tabs={tabs} />
      </div>
    </div>
  );
}

function Assessment({ page }: { page: string }) {
  const { section, questions, tasks } = assessmentFor(page);
  const id = `${section.id}-quiz`;
  const tabs = [
    {
      key: "questions",
      label: "Questions",
      content: (
        <>
          <p className="lesson">
            {questions.length} questions. You need 70% to pass. Answer them without looking at the
            lessons.
          </p>
          <Quiz id={id} questions={questions} exam>
            <Onward page={page} />
          </Quiz>
        </>
      ),
    },
    ...tasks.map((task, index) => ({
      key: `task-${index + 1}`,
      label: task.title.replace(/^Assessment: (an? )?/, "").replace(/^./, (x) => x.toUpperCase()),
      content: <Practice task={task} />,
    })),
  ];
  return (
    <div className="learn">
      <Outline section={linksFor(section)} here={id} />
      <div className="body">
        <h1>{section.title}: assessment</h1>
        <Tabs id={id} tabs={tabs} />
      </div>
    </div>
  );
}
