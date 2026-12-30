import type { Metadata } from "next";
import Dashboard, { Record } from "@/components/Dashboard";
import { openKeys } from "@/lib/content";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Your lessons as a 3D keyboard. Every lesson you finish lights a key.",
};

export default function Page() {
  const keys = openKeys();
  return (
    <>
      <Dashboard keys={keys} />
      <Record keys={keys} />
    </>
  );
}
