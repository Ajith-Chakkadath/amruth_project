import type { ComponentType } from "react";
import {
  Activity,
  Ambulance,
  Baby,
  Bandage,
  Bone,
  Brain,
  Building2,
  Calendar,
  CircleCheck,
  Clock,
  Cross,
  Dumbbell,
  Heart,
  HeartPulse,
  Hospital,
  Leaf,
  Microscope,
  Pill,
  Shield,
  ShieldCheck,
  Stethoscope,
  Syringe,
  TestTube,
  Thermometer,
  UserCheck,
  type LucideProps,
} from "lucide-react";
import AppointmentToothIcon from "@/components/icons/AppointmentToothIcon";
import ServicesCapabilityIcon from "@/components/sections/services/ServicesCapabilityIcon";

const LUCIDE_MAP: Record<string, ComponentType<LucideProps>> = {
  consultation: Stethoscope,
  general: Stethoscope,
  stethoscope: Stethoscope,
  dental: AppointmentToothIcon,
  tooth: AppointmentToothIcon,
  physio: Dumbbell,
  rehabilitation: Dumbbell,
  rehab: Dumbbell,
  dumbbell: Dumbbell,
  heartPulse: HeartPulse,
  vaccine: Syringe,
  vaccination: Syringe,
  syringe: Syringe,
  activity: Activity,
  heart: Heart,
  pill: Pill,
  ambulance: Ambulance,
  hospital: Hospital,
  building2: Building2,
  microscope: Microscope,
  brain: Brain,
  bandage: Bandage,
  bone: Bone,
  baby: Baby,
  cross: Cross,
  testTube: TestTube,
  thermometer: Thermometer,
  leaf: Leaf,
  shield: Shield,
  shieldCheck: ShieldCheck,
  userCheck: UserCheck,
  circleCheck: CircleCheck,
  clock: Clock,
  calendar: Calendar,
};

type AppointmentServiceIconProps = {
  name?: string;
  className?: string;
};

export default function AppointmentServiceIcon({ name, className }: AppointmentServiceIconProps) {
  const key = name?.trim() || "consultation";
  const LucideIcon = LUCIDE_MAP[key] ?? LUCIDE_MAP[key.toLowerCase()];

  if (LucideIcon) {
    return (
      <LucideIcon
        className={className}
        aria-hidden="true"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    );
  }

  return <ServicesCapabilityIcon name={key} className={className} />;
}
