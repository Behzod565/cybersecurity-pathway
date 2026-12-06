import type { Metadata } from "next";
import RoadmapClient from "@/components/roadmap/roadmap-client";

export const metadata: Metadata = {
  title: "Learning Roadmap | Cybersecurity Pathway",
  description:
    "Explore structured cybersecurity learning stages, topics, prerequisites and progress.",
};

export default function RoadmapPage() {
  return <RoadmapClient />;
}
