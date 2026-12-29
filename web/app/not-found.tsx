import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <h1>This page does not exist</h1>
      <p>The lesson may have moved, or it may still be in production.</p>
      <p className="actions">
        <Link className="button primary" href="/course/">
          See every lesson
        </Link>
      </p>
    </div>
  );
}
