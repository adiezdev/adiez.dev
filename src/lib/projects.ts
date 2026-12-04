import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;
export type ProjectStatus = Project["data"]["status"];

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  publicado: "Publicado",
  "en-desarrollo": "En desarrollo",
  pausado: "Pausado",
  archivado: "Archivado",
};

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection("projects");
  return projects.sort((a, b) => a.data.order - b.data.order);
}

// Solo tiene ficha propia si el Markdown trae texto
export function hasDetail(project: Project): boolean {
  return Boolean(project.body?.trim());
}

export const projectHref = (project: Project) => `/proyectos/${project.id}`;
