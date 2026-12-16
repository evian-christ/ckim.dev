import type { Metadata } from "next";
import ProjectPage from "../project-page";
import { humankind } from "../projects";

export const metadata: Metadata = {
  title: `${humankind.title} · Chan Kim`,
  description: humankind.description,
};

export default function HumankindPage() {
  return <ProjectPage title={humankind.title} description={humankind.description} />;
}
