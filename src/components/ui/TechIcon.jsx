import {
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Radio,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
  Zap,
} from 'lucide-react';

const iconBadgeMap = {
  html5: { Icon: FileCode2, color: '#E34F26' },
  css3: { Icon: Layers, color: '#1572B6' },
  javascript: { Icon: Braces, color: '#F7DF1E' },
  react: { Icon: Code2, color: '#61DAFB' },
  redux: { Icon: Cpu, color: '#764ABC' },
  router: { Icon: GitBranch, color: '#CA4245' },
  tailwind: { Icon: Zap, color: '#38BDF8' },
  responsive: { Icon: Smartphone, color: '#8B5CF6' },
  nodejs: { Icon: Server, color: '#339933' },
  express: { Icon: Terminal, color: '#A1A1AA' },
  api: { Icon: Globe, color: '#3B82F6' },
  socketio: { Icon: Radio, color: '#8B5CF6' },
  mongodb: { Icon: Database, color: '#47A248' },
  mongoose: { Icon: Database, color: '#880000' },
  mysql: { Icon: Database, color: '#4479A1' },
  jwt: { Icon: KeyRound, color: '#8B5CF6' },
  cookie: { Icon: Lock, color: '#3B82F6' },
  shield: { Icon: ShieldCheck, color: '#10B981' },
  rbac: { Icon: ShieldCheck, color: '#8B5CF6' },
  cloudinary: { Icon: Cloud, color: '#3448C5' },
  vercel: { Icon: Zap, color: '#A1A1AA' },
  netlify: { Icon: Cloud, color: '#00C7B7' },
  render: { Icon: Server, color: '#46E3B7' },
  git: { Icon: GitBranch, color: '#F05032' },
  github: { Icon: Code2, color: '#A1A1AA' },
  vscode: { Icon: Terminal, color: '#007ACC' },
  vite: { Icon: Zap, color: '#646CFF' },
  python: { Icon: Terminal, color: '#3776AB' },
  dsa: { Icon: Cpu, color: '#8B5CF6' },
};

export default function TechIcon({ iconKey, className = 'w-4 h-4' }) {
  const entry = iconBadgeMap[iconKey] || { Icon: Code2, color: '#8B5CF6' };
  const { Icon, color } = entry;
  return <Icon className={className} style={{ color }} aria-hidden="true" />;
}
