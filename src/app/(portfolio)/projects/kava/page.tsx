import type { Metadata } from "next";
import ProjectPage from "../project-page";
import { kava } from "../projects";

export const metadata: Metadata = {
  title: `${kava.title} · Chan Kim`,
  description: kava.description,
};

export default function KavaPage() {
  return <ProjectPage title={kava.title} description={kava.description} />;
}
