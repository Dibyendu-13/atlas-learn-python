import type { Metadata } from "next";
import Link from "next/link";
import Back from "@/components/Back";
import { BoltHead } from "@/components/Bolt";
import CodeBlock from "@/components/CodeBlock";
import Icon from "@/components/Icon";
import { Outline, Tabs } from "@/components/Lesson";
import Practice from "@/components/Practice";
import { Notes } from "@/components/ProgressPage";
import Quiz from "@/components/Quiz";
import Segments from "@/components/Segments";
import Slides from "@/components/Slides";
import { assessmentFor, lessonFor, openSections, pages, sectionOf } from "@/lib/content";
import YouTube from "@/components/YouTube";

import type { Segment } from "@/lib/types";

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

/** Bolt offers the next part of the lesson. */
function Next({ href, bolt, children }: { href: string; bolt: string; children: string }) {
  return (
    <p className="next">
      <BoltHead mood="happy" />
      <span>{bolt}</span>
      <a className="button primary" href={href}>{children}</a>
    </p>
  );
}

function Contents({ items }: { items: Segment[] }) {
  const heads = items.flatMap((item) =>
    item.kind === "html" ? [...item.html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)] : [],
  );
  if (heads.length < 2) return null;
  return (
    <nav className="contents" aria-label="On this page">
      <h2>On this page</h2>
      <ul>
        {heads.map(([, id, title]) => (
          <li key={id}>
            <a href={`#${id}`} dangerouslySetInnerHTML={{ __html: title }} />
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** The way back to the section, the place in it, and the lessons on either side. */
function Trail({ page }: { page: string }) {
  const at = pages.indexOf(page);
  const section = sectionOf(page);
  const here = pages.filter((x) => x.startsWith(section.id.toLowerCase()));
  const side = (id: string | undefined, label: string, icon: "earlier" | "later") =>
    id ? (
      <Link className="round" href={`/learn/${id}/`} aria-label={label}>
        <Icon name={icon} />
      </Link>
    ) : (
      <span className="round" aria-hidden="true" />
    );
  return (
    <div className="trail">
      <Back href={`/course/#${section.id.toLowerCase()}`}>All lessons</Back>
      <span className="place">
        {side(pages[at - 1], "Previous lesson", "earlier")}
        <span>{here.indexOf(page) + 1} of {here.length}</span>
        {side(pages[at + 1], "Next lesson", "later")}
      </span>
    </div>
  );
}

/** Links to the lessons on either side. */
function Around({ page }: { page: string }) {
  const at = pages.indexOf(page);
  const title = (id: string) =>
    sectionOf(id).lectures.find((x) => x.id === id.toUpperCase())?.title ?? `${sectionOf(id).title}: assessment`;
  const [before, after] = [pages[at - 1], pages[at + 1]];
  return (
    <nav className="around" aria-label="Other lessons">
      {before ? <Link href={`/learn/${before}/`}><small>Previous</small>{title(before)}</Link> : <span />}
      {after && <Link href={`/learn/${after}/`}><small>Next</small>{title(after)}</Link>}
    </nav>
  );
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
          <YouTube id={video.youtube} poster={video.poster} title={lecture.title} first />
        ) : (
          <video controls preload="metadata" playsInline poster={`${video.poster}-large.webp`} src={video.src}>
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
      label: "Read",
      content: (
        <div className="reading">
        <article className="lesson">
          <Segments items={lesson} />
          {demo && (
            <>
              <h2 className="prose">The complete demonstration</h2>
              <CodeBlock {...demo} />
            </>
          )}
          <Notes id={lecture.id} />
          <Next href="#practice" bolt="Reading is the start. Now you write it.">Practice this</Next>
        </article>
        <Contents items={lesson} />
        </div>
      ),
    },
    { key: "slides", label: "Slides", content: (
        <>
          <Slides slides={slides} title={lecture.title} />
          <Next href="#practice" bolt="That was the last idea. Your turn.">Practice this</Next>
        </>
      ) },
    { key: "practice", label: "Practice", content: (
        <>
          <Practice task={task} />
          <Next href="#quiz" bolt="Ready to check what you remember?">Take the quiz</Next>
        </>
      ) },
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
      <Outline sections={openSections()} here={lecture.id} />
      <div className="body">
        <Trail page={page} />
        <h1>{lecture.title}</h1>
        <p className="outcome">After this lesson you can {lecture.outcome[0].toLowerCase() + lecture.outcome.slice(1)}.</p>
        <Tabs id={lecture.id} tabs={tabs} />
        <Around page={page} />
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
      <Outline sections={openSections()} here={id} />
      <div className="body">
        <Trail page={page} />
        <h1>{section.title}: assessment</h1>
        <Tabs id={id} tabs={tabs} />
        <Around page={page} />
      </div>
    </div>
  );
}
