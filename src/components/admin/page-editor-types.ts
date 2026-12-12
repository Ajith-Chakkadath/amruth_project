export type SectionRow = {
  id: string;
  type: string;
  order: number;
  data: Record<string, unknown>;
};

export type SectionSaveState = {
  sectionId: string;
  message: string;
  tone: "success" | "error";
} | null;
