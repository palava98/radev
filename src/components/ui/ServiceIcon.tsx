import {
  ClipboardCheck,
  CloudCog,
  GraduationCap,
  Network,
  Radar,
  ScanSearch,
  Siren,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import type { ServiceIcon as ServiceIconName } from '../../data/services'
import { cn } from '../../lib/utils'

const icons: Record<ServiceIconName, LucideIcon> = {
  scan: ScanSearch,
  network: Network,
  training: GraduationCap,
  cloud: CloudCog,
  incident: Siren,
  intelligence: Radar,
  compliance: ClipboardCheck,
  custom: Wrench,
}

type ServiceIconProps = {
  name: ServiceIconName
  className?: string
}

export function ServiceIcon({ name, className }: ServiceIconProps) {
  const Icon = icons[name]
  return <Icon aria-hidden="true" className={cn('h-5 w-5', className)} strokeWidth={1.6} />
}
