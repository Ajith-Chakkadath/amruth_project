export function doctorPortraitAlt(name: string, specialty?: string): string {
  const trimmedName = name.trim() || "Doctor";
  const trimmedSpecialty = specialty?.trim();
  return trimmedSpecialty
    ? `Portrait of ${trimmedName}, ${trimmedSpecialty}`
    : `Portrait of ${trimmedName}`;
}

export function serviceIllustrationAlt(title: string): string {
  const trimmed = title.trim();
  return trimmed ? `${trimmed} service illustration` : "Healthcare service illustration";
}

export function categoryIllustrationAlt(title: string): string {
  const trimmed = title.trim();
  return trimmed ? `${trimmed} category illustration` : "Product category illustration";
}

export function appointmentServiceIconAlt(title: string): string {
  const trimmed = title.trim();
  return trimmed ? `${trimmed} service icon` : "Appointment service icon";
}
