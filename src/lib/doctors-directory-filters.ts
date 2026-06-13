type DoctorsFilter = { id: string; label: string };

type DoctorProfile = {
  name: string;
  specialtyLabel: string;
  specialtyFilterId?: string;
};

export function normalizeDoctorsFilterKey(value: string): string {
  return value.trim().toLowerCase().replace(/[\s_]+/g, "-");
}

export function resolveDoctorSpecialtyFilterId(
  doctor: DoctorProfile,
  filters: DoctorsFilter[],
): string {
  const explicit = doctor.specialtyFilterId?.trim();
  if (explicit) return explicit;

  const labelKey = normalizeDoctorsFilterKey(doctor.specialtyLabel);
  const matched = filters.find((filter) => {
    if (filter.id === "all") return false;
    const filterId = normalizeDoctorsFilterKey(filter.id);
    const filterLabel = normalizeDoctorsFilterKey(filter.label);
    return (
      labelKey === filterId ||
      labelKey === filterLabel ||
      labelKey.includes(filterId) ||
      filterId.includes(labelKey)
    );
  });

  return matched?.id ?? "";
}

export function doctorMatchesSpecialtyFilter(
  doctor: DoctorProfile,
  activeFilter: string,
  filters: DoctorsFilter[],
): boolean {
  if (activeFilter === "all") return true;

  const target = normalizeDoctorsFilterKey(activeFilter);
  const doctorFilterId = normalizeDoctorsFilterKey(
    resolveDoctorSpecialtyFilterId(doctor, filters),
  );
  if (doctorFilterId && doctorFilterId === target) return true;

  const labelKey = normalizeDoctorsFilterKey(doctor.specialtyLabel);
  if (labelKey === target || labelKey.includes(target)) return true;

  const filter = filters.find((item) => normalizeDoctorsFilterKey(item.id) === target);
  if (filter) {
    const filterLabel = normalizeDoctorsFilterKey(filter.label);
    if (labelKey === filterLabel || labelKey.includes(filterLabel)) return true;
  }

  return false;
}
