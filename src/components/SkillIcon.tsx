import React from 'react'
import {
  Flame,
  Eye,
  Zap,
  Sparkles,
  Cpu,
  Layers,
  Bot,
  Terminal,
  Activity,
  Target,
  Database,
  Server,
  Box,
  GitBranch,
  ShieldCheck,
  Code2,
  Coffee,
  Minimize2,
  Search,
  Network,
  Scan,
  Crosshair,
  Award,
  FileCode,
  Gauge,
  Workflow,
  Radio,
  Lock,
} from 'lucide-react'

interface SkillIconProps {
  name: string
  className?: string
}

export const getSkillIconConfig = (name: string) => {
  const n = name.toLowerCase()

  if (n.includes('pytorch')) {
    return {
      icon: Flame,
      color: 'text-orange-500',
      bg: 'bg-orange-950/40 border-orange-500/40 text-orange-400',
      glow: 'shadow-[0_0_12px_rgba(249,115,22,0.3)]',
    }
  }
  if (n.includes('yolo') || n.includes('vision') || n.includes('deadchick')) {
    return {
      icon: Eye,
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400',
      glow: 'shadow-[0_0_12px_rgba(16,185,129,0.3)]',
    }
  }
  if (n.includes('xgboost') || n.includes('lightgbm') || n.includes('catboost')) {
    return {
      icon: Layers,
      color: 'text-purple-400',
      bg: 'bg-purple-950/40 border-purple-500/40 text-purple-400',
      glow: 'shadow-[0_0_12px_rgba(168,85,247,0.3)]',
    }
  }
  if (n.includes('scikit')) {
    return {
      icon: Cpu,
      color: 'text-cyan-400',
      bg: 'bg-cyan-950/40 border-cyan-500/40 text-cyan-400',
      glow: 'shadow-[0_0_12px_rgba(6,182,212,0.3)]',
    }
  }
  if (n.includes('opencv')) {
    return {
      icon: Scan,
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400',
      glow: 'shadow-[0_0_12px_rgba(16,185,129,0.3)]',
    }
  }
  if (n.includes('finbert') || n.includes('nlp')) {
    return {
      icon: Sparkles,
      color: 'text-amber-400',
      bg: 'bg-amber-950/40 border-amber-500/40 text-amber-400',
      glow: 'shadow-[0_0_12px_rgba(245,158,11,0.3)]',
    }
  }
  if (n.includes('thompson') || n.includes('bandit')) {
    return {
      icon: Target,
      color: 'text-rose-400',
      bg: 'bg-rose-950/40 border-rose-500/40 text-rose-400',
      glow: 'shadow-[0_0_12px_rgba(244,63,94,0.3)]',
    }
  }
  if (n.includes('irt') || n.includes('response theory')) {
    return {
      icon: Activity,
      color: 'text-violet-400',
      bg: 'bg-violet-950/40 border-violet-500/40 text-violet-400',
      glow: 'shadow-[0_0_12px_rgba(139,92,246,0.3)]',
    }
  }
  if (n.includes('gemini') || n.includes('llm')) {
    return {
      icon: Bot,
      color: 'text-purple-400',
      bg: 'bg-purple-950/40 border-purple-500/40 text-purple-400',
      glow: 'shadow-[0_0_12px_rgba(168,85,247,0.3)]',
    }
  }
  if (n.includes('rag') || n.includes('retrieval')) {
    return {
      icon: Search,
      color: 'text-teal-400',
      bg: 'bg-teal-950/40 border-teal-500/40 text-teal-400',
      glow: 'shadow-[0_0_12px_rgba(20,184,166,0.3)]',
    }
  }
  if (n.includes('esco') || n.includes('ontology')) {
    return {
      icon: Network,
      color: 'text-indigo-400',
      bg: 'bg-indigo-950/40 border-indigo-500/40 text-indigo-400',
      glow: 'shadow-[0_0_12px_rgba(99,102,241,0.3)]',
    }
  }
  if (n.includes('cascade') || n.includes('intent')) {
    return {
      icon: Workflow,
      color: 'text-orange-400',
      bg: 'bg-orange-950/40 border-orange-500/40 text-orange-400',
      glow: 'shadow-[0_0_12px_rgba(249,115,22,0.3)]',
    }
  }
  if (n.includes('prompt')) {
    return {
      icon: Sparkles,
      color: 'text-amber-400',
      bg: 'bg-amber-950/40 border-amber-500/40 text-amber-400',
      glow: 'shadow-[0_0_12px_rgba(245,158,11,0.3)]',
    }
  }
  if (n.includes('onnx')) {
    return {
      icon: Zap,
      color: 'text-yellow-400',
      bg: 'bg-yellow-950/40 border-yellow-500/40 text-yellow-400',
      glow: 'shadow-[0_0_12px_rgba(234,179,8,0.3)]',
    }
  }
  if (n.includes('tflite') || n.includes('tensorflow')) {
    return {
      icon: Gauge,
      color: 'text-orange-400',
      bg: 'bg-orange-950/40 border-orange-500/40 text-orange-400',
      glow: 'shadow-[0_0_12px_rgba(249,115,22,0.3)]',
    }
  }
  if (n.includes('quantization') || n.includes('int8')) {
    return {
      icon: Minimize2,
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400',
      glow: 'shadow-[0_0_12px_rgba(16,185,129,0.3)]',
    }
  }
  if (n.includes('sbc') || n.includes('edge ai')) {
    return {
      icon: Radio,
      color: 'text-red-400',
      bg: 'bg-red-950/40 border-red-500/40 text-red-400',
      glow: 'shadow-[0_0_12px_rgba(239,68,68,0.3)]',
    }
  }
  if (n.includes('docker')) {
    return {
      icon: Box,
      color: 'text-blue-400',
      bg: 'bg-blue-950/40 border-blue-500/40 text-blue-400',
      glow: 'shadow-[0_0_12px_rgba(59,130,246,0.3)]',
    }
  }
  if (n.includes('fastapi')) {
    return {
      icon: Zap,
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400',
      glow: 'shadow-[0_0_12px_rgba(16,185,129,0.3)]',
    }
  }
  if (n.includes('python')) {
    return {
      icon: Code2,
      color: 'text-amber-400',
      bg: 'bg-amber-950/40 border-amber-500/40 text-amber-400',
      glow: 'shadow-[0_0_12px_rgba(245,158,11,0.3)]',
    }
  }
  if (n.includes('postgres') || n.includes('neon')) {
    return {
      icon: Database,
      color: 'text-cyan-400',
      bg: 'bg-cyan-950/40 border-cyan-500/40 text-cyan-400',
      glow: 'shadow-[0_0_12px_rgba(6,182,212,0.3)]',
    }
  }
  if (n.includes('sqlite')) {
    return {
      icon: Database,
      color: 'text-blue-400',
      bg: 'bg-blue-950/40 border-blue-500/40 text-blue-400',
      glow: 'shadow-[0_0_12px_rgba(59,130,246,0.3)]',
    }
  }
  if (n.includes('sqlalchemy') || n.includes('alembic')) {
    return {
      icon: Workflow,
      color: 'text-purple-400',
      bg: 'bg-purple-950/40 border-purple-500/40 text-purple-400',
      glow: 'shadow-[0_0_12px_rgba(168,85,247,0.3)]',
    }
  }
  if (n.includes('jwt') || n.includes('auth')) {
    return {
      icon: Lock,
      color: 'text-rose-400',
      bg: 'bg-rose-950/40 border-rose-500/40 text-rose-400',
      glow: 'shadow-[0_0_12px_rgba(244,63,94,0.3)]',
    }
  }
  if (n.includes('java')) {
    return {
      icon: Coffee,
      color: 'text-orange-400',
      bg: 'bg-orange-950/40 border-orange-500/40 text-orange-400',
      glow: 'shadow-[0_0_12px_rgba(249,115,22,0.3)]',
    }
  }
  if (n.includes('linux') || n.includes('bash')) {
    return {
      icon: Terminal,
      color: 'text-emerald-400',
      bg: 'bg-emerald-950/40 border-emerald-500/40 text-emerald-400',
      glow: 'shadow-[0_0_12px_rgba(16,185,129,0.3)]',
    }
  }
  if (n.includes('git')) {
    return {
      icon: GitBranch,
      color: 'text-orange-400',
      bg: 'bg-orange-950/40 border-orange-500/40 text-orange-400',
      glow: 'shadow-[0_0_12px_rgba(249,115,22,0.3)]',
    }
  }
  if (n.includes('roboflow')) {
    return {
      icon: Crosshair,
      color: 'text-purple-400',
      bg: 'bg-purple-950/40 border-purple-500/40 text-purple-400',
      glow: 'shadow-[0_0_12px_rgba(168,85,247,0.3)]',
    }
  }

  return {
    icon: Code2,
    color: 'text-orange-400',
    bg: 'bg-orange-950/40 border-orange-500/40 text-orange-400',
    glow: 'shadow-[0_0_12px_rgba(249,115,22,0.3)]',
  }
}

export const SkillIcon: React.FC<SkillIconProps> = ({ name, className = 'w-4 h-4' }) => {
  const config = getSkillIconConfig(name)
  const IconComponent = config.icon

  return (
    <div className={`p-1.5 rounded-lg border flex items-center justify-center shrink-0 ${config.bg} ${config.glow}`}>
      <IconComponent className={`${className} ${config.color}`} />
    </div>
  )
}
