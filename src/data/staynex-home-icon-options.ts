export const THEA_SERVICE_ICON_OPTIONS = [
  { key: "drugStore", label: "Property portfolio" },
  { key: "equipmentTrading", label: "Advisory service" },
  { key: "equipmentRental", label: "Calendar" },
  { key: "paraPharma", label: "Premium advisory" },
  { key: "surgical", label: "Transaction support" },
  { key: "management", label: "Gear & maintenance" },
  { key: "pharmacy", label: "Property service" },
  { key: "ambulance", label: "Rapid support" },
  { key: "heartCare", label: "Client care" },
  { key: "dentalCare", label: "Specialist advisory" },
] as const;

export const THEA_INSTITUTION_ICON_OPTIONS = [
  { key: "hospitals", label: "Developers" },
  { key: "clinics", label: "Property owners" },
  { key: "laboratories", label: "Investors" },
  { key: "rehabCenters", label: "Family offices" },
  { key: "homeHealthcare", label: "Relocation clients" },
  { key: "pharmacies", label: "Broker partners" },
  { key: "dental", label: "Private clients" },
  { key: "nursingHomes", label: "Portfolio owners" },
  { key: "urgentCare", label: "Urgent inquiries" },
  { key: "specialtyClinics", label: "Specialist investors" },
  { key: "telehealth", label: "Remote consultations" },
] as const;

export const THEA_WHY_CHOOSE_ICON_OPTIONS = [
  { key: "certifiedExperts", label: "Certified badge / seal" },
  { key: "availability", label: "24/7 clock" },
  { key: "modernTech", label: "Microscope / modern tech" },
  { key: "microscope", label: "Market review" },
  { key: "safeEnvironment", label: "Shield with plus" },
  { key: "licensedCompliant", label: "Licensed & compliant" },
  { key: "fullService", label: "Full-service" },
  { key: "strategicLocation", label: "Strategic location" },
  { key: "highQuality", label: "High quality" },
  { key: "patientCentric", label: "Client-centered care" },
  { key: "experiencedTeam", label: "Experienced team" },
  { key: "affordableCare", label: "Value guidance" },
  { key: "personalizedCare", label: "Personalized advisory" },
  { key: "emergencySupport", label: "Priority support" },
  { key: "telemedicine", label: "Remote advisory" },
  { key: "familyCare", label: "Family office service" },
  { key: "wellnessFocus", label: "Lifestyle focus" },
] as const;

export function theaHomeIconLabel(
  options: readonly { key: string; label: string }[],
  key: string,
): string {
  return options.find((option) => option.key === key)?.label ?? key;
}
