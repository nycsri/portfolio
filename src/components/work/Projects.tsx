import { ProjectCard } from "@/components";
import { getSortedPosts } from "@/utils/utils";
import { Column } from "@once-ui-system/core";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
}

export function Projects({ range, exclude }: ProjectsProps) {
  const sortedProjects = getSortedPosts(["src", "app", "work", "projects"]).filter(
    (post) => !exclude?.includes(post.slug),
  );

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={`/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          hasContent={post.content.trim() !== ""}
          avatars={
            post.metadata.team?.map((member) => ({
              src: member.avatar,
              "aria-label": member.name,
            })) || []
          }
          link={post.metadata.link || ""}
        />
      ))}
    </Column>
  );
}
