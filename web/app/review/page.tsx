import type { Metadata } from "next";
import Review from "@/components/Review";

export const metadata: Metadata = {
  title: "Review",
  description: "Practice the quiz questions you missed until you know them.",
};

export default function Page() {
  return (
    <div className="page">
      <h1>Review</h1>
      <Review />
    </div>
  );
}
