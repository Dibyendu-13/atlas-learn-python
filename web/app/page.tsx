import Link from "next/link";
import Films from "@/components/Films";
import { Continue } from "@/components/Home";
import { Guess, OneQuestion } from "@/components/TryIt";
import Typewriter from "@/components/Typewriter";
import hero from "@/content/hero.json";
import { cardsFor, hours, lessonFor, openLessons, phases } from "@/lib/content";
import type { Trace } from "@/lib/types";

export default function Home() {
  const lessons = openLessons();
  const titles = Object.fromEntries(lessons.map((x) => [x.id, x.title]));
  const sections = phases.flatMap((phase) => phase.sections).map(cardsFor).filter((x) => x.lessons.length);
  const films = sections[0].lessons.flatMap(({ id }) => {
    const { lecture, video } = lessonFor(id.toLowerCase());
    return video?.youtube
      ? [{ id, title: lecture.title, outcome: lecture.outcome, youtube: video.youtube, poster: video.poster }]
      : [];
  });
  return (
    <div className="landing">
      <Typewriter>
        <div className="say">
          <h1>Learn Python by writing it</h1>
          <p>Every key below works. Type a line of Python, press Enter, and it runs for real.</p>
          <Continue titles={titles} first={lessons[0].id} />
        </div>
      </Typewriter>

      <section className="wrap chapter">
        <h2>Start with {films.length === 5 ? "five" : films.length} short films</h2>
        <p className="lead">
          Leo gives instructions. Bolt the robot follows them exactly, mistakes included. Each film
          lasts about a minute and opens a full lesson.
        </p>
        <Films films={films} />
      </section>

      <section className="chapter inside">
        <div className="wrap">
          <div>
            <h2>See what Python sees</h2>
            <p className="lead">
              Will this print 120 or 150? Guess first. Then step through it and watch each name
              point to its value.
            </p>
          </div>
          <Guess trace={hero as unknown as Trace} />
        </div>
      </section>

      <section className="wrap chapter check">
        <div>
          <h2>Find out what stuck</h2>
          <p className="lead">
            Each lesson ends with exercises that are run and checked, and a quiz that explains
            every answer. Questions you miss come back a day later, then after 3, 7 and 21 days.
          </p>
        </div>
        <OneQuestion question={lessonFor("s01-l02").questions[0]} />
      </section>

      <section className="wrap chapter">
        <h2>Open now</h2>
        <ol className="open-now">
          {sections.map((section) => (
            <li key={section.id}>
              <h3>
                <Link href={`/learn/${section.lessons[0].id.toLowerCase()}/`}>{section.title}</Link>
              </h3>
              <p>{section.outcome}.</p>
              <small>
                {section.lessons.length} lessons, {hours(section.lessons.reduce((sum, x) => sum + x.minutes, 0))}
              </small>
            </li>
          ))}
        </ol>
        <div className="planned">
          <h3>Planned after that</h3>
          <ul>
            {phases.map((phase, index) => (
              <li key={phase.id}>{index ? phase.title : `The rest of ${phase.title}`}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap chapter end">
        <h2>Your first program is one line long</h2>
        <Continue titles={titles} first={lessons[0].id} />
      </section>
    </div>
  );
}
