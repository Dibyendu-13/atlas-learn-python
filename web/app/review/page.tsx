import type { Metadata } from "next";
import Back from "@/components/Back";
import Review from "@/components/Review";

export const metadata: Metadata = {
  title: "Review",
  description: "Practice the quiz questions you missed until you know them.",
};

export default function Page() {
  return (
    <div className="page">
      <Back href="/">Home</Back>
      <h1>Review</h1>
      <Review />
    </div>
  );
}
