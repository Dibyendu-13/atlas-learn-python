import Link from "next/link";
import { Continue } from "@/components/Home";
import TellBolt from "@/components/TellBolt";
import { Guess, OneQuestion } from "@/components/TryIt";
import YouTube from "@/components/YouTube";
import hero from "@/content/hero.json";
import { lessonFor, openLessons, phases } from "@/lib/content";
import { highlight } from "@/lib/markdown";
import type { Trace } from "@/lib/types";

const samples = [
  {
    label: "Say hello",
    code: 'print("Hello! I am Bolt.")\nprint("Change my words, then press Run.")',
    says: "Hello! I am Bolt.\nChange my words, then press Run.",
  },
  { label: "Count down", code: 'for number in [3, 2, 1]:\n    print(number)\nprint("Lift off!")', says: "" },
  { label: "Ask me", code: 'name = input("What is your name? ")\nprint("Nice to meet you,", name)', says: "" },
  { label: "Make a mistake", code: 'greeting = "Hello"\nprint(greting)', says: "" },
].map((sample) => ({ ...sample, html: highlight(sample.code, "python") }));

export default function Home() {
  const lessons = openLessons();
  const titles = Object.fromEntries(lessons.map((x) => [x.id, x.title]));
  const film = lessonFor("s01-l02");
  const total = phases.flatMap((phase) => phase.sections.flatMap((s) => s.lectures)).length;
  const longest = Math.max(...phases.map((x) => x.sections.flatMap((s) => s.lectures).length));
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="pitch">
            <h1>Learn Python by telling a robot what to do</h1>
            <p>
              Bolt says whatever your program prints. Change the words, press Run, and you have
              written your first Python.
            </p>
            <Continue titles={titles} first={lessons[0].id} minutes={lessons[0].minutes} />
          </div>
          <TellBolt samples={samples} />
        </div>
      </section>

      <section className="band">
        <div className="wrap film">
          <div>
            <h2>Watch a cartoon that takes about a minute</h2>
            <p>
              Leo wants a jam sandwich. Bolt follows his instructions exactly, and that is the
              problem. The first lessons open with a short film like this one, so the idea is
              clear before any code appears.
            </p>
            <p>
              <Link href="/learn/s01-l02/">Open this lesson</Link>
            </p>
          </div>
          {film.video?.youtube && (
            <YouTube id={film.video.youtube} poster={film.video.poster} title={film.lecture.title} />
          )}
        </div>
      </section>

      <section className="band sky">
        <div className="wrap slow">
          <div>
            <h2>Then slow the code down</h2>
            <p>
              Will this program print 120 or 150? Make a guess. You can step through any example
              like this and see where every name points.
            </p>
          </div>
          <Guess trace={hero as unknown as Trace} />
        </div>
      </section>

      <section className="band">
        <div className="wrap prove">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/leo-think.webp" alt="" width={374} height={792} loading="lazy" />
          <div>
            <h2>Then prove you understood it</h2>
            <p>
              Every lesson ends with practice and a quiz. The site runs your program against real
              tests and shows which line is different. Questions you miss wait for you
              in <Link href="/review/">Review</Link>.
            </p>
            <OneQuestion question={film.questions[0]} />
          </div>
        </div>
      </section>

      <section className="band wash">
        <div className="wrap route">
          <h2>From your first line to finished systems</h2>
          <p>
            The full course is {total} lessons in {phases.length} parts. {lessons.length} are open
            today, and each new lesson opens when it is finished and tested.
          </p>
          <ol>
            {phases.map((phase) => {
              const all = phase.sections.flatMap((s) => s.lectures);
              const open = all.filter((x) => titles[x.id]).length;
              return (
                <li key={phase.id} className={open ? "open" : undefined}>
                  <h3>{open ? <Link href="/course/">{phase.title}</Link> : phase.title}</h3>
                  <p>{phase.goal}</p>
                  <div className="length" style={{ width: `${Math.max(8, (all.length / longest) * 100)}%` }}>
                    <span style={{ width: `${(open / all.length) * 100}%` }} />
                  </div>
                  <small>{open ? `${open} of ${all.length} lessons open` : `${all.length} lessons planned`}</small>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="band last">
        <div className="wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/art/leo-cheer.webp" alt="" width={482} height={792} loading="lazy" />
          <div>
            <h2>You need a browser and nothing else</h2>
            <p>No installation, no account and no experience.</p>
            <Continue titles={titles} first={lessons[0].id} minutes={lessons[0].minutes} />
          </div>
        </div>
      </section>
    </>
  );
}
