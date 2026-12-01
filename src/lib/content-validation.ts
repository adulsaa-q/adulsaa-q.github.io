import { evidenceClasses, type Project } from "@/types/project";

const evidenceClassSet = new Set<string>(evidenceClasses);

export function validateProjects(projects: Project[]): string[] {
  return projects.flatMap((project) => {
    const errors: string[] = [];
    const hasSensitiveEvidence = project.evidence.some(
      (item) => item.class === "SIMULATED" || item.class === "EXPERIMENTAL",
    );

    if (hasSensitiveEvidence && project.limitations.length === 0) {
      errors.push(
        `${project.slug}: simulated or experimental work requires a visible limitation`,
      );
    }

    if (project.status === "FEATURED" && !project.repository) {
      const disclosesPrivate = project.limitations.some((item) =>
        /private|not public|no public|source is private/i.test(item),
      );
      if (!disclosesPrivate) {
        errors.push(
          `${project.slug}: featured work without a public repository must state that the source is private`,
        );
      }
      if (project.evidence.some((item) => item.class.startsWith("VERIFIED_"))) {
        errors.push(`${project.slug}: verified evidence requires a public repository`);
      }
    }

    project.evidence.forEach((item, index) => {
      if (!evidenceClassSet.has(item.class)) {
        errors.push(`${project.slug}: evidence ${index + 1} has an unknown class`);
      }

      if (!item.sourceUrl) {
        errors.push(`${project.slug}: evidence ${index + 1} requires a source URL`);
      }
      if (item.class.startsWith("VERIFIED_")) {
        const match = item.sourceUrl.match(/^https:\/\/github\.com\/[^/]+\/[^/]+\/(?:blob|tree)\/[^/]+\/(.+?)(?:[?#].*)?$/);
        if (match && decodeURIComponent(match[1]).replace(/\/$/, "") !== item.sourcePath.replace(/\/$/, "")) {
          errors.push(`${project.slug}: verified source path must match its linked file or directory`);
        }
      }
    });

    project.artifacts.forEach((artifact, index) => {
      if (!artifact.alt.trim() || !artifact.caption.trim()) {
        errors.push(
          `${project.slug}: artifact ${index + 1} requires alt text and a caption`,
        );
      }
    });

    return errors;
  });
}
