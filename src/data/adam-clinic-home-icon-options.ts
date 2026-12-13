export const ADAM_CLINIC_SERVICE_ICON_OPTIONS = [
  { key: "drugStore", label: "Drug store bottle" },
  { key: "equipmentTrading", label: "Stethoscope" },
  { key: "equipmentRental", label: "Calendar" },
  { key: "paraPharma", label: "Syringe & vial" },
  { key: "surgical", label: "Surgical scissors" },
  { key: "management", label: "Gear & maintenance" },
  { key: "pharmacy", label: "Pharmacy cross" },
  { key: "ambulance", label: "Ambulance" },
  { key: "heartCare", label: "Heart care" },
  { key: "dentalCare", label: "Dental care" },
] as const;

export const ADAM_CLINIC_INSTITUTION_ICON_OPTIONS = [
  { key: "hospitals", label: "Hospitals" },
  { key: "clinics", label: "Clinics" },
  { key: "laboratories", label: "Laboratories" },
  { key: "rehabCenters", label: "Rehab centers" },
  { key: "homeHealthcare", label: "Home healthcare" },
  { key: "pharmacies", label: "Pharmacies" },
  { key: "dental", label: "Dental offices" },
  { key: "nursingHomes", label: "Nursing homes" },
  { key: "urgentCare", label: "Urgent care" },
  { key: "specialtyClinics", label: "Specialty clinics" },
  { key: "telehealth", label: "Telehealth" },
] as const;

export const ADAM_CLINIC_WHY_CHOOSE_ICON_OPTIONS = [
  { key: "certifiedExperts", label: "Certified badge / seal" },
  { key: "availability", label: "24/7 clock" },
  { key: "modernTech", label: "Microscope / modern tech" },
  { key: "microscope", label: "Microscope" },
  { key: "safeEnvironment", label: "Shield with plus" },
  { key: "licensedCompliant", label: "Licensed & compliant" },
  { key: "fullService", label: "Full-service" },
  { key: "strategicLocation", label: "Strategic location" },
  { key: "highQuality", label: "High quality" },
  { key: "patientCentric", label: "Patient-centric care" },
  { key: "experiencedTeam", label: "Experienced team" },
  { key: "affordableCare", label: "Affordable care" },
  { key: "personalizedCare", label: "Personalized care" },
  { key: "emergencySupport", label: "Emergency support" },
  { key: "telemedicine", label: "Telemedicine" },
  { key: "familyCare", label: "Family care" },
  { key: "wellnessFocus", label: "Wellness focus" },
] as const;

export function adamClinicHomeIconLabel(
  options: readonly { key: string; label: string }[],
  key: string,
): string {
  return options.find((option) => option.key === key)?.label ?? key;
}


