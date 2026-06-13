/** ITU country calling codes (longest match first). */
export const APPOINTMENT_PHONE_COUNTRY_CODES = [
  "971",
  "966",
  "974",
  "973",
  "968",
  "965",
  "962",
  "961",
  "970",
  "972",
  "880",
  "886",
  "852",
  "853",
  "855",
  "856",
  "212",
  "213",
  "216",
  "218",
  "220",
  "221",
  "234",
  "254",
  "255",
  "256",
  "260",
  "263",
  "351",
  "352",
  "353",
  "354",
  "355",
  "356",
  "357",
  "358",
  "359",
  "370",
  "371",
  "372",
  "373",
  "374",
  "375",
  "376",
  "377",
  "378",
  "380",
  "381",
  "382",
  "383",
  "385",
  "386",
  "387",
  "389",
  "420",
  "421",
  "423",
  "992",
  "993",
  "994",
  "995",
  "996",
  "998",
  "20",
  "27",
  "30",
  "31",
  "32",
  "33",
  "34",
  "36",
  "39",
  "40",
  "41",
  "43",
  "44",
  "45",
  "46",
  "47",
  "48",
  "49",
  "51",
  "52",
  "53",
  "54",
  "55",
  "56",
  "57",
  "58",
  "60",
  "61",
  "62",
  "63",
  "64",
  "65",
  "66",
  "81",
  "82",
  "84",
  "86",
  "90",
  "91",
  "92",
  "93",
  "94",
  "95",
  "98",
  "1",
  "7",
] as const;

export type ParsedAppointmentPhone = {
  countryCode: string;
  nationalNumber: string;
  digits: string;
};

/** Strip spaces and common formatting characters for validation. */
export function normalizeAppointmentPhone(value: string): string {
  return value.trim().replace(/[\s().-]/g, "");
}

export function parseAppointmentPhone(value: string): ParsedAppointmentPhone | null {
  const normalized = normalizeAppointmentPhone(value);
  if (!normalized.startsWith("+")) return null;

  const digits = normalized.slice(1);
  if (!/^\d+$/.test(digits)) return null;

  for (const countryCode of APPOINTMENT_PHONE_COUNTRY_CODES) {
    if (!digits.startsWith(countryCode)) continue;
    const nationalNumber = digits.slice(countryCode.length);
    if (!nationalNumber) return null;
    return { countryCode, nationalNumber, digits };
  }

  return null;
}

export function formatAppointmentPhoneCountryCode(countryCode: string): string {
  return `+${countryCode}`;
}
