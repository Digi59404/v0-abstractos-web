import {
  BookOpenIcon,
  CodeIcon,
  CpuIcon,
  EyeIcon,
  FileCodeIcon,
  FolderIcon,
  NotebookPenIcon,
  GlobeIcon,
  HardDriveIcon,
  LayersIcon,
  RocketIcon,
  SettingsIcon,
  SlidersHorizontalIcon,
  StoreIcon,
  type LucideIcon,
} from 'lucide-react'

const icons: Record<string, LucideIcon> = {
  rocket: RocketIcon,
  settings: SettingsIcon,
  folder: FolderIcon,
  globe: GlobeIcon,
  store: StoreIcon,
  'hard-drive': HardDriveIcon,
  layers: LayersIcon,
  code: CodeIcon,
  sliders: SlidersHorizontalIcon,
  cpu: CpuIcon,
  'notebook-pen': NotebookPenIcon,
  'file-code': FileCodeIcon,
  eye: EyeIcon,
}

export function DocIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? BookOpenIcon
  return <Icon className={className} aria-hidden="true" />
}
