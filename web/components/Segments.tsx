import type { Segment } from "@/lib/types";
import CodeBlock from "./CodeBlock";
import Stepper from "./Stepper";

/** Show a parsed document. With `still`, code is for reading only. */
export default function Segments({ items, still }: { items: Segment[]; still?: boolean }) {
  return items.map((item, index) => {
    if (item.kind === "html") {
      return <div className="prose" key={index} dangerouslySetInnerHTML={{ __html: item.html }} />;
    }
    if (item.kind === "figure") {
      return <figure className="night" tabIndex={0} key={index} dangerouslySetInnerHTML={{ __html: item.svg }} />;
    }
    if (item.kind === "demo") return <Stepper key={index} trace={item.trace} title={item.title} />;
    if (item.kind === "details") {
      return (
        <details key={index}>
          <summary dangerouslySetInnerHTML={{ __html: item.summary }} />
          <Segments items={item.body} still={still} />
        </details>
      );
    }
    if (!still) return <CodeBlock key={index} {...item} />;
    return (
      <div key={index} className="program night">
        <div dangerouslySetInnerHTML={{ __html: item.html }} />
        {item.output !== null && <pre className="expected">{item.output}</pre>}
      </div>
    );
  });
}
