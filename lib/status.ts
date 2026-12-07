// Colour key for location/project status tags.
export function statusKind(status: string) {
  if (status === "Operating") return "live";
  if (status === "Under construction") return "build";
  if (status === "In planning") return "plan";
  return "soon";
}
