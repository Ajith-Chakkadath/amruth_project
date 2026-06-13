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
  CheckCircle,
  Clock,
  Compass,
  CreditCard,
  Eye,
  Gavel,
  HandHeart,
  Handshake,
  Headphones,
  Heart,
  Home,
  Hospital,
  Hotel,
  Key,
  Landmark,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Medal,
  MessageSquare,
  Microscope,
  Percent,
  Phone,
  Pill,
  Rocket,
  Shield,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Stethoscope,
  Syringe,
  Target,
  ThumbsUp,
  UserCheck,
  Users,
  Wallet,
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
  home: Home,
  building: Building2,
  hotel: Hotel,
  gavel: Gavel,
  landmark: Landmark,
  wallet: Wallet,
  percent: Percent,
  smartphone: Smartphone,
  messageSquare: MessageSquare,
  headphones: Headphones,
  checkCircle: CheckCircle,
  creditCard: CreditCard,
  handshake: Handshake,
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

  // Reference icons from consulting section
  if (name === "buy") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="16.5" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M18.5 10.5 20 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "sell") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 7h10l-1.2 9.5a1 1 0 0 1-1 .8H9.2a1 1 0 0 1-1-.8L7 7Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="11.5" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (name === "lease") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="9" cy="11" r="4.5" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M13.5 11h5.5l-2 4.5h-3.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (name === "invest") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 18h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path
          d="M7 15l3.5-4 3 3.5L17 9l3 4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return <HomeWhyChooseIcon name={name} className={className} />;
}
