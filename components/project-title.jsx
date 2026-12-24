import { ViewTransition } from "react";

// Matching names on two pages let the title travel between them on navigation.
// A project may use this once per page.
export function ProjectTitle({ slug, as: Tag = "h3", children }) {
  return (
    <ViewTransition name={`project-title-${slug}`} share="project-title" default="none">
      <Tag>{children}</Tag>
    </ViewTransition>
  );
}
