import Back from "@/components/Back";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <Back href="/">Home</Back>
      <div className="empty">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/art/leo-shrug.webp" alt="" width={560} height={792} />
        <div>
          <h1>This page does not exist</h1>
          <p>The address may have a typing mistake, or the lesson may still be in production.</p>
          <p className="actions">
            <Link className="button primary" href="/course/">
              See every lesson
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
