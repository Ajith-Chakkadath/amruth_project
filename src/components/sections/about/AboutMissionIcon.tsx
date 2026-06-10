import type { ComponentType } from "react";
import {
  Activity,
  Ambulance,
  Award,
  BadgeCheck,
  Brain,
  Building2,
  Calendar,
  CircleCheck,
  Clock,
  Compass,
  Eye,
  HandHeart,
  Heart,
  Hospital,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Medal,
  Microscope,
  Phone,
  Pill,
  Rocket,
  Shield,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  Target,
  ThumbsUp,
  UserCheck,
  Users,
  type LucideProps,
} from "lucide-react";
import HomeWhyChooseIcon from "@/components/sections/home/HomeWhyChooseIcon";

const LUCIDE_MAP: Record<string, ComponentType<LucideProps>> = {
  heart: Heart,
  values: Heart,
  rocket: Rocket,
  eye: Eye,
  target: Target,
  compass: Compass,
  lightbulb: Lightbulb,
  handHeart: HandHeart,
  users: Users,
  userCheck: UserCheck,
  shield: Shield,
  shieldCheck: ShieldCheck,
  award: Award,
  medal: Medal,
  badge: BadgeCheck,
  badgeCheck: BadgeCheck,
  star: Star,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  activity: Activity,
  brain: Brain,
  pill: Pill,
  syringe: Syringe,
  ambulance: Ambulance,
  hospital: Hospital,
  building2: Building2,
  microscope: Microscope,
  clock: Clock,
  calendar: Calendar,
  mapPin: MapPin,
  phone: Phone,
  mail: Mail,
  leaf: Leaf,
  thumbsUp: ThumbsUp,
  circleCheck: CircleCheck,
};

export default function AboutMissionIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const LucideIcon = LUCIDE_MAP[name];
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

  return <HomeWhyChooseIcon name={name} className={className} />;
}
