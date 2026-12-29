import { searchIndex } from "@/lib/content";

export const dynamic = "force-static";
export const GET = () => Response.json(searchIndex());
