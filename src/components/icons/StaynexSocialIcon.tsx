import {
  IoLogoFacebook,
  IoLogoInstagram,
  IoLogoLinkedin,
  IoLogoTwitter,
  IoLogoYoutube,
} from "react-icons/io";
import {
  normalizeStaynexSocialIcon,
  type StaynexSocialIconKey,
} from "@/data/staynex-social-icon-options";

type Props = {
  platform: string;
  size?: number;
  className?: string;
  fallback?: StaynexSocialIconKey;
};

const ICONS = {
  facebook: IoLogoFacebook,
  twitter: IoLogoTwitter,
  instagram: IoLogoInstagram,
  linkedin: IoLogoLinkedin,
  youtube: IoLogoYoutube,
} as const;

export default function StaynexSocialIcon({
  platform,
  size = 16,
  className,
  fallback = "facebook",
}: Props) {
  const iconKey = normalizeStaynexSocialIcon(platform, fallback);
  const Icon = ICONS[iconKey];

  return <Icon size={size} className={className} aria-hidden="true" />;
}

export type { StaynexSocialIconKey };
