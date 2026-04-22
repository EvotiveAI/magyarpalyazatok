import {
  Sparkles,
  Compass,
  Clock,
  Shield,
  Zap,
  Layers,
  MessageCircle,
  TrendingUp,
  FileText,
  Search,
  Bell,
  CheckCircle2,
  Info,
  Lock,
  Users,
  Target,
  Lightbulb,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types/content";

const iconMap: Record<IconName, LucideIcon> = {
  sparkles: Sparkles,
  compass: Compass,
  clock: Clock,
  shield: Shield,
  zap: Zap,
  layers: Layers,
  messageCircle: MessageCircle,
  trendingUp: TrendingUp,
  fileText: FileText,
  search: Search,
  bell: Bell,
  checkCircle: CheckCircle2,
  info: Info,
  lock: Lock,
  users: Users,
  target: Target,
  lightbulb: Lightbulb,
  arrowRight: ArrowRight,
};

interface IconProps extends React.SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 18, ...props }: IconProps) {
  const LucideIconComponent = iconMap[name];
  if (!LucideIconComponent) return null;
  return <LucideIconComponent width={size} height={size} {...props} />;
}
