import Link from "next/link";
import Icon from "./Icon";

/** The way back, at the top of every page except Home. It names where it goes. */
export default function Back({ href, children }: { href: string; children: string }) {
  return (
    <Link className="back" href={href}>
      <Icon name="back" />
      <span>{children}</span>
    </Link>
  );
}
